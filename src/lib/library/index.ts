import { HELIX_CLASSICS } from "./helix-classics";
import { HELIX_GUIDE } from "./helix-guide";
import { HELIX_TIPS } from "./helix-tips";
import { KATANA_AMPS } from "./katana-amps";
import { KATANA_GUIDE } from "./katana-guide";
import { KATANA_TIPS } from "./katana-tips";
import { TUTORIALS } from "./tutorials";
import type { ClassicPage, GuidePage, LibraryId, Tip, TutorialGroup } from "./types";

export * from "./types";
export { SOURCES } from "./sources";

/** Change this when library copy changes. It dates the sitemap and the pages. */
export const LIBRARY_UPDATED = "2026-12-29";

export interface Library {
  id: LibraryId;
  /** "Helix library" */
  name: string;
  /** "Helix" */
  unit: string;
  guide: GuidePage[];
  tips: Tip[];
  tutorials: TutorialGroup[];
  classics: ClassicPage[];
  /** The page that lists the models, and the parent of each classic page. */
  models: { path: string; title: string };
  /** The presets page for the same unit. */
  platform: string;
}

export const LIBRARIES: Record<LibraryId, Library> = {
  helix: {
    id: "helix",
    name: "Helix library",
    unit: "Helix",
    guide: HELIX_GUIDE,
    tips: HELIX_TIPS,
    tutorials: TUTORIALS.helix,
    classics: HELIX_CLASSICS,
    models: { path: "/helix/models", title: "Models" },
    platform: "/platforms/helix",
  },
  katana: {
    id: "katana",
    name: "Katana library",
    unit: "Katana",
    guide: KATANA_GUIDE,
    tips: KATANA_TIPS,
    tutorials: TUTORIALS.katana,
    classics: KATANA_AMPS,
    models: { path: "/katana/amps", title: "Amp types" },
    platform: "/platforms/katana",
  },
};

export const getGuide = (id: LibraryId, slug: string) => LIBRARIES[id].guide.find((g) => g.slug === slug);
export const getClassic = (id: LibraryId, slug: string) => LIBRARIES[id].classics.find((c) => c.slug === slug);

/** Every library URL. The sitemap and the link test both read this. */
export function libraryPaths(): string[] {
  return (Object.keys(LIBRARIES) as LibraryId[]).flatMap((id) => {
    const lib = LIBRARIES[id];
    return [
      `/${id}`,
      lib.models.path,
      ...lib.classics.map((c) => `${lib.models.path}/${c.slug}`),
      ...(id === "katana" ? ["/katana/effects"] : []),
      `/${id}/guide`,
      ...lib.guide.map((g) => `/${id}/guide/${g.slug}`),
      `/${id}/tips`,
      `/${id}/tutorials`,
    ];
  });
}

export const isLibrary = (id: string): id is LibraryId => id in LIBRARIES;
