import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { getRecipeBySlug } from "@/lib/data";
import { generateHelixPreset } from "@/lib/helix/generate-hlx";

/* eslint-disable @typescript-eslint/no-explicit-any */
const helix = getRecipeBySlug("slash-sweet-child-o-mine-lead")!.platform_translations.helix!;
const tone: any = JSON.parse(generateHelixPreset(helix, "Test")).data.tone;
const corpus: any = JSON.parse(
  readFileSync(path.resolve(__dirname, "../data/helix-corpus/models.json"), "utf8"),
).models;

const chain = ["dsp0", "dsp1"].flatMap((dsp) =>
  Object.entries<any>(tone[dsp])
    .filter(([key]) => key.startsWith("block"))
    .map(([key, block]) => ({ dsp, key, block, model: block["@model"] as string }))
    .sort((a, b) => a.block["@position"] - b.block["@position"]));

/** Models that are on in one snapshot, leaving out the ones that never change. */
const on = (i: number) =>
  chain.filter((b) => tone[`snapshot${i}`].blocks[b.dsp][b.key]).map((b) => b.model)
    .filter((m) => m !== "HD2_VolPanVol" && m !== "VIC_DynPlate");

const MARSHALL = ["HD2_AmpBritPlexiBrt", "HD2_CabMicIr_4x12Greenback25"];
const ECHO = "HD2_DelayVintageDigitalV2";
const BOOST = "HD2_DistTopSecretOD";
const WAH = "HD2_WahFassel";

describe("Sweet Child O' Mine download", () => {
  it("puts every block in the file, in order", () => {
    expect(chain.map((b) => b.model)).toEqual([
      "HD2_VolPanVol", WAH, "HD2_CaliQ", "HD2_CompressorDeluxeComp", BOOST,
      "HD2_AmpJazzRivet120", "HD2_AmpBritPlexiBrt",
      "HD2_CabMicIr_4x12Greenback25", "HD2_CabMicIr_2x12JazzRivet", "HD2_Chorus70sChorus",
      ECHO, "VIC_DynPlate", "HD2_CaliQ",
    ]);
  });

  it("turns on what each part needs, and nothing else", () => {
    expect(Object.fromEntries([...Array(6).keys()].map((i) => [tone[`snapshot${i}`]["@name"], on(i).sort()]))).toEqual({
      INTRO: [...MARSHALL, ECHO].sort(),
      VERSE: ["HD2_CompressorDeluxeComp", "HD2_AmpJazzRivet120", "HD2_CabMicIr_2x12JazzRivet", "HD2_Chorus70sChorus"].sort(),
      CHORUS: [...MARSHALL, BOOST].sort(),
      "SOLO 1": [...MARSHALL, BOOST, ECHO].sort(),
      "SOLO 2": [...MARSHALL, BOOST, ECHO, WAH].sort(),
      BREAKDOWN: [...MARSHALL].sort(),
    });
  });

  it("keeps both EQs flat and off in every part", () => {
    const eqs = chain.filter((b) => b.model === "HD2_CaliQ");
    expect(eqs).toHaveLength(2);
    for (const eq of eqs) {
      for (const knob of ["80Hz", "240Hz", "750Hz", "2200Hz", "6600Hz", "Level"]) expect(eq.block[knob]).toBe(0);
      for (let i = 0; i < 6; i++) expect(tone[`snapshot${i}`].blocks[eq.dsp][eq.key]).toBe(false);
    }
  });

  it("keeps the echo on tap tempo, at the song's 125 BPM", () => {
    const echo = chain.find((b) => b.model === ECHO)!.block;
    expect(echo.TempoSync1).toBe(true);
    expect(echo.SyncSelect1).toBe(7); // quarter-note triplet
    // In stereo, Scale sets the right side's time as a share of the left. 1 keeps both on the note.
    expect([echo["@stereo"], echo.Scale]).toEqual([true, 1]);
    expect(tone.global["@tempo"]).toBe(125);
    for (let i = 0; i < 6; i++) expect(tone[`snapshot${i}`]["@tempo"]).toBe(125);
  });

  // Values taken from our own hands-on choices, or from Daniel's Streets
  // preset, that sit outside the 256 factory presets.
  const OUTSIDE_ON_PURPOSE = new Set([
    "HD2_CabMicIr_4x12Greenback25 LowCut",
    "HD2_CabMicIr_2x12JazzRivet LowCut",
    "HD2_CabMicIr_2x12JazzRivet HighCut",
  ]);

  it("uses only knobs the real models have, inside the range real presets use", () => {
    for (const { model, block } of chain) {
      const known = corpus[model]?.params ?? {};
      if (model === "HD2_VolPanVol") continue;
      for (const [knob, value] of Object.entries(block)) {
        if (knob.startsWith("@")) continue;
        const label = `${model} ${knob}`;
        expect(Object.keys(known), label).toContain(knob);
        if (typeof value !== "number" || OUTSIDE_ON_PURPOSE.has(label)) continue;
        expect(value, label).toBeGreaterThanOrEqual(known[knob].min - 1e-4);
        expect(value, label).toBeLessThanOrEqual(known[knob].max + 1e-4);
      }
    }
  });

  it("keeps both amps on path 1, and starts path 2A at the cabs", () => {
    expect(chain.filter((b) => b.dsp === "dsp0").map((b) => b.model).at(-1)).toBe("HD2_AmpBritPlexiBrt");
    expect(chain.find((b) => b.dsp === "dsp1")!.model).toBe("HD2_CabMicIr_4x12Greenback25");
    expect(tone.dsp0.outputA["@output"]).toBe(2);
  });

  it("puts the volume on EXP 2, the wah on EXP 1, and nothing else on a pedal", () => {
    const pedal = (controller: number) => ({
      Pedal: { "@controller": controller, "@min": 0, "@max": 1, "@snapshot_disable": false },
    });
    const wah = chain.find((b) => b.model === WAH)!;
    const volume = chain.find((b) => b.model === "HD2_VolPanVol")!;
    expect(volume.dsp).toBe(wah.dsp);
    expect(tone.controller).toEqual({
      [wah.dsp]: { [volume.key]: pedal(2), [wah.key]: pedal(1) },
    });
  });

  it("writes the chorus the way real presets do", () => {
    const chorus = chain.find((b) => b.model === "HD2_Chorus70sChorus")!.block;
    expect(chorus["@type"]).toBe(0);
    expect(chorus).not.toHaveProperty("@trails");
  });
});
