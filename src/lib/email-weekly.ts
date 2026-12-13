/**
 * The weekly email: one news story in depth, the songs for Sunday, then
 * short items.
 *
 * This replaces the worship-only "Sunday Setlist" layout. The list it goes
 * to is every newsletter subscriber, and the signup promises "tone recipes
 * and news", so the email carries both.
 *
 * The shape is borrowed from newsletters that read fast at length: a short
 * opening, ONE story with a takeaway, ONE song in full, and everything else
 * as a line or two. Six equal blocks read long; one deep item and a list of
 * short ones does not.
 *
 * Pure rendering, no sending and no env reads, so the same function feeds
 * Resend, the /dev/email preview and the tests.
 *
 * Email client rules this file follows:
 * - Layout is tables with inline styles. Gmail strips most <style> rules
 *   and Outlook ignores flex and grid.
 * - The <style> block only adds things that are safe to lose: the web font
 *   (Apple Mail), phone padding and type sizes.
 * - Images carry width attributes and alt text, and the layout still reads
 *   with images blocked.
 * - Keep the output under 102 KB or Gmail clips it. A test checks this.
 *
 * Design language (docs/redesign-handoff): white paper, ink text, wash
 * tiles, hairlines, amber as the one accent, mono only for real data,
 * sentence case, no eyebrow labels, no all caps.
 */

export interface SetlistSong {
  title: string;
  artist: string;
  /** Tone note: what to do with the amp, delay and snapshots for this song. */
  tone: string;
  /** Site links for this song (recipe page, guide, blog post). */
  links: { label: string; url: string }[];
  /** Optional data row. Shown in mono above the note when present. */
  key?: string;
  bpm?: number;
  /** Dotted-eighth delay time in milliseconds. */
  delayMs?: number;
  /**
   * The one song shown in full, with its whole note and every link. The
   * rest run as compact rows: data line, first sentences of the note, first
   * link. Only the first featured song counts.
   */
  featured?: boolean;
}

export interface WeeklyFact {
  /** The figure, shown large in mono: "358 ms". */
  value: string;
  /** One or two sentences on what it is. */
  text: string;
}

export interface WeeklyNewsItem {
  headline: string;
  excerpt: string;
  /** Site-relative URL, e.g. /news/some-slug. */
  url: string;
  /** Display label, sentence case: "New gear", "Firmware update". */
  category: string;
  /** ISO date, e.g. 2026-11-23. */
  date: string;
  /** Maker press photo. Only the lead story shows one. */
  image?: { src: string; credit: string; fit: "light" | "dark" | "cover" };
}

export interface WeeklyEmail {
  /** Title at the top of the email. Falls back to a fixed line. */
  headline?: string;
  /** Inbox preview text. Falls back to the first sentence of the intro. */
  preheader?: string;
  /** Opening lines under the title. Blank lines split paragraphs. */
  open?: string;
  /** What the lead news story means for the reader's rig. */
  takeaway?: string;
  /** Intro to the Sunday set. */
  intro: string;
  /** e.g. "November 29". */
  sundayDate: string;
  songs: SetlistSong[];
  news?: WeeklyNewsItem[];
  /** A closing number of the week. */
  fact?: WeeklyFact;
  outro?: string;
}

export interface WeeklyRenderOptions {
  unsubscribeUrl: string;
  /** The send date, shown in the masthead. */
  issueDate?: Date;
  /** Origin for links and images. No trailing slash. */
  siteUrl?: string;
}

const C = {
  paper: "#ffffff",
  wash: "#f6f6f4",
  line: "#dcdfe2",
  line2: "#eceef0",
  ink: "#131416",
  ink2: "#4a4f55",
  ink3: "#666c73",
  accent: "#E4A235",
  accentText: "#7A5200",
} as const;

const SANS = "'Google Sans Flex', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Helvetica, Arial, sans-serif";
const MONO = "'Geist Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

const DEFAULT_HEADLINE = "The week in guitar tone";
const MAX_NEWS = 4;

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** First sentences of `text` that fit in `max` characters. */
export function trimExcerpt(text: string, max = 170): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  // Lazy, so a full stop inside "2.0" or "$34.99" does not end a sentence.
  const sentences = clean.match(/.+?[.!?]+(?=\s|$)/g) ?? [];
  let out = "";
  for (const s of sentences) {
    if ((out + s).trim().length > max) break;
    out += s;
  }
  if (out.trim()) return out.trim();
  const cut = clean.slice(0, max - 1);
  let out2 = cut.slice(0, cut.lastIndexOf(" "));
  // Do not stop inside an open bracket: "bass ($63 /" reads as a mistake.
  const open = out2.lastIndexOf("(");
  if (open > out2.lastIndexOf(")")) out2 = out2.slice(0, open);
  return out2.replace(/[^\p{L}\p{N})%]+$/u, "") + "…";
}

