/**
 * Jargon check: which insider terms does a post use, and does its writer
 * owe the reader an explanation?
 *
 * The codex (content/jargon-codex.json) lists the terms guitar forums use,
 * what they mean, and how inside-baseball each one is (tier 1 to 3). It also
 * holds a rule per writer. Writers differ on purpose: the younger ones
 * remember their reader may not know what "sag" is and unpack it in a
 * clause; the older ones talk shop in the vocabulary they grew up with and
 * only stop for terms from outside their world.
 *
 * A term counts as unpacked when its FIRST use in the body is followed
 * closely by a parenthesis, a defining phrase ("which means", "that is",
 * "the ... that"), or sits inside a link to a page that explains it.
 * This is a heuristic. It flags; a person or the writing routine decides.
 *
 * Run:
 *   npx tsx scripts/audit-jargon.ts                       every post, summary
 *   npx tsx scripts/audit-jargon.ts content/blog/x.mdx    one post, detail
 *   npx tsx scripts/audit-jargon.ts --writer=dev-okonkwo  one writer's posts
 *   npx tsx scripts/audit-jargon.ts --doc                 rewrite docs/JARGON_CODEX.md
 */

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export interface JargonTerm {
  term: string;
  aliases?: string[];
  meaning: string;
  /** A clause a writer can drop in on first use. */
  unpack: string;
  category: string;
  /** 1 = most players know it, 2 = hobbyist, 3 = insider or forum-native. */
  tier: 1 | 2 | 3;
  era: "classic" | "modern" | "both";
  /** Which research set it came from: amps, pedals, digital, worship, live, metal. */
  domain: string;
  communities?: string[];
  usage?: string;
  contested?: boolean;
  /** The word means different things to different groups. Say which. */
  watchOut?: string;
  /** Also an ordinary English word. Documented, never flagged by the check. */
  ambiguous?: boolean;
  /** No thread was read for this entry; the meaning is general knowledge. */
  unsourced?: boolean;
  sources?: string[];
}

/** What a sound engineer would write, and what a player says instead. */
export interface PlayerSpeak {
  engineer: string;
  player: string;
  note: string;
}

export interface WriterRule {
  name: string;
  birthYear: number;
  /** Terms at this tier or above get unpacked on first use. 4 = never required. */
  unpackFromTier: 2 | 3 | 4;
  /** Domains where this writer is at home and may use tier 2 terms bare. */
  homeDomains: string[];
  /** Eras whose terms this writer always unpacks, whatever the tier (2+). */
  foreignEras: ("classic" | "modern")[];
  /** How this writer explains a term, in their own manner. */
  unpackStyle: string;
  note: string;
}

export interface Codex {
  writers: Record<string, WriterRule>;
  playerSpeak: PlayerSpeak[];
  terms: JargonTerm[];
}

const ROOT = process.cwd();
const CODEX_PATH = path.join(ROOT, "content", "jargon-codex.json");
const BLOG_DIR = path.join(ROOT, "content", "blog");
const DOC_PATH = path.join(ROOT, "docs", "JARGON_CODEX.md");

export function loadCodex(file = CODEX_PATH): Codex {
  return JSON.parse(fs.readFileSync(file, "utf8")) as Codex;
}

/** Must this writer unpack this term on first use? */
export function mustUnpack(term: JargonTerm, rule: WriterRule): boolean {
  if (term.tier < 2 || term.ambiguous) return false;
  if (term.era !== "both" && rule.foreignEras.includes(term.era)) return true;
  if (term.tier === 2 && rule.homeDomains.includes(term.domain)) return false;
  return term.tier >= rule.unpackFromTier;
}

