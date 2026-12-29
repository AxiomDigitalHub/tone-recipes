import type { SupabaseClient } from "@supabase/supabase-js";
import { sendToneRequestReady } from "@/lib/email";

export interface RequesterRow {
  song_name: string | null;
  artist_name: string | null;
  requested_by: string | null;
  requested_by_email: string | null;
}

/**
 * Email the person who asked for a tone that it is live. Needs a service-role
 * client: requester addresses are revoked for every client role (migration
 * 026). The caller checks that the request is Completed and the recipe live.
 */
export async function emailRequester(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: SupabaseClient<any, any, any>,
  row: RequesterRow,
  recipeSlug: string,
): Promise<{ sent: true } | { sent: false; reason: string }> {
  // Prefer the account's current address; fall back to the one stored when
  // the request was filed.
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
  if (!to) return { sent: false, reason: "no_address" };

  const result = await sendToneRequestReady({
    to,
    songName: String(row.song_name ?? ""),
    artistName: String(row.artist_name ?? ""),
    recipeSlug,
  });
  return result.success
    ? { sent: true }
    : { sent: false, reason: result.skipped ?? "send_failed" };
}