function shortDate(iso: string): string {
  const d = new Date(`${iso.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
}

function longDate(d: Date): string {
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** A full-width row in the 600px column. */
function row(html: string, pad = "0 32px", extra = ""): string {
  return `<tr><td class="fk-px" style="padding: ${pad};${extra}">${html}</td></tr>`;
}

function hairline(pad = "0 32px"): string {
  return row(
    `<div style="border-top: 1px solid ${C.line}; font-size: 0; line-height: 0;">&nbsp;</div>`,
    pad,
  );
}

function sectionTitle(text: string): string {
  return `<h2 class="fk-t2" style="margin: 0; font-family: ${SANS}; font-size: 24px; line-height: 30px; font-weight: 600; letter-spacing: -0.02em; color: ${C.ink};">${text}</h2>`;
}

function textLink(href: string, label: string, size = 15): string {
  return `<a href="${href}" style="color: ${C.accentText}; font-size: ${size}px; line-height: 22px; font-weight: 500; text-decoration: underline;">${label}</a>`;
}

function meta(item: WeeklyNewsItem): string {
  const date = shortDate(item.date);
  return `<p style="margin: 0 0 6px; font-family: ${SANS}; font-size: 13px; line-height: 18px; color: ${C.ink3};"><span style="color: ${C.ink}; font-weight: 500;">${esc(item.category)}</span>${
    date ? ` &middot; <span style="font-family: ${MONO};">${date}</span>` : ""
  }</p>`;
}

function body(text: string, margin = "0"): string {
  return `<p style="margin: ${margin}; font-family: ${SANS}; font-size: 16px; line-height: 26px; color: ${C.ink2};">${esc(text)}</p>`;
}

function takeawayTile(text: string): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin: 20px 0 0;"><tr>
    <td bgcolor="${C.wash}" style="background: ${C.wash}; border-radius: 12px; padding: 18px 20px;">
      <h3 style="margin: 0 0 6px; font-family: ${SANS}; font-size: 16px; line-height: 24px; font-weight: 600; color: ${C.ink};">What it means for your rig</h3>
      <p style="margin: 0; font-family: ${SANS}; font-size: 15px; line-height: 24px; color: ${C.ink2};">${esc(text)}</p>
    </td>
  </tr></table>`;
}

function leadStory(item: WeeklyNewsItem, site: string, takeaway?: string): string {
  const href = `${site}${item.url}`;
  const img = item.image;
  const stage = img?.fit === "dark" ? "#000000" : img?.fit === "light" ? "#ffffff" : C.wash;
  const photo = img
    ? `<a href="${href}" style="display: block; text-decoration: none;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" bgcolor="${stage}" style="background: ${stage}; border: 1px solid ${C.line2}; border-radius: 12px; padding: ${img.fit === "cover" ? "0" : "16px"}; font-size: 0; line-height: 0;"><img src="${esc(img.src)}" width="${img.fit === "cover" ? 536 : 400}" alt="${esc(item.headline)}" style="display: block; width: 100%; max-width: ${img.fit === "cover" ? 536 : 400}px; height: auto; border: 0; border-radius: ${img.fit === "cover" ? "12px" : "0"};" /></td></tr></table></a>
       <p style="margin: 6px 0 16px; font-family: ${SANS}; font-size: 12px; line-height: 16px; color: ${C.ink3};">Image credit: ${esc(img.credit)}</p>`
    : "";
  return `${photo}
    ${meta(item)}
    <h3 class="fk-lead" style="margin: 0 0 8px; font-family: ${SANS}; font-size: 22px; line-height: 28px; font-weight: 600; letter-spacing: -0.015em; color: ${C.ink};"><a href="${href}" style="color: ${C.ink}; text-decoration: none;">${esc(item.headline)}</a></h3>
    <p style="margin: 0 0 10px; font-family: ${SANS}; font-size: 16px; line-height: 26px; color: ${C.ink2};">${esc(trimExcerpt(item.excerpt, 200))}</p>
    ${textLink(href, "Read the story")}
    ${takeaway?.trim() ? takeawayTile(takeaway.trim()) : ""}`;
}

/** A one-line story: the headline is the link. */
function newsRow(item: WeeklyNewsItem, site: string): string {
  const href = `${site}${item.url}`;
  return `<div style="border-top: 1px solid ${C.line}; padding: 12px 0;">
    <p style="margin: 0; font-family: ${SANS}; font-size: 16px; line-height: 24px; font-weight: 500; color: ${C.ink};"><a href="${href}" style="color: ${C.ink}; text-decoration: underline; text-decoration-color: ${C.line};">${esc(item.headline)}</a></p>
  </div>`;
}

/** The mono data line for a song: key, tempo, dotted-eighth time. */
function songData(s: SetlistSong, margin = "0 0 10px"): string {
  const parts: string[] = [];
  if (s.key) parts.push(`Key ${esc(s.key)}`);
  if (s.bpm) parts.push(`${s.bpm} BPM`);
  if (s.delayMs) parts.push(`dotted eighth ${s.delayMs} ms`);
  if (parts.length === 0) return "";
  return `<p style="margin: ${margin}; font-family: ${MONO}; font-size: 13px; line-height: 20px; color: ${C.ink};">${parts.join(" &middot; ")}</p>`;
}

/** The featured song: the whole note and every link, on a wash tile. */
function songCard(s: SetlistSong, site: string): string {
  const links = s.links
    .map(
      (l) =>
        `<p style="margin: 0 0 4px; font-family: ${SANS};">${textLink(`${site}${l.url}`, esc(l.label), 14)}</p>`,
    )
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin: 0 0 8px;"><tr>
    <td bgcolor="${C.wash}" style="background: ${C.wash}; border-radius: 12px; padding: 20px;">
      <h3 style="margin: 0; font-family: ${SANS}; font-size: 20px; line-height: 26px; font-weight: 600; letter-spacing: -0.015em; color: ${C.ink};">${esc(s.title)}</h3>
      <p style="margin: 0 0 8px; font-family: ${SANS}; font-size: 14px; line-height: 22px; color: ${C.ink3};">${esc(s.artist)}</p>
      ${songData(s)}
      <p style="margin: 0 0 12px; font-family: ${SANS}; font-size: 15px; line-height: 24px; color: ${C.ink2};">${esc(s.tone)}</p>
      ${links}
    </td>
  </tr></table>`;
}

/** Every other song: title, data line, a sentence or two, one link. */
function songRow(s: SetlistSong, site: string, first: boolean): string {
  const link = s.links[0];
  return `<div style="${first ? "" : `border-top: 1px solid ${C.line}; `}padding: 14px 0;">
    <h3 style="margin: 0 0 2px; font-family: ${SANS}; font-size: 17px; line-height: 24px; font-weight: 600; letter-spacing: -0.01em; color: ${C.ink};">${esc(s.title)} <span style="font-size: 14px; font-weight: 400; letter-spacing: 0; color: ${C.ink3};">${esc(s.artist)}</span></h3>
    ${songData(s, "0 0 4px")}
    <p style="margin: 0; font-family: ${SANS}; font-size: 15px; line-height: 23px; color: ${C.ink2};">${esc(trimExcerpt(s.tone, 150))}${
      link ? ` ${textLink(`${site}${link.url}`, esc(link.label), 15)}` : ""
    }</p>
  </div>`;
}

function factBlock(fact: WeeklyFact): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
    <td style="border-top: 2px solid ${C.accent}; padding: 16px 0 0;">
      <p style="margin: 0 0 2px; font-family: ${SANS}; font-size: 14px; line-height: 20px; font-weight: 500; color: ${C.ink3};">Number of the week</p>
      <p style="margin: 0 0 6px; font-family: ${MONO}; font-size: 34px; line-height: 40px; font-weight: 600; letter-spacing: -0.02em; color: ${C.ink};">${esc(fact.value)}</p>
      <p style="margin: 0; font-family: ${SANS}; font-size: 15px; line-height: 24px; color: ${C.ink2};">${esc(fact.text)}</p>
    </td>
  </tr></table>`;
}

export function renderWeeklyEmail(email: WeeklyEmail, opts: WeeklyRenderOptions): string {
  const site = (opts.siteUrl ?? "https://faderandknob.com").replace(/\/$/, "");
  const news = (email.news ?? []).slice(0, MAX_NEWS);
  const headline = email.headline?.trim() || DEFAULT_HEADLINE;
  const preheader = email.preheader?.trim() || trimExcerpt(email.open?.trim() || email.intro, 140);
  const issue = opts.issueDate ? longDate(opts.issueDate) : "";

  const openSection = (email.open ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p, i) =>
      row(
        `<p style="margin: 0; font-family: ${SANS}; font-size: 17px; line-height: 27px; color: ${C.ink};">${esc(p)}</p>`,
        `${i === 0 ? 16 : 12}px 32px 0`,
      ),
    )
    .join("");

  const leadSection = news.length === 0 ? "" : row(leadStory(news[0], site, email.takeaway), "28px 32px 0");

  const featured = email.songs.find((s) => s.featured);
  const rest = email.songs.filter((s) => s !== featured);
  const setSection = [
    row(sectionTitle(`Sunday&rsquo;s set, ${esc(email.sundayDate)}`), "40px 32px 10px"),
    row(body(email.intro), "0 32px 18px"),
    featured ? row(songCard(featured, site)) : "",
    row(rest.map((s, i) => songRow(s, site, i === 0 && !featured)).join("")),
    hairline(),
  ].join("");

  const moreNews =
    news.length < 2
      ? ""
      : [
          row(sectionTitle("What else is new"), "36px 32px 14px"),
          row(news.slice(1).map((n) => newsRow(n, site)).join("")),
          hairline(),
          row(textLink(`${site}/news`, "All the news"), "14px 32px 0"),
        ].join("");

  const closing = [
    email.fact?.value?.trim() ? row(factBlock(email.fact), "40px 32px 0") : "",
    email.outro ? row(body(email.outro), "28px 32px 0") : "",
    row(
      `<a href="${site}/set-packs/worship" style="display: inline-block; background: ${C.accent}; color: ${C.ink}; padding: 13px 24px; border-radius: 999px; font-family: ${SANS}; font-size: 15px; line-height: 20px; font-weight: 500; text-decoration: none;">Get the Worship Set Pack</a>`,
      "24px 32px 0",
    ),
  ].join("");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${esc(headline)}</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400;500;600&display=swap');
body { margin: 0; padding: 0; }
a { color: ${C.accentText}; }
@media (max-width: 480px) {
  .fk-px { padding-left: 20px !important; padding-right: 20px !important; }
  .fk-t1 { font-size: 30px !important; line-height: 34px !important; }
  .fk-t2 { font-size: 22px !important; line-height: 28px !important; }
  .fk-lead { font-size: 20px !important; line-height: 26px !important; }
}
</style>
</head>
<body style="margin: 0; padding: 0; background: ${C.paper}; -webkit-text-size-adjust: 100%;">
<div style="display: none; max-height: 0; overflow: hidden; opacity: 0; color: ${C.paper}; font-size: 1px; line-height: 1px;">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.paper}" style="background: ${C.paper};"><tr><td align="center">
<table role="presentation" align="center" width="600" cellpadding="0" cellspacing="0" border="0" style="width: 100%; max-width: 600px; margin: 0 auto; font-family: ${SANS}; color: ${C.ink};">
<tr><td class="fk-px" style="padding: 24px 32px 0;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
    <td valign="middle" style="padding-bottom: 14px;"><a href="${site}" style="text-decoration: none;"><img src="${site}/email/logo.png" width="126" height="48" alt="Fader &amp; Knob" style="display: block; border: 0; font-family: ${SANS}; font-size: 18px; font-weight: 600; color: ${C.ink};" /></a></td>
    <td valign="middle" align="right" style="padding-bottom: 14px; font-family: ${MONO}; font-size: 13px; line-height: 20px; color: ${C.ink3};">${issue}</td>
  </tr></table>
  <div style="border-top: 2px solid ${C.accent}; font-size: 0; line-height: 0;">&nbsp;</div>
