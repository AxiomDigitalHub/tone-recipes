import { NextRequest, NextResponse } from "next/server";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getAllPosts, type BlogPost } from "@/lib/blog";
import { SITE_URL } from "@/lib/constants";
import {
  buildExcerptHtml,
  buildFullHtml,
  cleanBodyHtml,
  extractByClass,
  htmlToMarkdown,
  type SyndicationPost,
} from "@/lib/syndication/content";
import { PLATFORMS, type Article, type BrandId, type Platform } from "@/lib/syndication/platforms";
import { parseRssFeed } from "@/lib/syndication/feed";
import { SOCIAL_PLATFORMS, mediumClosingLine, writeTake, zernioAccountId } from "@/lib/syndication/social";

/**
 * GET /api/cron/syndicate
 *
 * Republishes blog posts to outside platforms with attribution back to
 * faderandknob.com. Spec + platform setup: docs/SYNDICATION.md. Fired daily
 * from the droplet by .github/workflows/syndicate-cron.yml (a GH runner
 * can't reach this origin through Cloudflare Bot Fight Mode).
 *
 * Guardrails, all on by default:
 *   - full copies only where the platform sets a canonical to F&K; the rest
 *     get an excerpt (see src/lib/syndication/platforms.ts).
 *   - full copies wait SYNDICATE_DELAY_DAYS (default 7) after our publish
 *     date so Google indexes the original first.
 *   - SYNDICATE_PER_RUN (default 2) posts per platform per run, so a backlog
 *     drips out instead of landing as a burst.
 *   - SYNDICATE_DRAFT defaults to true: remote posts are created as drafts
 *     until someone has eyeballed a few and sets SYNDICATE_DRAFT=false.
 *   - posts older than SYNDICATE_SINCE (ISO date, default 30 days before
 *     the run) are never picked up, so turning this on doesn't dump the
 *     whole archive. Move the date back to backfill deliberately.
 *
 * Query params (all still require CRON_SECRET):
 *   ?dry=1                     plan + render, no platform calls, no DB writes
 *   ?dry=1&platform=x&slug=y   return the exact HTML that would be sent
 *   ?platform=x                run one platform only
 *   ?slug=y                    run one post only (ignores the date window)
 *   ?brand=fk|dw               one site only (dw = Diagram Wiring, read from DW_FEED_URL)
 *
 * Social (LinkedIn, X, Instagram via Zernio) and hand-off (Medium import,
 * Substack Note emailed to Daniel) channels: src/lib/syndication/social.ts.
 * Each gets its own take, spaced by the platform's minGapDays.
 */

export const dynamic = "force-dynamic";
export const maxDuration = 300;

const MAX_ATTEMPTS = 3;
const EXCERPT_DELAY_DAYS = 1;
const MIN_BODY_CHARS = 500;
const DAY_MS = 86_400_000;

interface LedgerRow {
  platform: string;
  slug: string;
  status: "pending" | "published" | "failed";
  attempts: number;
  updated_at: string;
}

