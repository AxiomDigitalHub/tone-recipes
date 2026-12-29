import fs from "fs";
import path from "path";
import matter from "gray-matter";

/* -------------------------------------------------------------------------- */
/*  Blogger news takes. Spec: docs/SYNDICATION.md.                            */
/*                                                                            */
/*  A take is a short post of our own about one News story: what it is, who  */
/*  it's for, and how to get close on a Helix today. It is never a copy of    */
/*  the News story. Each take is a reviewed file in                           */
/*  content/syndication/blogger/<news-slug>.md, so nothing goes out that a    */
/*  person (or the ten-pass edit) hasn't seen. The cron only posts a News     */
/*  story to Blogger when its take file exists and passes lintTake().         */
/* -------------------------------------------------------------------------- */

export const TAKES_DIR = path.join(process.cwd(), "content", "syndication", "blogger");

export interface NewsTake {
  /** Slug of the News story this take is about (content/news/<slug>.md). */
  newsSlug: string;
  /** Headline for the Blogger post. */
  title: string;
  /** Site path of the one recipe or guide the take points to. */
  relatedPath: string;
  /** Link text for that page. */
  relatedTitle: string;
  /** The take itself, as plain paragraphs separated by blank lines. */
  body: string;
}

export const TAKE_MIN_WORDS = 60;
export const TAKE_MAX_WORDS = 300;

const RELATED_PREFIXES = ["/recipe/", "/blog/", "/learn/", "/guides/"];

/** Parse one take file's raw text. Throws on a missing field. */
export function parseTake(raw: string, fileSlug: string): NewsTake {
  const { data, content } = matter(raw);
  const take: NewsTake = {
    newsSlug: String(data.news_slug ?? fileSlug).trim(),
    title: String(data.title ?? "").trim(),
    relatedPath: String(data.related_path ?? "").trim(),
    relatedTitle: String(data.related_title ?? "").trim(),
    body: content.trim(),
  };
  for (const [k, v] of Object.entries({ title: take.title, related_path: take.relatedPath, related_title: take.relatedTitle })) {
    if (!v) throw new Error(`take ${fileSlug}: missing ${k}`);
  }
  if (take.newsSlug !== fileSlug) {
    throw new Error(`take ${fileSlug}: news_slug "${take.newsSlug}" doesn't match the file name`);
  }
  return take;
}

export function wordCount(s: string): number {
  return s.split(/\s+/).filter(Boolean).length;
}

/**
 * The site's writing rules that a take can break on its own. Returns the
 * problems found; an empty list means it can go out. These back up the
 * ten-pass edit, they don't replace it.
 */
export function lintTake(t: NewsTake): string[] {
  const problems: string[] = [];
  const text = `${t.title}\n${t.relatedTitle}\n${t.body}`;
  const words = wordCount(t.body);
  if (words < TAKE_MIN_WORDS) problems.push(`body is ${words} words; at least ${TAKE_MIN_WORDS}`);
  if (words > TAKE_MAX_WORDS) problems.push(`body is ${words} words; at most ${TAKE_MAX_WORDS}`);
  if (/[\u2014\u2013]/.test(text)) problems.push("has an em or en dash");
  if (/[[\]]/.test(text)) problems.push("has a [bracket] note left in");
  if (/\b(written|made|generated|created|drafted)\s+(by|with)\s+(ai|an ai|a\.i\.|claude|chatgpt|a bot)\b/i.test(text)) {
    problems.push("mentions who or what wrote it");
  }
  if (/https?:\/\//i.test(t.body)) problems.push("has a link in the body; links are added by the template");
  if (!RELATED_PREFIXES.some((p) => t.relatedPath.startsWith(p))) {
    problems.push(`related_path must start with one of ${RELATED_PREFIXES.join(", ")}`);
  }
  return problems;
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Light inline Markdown: **bold** only. Everything else stays text. */
function inline(s: string): string {
  return escapeHtml(s).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

/**
 * The Blogger post: the take, then one link to the full News story and one
 * to the related page. Both links point home.
 */
export function buildTakeHtml(t: NewsTake, origin: string, newsHeadline: string, imageUrl?: string): string {
  const newsUrl = `${origin}/news/${t.newsSlug}`;
  const relatedUrl = `${origin}${t.relatedPath}`;
  const paras = t.body
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s*\n\s*/g, " ").trim())
    .filter(Boolean)
    .map((p) => `<p>${inline(p)}</p>`);
  return [
    imageUrl ? `<p><a href="${newsUrl}"><img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(newsHeadline)}"></a></p>` : "",
    ...paras,
    `<p><strong>The full story:</strong> <a href="${newsUrl}">${escapeHtml(newsHeadline)}</a></p>`,
    `<p><strong>Related on Fader &amp; Knob:</strong> <a href="${relatedUrl}">${escapeHtml(t.relatedTitle)}</a></p>`,
  ]
    .filter(Boolean)
    .join("\n");
}

/** Every take file on disk, parsed. A file that won't parse is reported, not thrown. */
export function loadTakes(dir = TAKES_DIR): { takes: NewsTake[]; errors: { file: string; error: string }[] } {
  const takes: NewsTake[] = [];
  const errors: { file: string; error: string }[] = [];
  if (!fs.existsSync(dir)) return { takes, errors };
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !f.startsWith("_"))) {
    try {
      takes.push(parseTake(fs.readFileSync(path.join(dir, file), "utf-8"), file.replace(/\.md$/, "")));
    } catch (e) {
      errors.push({ file, error: (e as Error).message });
    }
  }
  return { takes, errors };
}
