import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getUserFromRequest } from "@/lib/auth/request-user";
import { sendToneRequestReady } from "@/lib/email";

export const runtime = "nodejs";

/**
 * POST /api/tone-requests/[id]/notify
 *
 * Emails the requester that their tone is live. Called by the admin
 * moderation page right after it marks a request Completed (the same
 * moment it drops the in-app bell notice). The Completed button only
 * shows on open requests, so this runs once per fulfilment.
 *
 * Auth: admin or moderator bearer token. The requester's address is
 * grant-revoked for client roles (migration 026), so it is read here with
 * the service role and never returned to the browser.
 *
 * Sends only when the request is Completed AND its recipe slug is a live
 * recipe, so the button in the email never lands on a 404. Every "no send"
 * comes back as `{ sent: false, reason }` for the page to show.
 */

const ADMIN_ROLES = new Set(["admin", "super_admin"]);

function serviceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function notSent(reason: string, status = 200) {
  return NextResponse.json({ sent: false, reason }, { status });
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getUserFromRequest(req);
  if (!user || !(ADMIN_ROLES.has(user.role) || user.isModerator)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  if (!id) return notSent("missing_id", 400);

  const supabase = serviceClient();
  if (!supabase) return notSent("not_configured", 503);

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data: row, error } = await (supabase.from("tone_requests") as any)
      .select(
        "id, song_name, artist_name, status, completed_recipe_slug, requested_by, requested_by_email",
      )
      .eq("id", id)
      .single();

    if (error || !row) return notSent("request_not_found", 404);
    if (row.status !== "completed") return notSent("not_completed", 409);

    const slug = String(row.completed_recipe_slug ?? "").trim();
    if (!slug) return notSent("no_recipe_slug", 409);

    const { getRecipeBySlug } = await import("@/lib/data");
    if (!getRecipeBySlug(slug)) return notSent("recipe_not_live", 409);

    // Prefer the account's current address; fall back to the one stored
    // when the request was filed.
    let to = "";
    if (row.requested_by) {
      try {
        const { data } = await supabase.auth.admin.getUserById(row.requested_by);
        to = data?.user?.email ?? "";
      } catch {
        // fall back below
      }
    }
    if (!to) to = String(row.requested_by_email ?? "");
    if (!to) return notSent("no_address");

    const result = await sendToneRequestReady({
      to,
      songName: String(row.song_name ?? ""),
      artistName: String(row.artist_name ?? ""),
      recipeSlug: slug,
    });

    if (result.success) return NextResponse.json({ sent: true });
    return notSent(result.skipped ?? "send_failed");
  } catch (err) {
    console.error("[tone-requests/notify] failed:", err);
    return notSent("error", 500);
  }
}