function intEnv(name: string, fallback: number): number {
  const n = Number.parseInt(process.env[name] ?? "", 10);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

function internalOrigin(req: NextRequest): string {
  const port = req.nextUrl.port || process.env.PORT || "3000";
  return `http://127.0.0.1:${port}`;
}

const ALL_PLATFORMS: Platform[] = [...PLATFORMS, ...SOCIAL_PLATFORMS];
const brandsOf = (p: Platform): BrandId[] => p.brands ?? ["fk"];
/** Ledger key for a post. F&K keeps bare slugs (rows from before brands existed); sister sites are prefixed. */
const ledgerSlug = (brand: BrandId, slug: string) => (brand === "fk" ? slug : `${brand}:${slug}`);
const brandOfLedgerSlug = (slug: string): BrandId => (slug.startsWith("dw:") ? "dw" : "fk");

/** Days a post must be live on our site before this platform gets it. */
function delayFor(p: Platform, fullDelayDays: number): number {
  return p.mode === "full" || p.id === "medium-import" ? fullDelayDays : EXCERPT_DELAY_DAYS;
}

function toSyndicationPost(p: BlogPost): SyndicationPost {
  const image = p.image ? `${SITE_URL}${p.image.startsWith("/") ? "" : "/"}${p.image}` : undefined;
  return {
    slug: p.slug,
    title: p.title,
    description: p.description,
    author: p.author,
    date: p.date,
    tags: p.tags,
    takeaways: p.takeaways,
    imageUrl: image,
    canonicalUrl: `${SITE_URL}/blog/${p.slug}`,
  };
}

export async function GET(req: NextRequest) {
  // ---- Cron auth ----
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    return NextResponse.json({ error: "Cron not configured." }, { status: 503 });
  }
  if (req.headers.get("authorization") !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const params = req.nextUrl.searchParams;
  const dry = params.get("dry") === "1";
  const onlyPlatform = params.get("platform");
  const onlySlug = params.get("slug");

  const draft = (process.env.SYNDICATE_DRAFT ?? "true").trim() !== "false";
  const delayDays = intEnv("SYNDICATE_DELAY_DAYS", 7);
  const perRun = intEnv("SYNDICATE_PER_RUN", 2);
  const now = Date.now();
  const sinceEnv = process.env.SYNDICATE_SINCE?.trim();
  const since = sinceEnv ? Date.parse(sinceEnv) : now - 30 * DAY_MS;
  if (Number.isNaN(since)) {
    return NextResponse.json({ error: `Bad SYNDICATE_SINCE: ${sinceEnv}` }, { status: 500 });
  }

  const onlyBrand = params.get("brand") as BrandId | null;
  const platforms = ALL_PLATFORMS.filter((p) => !onlyPlatform || p.id === onlyPlatform);
  if (onlyPlatform && platforms.length === 0) {
    return NextResponse.json({ error: `Unknown platform: ${onlyPlatform}` }, { status: 400 });
  }

  // ---- Sources: F&K's own blog, plus Diagram Wiring's RSS feed when set ----
  const sources: { brand: BrandId; posts: SyndicationPost[] }[] = [];
  const sourceErrors: { brand: BrandId; error: string }[] = [];
  if (!onlyBrand || onlyBrand === "fk") {
    // Oldest first, so a backlog goes out in publish order.
    sources.push({ brand: "fk", posts: getAllPosts().slice().reverse().map(toSyndicationPost) });
  }
  const dwFeed = process.env.DW_FEED_URL?.trim();
  if (dwFeed && (!onlyBrand || onlyBrand === "dw")) {
    try {
      const res = await fetch(dwFeed, { headers: { "user-agent": "fk-syndicator" }, cache: "no-store", signal: AbortSignal.timeout(30_000) });
      if (!res.ok) throw new Error(`feed returned ${res.status}`);
      const origin = process.env.DW_SITE_ORIGIN?.trim() || "https://diagramwiring.com";
      const posts = parseRssFeed(await res.text(), origin)
        .filter((p) => p.date)
        .sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
      sources.push({ brand: "dw", posts });
    } catch (e) {
      sourceErrors.push({ brand: "dw", error: (e as Error).message });
    }
  }

  /** Is this platform switched on for this brand? Social ones need a connected Zernio account. */
  const readiness = new Map<string, string | null>();
  async function notReadyReason(p: Platform, brand: BrandId): Promise<string | null> {
    const key = `${p.id}:${brand}`;
    if (readiness.has(key)) return readiness.get(key)!;
    let why: string | null = null;
    const missing = p.requiredEnv.filter((k) => !process.env[k]?.trim());
    if (missing.length) why = `missing env: ${missing.join(", ")}`;
    else if (p.id === "medium-import" && brand === "fk" && process.env.MEDIUM_TOKEN?.trim()) why = "Medium API token set; the medium platform posts instead";
    else if (p.mode === "social") {
      try {
        if (!(await zernioAccountId(p.id as "linkedin" | "x" | "instagram", brand))) why = `no connected ${p.label} account in the ${brand} Zernio profile`;
      } catch (e) {
        why = (e as Error).message.slice(0, 300);
      }
    }
    readiness.set(key, why);
    return why;
  }

  const enabled: { platform: string; brand: BrandId; mode: string }[] = [];
  const disabled: { platform: string; brand: BrandId; why: string }[] = [];
  for (const p of platforms) {
    for (const b of brandsOf(p)) {
      if (onlyBrand && b !== onlyBrand) continue;
      const why = await notReadyReason(p, b);
      if (why) disabled.push({ platform: p.id, brand: b, why });
      else enabled.push({ platform: p.id, brand: b, mode: p.mode });
    }
  }

  // ---- Ledger (optional in dry mode so a preview works before migration 029) ----
  let admin: SupabaseClient | null = null;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (serviceKey && supabaseUrl) {
    admin = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  } else if (!dry) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  let ledger: LedgerRow[] = [];
  if (admin) {
    const { data, error } = await admin
      .from("syndication_ledger")
      .select("platform, slug, status, attempts, updated_at");
    if (error) {
      if (!dry) {
        console.error("[syndicate] ledger read failed:", error.message);
        return NextResponse.json(
          { error: "Ledger read failed. Is migration 029 applied?", detail: error.message },
          { status: 500 },
        );
      }
    } else {
      ledger = (data ?? []) as LedgerRow[];
    }
  }
  const ledgerKey = (platform: string, slug: string) => `${platform}:${slug}`;
  const ledgerMap = new Map(ledger.map((r) => [ledgerKey(r.platform, r.slug), r]));

  const stuck = ledger
    .filter((r) => r.status === "pending" && now - Date.parse(r.updated_at) > 3_600_000)
    .map((r) => ({ platform: r.platform, slug: r.slug, since: r.updated_at }));

  // ---- Rendered body, fetched once per slug over loopback ----
  const bodyCache = new Map<string, string>();
  const origin = internalOrigin(req);
  async function renderedBody(slug: string): Promise<string> {
    const cached = bodyCache.get(slug);
    if (cached !== undefined) return cached;
    const res = await fetch(`${origin}/blog/${encodeURIComponent(slug)}`, {
      headers: { accept: "text/html", "user-agent": "fk-syndicator" },
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`render of /blog/${slug} returned ${res.status}`);
    const body = extractByClass(await res.text(), "post-body");
    if (!body) throw new Error(`no .post-body in /blog/${slug}`);
    bodyCache.set(slug, body);
    return body;
  }

  async function buildArticle(platform: Platform, post: SyndicationPost, brand: BrandId): Promise<Article> {
    if (platform.mode === "social" || platform.mode === "handoff") {
      if (platform.id === "medium-import") {
        return { post, html: "", markdown: "", text: mediumClosingLine(post, brand), textSource: "template" };
      }
      const take = await writeTake(platform.take!, post, brand);
      return { post, html: "", markdown: "", text: take.text, textSource: take.source, textNote: take.note };
    }
    let html: string;
    if (platform.mode === "full") {
      const body = cleanBodyHtml(await renderedBody(post.slug), {
        origin: SITE_URL,
        flattenTables: platform.flattenTables,
      });
      const textLen = body.replace(/<[^>]+>/g, "").trim().length;
      if (textLen < MIN_BODY_CHARS) {
        throw new Error(`cleaned body for ${post.slug} is only ${textLen} chars; refusing to syndicate`);
      }
      html = buildFullHtml(post, body);
    } else {
      html = buildExcerptHtml(post);
    }
    return { post, html, markdown: htmlToMarkdown(html) };
  }

  // ---- Single-article preview ----
  if (dry && onlyPlatform && onlySlug) {
    const brand: BrandId = onlyBrand ?? "fk";
    const p = sources.find((s) => s.brand === brand)?.posts.find((x) => x.slug === onlySlug);
    if (!p) return NextResponse.json({ error: `No ${brand} post ${onlySlug}` }, { status: 404 });
    const article = await buildArticle(platforms[0], p, brand);
    if (article.text !== undefined) {
      return NextResponse.json({ platform: platforms[0].id, brand, text: article.text, source: article.textSource, note: article.textNote });
    }
    const wantMd = params.get("format") === "md";
    return new NextResponse(wantMd ? article.markdown : article.html, {
      headers: { "content-type": wantMd ? "text/markdown; charset=utf-8" : "text/html; charset=utf-8" },
    });
  }

  const results: Record<string, unknown>[] = [];

  // A dry run plans every platform, so the output can be checked before any
  // tokens exist; real runs only touch platforms that are switched on.
  for (const platform of platforms) {
    for (const brand of brandsOf(platform)) {
      const source = sources.find((s) => s.brand === brand);
      if (!source) continue;
      const notReady = await notReadyReason(platform, brand);
      if (notReady && !dry) continue;

      // Spacing: one brand's posts on one platform stay minGapDays apart.
      let perPlatform = onlySlug ? 1 : perRun;
      if (platform.minGapDays && !onlySlug) {
        const last = ledger
          .filter((r) => r.platform === platform.id && r.status === "published" && brandOfLedgerSlug(r.slug) === brand)
          .reduce((m, r) => Math.max(m, Date.parse(r.updated_at)), 0);
        if (last && now - last < platform.minGapDays * DAY_MS) {
          results.push({ platform: platform.id, brand, outcome: "spacing", nextAfter: new Date(last + platform.minGapDays * DAY_MS).toISOString() });
          continue;
        }
        perPlatform = 1;
      } else if (platform.mode === "social" && !onlySlug) {
        perPlatform = 1;
      }

      const delayMs = delayFor(platform, delayDays) * DAY_MS;
      const candidates = source.posts
        .filter((p) => {
          if (onlySlug) return p.slug === onlySlug;
          const t = Date.parse(p.date);
          return !Number.isNaN(t) && t >= since && t <= now - delayMs;
        })
        .filter((p) => {
          const row = ledgerMap.get(ledgerKey(platform.id, ledgerSlug(brand, p.slug)));
          return !row || (row.status === "failed" && row.attempts < MAX_ATTEMPTS);
        })
        .slice(0, perPlatform);

      for (const post of candidates) {
        const slugKey = ledgerSlug(brand, post.slug);
        const base = { platform: platform.id, brand, slug: post.slug, mode: platform.mode };
        const existing = ledgerMap.get(ledgerKey(platform.id, slugKey));

        let article: Article;
        try {
          article = await buildArticle(platform, post, brand);
        } catch (e) {
          results.push({ ...base, outcome: "render_failed", error: (e as Error).message });
          continue;
        }

        if (dry) {
          results.push({
            ...base,
            outcome: notReady ? "would_publish_once_configured" : "would_publish",
            ...(notReady ? { notReady } : {}),
            draft,
            ...(article.text !== undefined
              ? { text: article.text, textSource: article.textSource, ...(article.textNote ? { textNote: article.textNote } : {}) }
              : { htmlChars: article.html.length }),
          });
          continue;
        }
        const db = admin!;

        // Claim the slot before the remote call (see migration 029).
        const attempts = (existing?.attempts ?? 0) + 1;
        const claim = existing
          ? await db
              .from("syndication_ledger")
              .update({ status: "pending", attempts, error: null, updated_at: new Date().toISOString() })
              .eq("platform", platform.id)
              .eq("slug", slugKey)
              .eq("status", "failed")
              .select("id")
          : await db
              .from("syndication_ledger")
              .insert({ platform: platform.id, slug: slugKey, mode: platform.mode, status: "pending" })
              .select("id");
        if (claim.error || !claim.data?.length) {
          results.push({ ...base, outcome: "claim_skipped", error: claim.error?.message ?? "already claimed" });
          continue;
        }

        try {
          const r = await platform.publish(article, { draft, brand });
          await db
            .from("syndication_ledger")
            .update({
              status: "published",
              remote_id: r.remoteId,
              remote_url: r.remoteUrl,
              updated_at: new Date().toISOString(),
            })
            .eq("platform", platform.id)
            .eq("slug", slugKey);
          const outcome = platform.mode === "handoff" ? "handed_off" : draft ? "drafted" : "published";
          results.push({ ...base, outcome, url: r.remoteUrl, ...(article.textSource ? { textSource: article.textSource } : {}) });
        } catch (e) {
          const message = (e as Error).message.slice(0, 1000);
          console.error(`[syndicate] ${platform.id}/${slugKey} failed:`, message);
          await db
            .from("syndication_ledger")
            .update({ status: "failed", error: message, updated_at: new Date().toISOString() })
            .eq("platform", platform.id)
            .eq("slug", slugKey);
          results.push({ ...base, outcome: "failed", error: message });
        }
      }
    }
  }

  const failed = results.filter((r) => r.outcome === "failed" || r.outcome === "render_failed").length;
  return NextResponse.json(
    {
      dry,
      draft,
      window: { since: new Date(since).toISOString(), fullDelayDays: delayDays, perRun },
      enabled,
      disabled,
      sourceErrors,
      results,
      stuckPending: stuck,
    },
    // A run where every attempt failed should page someone via the workflow.
    { status: failed > 0 && failed === results.length ? 502 : 200 },
  );
}
