/**
 * Swipe file: the guitar posts that are winning right now, so the copywriter can borrow
 * their SHAPE (never their words) and put our facts in it.
 *
 * Daniel, 2026-12-13: "find and emulate popular guitar posts in this niche, adapting them to
 * our product ... it needs to leverage the highest performing posts." Modeled on the
 * source -> rewrite -> post loop (an RSS feed into an LLM into a scheduler), with two changes:
 *   1. We rank sources by how far they beat their own community's normal (the outlier ratio),
 *      not by raw likes, so a small worship sub can beat r/Guitar.
 *   2. We keep the pattern and drop the text. The gate (D8) blocks copy that reuses a source's
 *      words.
 *
 * Sources:
 *   - Reddit top-of-week JSON for the niche subs below (public, no key). Real engagement numbers.
 *   - docs/social-queue/v2/swipe/inbox.jsonl: posts the routine found by web search (Instagram,
 *     TikTok, YouTube, forums) with their visible counts. One JSON object per line:
 *     {"source":"instagram","url":"…","author":"…","text":"hook or first line","likes":0,
 *      "comments":0,"views":0,"followers":0,"foundAt":"YYYY-MM-DD"}
 *
 *   npx tsx scripts/social/run.ts swipe          (fetch + rank + write swipe/<monday>.json)
 */
import fs from "fs";
import path from "path";
import { STATE_DIR, readJson, writeJson } from "./paths";
import type { Format } from "./types";

export const SWIPE_DIR = path.join(STATE_DIR, "swipe");
export const SWIPE_INBOX = path.join(SWIPE_DIR, "inbox.jsonl");

/** Niche subs, worship and modeler first (our reader), then the broad guitar subs for reach patterns. */
export const SUBREDDITS = ["WorshipGuitar", "Line6Helix", "Helix", "HXStomp", "QuadCortex", "BossKatana", "guitarpedals", "guitarporn", "Guitar", "GuitarAmps"];

export type Pattern =
  | "contrarian"
  | "versus"
  | "list"
  | "before_after"
  | "problem"
  | "settings_share"
  | "gear_reveal"
  | "question"
  | "story";

export interface SwipeEntry {
  id: string;
  source: string; // "reddit:r/Helix", "instagram", …
  url: string;
  text: string; // the hook: a title or first line, as published
  pattern: Pattern;
  engagement: number; // score + 2×comments (reddit) or likes + 3×comments + views/100
  /** How many times its community's normal this post did. 1 = average; 5 = five times. */
  outlier: number;
  foundAt: string;
}

export interface SwipeFile {
  schema: "fk.swipe.v1";
  weekStart: string;
  builtAt: string;
  notes: string[];
  patternCounts: Partial<Record<Pattern, number>>;
  entries: SwipeEntry[];
}

/** How to adapt each winning shape to a Fader & Knob carousel. Shown to the copywriter. */
export const PATTERN_GUIDE: Record<Pattern, { hook: "H1" | "H2" | "either"; how: string }> = {
  contrarian: { hook: "H2", how: "State the belief most players hold, then flatly say it's wrong, using one fact from the sheet. One sentence." },
  versus: { hook: "H2", how: "Put two things the reader confuses side by side (two amps, two songs, two settings) and make one claim about the difference." },
  list: { hook: "H2", how: "Promise a small, exact count that the slides deliver (the count must be a cited fact or the real number of settings slides)." },
  before_after: { hook: "H1", how: "Name the bad 'before' sound the reader has now. The slides are the 'after'." },
  problem: { hook: "H1", how: "Say the problem in the words a player would use when asking for help. Do not give the fix on the cover." },
  settings_share: { hook: "H2", how: "Lead with the song or gear by name and the promise of the settings. Plain and specific beats clever here." },
  gear_reveal: { hook: "H2", how: "Lead with the gear by name, the way a new-gear-day post does, then one fact about how it is set." },
  question: { hook: "H1", how: "Ask the question this reader already asks at rehearsal. The slides answer it." },
  story: { hook: "either", how: "Borrow the plain, first-sentence-is-the-point voice. Skip the story itself; we don't have one." },
};

/** Which shapes fit which of our formats, best first. */
export const FORMAT_PATTERNS: Record<Format, Pattern[]> = {
  knob_card: ["settings_share", "gear_reveal", "versus", "contrarian", "list"],
  sunday_sound: ["problem", "question", "settings_share", "before_after"],
  worship_rig: ["gear_reveal", "settings_share", "versus", "list"],
  fix_it: ["problem", "before_after", "question", "contrarian"],
  new_tone: ["settings_share", "gear_reveal", "contrarian", "question"],
};

