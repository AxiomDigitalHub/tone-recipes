import Anthropic from "@anthropic-ai/sdk";
import type { SyndicationPost } from "./content";
import type { Article, Platform, PublishResult } from "./platforms";
import { BRANDS, checkTake, takePrompt, templateTake, trackedUrl, type Brand, type TakePlatform } from "./takes";

/* -------------------------------------------------------------------------- */
/*  Social + hand-off channels for the syndication cron.                      */
/*  Spec: docs/SYNDICATION.md ("Social takes" and "Hand-offs").               */
/*                                                                            */
/*  social:  LinkedIn, X, Instagram through Zernio (the posting service the  */
/*            Instagram routine already uses). Each gets its own take on the  */
/*            article, written by a model and checked by takes.ts.            */
/*  handoff: Medium import and Substack Notes. Neither has a posting API     */
/*            open to new accounts, so the cron emails Daniel the finished    */
/*            text and the one place to paste or import it. A person presses  */
/*            publish; nothing is automated against their terms.              */
/* -------------------------------------------------------------------------- */

const env = (k: string) => process.env[k]?.trim() ?? "";
const ZERNIO = "https://zernio.com/api/v1";
export const TAKE_MODEL = "claude-sonnet-5-5";

/** Zernio's platform slugs (X is "twitter" there). */
const ZERNIO_SLUG: Record<"linkedin" | "x" | "instagram", string> = {
  linkedin: "linkedin",
  x: "twitter",
  instagram: "instagram",
};

/** Zernio profile that holds a brand's connected accounts (one profile per brand). */
export function zernioProfile(brand: Brand["id"]): string {
  if (brand === "fk") return env("ZERNIO_PROFILE_ID_FK") || env("ZERNIO_PROFILE_ID");
  return env("ZERNIO_PROFILE_ID_DW");
}

interface ZAccount {
  _id?: string;
  platform: string;
  isActive?: boolean;
  needsReconnection?: boolean;
}
const accountCache = new Map<string, ZAccount[]>();

