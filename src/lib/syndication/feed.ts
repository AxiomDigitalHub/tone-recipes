import type { SyndicationPost } from "./content";

/* -------------------------------------------------------------------------- */
/*  RSS 2.0 reader for sister sites (Diagram Wiring today).                   */
/*                                                                            */
/*  The syndication cron runs on the F&K droplet. A sister site joins by      */
/*  publishing an RSS feed; the cron reads it and treats each item like a     */
/*  blog post. No code from the sister site's repo is needed here.            */
/*  Pure string work so it unit-tests offline.                                */
/* -------------------------------------------------------------------------- */

function decodeEntities(s: string): string {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(Number.parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

/** Text of the first <tag>…</tag> inside `xml`, CDATA unwrapped, entities decoded. */
function tagText(xml: string, tag: string): string | undefined {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, "i");
  const m = re.exec(xml);
  if (!m) return undefined;
  const raw = m[1].trim();
  const cdata = /^<!\[CDATA\[([\s\S]*?)\]\]>$/.exec(raw);
  return (cdata ? cdata[1] : decodeEntities(raw)).trim();
}

function allTagText(xml: string, tag: string): string[] {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, "gi");
  const out: string[] = [];
  for (let m = re.exec(xml); m; m = re.exec(xml)) {
    const raw = m[1].trim();
    const cdata = /^<!\[CDATA\[([\s\S]*?)\]\]>$/.exec(raw);
    out.push((cdata ? cdata[1] : decodeEntities(raw)).trim());
  }
  return out;
}

function attr(xml: string, tag: string, name: string): string | undefined {
  const re = new RegExp(`<${tag}\\s[^>]*\\b${name}="([^"]+)"`, "i");
  const v = re.exec(xml)?.[1];
  return v ? decodeEntities(v) : undefined;
}

const stripHtml = (s: string) => s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

/**
 * Parse an RSS 2.0 feed into posts. Only items whose link sits on `origin`
 * are kept, so a feed can't point the cron at somebody else's pages.
 * The slug is the link's path without slashes at either end
 * (https://diagramwiring.com/learn/treble-bleed → "learn/treble-bleed").
 */
export function parseRssFeed(xml: string, origin: string): SyndicationPost[] {
  const host = new URL(origin).host.replace(/^www\./, "");
  const channelAuthor = tagText(xml.split(/<item[\s>]/i)[0] ?? "", "title") ?? host;
  const items = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ?? [];
  const out: SyndicationPost[] = [];
  for (const item of items) {
    const link = tagText(item, "link") ?? tagText(item, "guid");
    const title = tagText(item, "title");
    if (!link || !title) continue;
    let url: URL;
    try {
      url = new URL(link);
    } catch {
      continue;
    }
    if (url.protocol !== "https:" || url.host.replace(/^www\./, "") !== host) continue;
    const slug = url.pathname.replace(/^\/+|\/+$/g, "");
    if (!slug) continue;
    const pub = tagText(item, "pubDate") ?? tagText(item, "dc:date");
    const date = pub && !Number.isNaN(Date.parse(pub)) ? new Date(pub).toISOString() : "";
    const image =
      attr(item, "media:content", "url") ??
      attr(item, "media:thumbnail", "url") ??
      (/image\//i.test(attr(item, "enclosure", "type") ?? "") ? attr(item, "enclosure", "url") : undefined);
    out.push({
      slug,
      title: stripHtml(title),
      description: stripHtml(tagText(item, "description") ?? ""),
      author: tagText(item, "dc:creator") ?? tagText(item, "author") ?? channelAuthor,
      date,
      tags: allTagText(item, "category").map(stripHtml).filter(Boolean),
      imageUrl: image?.startsWith("https://") ? image : undefined,
      canonicalUrl: `${url.origin}${url.pathname}`,
    });
  }
  return out;
}
