import titles from "@/data/source-titles.json";

/**
 * What to call a recipe source on the page: the article's own title when
 * we have it (collected by scripts/fetch-source-titles.ts), else a title
 * made from the URL, with the site it is on.
 */
export interface SourceLabel {
  title: string;
  /** "guitarworld.com". Empty when the URL does not parse. */
  site: string;
}

const TITLES = titles as Record<string, string>;

/** "alex-lifeson-limelight-solo" -> "Alex lifeson limelight solo" */
function fromPath(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  // The last part that reads as words, not an id or a file name.
  const slug = [...parts].reverse().find((p) => /[a-z]{3,}/i.test(p) && !/^\d+$/.test(p));
  if (!slug) return "";
  const words = decodeURIComponent(slug)
    .replace(/\.(html?|php|aspx?)$/i, "")
    .replace(/[-_+]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  // One run-together word ("19810630circus") is not a title.
  if (words.length < 4 || !words.includes(" ")) return "";
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export function sourceLabel(url: string): SourceLabel {
  let site = "";
  let path = "";
  try {
    const u = new URL(url);
    site = u.hostname.replace(/^www\./, "");
    path = u.pathname;
  } catch {
    return { title: url, site: "" };
  }
  const title = TITLES[url] || fromPath(path) || site;
  return { title, site: title === site ? "" : site };
}