async function zernioAccounts(profileId: string): Promise<ZAccount[]> {
  const hit = accountCache.get(profileId);
  if (hit) return hit;
  const res = await fetch(`${ZERNIO}/accounts?profileId=${encodeURIComponent(profileId)}`, {
    headers: { Authorization: `Bearer ${env("ZERNIO_API_KEY")}` },
    signal: AbortSignal.timeout(30_000),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Zernio GET /accounts ${res.status}: ${text.slice(0, 300)}`);
  const data = JSON.parse(text) as { accounts?: ZAccount[] } | ZAccount[];
  const list = (Array.isArray(data) ? data : data.accounts) ?? [];
  accountCache.set(profileId, list);
  return list;
}

/**
 * The brand's connected, healthy account for a platform, or null. A platform
 * only posts once Daniel has connected that account in Zernio, so connecting
 * an account is the on switch (the SYNDICATE_ENABLED kill switch still rules).
 */
export async function zernioAccountId(platform: "linkedin" | "x" | "instagram", brand: Brand["id"]): Promise<string | null> {
  const profile = zernioProfile(brand);
  if (!env("ZERNIO_API_KEY") || !profile) return null;
  const a = (await zernioAccounts(profile)).find(
    (x) => x.platform === ZERNIO_SLUG[platform] && x.isActive !== false && x.needsReconnection !== true,
  );
  return a?._id ?? null;
}

/* ------------------------------ writing takes ----------------------------- */

let anthropic: Anthropic | null = null;
async function modelTake(platform: TakePlatform, post: SyndicationPost, brand: Brand, feedback?: string): Promise<string> {
  anthropic ??= new Anthropic();
  const { system, user } = takePrompt(platform, post, brand);
  const msg = await anthropic.messages.create({
    model: TAKE_MODEL,
    max_tokens: 800,
    system,
    messages: [
      {
        role: "user",
        content: feedback ? `${user}\n\nYour last draft broke these rules, fix them: ${feedback}` : user,
      },
    ],
  });
  return msg.content
    .filter((b): b is Anthropic.TextBlock => b.type === "text")
    .map((b) => b.text)
    .join("")
    .trim();
}

export interface Take {
  text: string;
  source: "model" | "template";
  /** Why the model take was dropped, when the template was used instead. */
  note?: string;
}

/**
 * The take for one platform. Model first (two tries, the second told what
 * the first got wrong), then the plain template. Throws if even the template
 * breaks the rules, so nothing malformed goes out.
 */
export async function writeTake(platform: TakePlatform, post: SyndicationPost, brandId: Brand["id"]): Promise<Take> {
  const brand = BRANDS[brandId];
  let note: string | undefined;
  if (env("ANTHROPIC_API_KEY")) {
    let feedback: string | undefined;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const text = await modelTake(platform, post, brand, feedback);
        const problems = checkTake(platform, text, post);
        if (!problems.length) return { text, source: "model" };
        feedback = problems.join("; ");
      } catch (e) {
        feedback = undefined;
        note = `model error: ${(e as Error).message.slice(0, 200)}`;
        break;
      }
    }
    note ??= `model take failed checks: ${feedback}`;
  }
  const text = templateTake(platform, post, brand);
  const problems = checkTake(platform, text, post);
  if (problems.length) throw new Error(`no usable ${platform} take for ${post.slug}: ${problems.join("; ")}`);
  return { text, source: "template", note };
}

/* ------------------------------ Zernio posting ---------------------------- */

async function zernioPost(
  platform: "linkedin" | "x" | "instagram",
  article: Article,
  brandId: Brand["id"],
  draft: boolean,
): Promise<PublishResult> {
  const accountId = await zernioAccountId(platform, brandId);
  if (!accountId) throw new Error(`no connected ${platform} account in the ${brandId} Zernio profile`);
  if (!article.text) throw new Error("no take text");
  const media =
    platform === "instagram"
      ? article.post.imageUrl
        ? [{ type: "image", url: article.post.imageUrl, altText: article.post.title.slice(0, 200) }]
        : null
      : [];
  if (media === null) throw new Error("Instagram needs an image and this article has none");
  const body = {
    content: article.text,
    mediaItems: media,
    platforms: [
      {
        platform: ZERNIO_SLUG[platform],
        accountId,
        ...(platform === "instagram" ? { platformSpecificData: { isAiGenerated: false } } : {}),
      },
    ],
    // Draft mode parks the post in Zernio for a look first; otherwise it goes now.
    ...(draft ? { isDraft: true } : { publishNow: true }),
    tags: ["syndication", `brand:${brandId}`],
    metadata: { source: "syndication", brand: brandId, slug: article.post.slug, url: article.post.canonicalUrl },
  };
  const res = await fetch(`${ZERNIO}/posts`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env("ZERNIO_API_KEY")}`,
      "Content-Type": "application/json",
      // Same post, same key: a retry after a timeout can't double-post.
      "Idempotency-Key": `synd:${brandId}:${platform}:${article.post.slug}`.slice(0, 255),
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(60_000),
  });
  const text = await res.text();
  let data: { post?: { _id?: string; status?: string; platforms?: { platformPostUrl?: string; error?: string }[] }; error?: string; message?: string } = {};
  try {
    data = JSON.parse(text);
  } catch {
    /* non-JSON */
  }
  // HTTP 207 is a 2xx but means the platform publish did not go through.
  if (!res.ok || res.status === 207) {
    const why = data.post?.platforms?.[0]?.error ?? data.error ?? data.message ?? text.slice(0, 300);
    throw new Error(`Zernio ${res.status}${data.post?.status ? ` (${data.post.status})` : ""}: ${why}`);
  }
  return { remoteId: data.post?._id ?? "zernio", remoteUrl: data.post?.platforms?.[0]?.platformPostUrl ?? null };
}

function socialPlatform(id: "linkedin" | "x" | "instagram", label: string, brands: Brand["id"][], minGapDays: number): Platform {
  return {
    id,
    label,
    mode: "social",
    take: id,
    brands,
    minGapDays,
    requiredEnv: ["ZERNIO_API_KEY"],
    publish: (article, { draft, brand }) => zernioPost(id, article, brand, draft),
  };
}

