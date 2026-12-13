import fs from "node:fs";
import path from "node:path";
import { renderWeeklyEmail } from "@/lib/email-weekly";
import { NEWSLETTER_DIR, type SetlistDraft } from "@/lib/newsletter-draft";
import { newsForIssue } from "@/lib/newsletter-news";

/**
 * GET /dev/email/raw: the weekly email exactly as it would be sent, built
 * from the newest draft in content/newsletters. Sends nothing.
 *
 *   ?file=sunday-setlist-2026-11-24.json   pick a draft
 *   ?news=0                                render without the news section
 */
export const dynamic = "force-dynamic";

export function GET(req: Request) {
  const url = new URL(req.url);
  const files = fs.existsSync(NEWSLETTER_DIR)
    ? fs.readdirSync(NEWSLETTER_DIR).filter((f) => /^sunday-setlist-[\d-]+\.json$/.test(f)).sort()
    : [];
  const wanted = url.searchParams.get("file");
  const file = wanted && files.includes(wanted) ? wanted : files[files.length - 1];
  if (!file) return new Response("No drafts in content/newsletters.", { status: 404 });

  const draft = JSON.parse(fs.readFileSync(path.join(NEWSLETTER_DIR, file), "utf8")) as SetlistDraft;
  const m = /(\d{4})-(\d{2})-(\d{2})/.exec(file)!;
  const issueDate = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  const news = url.searchParams.get("news") === "0" ? [] : newsForIssue(issueDate, draft.news);

  // Images and links point at this origin so the preview shows local assets.
  const html = renderWeeklyEmail({ ...draft, news }, { unsubscribeUrl: "#", issueDate, siteUrl: url.origin });
  return new Response(html, {
    headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" },
  });
}
