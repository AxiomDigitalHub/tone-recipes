import type { GearKind } from "@/lib/gear/draw";
import type { SourceId } from "./sources";

/**
 * Shapes for the /helix and /katana reference libraries.
 *
 * Copy fields marked "inline" take two bits of markdown and nothing else:
 * [link text](/path or https://url) and **bold**. <Inline> renders them.
 */

export type LibraryId = "helix" | "katana";

export interface LibrarySection {
  title: string;
  /** Inline. Shown before the steps or list. */
  body?: string[];
  /** Inline. A numbered list the reader follows in order. */
  steps?: string[];
  /** Inline. */
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
  /** Inline. Shown after the steps, list, or table. */
  after?: string[];
}

/** One task from the user guide, at /<library>/guide/<slug>. */
export interface GuidePage {
  slug: string;
  title: string;
  /** Under 55 characters: the layout adds "| Fader & Knob". */
  seoTitle: string;
  description: string;
  /** One line for the guide index. */
  summary: string;
  /** Inline. The direct answer, set as the lead. */
  answer: string;
  /** Which units the button names are for. */
  covers: string;
  sections: LibrarySection[];
  sources: SourceId[];
  /** Blog post slugs. */
  related: string[];
}

export interface Tip {
  id: string;
  title: string;
  /** Inline. */
  body: string[];
  source: SourceId;
  more?: { label: string; href: string };
}

export interface HistoryPoint {
  when: string;
  /** Inline. */
  what: string;
}

/** A piece of gear with its own page, at /helix/models/<slug> or /katana/amps/<slug>. */
export interface ClassicPage {
  slug: string;
  /** What the unit calls it. */
  name: string;
  /** The real gear, short: "Marshall Super Lead 100". */
  original: string;
  seoTitle: string;
  description: string;
  /** Drawing: kind, colors, and the knob positions to draw. */
  art: { kind: GearKind; color?: string; cloth?: string; vals?: number[] };
  /** Inline. The direct answer, set as the lead. */
  answer: string;
  /** Inline paragraphs. */
  about: string[];
  history: HistoryPoint[];
  /** Inline. What the model is good at. */
  does: string[];
  /** Inline. How to start the knobs, and why. */
  start: string[];
  /** Block names in recipe data that count as this gear. */
  match: string[];
  /** Setting keys to summarize from our recipes, in panel order. */
  knobs: { key: string; label: string; unit?: string }[];
  sources: SourceId[];
  /** /gear/<slug>, when we have a page for the original. */
  gear?: string;
  /** Blog post slugs. */
  related: string[];
}

export interface Tutorial {
  title: string;
  by: string;
  url: string;
  kind: "video" | "article";
  /** "27 min". Videos only. */
  length?: string;
  year?: string;
  learn: string;
  suits: string;
}

export interface TutorialGroup {
  title: string;
  blurb: string;
  items: Tutorial[];
}
