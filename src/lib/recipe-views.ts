/**
 * First-party recipe view counting: shared helpers for
 * POST /api/recipe-views and the admin "Most viewed tones" list.
 */

/**
 * User agents we never count. Most crawlers don't run the page's JavaScript
 * and so never call the endpoint at all; this catches the ones that do
 * (Googlebot renders pages, headless browsers, link-preview fetchers,
 * uptime checks).
 */
const BOT_UA =
  /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|pingdom|uptime|monitor|preview|facebookexternalhit|whatsapp|curl|wget|python|node-fetch|axios|go-http|okhttp|scrapy|phantom|puppeteer|playwright|gptbot|claude|perplexity|bytespider|ahrefs|semrush/i;

export function isBotUserAgent(ua: string | null | undefined): boolean {
  // No user agent at all is never a real browser.
  if (!ua || ua.trim().length < 10) return true;
  return BOT_UA.test(ua);
}

export interface RecipeViewRow {
  recipe_slug: string;
  views: number;
}

/** Sum daily rows into a per-recipe total, most viewed first. */
export function rankRecipeViews(
  rows: RecipeViewRow[],
  limit: number,
): { slug: string; count: number }[] {
  const bySlug: Record<string, number> = {};
  for (const r of rows) {
    bySlug[r.recipe_slug] = (bySlug[r.recipe_slug] ?? 0) + (r.views ?? 0);
  }
  return Object.entries(bySlug)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([slug, count]) => ({ slug, count }));
}
