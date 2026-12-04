import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { getRecipeBySlug } from "@/lib/data";
import { isBotUserAgent } from "@/lib/recipe-views";
import { isAdminRequest } from "@/lib/auth/request-user";

/**
 * POST /api/recipe-views  { slug }
 *
 * Adds one to today's view count for a recipe. Called once per browser
 * session by the recipe page (see RecipeInteractions). Stores a slug, a
 * day and a count only: no user, IP or user agent.
 *
 * Always answers 204, counted or not, so the response tells a scraper
 * nothing and a failure here can never surface on the page.
 */

export const runtime = "nodejs";

const NO_CONTENT = () => new NextResponse(null, { status: 204 });

export async function POST(req: NextRequest) {
  try {
    if (isBotUserAgent(req.headers.get("user-agent"))) return NO_CONTENT();

    const body = (await req.json().catch(() => null)) as { slug?: unknown } | null;
    const slug = typeof body?.slug === "string" ? body.slug : "";
    // Only count slugs that are real recipes, so the table can't be filled
    // with junk keys.
    if (!slug || slug.length > 200 || !getRecipeBySlug(slug)) return NO_CONTENT();

    // Signed-in visitors send their token; admins and moderators are left
    // out here, where the role is read from the database.
    if (req.headers.get("authorization") && (await isAdminRequest(req))) {
      return NO_CONTENT();
    }

    const ip = getClientIp(req);
    // One count per visitor per recipe per half hour, and a ceiling on how
    // many different recipes one address can count in a minute.
    if (rateLimit(`recipe-view:${ip}:${slug}`, 1, 30 * 60_000).limited) return NO_CONTENT();
    if (rateLimit(`recipe-view:${ip}`, 30, 60_000).limited) return NO_CONTENT();

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !serviceKey) return NO_CONTENT();

    const sb = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { error } = await sb.rpc("increment_recipe_view", { p_slug: slug });
    if (error) console.error("[recipe-views] increment failed:", error.message);
  } catch (err) {
    console.error("[recipe-views] unexpected error:", err);
  }
  return NO_CONTENT();
}