/* -------------------------------- hand-offs ------------------------------- */

const escHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Email Daniel one finished hand-off. Only goes to SYNDICATE_HANDOFF_TO. */
async function sendHandoff(subject: string, steps: string[], copyText: string | null): Promise<void> {
  const to = env("SYNDICATE_HANDOFF_TO");
  if (!to || !env("RESEND_API_KEY")) throw new Error("SYNDICATE_HANDOFF_TO or RESEND_API_KEY not set");
  const { Resend } = await import("resend");
  const resend = new Resend(env("RESEND_API_KEY"));
  const html = [
    `<div style="font-family:system-ui,sans-serif;font-size:16px;line-height:1.5;max-width:560px">`,
    `<ol>${steps.map((s) => `<li>${s}</li>`).join("")}</ol>`,
    copyText
      ? `<p style="margin-top:24px"><strong>Copy this:</strong></p><pre style="white-space:pre-wrap;font-family:inherit;background:#f4f4f4;padding:16px;border-radius:8px">${escHtml(copyText)}</pre>`
      : "",
    `</div>`,
  ].join("");
  const { error } = await resend.emails.send({
    from: "Fader & Knob syndication <noreply@faderandknob.com>",
    to,
    subject,
    html,
    text: [...steps.map((s, i) => `${i + 1}. ${s.replace(/<[^>]+>/g, "")}`), "", copyText ?? ""].join("\n"),
  });
  if (error) throw new Error(`Resend: ${error.message}`);
}

const mediumImport: Platform = {
  id: "medium-import",
  label: "Medium (import)",
  mode: "handoff",
  brands: ["fk", "dw"],
  minGapDays: 7,
  requiredEnv: ["SYNDICATE_HANDOFF_TO", "RESEND_API_KEY"],
  async publish({ post, text }, { brand }) {
    const name = BRANDS[brand].name;
    await sendHandoff(
      `Medium: import "${post.title}"`,
      [
        `On Medium, open your profile picture, then Stories, then <strong>Import a story</strong> (or go to <a href="https://medium.com/p/import">medium.com/p/import</a>).`,
        `Paste this address and press Import: <a href="${escHtml(post.canonicalUrl)}">${escHtml(post.canonicalUrl)}</a>`,
        `Check the draft. Pictures sometimes drop out.`,
        `Add the closing line below at the bottom, then Publish. Medium's import sets the canonical link back to ${escHtml(name)}, so Google credits the original.`,
      ],
      text ?? null,
    );
    return { remoteId: "handoff", remoteUrl: null };
  },
};

const substackNote: Platform = {
  id: "substack",
  label: "Substack (Note)",
  mode: "handoff",
  take: "substack",
  brands: ["fk", "dw"],
  minGapDays: 3,
  requiredEnv: ["SYNDICATE_HANDOFF_TO", "RESEND_API_KEY"],
  async publish({ post, text }) {
    await sendHandoff(
      `Substack Note ready: ${post.title}`,
      [
        `Open the Substack app or substack.com and tap <strong>New note</strong>.`,
        `Paste the text below. The link turns into a preview card on its own.`,
        `Post it.`,
      ],
      text ?? null,
    );
    return { remoteId: "handoff", remoteUrl: null };
  },
};

/** The closing line a Medium import gets (no model; it's one sentence). */
export function mediumClosingLine(post: SyndicationPost, brandId: Brand["id"]): string {
  return `This guide first ran on ${BRANDS[brandId].name}: ${post.canonicalUrl}`;
}

export const SOCIAL_PLATFORMS: Platform[] = [
  socialPlatform("linkedin", "LinkedIn", ["fk", "dw"], 2),
  // X charges per post (about $0.20 with a link), so one a day per brand at most.
  socialPlatform("x", "X", ["fk", "dw"], 1),
  // F&K's Instagram is the card routine in scripts/social; this one is Diagram Wiring only.
  socialPlatform("instagram", "Instagram", ["dw"], 3),
  mediumImport,
  substackNote,
];

export { trackedUrl };
