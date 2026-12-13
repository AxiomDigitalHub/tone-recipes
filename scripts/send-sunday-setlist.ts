/**
 * Send the weekly "Sunday Setlist" email from a draft JSON file.
 *
 * The draft is produced by the sunday-setlist scheduled routine (or by hand)
 * at content/newsletters/sunday-setlist-YYYY-MM-DD.json:
 *
 *   {
 *     "subject": "Sunday Setlist — June 14: 6 songs, 3 snapshots",
 *     "sundayDate": "June 14",
 *     "intro": "...",
 *     "songs": [
 *       { "title": "...", "artist": "...", "tone": "...",
 *         "links": [{ "label": "Dotted-eighth guide", "url": "/blog/..." }] }
 *     ],
 *     "outro": "..."
 *   }
 *
 * Flags:
 *   --file=<path>     Draft JSON (required)
 *   --test=<email>    Send only to this address
 *   --preview=<path>  Write the rendered HTML to this file and stop. Needs no env.
 *   --dry-run         Print plan + recipient count, don't send
 *   --yes             Skip interactive confirmation
 *
 * Required env: RESEND_API_KEY, NEXT_PUBLIC_SUPABASE_URL,
 *               SUPABASE_SERVICE_ROLE_KEY, NEWSLETTER_UNSUBSCRIBE_SECRET.
 *
 *   set -a && source .env.local && set +a
 *   npx tsx scripts/send-sunday-setlist.ts --file=content/newsletters/sunday-setlist-2026-06-16.json --test=you@example.com
 */

import { readFileSync, writeFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { createInterface } from "node:readline/promises";
import { sendSundaySetlist } from "../src/lib/email";
import { renderWeeklyEmail } from "../src/lib/email-weekly";
import { newsForIssue } from "../src/lib/newsletter-news";
import {
  validateDraft as validateDraftShape,
  nextSundayLabel,
  type SetlistDraft as Draft,
} from "../src/lib/newsletter-draft";

interface Args {
  file?: string;
  test?: string;
  preview?: string;
  dryRun: boolean;
  yes: boolean;
}

function parseArgs(): Args {
  const out: Args = { dryRun: false, yes: false };
  for (const a of process.argv.slice(2)) {
    if (a === "--dry-run") out.dryRun = true;
    else if (a === "--yes") out.yes = true;
    else if (a.startsWith("--file=")) out.file = a.slice(7);
    else if (a.startsWith("--test=")) out.test = a.slice(7);
    else if (a.startsWith("--preview=")) out.preview = a.slice(10);
  }
  return out;
}

function fail(msg: string): never {
  console.error(`error: ${msg}`);
  process.exit(1);
}

/**
 * Validate against the same rules the cron route applies, so a draft that
 * passes here is one the route will actually send rather than silently skip
 * in favour of its generated fallback.
 */
function validateDraft(d: unknown): Draft {
  const errors = validateDraftShape(d);
  if (errors.length > 0) fail(`draft is not sendable:\n  - ${errors.join("\n  - ")}`);
  return d as Draft;
}

async function loadSubscribers(): Promise<string[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) fail("Supabase env vars missing.");
  const supabase = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await supabase
    .from("newsletter_subscribers")
    .select("email")
    .is("unsubscribed_at", null);
  if (error) fail(`Supabase read failed: ${error.message}`);
  const emails = ((data as { email: string }[] | null) ?? [])
    .map((r) => r.email.trim().toLowerCase())
    .filter((e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e));
  return [...new Set(emails)];
}

async function confirm(prompt: string): Promise<boolean> {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const ans = (await rl.question(prompt)).trim().toLowerCase();
  rl.close();
  return ans === "y" || ans === "yes";
}

async function main() {
  const args = parseArgs();
  if (!args.file) fail("--file=<draft.json> required");

  const draft = validateDraft(JSON.parse(readFileSync(args.file, "utf8")));
  const news = newsForIssue(new Date(), draft.news);

  if (args.preview) {
    writeFileSync(
      args.preview,
      renderWeeklyEmail({ ...draft, news }, { unsubscribeUrl: "#", issueDate: new Date() }),
    );
    console.log(`Preview written to ${args.preview} (${news.length} news stories)`);
    return;
  }

  if (!process.env.RESEND_API_KEY) fail("RESEND_API_KEY not set");
  if (!process.env.NEWSLETTER_UNSUBSCRIBE_SECRET)
    fail("NEWSLETTER_UNSUBSCRIBE_SECRET not set — needed for unsubscribe links");

  // The cron route matches a draft by `sundayDate` against the upcoming
  // Sunday. A mismatch is the one error that costs nothing locally and
  // silently demotes the whole email to the generated fallback in prod.
  const upcoming = nextSundayLabel(new Date());
  if (draft.sundayDate.trim() !== upcoming) {
    console.warn(
      `warning: draft sundayDate "${draft.sundayDate}" != upcoming Sunday ` +
        `"${upcoming}" — the Tuesday cron will NOT pick this draft up and will ` +
        `send its generated fallback instead.`,
    );
  }

  let recipients: string[];
  if (args.test) {
    recipients = [args.test.trim().toLowerCase()];
    console.log(`Test mode: sending only to ${recipients[0]}`);
  } else {
    recipients = await loadSubscribers();
  }

  console.log("");
  console.log("Sunday Setlist — plan");
  console.log("─────────────────────");
  console.log(`Subject:      ${draft.subject}`);
  console.log(`Songs:        ${draft.songs.map((s) => s.title).join(" · ")}`);
  console.log(`News:         ${news.map((n) => n.headline).join(" · ") || "(none)"}`);
  console.log(`Recipients:   ${recipients.length}`);
  console.log("");

  if (args.dryRun) {
    console.log("Dry run — no email sent.");
    return;
  }
  if (recipients.length === 0) {
    console.log("No recipients — nothing to do.");
    return;
  }
  if (!args.yes) {
    const ok = await confirm(`Send to ${recipients.length} recipient(s)? [y/N] `);
    if (!ok) {
      console.log("Aborted.");
      return;
    }
  }

  const result = await sendSundaySetlist({
    to: recipients,
    subject: draft.subject,
    headline: draft.headline,
    preheader: draft.preheader,
    open: draft.open,
    takeaway: draft.takeaway,
    fact: draft.fact,
    news,
    intro: draft.intro,
    sundayDate: draft.sundayDate,
    songs: draft.songs,
    outro: draft.outro,
  });

  if (result.success) {
    console.log(`✓ Sent to ${result.sent} recipient(s).`);
  } else {
    fail(`Send failed: ${(result.error as Error | undefined)?.message ?? "unknown"}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
