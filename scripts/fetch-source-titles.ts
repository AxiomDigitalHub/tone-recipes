/**
 * Fetch the page title for every recipe source URL and store it in
 * src/data/source-titles.json, so the Sources list on a recipe page shows
 * the article title and not just the domain.
 *
 *   npx tsx scripts/fetch-source-titles.ts          # only URLs not on file
 *   npx tsx scripts/fetch-source-titles.ts --all    # refetch everything
 *
 * A URL whose page cannot be read (blocked, gone, no title) is stored as ""
 * so it is not retried on every run; the page then falls back to a title
 * made from the URL. Titles are third-party text: stored and shown as plain
 * text only.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { toneRecipes } from "../src/lib/data";

const OUT = resolve(__dirname, "../src/data/source-titles.json");
const ALL = process.argv.includes("--all");
const CONCURRENCY = 12;
const TIMEOUT_MS = 12000;
const MAX_BYTES = 300_000;

const JUNK = /just a moment|access denied|attention required|are you a robot|page not found|not found|forbidden|error \d{3}|^\d{3}\b|captcha|security check|request blocked|robot check|enable javascript|site maintenance|moved permanently|bot verification|verify you are human|unavailable|\berror\b|^index of|^home$/i;

function decode(s: string): string {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ")
    .replace(/&ndash;|&mdash;/g, "-").replace(/&rsquo;|&lsquo;/g, "'").replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, "-");
}

/** Drop a trailing or leading site name ("... | Guitar World"). */
function clean(raw: string, host: string): string {
  let t = decode(raw).replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
  // The registrable name: "wikipedia" for en.wikipedia.org, "guitarworld" for www.guitarworld.com.
  const labels = host.split(".");
  const site = (labels.length > 2 && labels[labels.length - 2].length <= 3 ? labels[labels.length - 3] : labels[labels.length - 2] ?? labels[0]).toLowerCase();
  const squash = (x: string) => x.toLowerCase().replace(/[^a-z0-9]/g, "");
  const parts = t.split(/\s+[|\-:·»]\s+/);
  if (parts.length > 1) {
    const kept = parts.filter((p) => {
      const q = squash(p);
      return !(q && (site.includes(q) || q.includes(site)) && q.length <= site.length + 12);
    });
    if (kept.length > 0 && kept.length < parts.length) {
      // Rejoin what is left with the separators that stood between them.
      t = kept.join(", ");
    }
  }
  return t.length > 140 ? t.slice(0, 137).trimEnd() + "..." : t;
}

async function titleFor(url: string): Promise<string> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      redirect: "follow",
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; source-title-fetcher/1.0)",
        Accept: "text/html,application/xhtml+xml",
        "Accept-Language": "en",
      },
    });
    if (!res.ok || !/html/i.test(res.headers.get("content-type") ?? "")) return "";
    const reader = res.body?.getReader();
    if (!reader) return "";
    const dec = new TextDecoder();
    let html = "";
    while (html.length < MAX_BYTES) {
      const { done, value } = await reader.read();
      if (done) break;
      html += dec.decode(value, { stream: true });
      if (/<\/head>/i.test(html)) break;
    }
    ctrl.abort();
    const og =
      /<meta[^>]+property=["']og:title["'][^>]*content=["']([^"']+)["']/i.exec(html)?.[1] ??
      /<meta[^>]+content=["']([^"']+)["'][^>]*property=["']og:title["']/i.exec(html)?.[1];
    const tag = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1];
    const host = new URL(url).hostname;
    const t = clean(og || tag || "", host);
    return !t || t.length < 4 || JUNK.test(t) ? "" : t;
  } catch {
    return "";
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const urls = [...new Set(toneRecipes.flatMap((r) => r.sources ?? []))].filter((u) => /^https?:\/\//.test(u)).sort();
  const known: Record<string, string> = !ALL && existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : {};
  const todo = urls.filter((u) => !(u in known));
  console.log(`${urls.length} source URLs, ${todo.length} to fetch`);
  let i = 0;
  let got = 0;
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (i < todo.length) {
        const url = todo[i++];
        const t = await titleFor(url);
        known[url] = t;
        if (t) got++;
        if (i % 100 === 0) console.log(`  ${i}/${todo.length}, ${got} titles`);
      }
    }),
  );
  // Keep only URLs still in use, in a stable order.
  const out: Record<string, string> = {};
  for (const u of urls) out[u] = known[u] ?? "";
  writeFileSync(OUT, JSON.stringify(out, null, 1) + "\n");
  const have = Object.values(out).filter(Boolean).length;
  console.log(`wrote ${OUT}: ${have} of ${urls.length} with a title`);
}

main();