/** Body text with code, components, tables, headings and front matter removed. */
export function prose(body: string): string {
  return body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[A-Z][\s\S]*?\/>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/^\|.*$/gm, " ")
    .replace(/^#{1,6} .*$/gm, " ")
    .replace(/`[^`]*`/g, " ");
}

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Alias phrases that are also ordinary English. Matching them cries wolf. */
const LOOSE_ALIASES = new Set([
  "in front", "front end", "the house", "always on", "back off", "roll back", "roll off", "rolls off",
  "output level", "on 10", "break up", "on the edge", "dry signal", "wet signal", "bridge lift",
  "signal path", "eq after", "scale", "stack", "snap", "a2", "load in", "model names", "control changes", "spl", "master", "trs", "amp model", "cab model", "gain stage", "gain stages", "low end", "high end",
]);

/**
 * The forms of a term worth matching. The term itself always counts. An
 * alias counts when it is a phrase, or a one-word variant of the term
 * ("saggy" for "sag"). A one-word alias that is a different word ("level"
 * for "mix knob") is a description, not jargon, and is left out.
 */
export function matchForms(t: JargonTerm): string[] {
  const stem = t.term.toLowerCase().slice(0, 4);
  const aliases = (t.aliases ?? []).filter((a) => {
    const low = a.trim().toLowerCase();
    if (low.length < 2 || LOOSE_ALIASES.has(low)) return false;
    if (/^[A-Z0-9/&-]{2,6}$/.test(a.trim())) return true; // abbreviation
    return /[\s-]/.test(low) ? true : low.startsWith(stem);
  });
  return [t.term, ...aliases];
}

function termRegex(t: JargonTerm): RegExp {
  const forms = matchForms(t)
    .sort((a, b) => b.length - a.length)
    .map((f) => escapeRe(f).replace(/\\?[- ]/g, "[- ]"));
  // Short all-caps abbreviations (DI, IR, TS) only match in capitals.
  const caseSensitive = /^[A-Z0-9/]{2,4}$/.test(t.term);
  return new RegExp(`(?<![\\w/-])(?:${forms.join("|")})(?:s|es)?(?![\\w-])`, caseSensitive ? "" : "i");
}

const DEFINING = [
  /^[^.!?]{0,40}\(/, // a parenthesis right after the term
  /^\s*,?\s*(?:which|that)\s+(?:is|means|just means)\b/i,
  /^\s*,\s*(?:or|meaning|i\.e\.|the|a|an|short for|where|when)\b/i,
  /^\s*(?:is|are|means|refers to|is short for|stands for|is when|is what|is the|is a)\b/i,
  /^\s*:/,
  /^\s*\]\(/, // the term is link text
];

/** Was the term explained where it first appears? */
export function isUnpacked(text: string, index: number, length: number): boolean {
  const after = text.slice(index + length, index + length + 160);
  if (DEFINING.some((re) => re.test(after))) return true;
  // "(the spongy give when you dig in, called sag)" style: term closes a parenthesis.
  const before = text.slice(Math.max(0, index - 120), index);
  if (/\([^)]*$/.test(before) && /^[^(]*\)/.test(after)) return true;
  if (/(?:called|known as|what players call|what forums call|so-called)\s+["“']?$/i.test(before)) return true;
  if (/\[[^\]]*$/.test(before) && /^[^\]]*\]\(/.test(after)) return true;
  return false;
}

export interface Flag {
  term: string;
  tier: number;
  domain: string;
  unpack: string;
  context: string;
}

export interface PostResult {
  file: string;
  author: string;
  known: boolean;
  used: number;
  flags: Flag[];
  /** Figures in ms, Hz, kHz or dB per 1,000 words of running prose. */
  engineerSpeak: number;
}

/** Players say "dotted eighth", not "381 ms". Count the unit figures in prose. */
export function engineerSpeak(text: string): number {
  const words = text.split(/\s+/).filter(Boolean).length;
  const hits = text.match(/\d\s?(?:ms|milliseconds|k?Hz|dB(?:FS|u)?)\b/g)?.length ?? 0;
  return words ? Math.round((hits / words) * 10000) / 10 : 0;
}

export function checkPost(file: string, codex: Codex): PostResult {
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const author = String(data.author_slug ?? "");
  const rule = codex.writers[author];
  const text = prose(content);
  const flags: Flag[] = [];
  let used = 0;
  for (const t of codex.terms) {
    const m = termRegex(t).exec(text);
    if (!m) continue;
    used++;
    if (!rule || !mustUnpack(t, rule)) continue;
    if (isUnpacked(text, m.index, m[0].length)) continue;
    const start = Math.max(0, m.index - 50);
    flags.push({
      term: t.term,
      tier: t.tier,
      domain: t.domain,
      unpack: t.unpack,
      context: text.slice(start, m.index + m[0].length + 50).replace(/\s+/g, " ").trim(),
    });
  }
  return { file: path.basename(file), author, known: Boolean(rule), used, flags, engineerSpeak: engineerSpeak(text) };
}

function writeDoc(codex: Codex): void {
  const lines: string[] = [
    "# Jargon codex",
    "",
    "Generated from `content/jargon-codex.json` by `npx tsx scripts/audit-jargon.ts --doc`. Edit the JSON, not this file.",
    "",
    "Tier 1: most players know it. Tier 2: hobbyist term a newer player may not know. Tier 3: insider or forum-native.",
    "",
    "## Who unpacks what",
    "",
    "| Writer | Born | Unpacks from | At home in | Always unpacks | How |",
    "|---|---|---|---|---|---|",
  ];
  for (const [, w] of Object.entries(codex.writers).sort((a, b) => (a[1].birthYear || 9999) - (b[1].birthYear || 9999))) {
    lines.push(
      `| ${w.name} | ${w.birthYear || ""} | ${w.unpackFromTier === 4 ? "never required" : `tier ${w.unpackFromTier}`} | ${w.homeDomains.join(", ") || "none"} | ${w.foreignEras.map((e) => `${e}-era terms`).join(", ") || "nothing extra"} | ${w.unpackStyle} |`,
    );
  }
  lines.push("", "## Say it like a player", "", "Players do not talk in milliseconds. Prose uses the right-hand column; the figures go in the settings table.", "", "| A sound engineer writes | A player says | Note |", "|---|---|---|");
  for (const p of codex.playerSpeak) lines.push(`| ${p.engineer} | ${p.player} | ${p.note} |`);
  const watch = codex.terms.filter((t) => t.watchOut);
  lines.push("", "## Words that change meaning by crowd", "", "Whoever writes these says which meaning they intend, whatever their age.", "", "| Term | Watch out |", "|---|---|");
  for (const t of watch) lines.push(`| ${t.term} | ${t.watchOut} |`);
  const domains = [...new Set(codex.terms.map((t) => t.domain))].sort();
  for (const d of domains) {
    lines.push("", `## ${d[0].toUpperCase()}${d.slice(1)}`, "", "| Term | Tier | Era | Means | Drop-in clause |", "|---|---|---|---|---|");
    for (const t of codex.terms.filter((x) => x.domain === d).sort((a, b) => a.term.localeCompare(b.term))) {
      const cell = (s: string) => s.replace(/\|/g, "/").replace(/\s+/g, " ");
      lines.push(
        `| ${cell(t.term)}${t.aliases?.length ? ` (${cell(t.aliases.join(", "))})` : ""} | ${t.tier} | ${t.era} | ${cell(t.meaning)}${t.contested ? " Players disagree on this one." : ""} | ${cell(t.unpack)} |`,
      );
    }
  }
  fs.writeFileSync(DOC_PATH, lines.join("\n") + "\n");
  console.log(`Wrote ${path.relative(ROOT, DOC_PATH)} (${codex.terms.length} terms)`);
}

