import { describe, expect, it } from "vitest";
import { getRecipeBySlug, toneRecipes } from "@/lib/data";
import { recipeToBlocks } from "@/components/v3/recipe-to-blocks";
import { dialsFor } from "@/lib/gear/recipe-gear";
import { generateHelixPreset } from "@/lib/helix/generate-hlx";
import { parseNoteValue } from "@/lib/helix/model-map";
import type { PlatformTranslation } from "@/types/recipe";

/* eslint-disable @typescript-eslint/no-explicit-any */
const toneOf = (t: PlatformTranslation): any => JSON.parse(generateHelixPreset(t, "Test")).data.tone;
const delays = (tone: any) =>
  ["dsp0", "dsp1"].flatMap((d) => Object.values<any>(tone[d])).filter((b) => b?.["@model"]?.includes("Delay"));

describe("delays on tap tempo", () => {
  it("reads a note value either way round, and leaves milliseconds alone", () => {
    expect(parseNoteValue("dotted 1/8")).toEqual(parseNoteValue("1/8 Dotted"));
    // Numbers Line 6 uses in its own presets.
    expect(["1/1", "1/4", "1/8 Dotted", "1/8", "1/16 Dotted"].map((n) => parseNoteValue(n)!.code)).toEqual([1, 6, 8, 9, 11]);
    for (const v of [350, "350ms", undefined]) expect(parseNoteValue(v)).toBeNull();
    expect(() => parseNoteValue("1/7")).toThrow(/note value/);
  });

  it("Streets: both delays follow the tap tempo, and the preset loads at 126", () => {
    const tone = toneOf(getRecipeBySlug("edge-where-the-streets-have-no-name")!.platform_translations.helix!);
    expect(tone.global["@tempo"]).toBe(126);
    for (let i = 0; i < 8; i++) expect(tone[`snapshot${i}`]["@tempo"]).toBe(126);
    expect(delays(tone).map((d) => [d["@model"], d.TempoSync1, d.SyncSelect1, Math.round(d.Time * 1000)])).toEqual([
      ["HD2_DelayElephantMan", true, 8, 357],
      ["HD2_DelayVintageDigitalV2", true, 6, 476],
    ]);
  });

  it("the page shows the note value, not milliseconds", () => {
    const times = recipeToBlocks(getRecipeBySlug("edge-where-the-streets-have-no-name")!, "helix")
      .flatMap((b) => dialsFor(b).filter((d) => d.key === "Time").map((d) => d.display));
    expect(times).toEqual(["1/8 Dotted", "1/4"]);
  });

  it("every recipe with a note-value delay names the song's tempo, and every one of its delays syncs", () => {
    for (const r of toneRecipes) {
      const helix = r.platform_translations.helix;
      if (!helix?.chain_blocks?.some((b) => parseNoteValue(b.settings.Time))) continue;
      expect(helix.tempo_bpm, r.slug).toBeGreaterThan(40);
      const tone = toneOf(helix);
      expect(tone.global["@tempo"]).toBe(helix.tempo_bpm);
      for (const d of delays(tone)) expect(d.TempoSync1, r.slug).toBe(true);
    }
  });
});
