import { toneRecipes } from "@/lib/data";
import type { ToneRecipe } from "@/types/recipe";
import type { LibraryId, ClassicPage } from "./types";

/**
 * "Where our recipes set it": the middle value and the middle half of the
 * range for each knob, worked out from the recipes that use the block. It
 * updates itself when recipes change.
 */
export interface KnobSummary {
  label: string;
  typical: string;
  range: string;
}

interface Block { block_name: string; settings?: Record<string, unknown> }

const toNumber = (v: unknown): number | null => {
  const n = typeof v === "number" ? v : parseFloat(String(v));
  return Number.isFinite(n) ? n : null;
};

/** Block names carry suffixes such as "(Variation 2)", so match from the start. */
export const blockMatches = (blockName: string, names: string[]) =>
  names.some((n) => blockName === n || blockName.startsWith(`${n} `) || blockName.startsWith(`${n}(`));

const quantile = (sorted: number[], q: number) => {
  const pos = (sorted.length - 1) * q;
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
};

/** Some Katana recipes use 0 to 100 and some use 0 to 10. Bring them to 0 to 10. */
function toTenScale(values: Record<string, number>): Record<string, number> {
  const top = Math.max(0, ...Object.values(values));
  if (top <= 10) return values;
  return Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v / 10]));
}

export function recipeBlocks(library: LibraryId, recipe: ToneRecipe): Block[] {
  const t = recipe.platform_translations?.[library];
  return (t?.chain_blocks ?? []) as unknown as Block[];
}

export function recipesUsing(library: LibraryId, names: string[]): ToneRecipe[] {
  return toneRecipes.filter((r) => recipeBlocks(library, r).some((b) => blockMatches(b.block_name, names)));
}

/** Under this many recipes, a "typical" setting would only be one person's pick. */
const MIN_RECIPES = 5;

export function knobSummary(library: LibraryId, page: Pick<ClassicPage, "match" | "knobs">): KnobSummary[] {
  const rows = toneRecipes.flatMap((r) => {
    const block = recipeBlocks(library, r).find((b) => blockMatches(b.block_name, page.match));
    if (!block?.settings) return [];
    const values: Record<string, number> = {};
    for (const [k, v] of Object.entries(block.settings)) {
      const n = toNumber(v);
      if (n !== null) values[k] = n;
    }
    return [library === "katana" ? toTenScale(values) : values];
  });

  return page.knobs.flatMap(({ key, label, unit }) => {
    const keys = key.split("|");
    const values = rows
      .map((r) => keys.map((k) => r[k]).find((v) => v !== undefined))
      .filter((v): v is number => v !== undefined)
      .sort((a, b) => a - b);
    if (values.length < MIN_RECIPES) return [];
    const show = (n: number) => String(unit ? Math.round(n) : Math.round(n * 2) / 2);
    const suffix = unit === "%" ? "%" : unit ? ` ${unit}` : "";
    const lo = show(quantile(values, 0.25));
    const hi = show(quantile(values, 0.75));
    return [{ label, typical: `${show(quantile(values, 0.5))}${suffix}`, range: lo === hi ? `${lo}${suffix}` : `${lo} to ${hi}${suffix}` }];
  });
}
