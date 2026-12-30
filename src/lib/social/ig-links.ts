/**
 * Links for the /ig page (the link in our Instagram profile).
 *
 * Two sources, merged by slotId:
 *   1. src/data/ig-posts.json, saved from the social ledger and committed
 *      (`npx tsx scripts/social/save-ig-posts.ts`). Always there.
 *   2. Zernio, when the server has ZERNIO_API_KEY and Zernio answers. Adds
 *      posts made since the file was last saved.
 *
 * So a missing key or a Zernio outage can only make the page a little old,
 * never empty.
 */
import saved from "@/data/ig-posts.json";
import { getPostBySlug } from "@/lib/blog";
import { getArtistBySlug, getRecipeBySlug, getSongBySlug } from "@/lib/data";
import { recipeBand } from "@/lib/recipe-seo";

/** Slot dates are local to the posting schedule (scripts/social/config.json). */
export const POST_TIMEZONE = "America/Los_Angeles";
const MAX_LIVE = 14;
const MAX_UPCOMING = 14;

export interface IgPost {
  /** "2027-01-04-knob_card": the first ten characters are the post date. */
  slotId: string;
  format: string;
  /** Page the post sends people to. */
  path: string;
  headline: string;
  /** Set on posts that compare two recipes: "pair:<slug>+<slug>". */
  entityKey?: string;
}

export interface IgLink {
  path: string;
  slotId: string;
  title: string;
  kicker: string;
}

const KICKER: Record<string, string> = {
  sunday_sound: "Sunday sound",
  knob_card: "Knob card",
  worship_rig: "Worship rig",
  fix_it: "Fix-it",
  new_tone: "Song settings",
  this_or_that: "This or that",
};

export const SAVED_POSTS: IgPost[] = saved;

export function todayInPostTimezone(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: POST_TIMEZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

/** True when the page behind a link is on the site, so a tile can't lead to a 404. */
export function pageExists(path: string): boolean {
  const m = path.match(/^\/(recipe|blog)\/([a-z0-9-]+)$/);
  if (!m) return false;
  return m[1] === "recipe" ? !!getRecipeBySlug(m[2]) : !!getPostBySlug(m[2]);
}

function songTitle(recipeSlug: string): string | null {
  const song = getSongBySlug(getRecipeBySlug(recipeSlug)?.song_slug ?? "");
  if (!song) return null;
  const band = recipeBand(song, getArtistBySlug(song.artist_slug));
  return band ? `"${song.title}" by ${band}` : `"${song.title}"`;
}

/** One post is one link, except a post that compares two songs, which needs both. */
export function linksForPost(p: IgPost): IgLink[] {
  const kicker = KICKER[p.format] ?? "Settings";
  const pair = p.entityKey?.match(/^pair:([a-z0-9-]+)\+([a-z0-9-]+)$/);
  const links = pair
    ? [pair[1], pair[2]].map((slug, i) => ({
        path: `/recipe/${slug}`,
        slotId: p.slotId,
        title: `${"AB"[i]}: ${songTitle(slug) ?? p.headline}`,
        kicker: p.headline,
      }))
    : [{ path: p.path, slotId: p.slotId, title: p.headline, kicker }];
  return links.filter((l) => pageExists(l.path));
}

/** Zernio's /posts response → our posts. Skips other brands (no slotId) and anything not approved to go out. */
export function parseZernioPosts(data: unknown): IgPost[] {
  const rows = Array.isArray(data) ? data : ((data as { posts?: unknown } | null)?.posts ?? []);
  if (!Array.isArray(rows)) return [];
  const out: IgPost[] = [];
  for (const row of rows as { status?: string; metadata?: Record<string, unknown> | null }[]) {
    const m = row?.metadata ?? {};
    if (row?.status !== "published" && row?.status !== "scheduled") continue;
    if (typeof m.slotId !== "string" || !/^\d{4}-\d{2}-\d{2}-/.test(m.slotId)) continue;
    if (typeof m.sourcePath !== "string" || typeof m.headline !== "string") continue;
    out.push({
      slotId: m.slotId,
      format: String(m.format ?? ""),
      path: m.sourcePath,
      headline: m.headline,
      ...(typeof m.entityKey === "string" ? { entityKey: m.entityKey } : {}),
    });
  }
  return out;
}

function toLinks(posts: IgPost[], max: number): IgLink[] {
  const seen = new Set<string>();
  const out: IgLink[] = [];
  for (const p of posts.slice(0, max)) {
    for (const l of linksForPost(p)) {
      if (seen.has(l.path)) continue;
      seen.add(l.path);
      out.push(l);
    }
  }
  return out;
}

/** Posts already out, newest first, then the ones still to come, soonest first. */
export function buildIgLinks(savedPosts: IgPost[], zernioPosts: IgPost[], today: string): { live: IgLink[]; upcoming: IgLink[] } {
  const bySlot = new Map<string, IgPost>();
  for (const p of [...savedPosts, ...zernioPosts]) bySlot.set(p.slotId, p);
  const posts = [...bySlot.values()].sort((a, b) => a.slotId.localeCompare(b.slotId));
  return {
    live: toLinks(posts.filter((p) => p.slotId.slice(0, 10) <= today).reverse(), MAX_LIVE),
    upcoming: toLinks(posts.filter((p) => p.slotId.slice(0, 10) > today), MAX_UPCOMING),
  };
}

/** Posts from Zernio for the last 30 days and everything ahead. Empty on any failure. */
export async function fetchZernioPosts(today: string): Promise<IgPost[]> {
  const key = process.env.ZERNIO_API_KEY;
  if (!key) return [];
  const from = new Date(Date.parse(`${today}T12:00:00Z`) - 30 * 86_400_000).toISOString().slice(0, 10);
  try {
    const res = await fetch(`https://zernio.com/api/v1/posts?fromDate=${from}&limit=100`, {
      headers: { Authorization: `Bearer ${key}` },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.warn(`[ig] Zernio answered ${res.status}; using saved posts`);
      return [];
    }
    return parseZernioPosts(await res.json());
  } catch (e) {
    console.warn(`[ig] Zernio did not answer (${e instanceof Error ? e.name : "error"}); using saved posts`);
    return [];
  }
}