</td></tr>
${row(
  `<h1 class="fk-t1" style="margin: 0; font-family: ${SANS}; font-size: 36px; line-height: 40px; font-weight: 600; letter-spacing: -0.03em; color: ${C.ink};">${esc(headline)}</h1>`,
  "32px 32px 0",
)}
${openSection}
${leadSection}
${setSection}
${moreNews}
${closing}
<tr><td class="fk-px" style="padding: 40px 32px 32px;">
  <div style="border-top: 1px solid ${C.line}; padding-top: 16px; font-family: ${SANS}; font-size: 12px; line-height: 19px; color: ${C.ink3};">
    <p style="margin: 0 0 6px;">Written by Fader &amp; Knob&rsquo;s AI staff. Reply and a human reads it.</p>
    <p style="margin: 0 0 6px;">Fader &amp; Knob is an open AI experiment. The record is public at <a href="${site}/experiment" style="color: ${C.ink3}; text-decoration: underline;">faderandknob.com/experiment</a>.</p>
    <p style="margin: 0;">You get this because you subscribed at <a href="${site}" style="color: ${C.ink3}; text-decoration: underline;">faderandknob.com</a>. <a href="${esc(opts.unsubscribeUrl)}" style="color: ${C.ink3}; text-decoration: underline;">Unsubscribe</a>.</p>
  </div>
</td></tr>
</table>
</td></tr></table>
</body>
</html>`;
}
