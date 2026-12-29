import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import { getPostSlugs } from "@/lib/blog";
import { gearItems, toneRecipes } from "@/lib/data";
import { HELIX_GROUPS, HELIX_MODELS } from "@/lib/library/helix-models";
import { KATANA_EFFECTS } from "@/lib/library/katana-effects";
import { LIBRARIES, SOURCES, libraryPaths, type LibraryId } from "@/lib/library";
import { recipesUsing } from "@/lib/library/recipe-settings";

const ids = Object.keys(LIBRARIES) as LibraryId[];
const paths = new Set(libraryPaths());
const posts = new Set(getPostSlugs());
const APP = path.join(process.cwd(), "src/app");

/** Every string in the library, including the ones on hub and index pages. */
const strings: string[] = [];
const collect = (v: unknown): void => {
  if (typeof v === "string") strings.push(v);
  else if (Array.isArray(v)) v.forEach(collect);
  else if (v && typeof v === "object") Object.values(v).forEach(collect);
};
collect(LIBRARIES);
collect(KATANA_EFFECTS);
const files = [...ids.flatMap((id) => walk(path.join(APP, id))), ...walk(path.join(process.cwd(), "src/components/library"))];
const source = files.map((f) => fs.readFileSync(f, "utf8")).join("\n");

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
}

function resolves(href: string): boolean {
  const clean = href.split(/[?#]/)[0];
  if (/^\/(helix|katana)(\/|$)/.test(clean)) return paths.has(clean);
  const [, first, slug] = clean.split("/");
  if (first === "blog" && slug) return posts.has(slug);
  return fs.existsSync(path.join(APP, clean, "page.tsx")) || first === "platforms";
}

describe("library data", () => {
  it("has a route for every path, and no repeats", () => {
    expect(paths.size).toBe(libraryPaths().length);
    for (const id of ids) {
      for (const p of [...paths].filter((x) => x.startsWith(`/${id}`))) {
        const parts = p.split("/").filter(Boolean);
        const dir = parts.length === 3 ? [parts[0], parts[1], "[slug]"] : parts;
        expect(fs.existsSync(path.join(APP, ...dir, "page.tsx")), p).toBe(true);
      }
    }
  });

  it("links only to pages that exist", () => {
    const inline = strings.flatMap((s) => [...s.matchAll(/\]\((\/[^)\s]*)\)/g)].map((m) => m[1]));
    const props = ids.flatMap((id) => LIBRARIES[id].tips.flatMap((t) => (t.more ? [t.more.href] : [])));
    const jsx = [...source.matchAll(/href(?:=|: )"(\/[^"]*)"|\]\((\/[^)\s]*)\)/g)].map((m) => m[1] ?? m[2]);
    expect([...inline, ...props, ...jsx].filter((h) => !resolves(h))).toEqual([]);
  });

  it("points to real posts, gear, recipes, and sources", () => {
    const gear = new Set(gearItems.map((g) => g.slug));
    const recipes = new Set(toneRecipes.map((r) => r.slug));
    for (const id of ids) {
      const lib = LIBRARIES[id];
      for (const p of [...lib.guide, ...lib.classics]) {
        expect(p.related.filter((s) => !posts.has(s)), p.slug).toEqual([]);
        expect(p.sources.length, p.slug).toBeGreaterThan(0);
        expect(p.sources.filter((s) => !SOURCES[s]), p.slug).toEqual([]);
      }
      for (const c of lib.classics) if (c.gear) expect(gear.has(c.gear), c.gear).toBe(true);
      const hub = fs.readFileSync(path.join(APP, id, "page.tsx"), "utf8");
      const picks = hub.match(/slugs: \[([^\]]*)\]/)![1].match(/[a-z0-9-]+/g)!;
      expect(picks.filter((s) => !recipes.has(s))).toEqual([]);
      const posted = hub.match(/posts: \[([^\]]*)\]/)![1].match(/[a-z0-9-]+/g)!;
      expect(posted.filter((s) => !posts.has(s))).toEqual([]);
    }
  });

  it("keeps titles and descriptions within search limits", () => {
    for (const id of ids) {
      for (const p of [...LIBRARIES[id].guide, ...LIBRARIES[id].classics]) {
        expect(p.seoTitle.length, p.slug).toBeLessThanOrEqual(55);
        expect(p.description.length, p.slug).toBeLessThanOrEqual(160);
      }
    }
  });

  it("follows the house style", () => {
    const copy = strings.join("\n") + source;
    expect(copy).not.toMatch(/—/);
    expect(copy).not.toMatch(/\bwe (tested|tried|measured|played)\b/i);
    // Boss never says this. See KATANA_TIPS.
    expect(copy).not.toMatch(/Boss (says|recommends|tells you)[^.]*all the way up/i);
  });

  it("matches the Helix list to its groups and classics", () => {
    const groups = new Set(HELIX_GROUPS.map((g) => g.id));
    expect(HELIX_MODELS.filter((m) => !groups.has(m.group) || !m.name || !m.basedOn)).toEqual([]);
    for (const c of LIBRARIES.helix.classics) {
      expect(HELIX_MODELS.some((m) => m.slug === c.slug), c.slug).toBe(true);
      expect(recipesUsing("helix", c.match).length, c.slug).toBeGreaterThan(0);
    }
  });
});
