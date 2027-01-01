/**
 * Content lab CLI (blog + news experiments). See lab.ts for how it works.
 *
 *   npx tsx scripts/content-lab/run.ts record --file <snapshot.json>
 *       Save one day's Search Console + GA4 numbers (see Snapshot in lab.ts).
 *   npx tsx scripts/content-lab/run.ts daily [--date YYYY-MM-DD]
 *       Review every test, adopt winners, start the next test, write the log
 *       and PLAYBOOK.md, and print a short report.
 *   npx tsx scripts/content-lab/run.ts assign --channel blog|news --slug <slug> --kind new|refresh|existing [--start YYYY-MM-DD] [--impressions28 N]
 *       Before writing a post: which version of the running test it gets and
 *       the full list of rules to follow. Live posts (--kind existing) need
 *       --impressions28 (Google impressions in the last 28 days) to pass the
 *       traffic floor.
 *   npx tsx scripts/content-lab/run.ts check --channel blog|news --slug <slug>
 *       After writing: measure the post (grade, opening length, title) and
 *       store it on the assignment, so we know the version went in.
 *   npx tsx scripts/content-lab/run.ts propose --file <test.json>
 *       Add a test of the routine's own (needs hypothesis and source).
 *   npx tsx scripts/content-lab/run.ts status | baseline
 *
 * CONTENT_LAB_DIR redirects state (for tests and dry runs).
 */
import fs from "fs";
import path from "path";
import {
  appendLog,
  assign,
  channelOf,
  DATA_DIR,
  loadConfig,
  loadState,
  logFile,
  measurePost,
  playbookFile,
  readMetrics,
  recordRows,
  renderPlaybook,
  review,
  saveState,
  snapshotToRows,
  testById,
  todayPacific,
  validateProposal,
  type Channel,
  type Kind,
  type LabTest,
  type Snapshot,
} from "./lab";

const args = process.argv.slice(2);
const cmd = args[0];
const opt = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const need = (name: string) => {
  const v = opt(name);
  if (!v) throw new Error(`--${name} is required`);
  return v;
};
const CONTENT_DIR: Record<Channel, string> = { blog: "content/blog", news: "content/news" };

function postFile(channel: Channel, slug: string): string | null {
  for (const ext of [".mdx", ".md"]) {
    const f = path.join(process.cwd(), CONTENT_DIR[channel], slug + ext);
    if (fs.existsSync(f)) return f;
  }
  return null;
}

/** "/blog/slug" → publish date, from each post's front matter. */
function publishedDates(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const channel of ["blog", "news"] as Channel[]) {
    const dir = path.join(process.cwd(), CONTENT_DIR[channel]);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).filter((x: string) => /\.mdx?$/.test(x))) {
      const head = fs.readFileSync(path.join(dir, f), "utf-8").slice(0, 4000);
      const date = head.match(/^date:\s*['"]?(\d{4}-\d{2}-\d{2})/m)?.[1];
      const slug = head.match(/^slug:\s*['"]?([a-z0-9-]+)/m)?.[1] ?? f.replace(/\.mdx?$/, "");
      if (date) out[`/${channel}/${slug}`] = date;
    }
  }
  return out;
}

function main() {
  const cfg = loadConfig();
  const today = opt("date") ?? todayPacific();
  switch (cmd) {
    case "record": {
      const snap = JSON.parse(fs.readFileSync(need("file"), "utf-8")) as Snapshot;
      const rows = snapshotToRows(snap);
      recordRows(rows);
      const gsc = rows.filter((r) => r.impressions !== undefined).length;
      const ga4 = rows.filter((r) => r.views !== undefined).length;
      console.log(`recorded: ${gsc} Search Console page rows${snap.gscDate ? ` for ${snap.gscDate}` : " (none in snapshot)"}, ${ga4} GA4 page rows${snap.ga4Date ? ` for ${snap.ga4Date}` : " (none in snapshot)"}`);
      return;
    }
    case "daily": {
      const log = fs.existsSync(logFile()) ? fs.readFileSync(logFile(), "utf-8") : "";
      if (log.includes(`\n## ${today}\n`) && !args.includes("--force")) {
        console.log(`Already ran today (${today}); see docs/content-lab/log.md. Use --force to run again.`);
        return;
      }
      const state = loadState();
      const lines = review(cfg, state, readMetrics(), today, publishedDates());
      saveState(state);
      fs.writeFileSync(playbookFile(), renderPlaybook(cfg, state, today));
      const note = opt("note");
      appendLog(today, note ? [note, ...lines] : lines);
      lines.forEach((l) => console.log(l));
      return;
    }
    case "assign": {
      const channel = need("channel") as Channel;
      const kind = need("kind") as Kind;
      const state = loadState();
      const i28 = opt("impressions28");
      const r = assign(cfg, state, channel, need("slug"), kind, opt("start") ?? today, today, i28 === undefined ? undefined : Number(i28));
      saveState(state);
      console.log(r.note);
      console.log("Rules for this post:");
      for (const i of r.instructions) console.log(`- ${i.variable} = ${i.value}${i.testing ? " (TEST VERSION)" : ""}: ${i.instruction}`);
      return;
    }
    case "check": {
      const channel = (opt("channel") as Channel) ?? "blog";
      const slug = need("slug");
      const file = postFile(channel, slug);
      if (!file) throw new Error(`no post ${CONTENT_DIR[channel]}/${slug}`);
      const m = measurePost(fs.readFileSync(file, "utf-8"));
      const state = loadState();
      let tagged = "";
      for (const run of state.running) {
        const a = run.assignments.find((x) => x.slug === slug);
        if (a && testById(cfg, state, run.id)?.channel === channel) {
          a.measured = m;
          tagged = ` (saved on ${run.id}, version ${a.arm})`;
        }
      }
      saveState(state);
      console.log(`${channel}/${slug}${tagged}`);
      for (const [k, v] of Object.entries(m)) console.log(`  ${k}: ${v}`);
      return;
    }
    case "propose": {
      const t = JSON.parse(fs.readFileSync(need("file"), "utf-8")) as LabTest;
      const state = loadState();
      const errs = validateProposal(t, cfg, state);
      if (errs.length) {
        errs.forEach((e) => console.error(`  ${e}`));
        process.exitCode = 1;
        return;
      }
      state.proposed.push({ ...t, proposedBy: "routine", proposedAt: today });
      saveState(state);
      console.log(`queued ${t.id} (${t.channel}, ${t.variable}).`);
      return;
    }
    case "status": {
      const state = loadState();
      process.stdout.write(renderPlaybook(cfg, state, today));
      return;
    }
    case "baseline": {
      for (const channel of ["blog", "news"] as Channel[]) {
        const dir = path.join(process.cwd(), CONTENT_DIR[channel]);
        const ms = fs.readdirSync(dir).filter((f) => /\.mdx?$/.test(f)).map((f) => measurePost(fs.readFileSync(path.join(dir, f), "utf-8")));
        const med = (k: string) => {
          const v = ms.map((m) => Number(m[k])).sort((a, b) => a - b);
          return v[Math.floor(v.length / 2)];
        };
        console.log(`${channel}: ${ms.length} posts, median grade ${med("grade")}, first paragraph ${med("firstParagraphWords")} words, title ${med("titleChars")} characters`);
      }
      return;
    }
    default:
      console.log(fs.readFileSync(__filename, "utf-8").split("*/")[0]);
      console.log(`state dir: ${path.relative(process.cwd(), DATA_DIR)}; channel of /news/x is ${channelOf("/news/x")}`);
  }
}

try {
  main();
} catch (e) {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
}
