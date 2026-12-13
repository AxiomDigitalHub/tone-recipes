/**
 * Picks the news stories for the weekly email.
 *
 * Two ways in:
 * - The draft names slugs (`news` in the draft JSON). They run in that
 *   order, lead first. Unknown slugs are skipped.
 * - No slugs: the newest stories from the last `WINDOW_DAYS` days. The lead
 *   is the newest story that has a maker press photo, so the top of the
 *   email carries a picture when one exists.
 *
 * Reads content/news at call time, the same way the News page does.
 */

import { getAllNewsPosts, getNewsPostBySlug, type NewsCategory, type NewsPost } from "./news";
import { newsPhotoFor } from "./news-photos";
import type { WeeklyNewsItem } from "./email-weekly";

const WINDOW_DAYS = 8;
const MAX_ITEMS = 4;

/** Singular, sentence case. NEWS_CATEGORIES is plural and title case. */
const LABELS: Record<NewsCategory, string> = {
  "firmware-update": "Firmware update",
  "new-gear": "New gear",
  industry: "Industry",
  tips: "Tip",
};

function toItem(post: NewsPost): WeeklyNewsItem {
  const stored = newsPhotoFor(post.slug);
  const image =
    post.image_url && post.image_credit
      ? { src: post.image_url, credit: post.image_credit, fit: "cover" as const }
      : stored
        ? { src: stored.src, credit: stored.credit, fit: stored.fit }
        : undefined;
  return {
    headline: post.headline,
    excerpt: post.excerpt,
    url: `/news/${post.slug}`,
    category: LABELS[post.category] ?? "News",
    date: post.date,
    image,
  };
}

export function newsForIssue(now: Date, slugs?: string[]): WeeklyNewsItem[] {
  if (slugs) {
    return slugs
      .map((s) => getNewsPostBySlug(s))
      .filter((p): p is NonNullable<typeof p> => p !== null)
      .slice(0, MAX_ITEMS)
      .map(toItem);
  }

  const cutoff = now.getTime() - WINDOW_DAYS * 86_400_000;
  const recent = getAllNewsPosts()
    .filter((p) => {
      const t = new Date(p.date).getTime();
      return !Number.isNaN(t) && t >= cutoff && t <= now.getTime();
    })
    .map(toItem);

  const leadAt = recent.findIndex((n) => n.image);
  if (leadAt > 0) recent.unshift(...recent.splice(leadAt, 1));
  return recent.slice(0, MAX_ITEMS);
}