export function classify(text: string): Pattern {
  const t = text.trim();
  const l = t.toLowerCase();
  if (/\b(vs\.?|versus)\b/.test(l) || /\bor\b[^?]{0,40}\?$/.test(l)) return "versus";
  if (/^(top )?\d+\s+\w+|\b\d+\s+(things|tips|ways|mistakes|settings|pedals|reasons)\b/.test(l)) return "list";
  if (/\b(before|after|finally|went from|transformation|night and day)\b/.test(l)) return "before_after";
  if (/\b(help|why does|why do|can'?t get|sounds? (thin|muddy|bad|harsh|fizzy|weak)|what am i doing wrong|struggling)\b/.test(l)) return "problem";
  if (/\b(ngd|npd|nad|new (guitar|pedal|amp|board) day|just (got|picked up|finished|built)|my (new )?(board|rig|pedalboard))\b/.test(l)) return "gear_reveal";
  if (/\b(settings|patch|preset|how to get|tone (for|of)|dialed|dial in)\b/.test(l)) return "settings_share";
  if (/\b(isn'?t|aren'?t|is not|are not|never|stop|myth|overrated|underrated|wrong|unpopular opinion|nobody)\b/.test(l)) return "contrarian";
  if (t.endsWith("?")) return "question";
  return "story";
}

function median(xs: number[]): number {
  if (!xs.length) return 0;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

const round = (n: number) => Math.round(n * 100) / 100;

interface RedditChild {
  data: { id: string; title: string; score: number; num_comments: number; permalink: string; over_18?: boolean; stickied?: boolean; created_utc: number };
}

/** Reddit: rank each sub's week against its own median, so the ratio means the same thing everywhere. */
export function rankReddit(sub: string, children: RedditChild[]): SwipeEntry[] {
  const posts = children.map((c) => c.data).filter((d) => !d.over_18 && !d.stickied && d.title);
  const eng = posts.map((d) => d.score + 2 * d.num_comments);
  const med = Math.max(1, median(eng));
  return posts.map((d, i) => ({
    id: `reddit-${d.id}`,
    source: `reddit:r/${sub}`,
    url: `https://www.reddit.com${d.permalink}`,
    text: d.title.trim(),
    pattern: classify(d.title),
    engagement: eng[i],
    outlier: round(eng[i] / med),
    foundAt: new Date(d.created_utc * 1000).toISOString().slice(0, 10),
  }));
}

interface InboxRow {
  source: string;
  url: string;
  author?: string;
  text: string;
  likes?: number;
  comments?: number;
  views?: number;
  followers?: number;
  foundAt?: string;
}

/** Inbox posts: against the account's size when known (3% engagement = 1.0), else against the inbox median. */
export function rankInbox(rows: InboxRow[]): SwipeEntry[] {
  const eng = rows.map((r) => (r.likes ?? 0) + 3 * (r.comments ?? 0) + (r.views ?? 0) / 100);
  const med = Math.max(1, median(eng));
  return rows
    .map((r, i) => ({
      id: `inbox-${Buffer.from(r.url).toString("base64url").slice(-12)}`,
      source: r.source,
      url: r.url,
      text: r.text.trim(),
      pattern: classify(r.text),
      engagement: round(eng[i]),
      outlier: round(r.followers && r.followers > 0 ? eng[i] / (r.followers * 0.03) : eng[i] / med),
      foundAt: r.foundAt ?? "",
    }))
    .filter((e) => e.text);
}

export function readInbox(file = SWIPE_INBOX, sinceDays = 30, today = new Date().toISOString().slice(0, 10)): InboxRow[] {
  if (!fs.existsSync(file)) return [];
  const cutoff = new Date(Date.parse(`${today}T12:00:00Z`) - sinceDays * 86_400_000).toISOString().slice(0, 10);
  return fs
    .readFileSync(file, "utf-8")
    .split("\n")
    .filter(Boolean)
    .flatMap((l) => {
      try {
        return [JSON.parse(l) as InboxRow];
      } catch {
        return [];
      }
    })
    .filter((r) => r.url && r.text && (!r.foundAt || r.foundAt >= cutoff));
}

async function fetchSub(sub: string): Promise<RedditChild[]> {
  const res = await fetch(`https://www.reddit.com/r/${sub}/top.json?t=week&limit=50`, {
    headers: { "User-Agent": "faderandknob-social-research/1.0 (weekly swipe file)" },
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const j = (await res.json()) as { data?: { children?: RedditChild[] } };
  return j.data?.children ?? [];
}

/** Only posts that clearly beat their room are worth copying the shape of. */
export const MIN_OUTLIER = 2;

export async function buildSwipe(weekStart: string, opts: { offline?: boolean; keep?: number } = {}): Promise<SwipeFile> {
  const notes: string[] = [];
  const all: SwipeEntry[] = [];
  if (!opts.offline) {
    for (const sub of SUBREDDITS) {
      try {
        const ranked = rankReddit(sub, await fetchSub(sub));
        all.push(...ranked);
        notes.push(`r/${sub}: ${ranked.length} posts`);
      } catch (e) {
        notes.push(`r/${sub}: not read (${e instanceof Error ? e.message : e})`);
      }
    }
  } else notes.push("Reddit skipped (--offline).");
  const inbox = rankInbox(readInbox());
  notes.push(`inbox: ${inbox.length} posts from web search`);
  all.push(...inbox);
  const seen = new Set<string>();
  const entries = all
    .filter((e) => e.outlier >= MIN_OUTLIER)
    .sort((a, b) => b.outlier - a.outlier)
    .filter((e) => {
      const k = e.text.toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .slice(0, opts.keep ?? 40);
  const patternCounts: Partial<Record<Pattern, number>> = {};
  for (const e of entries) patternCounts[e.pattern] = (patternCounts[e.pattern] ?? 0) + 1;
  const out: SwipeFile = { schema: "fk.swipe.v1", weekStart, builtAt: new Date().toISOString(), notes, patternCounts, entries };
  writeJson(path.join(SWIPE_DIR, `${weekStart}.json`), out);
  return out;
}

/** This week's swipe file, or the newest one from the last 14 days. */
export function loadSwipe(weekStart: string): SwipeFile | null {
  if (!fs.existsSync(SWIPE_DIR)) return null;
  const files = fs
    .readdirSync(SWIPE_DIR)
    .filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f) && f.slice(0, 10) <= weekStart)
    .sort();
  const last = files[files.length - 1];
  if (!last) return null;
  const age = (Date.parse(`${weekStart}T12:00:00Z`) - Date.parse(`${last.slice(0, 10)}T12:00:00Z`)) / 86_400_000;
  if (age > 14) return null;
  try {
    return readJson<SwipeFile>(path.join(SWIPE_DIR, last));
  } catch {
    return null;
  }
}

/** Best entry for this format that no other slot this week has taken. Falls back to any shape. */
export function pickSwipe(file: SwipeFile | null, format: Format, taken: Set<string>): SwipeEntry | null {
  if (!file?.entries.length) return null;
  const free = file.entries.filter((e) => !taken.has(e.id));
  for (const p of FORMAT_PATTERNS[format]) {
    const hit = free.find((e) => e.pattern === p);
    if (hit) return hit;
  }
  return free[0] ?? null;
}

/** The block pasted into copy-request.md. */
export function swipeBlock(e: SwipeEntry | null): string {
  if (!e) return "No swipe pick this week. Write the hook from the fact sheet alone.";
  const g = PATTERN_GUIDE[e.pattern];
  return [
    `A post in our niche that did ${e.outlier}x its community's normal this week (${e.source}):`,
    `  "${e.text}"`,
    `Its shape: ${e.pattern}. ${g.how}`,
    "Borrow the SHAPE only. Do not reuse its words, its gear, its song or its claim; the gate blocks",
    "any five-word run copied from it. Our facts go in the shape. If the shape fights the hook style",
    "you were given, keep the hook style and take only the plainness of the source.",
    `Record it in copy.json as "emulates": {"swipeId": "${e.id}", "pattern": "${e.pattern}"}.`,
  ].join("\n");
}

/** Our own best posts by (saves + shares) per 1k reach, so the copywriter repeats what worked for us too. */
export function ownWinners(ledger: import("./types").LedgerRow[], metrics: import("./types").MetricRow[], n = 3, minReach = 100): { hook: string; format: string; score: number; reach: number }[] {
  const hookByKey = new Map<string, { hook: string; format: string }>();
  for (const r of ledger) if (r.hook) hookByKey.set(r.fkKey, { hook: r.hook, format: r.format });
  return metrics
    .filter((m) => m.fkKey && m.reach >= minReach && hookByKey.has(m.fkKey))
    .map((m) => ({ ...hookByKey.get(m.fkKey!)!, score: round(((m.saves + m.shares) / m.reach) * 1000), reach: m.reach }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n);
}

export function ownWinnersBlock(w: ReturnType<typeof ownWinners>): string {
  if (!w.length) return "Not enough of our own posts have 100+ reach yet.";
  return w.map((x) => `  - "${x.hook}" (${x.format}, ${x.score} saves+shares per 1k reach, ${x.reach} reach)`).join("\n");
}

/** D8: copy must not reuse the source's words. Fails on any shared run of five words. */
export function sharedRun(a: string, b: string, n = 5): string | null {
  const w = (s: string) => s.toLowerCase().replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(Boolean);
  const A = w(a);
  const B = new Set<string>();
  const bw = w(b);
  for (let i = 0; i + n <= bw.length; i++) B.add(bw.slice(i, i + n).join(" "));
  for (let i = 0; i + n <= A.length; i++) {
    const g = A.slice(i, i + n).join(" ");
    if (B.has(g)) return g;
  }
  return null;
}