function main(): void {
  const args = process.argv.slice(2);
  const codex = loadCodex();
  if (args.includes("--doc")) return writeDoc(codex);

  const writer = args.find((a) => a.startsWith("--writer="))?.slice(9);
  const files = args.filter((a) => !a.startsWith("--"));
  const targets = files.length
    ? files
    : fs
        .readdirSync(BLOG_DIR)
        .filter((f) => f.endsWith(".mdx"))
        .map((f) => path.join(BLOG_DIR, f));

  const results = targets.map((f) => checkPost(f, codex)).filter((r) => !writer || r.author === writer);

  if (files.length) {
    for (const r of results) {
      const rule = codex.writers[r.author];
      console.log(`\n${r.file} — ${rule ? rule.name : `${r.author || "no author"} (no rule, nothing required)`}`);
      console.log(`  ${r.used} codex terms used, ${r.flags.length} to unpack, ${r.engineerSpeak} ms/Hz/dB figures per 1,000 words of prose`);
      for (const f of r.flags) {
        console.log(`  - "${f.term}" (tier ${f.tier}, ${f.domain}): add "${f.unpack}"`);
        console.log(`      …${f.context}…`);
      }
    }
    return;
  }

  const byWriter = new Map<string, { posts: number; flags: number; terms: Map<string, number> }>();
  for (const r of results) {
    const w = byWriter.get(r.author) ?? { posts: 0, flags: 0, terms: new Map() };
    w.posts++;
    w.flags += r.flags.length;
    for (const f of r.flags) w.terms.set(f.term, (w.terms.get(f.term) ?? 0) + 1);
    byWriter.set(r.author, w);
  }
  console.log("Writer                 posts  flags  per post  most often left bare");
  for (const [slug, w] of [...byWriter].sort((a, b) => b[1].flags - a[1].flags)) {
    const top = [...w.terms].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([t, n]) => `${t} (${n})`).join(", ");
    console.log(
      `${(slug || "(none)").padEnd(22)} ${String(w.posts).padStart(5)}  ${String(w.flags).padStart(5)}  ${(w.flags / w.posts).toFixed(1).padStart(8)}  ${top}`,
    );
  }
}

if (process.argv[1]?.endsWith("audit-jargon.ts")) main();
