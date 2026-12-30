/**
 * Save the posts we've sent to Instagram into src/data/ig-posts.json, which the
 * /ig page reads. Run it after `run.ts publish --live`, then commit the file.
 *
 *   npx tsx scripts/social/save-ig-posts.ts [--since YYYY-MM-DD]   (default: 35 days ago)
 *
 * Reads only the local ledger and post bodies. Makes no Zernio calls, changes no
 * post. From a worktree, point SOCIAL_STATE_DIR at the main checkout's
 * docs/social-queue/v2, because that folder isn't in git.
 */
import fs from "fs";
import path from "path";
import { latestByKey, readLedger } from "./ledger";
import { readJson, ROOT, slotDir, weekDir } from "./paths";
import { addDays } from "./scheduler";
import type { IgPost } from "../../src/lib/social/ig-links";

const OUT = path.join(ROOT, "src", "data", "ig-posts.json");
const i = process.argv.indexOf("--since");
const since = i >= 0 ? process.argv[i + 1] : addDays(new Date().toISOString().slice(0, 10), -35);
if (!/^\d{4}-\d{2}-\d{2}$/.test(since ?? "")) throw new Error("--since needs a date like 2027-01-04");

const monday = (date: string) => addDays(date, -((new Date(`${date}T12:00:00Z`).getUTCDay() + 6) % 7));

const posts: IgPost[] = [];
for (const r of latestByKey(readLedger()).values()) {
  if (r.platform !== "instagram" || r.date < since) continue;
  const week = monday(r.date);
  // A waiting post is public only once its week is approved.
  const approved = r.state === "pending_approval" && fs.existsSync(path.join(weekDir(week), "APPROVED.json"));
  if (r.state !== "published" && r.state !== "scheduled" && !approved) continue;
  const { metadata: m } = readJson<{ metadata: { slotId: string; format: string; sourcePath: string; headline: string; entityKey: string } }>(
    path.join(slotDir(week, r.slotId), "body.instagram.json"),
  );
  posts.push({ slotId: m.slotId, format: m.format, path: m.sourcePath, headline: m.headline, entityKey: m.entityKey });
}
if (!posts.length) throw new Error(`No sent posts since ${since}. Is SOCIAL_STATE_DIR right? ${path.relative(ROOT, OUT)} was not changed.`);
posts.sort((a, b) => a.slotId.localeCompare(b.slotId));
fs.writeFileSync(OUT, JSON.stringify(posts, null, 2) + "\n");
console.log(`${posts.length} posts, ${posts[0].slotId} to ${posts[posts.length - 1].slotId} → ${path.relative(ROOT, OUT)}`);
