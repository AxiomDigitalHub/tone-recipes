import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { emailRequester } from "@/lib/tone-requests/email-requester";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/cron/tone-request-complete  { id, slug }
 *
 * Marks one open tone request Completed, drops the in-app notice and emails
 * the requester. The morning check fires it through
 * .github/workflows/tone-request-complete.yml once the recipe is live.
 *
 * `id` is the full request id or its first 8 characters. The recipe must be
 * live. Only an open request can be completed, and that change is made in one
 * conditional update, so running it twice never sends a second email.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return NextResponse.json({ error: "Not configured." }, { status: 503 });
  if (req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const body = (await req.json().catch(() => ({}))) as { id?: unknown; slug?: unknown };
  const id = typeof body.id === "string" ? body.id.trim().toLowerCase() : "";
  const slug = typeof body.slug === "string" ? body.slug.trim() : "";
  if (!/^[0-9a-f]{8}(-[0-9a-f-]{27})?$/.test(id) || !slug) {
    return NextResponse.json({ error: "Send a request id and a recipe slug." }, { status: 400 });
  }

  const { getRecipeBySlug } = await import("@/lib/data");
  if (!getRecipeBySlug(slug)) {
    return NextResponse.json({ error: "That recipe isn't live." }, { status: 409 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return NextResponse.json({ error: "Not configured." }, { status: 503 });
  const supabase = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // Short ids are matched here because uuid columns can't be prefix-searched.
  const { data: open, error: readError } = await supabase
    .from("tone_requests")
    .select("id")
    .in("status", ["pending", "in_progress"]);
  if (readError) return NextResponse.json({ error: "Couldn't read the queue." }, { status: 500 });
  const matches = ((open ?? []) as { id: string }[]).filter((r) => r.id.startsWith(id));
  if (matches.length !== 1) {
    return NextResponse.json(
      { error: matches.length ? "More than one request matches." : "No open request with that id." },
      { status: 409 },
    );
  }

  const { data: row, error } = await supabase
    .from("tone_requests")
    .update({ status: "completed", completed_recipe_slug: slug })
    .eq("id", matches[0].id)
    .in("status", ["pending", "in_progress"])
    .select("id, song_name, artist_name, requested_by, requested_by_email")
    .maybeSingle();
  if (error) return NextResponse.json({ error: "Couldn't complete it." }, { status: 500 });
  if (!row) return NextResponse.json({ error: "Already closed." }, { status: 409 });

  if (row.requested_by) {
    const { error: noticeError } = await supabase.from("notifications").insert({
      user_id: row.requested_by,
      type: "request_completed",
      title: `Your tone request is ready: ${row.song_name}`,
      body: `${row.song_name} by ${row.artist_name} is now a full recipe.`,
      link: `/recipe/${slug}`,
    });
    if (noticeError) console.error("[tone-request-complete] notice failed:", noticeError.message);
  }

  // The request stays Completed if the email fails; the caller sees why.
  const email = await emailRequester(supabase, row, slug);
  return NextResponse.json({ completed: true, email });
}
