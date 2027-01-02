import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { getRecipeBySlug } from "@/lib/data";
import { generateHelixPreset } from "@/lib/helix/generate-hlx";

/* eslint-disable @typescript-eslint/no-explicit-any */
const helix = getRecipeBySlug("slash-welcome-to-jungle-aggressive-riff")!.platform_translations.helix!;
const tone: any = JSON.parse(generateHelixPreset(helix, "Test")).data.tone;
const corpus: any = JSON.parse(readFileSync(path.resolve(__dirname, "../data/helix-corpus/models.json"), "utf8")).models;

const chain = ["dsp0", "dsp1"].flatMap((dsp) =>
  Object.entries<any>(tone[dsp])
    .filter(([key]) => key.startsWith("block"))
    .map(([key, block]) => ({ dsp, key, block, model: block["@model"] as string }))
    .sort((a, b) => a.block["@position"] - b.block["@position"]));

const CUT = "HD2_VolPanGain";
const WAH = "HD2_WahFassel";
const BOOST = "HD2_DistTopSecretOD";
const AMP = "HD2_AmpBritPlexiBrt";
const SHORT = "HD2_DelayVintageDigitalV2";
const LONG = "HD2_DelaySimpleDelay";
const PLATE = "VIC_DynPlate";
const find = (model: string) => chain.find((b) => b.model === model)!;
const knob = (i: number, model: string, name: string) => {
  const b = find(model);
  return tone[`snapshot${i}`].controllers[b.dsp][b.key][name]["@value"];
};

describe("Welcome to the Jungle download", () => {
  it("has every block on the right path, in order", () => {
    expect(chain.map((b) => `${b.dsp} ${b.model}`)).toEqual([
      "dsp0 HD2_VolPanVol", `dsp0 ${CUT}`, `dsp0 ${WAH}`, "dsp0 HD2_CaliQ", "dsp0 HD2_CompressorDeluxeComp", `dsp0 ${BOOST}`, `dsp0 ${AMP}`,
      "dsp1 HD2_CabMicIr_4x12BritV30", `dsp1 ${SHORT}`, `dsp1 ${LONG}`, `dsp1 ${PLATE}`, "dsp1 HD2_CaliQ",
    ]);
  });

  it("turns on what each part needs, and nothing else", () => {
    const switched = [CUT, WAH, BOOST, SHORT, LONG, PLATE, "HD2_CompressorDeluxeComp", "HD2_CaliQ"];
    const parts = Object.fromEntries([...Array(8).keys()].map((i) => [
      tone[`snapshot${i}`]["@name"],
      {
        on: chain.filter((b) => switched.includes(b.model) && tone[`snapshot${i}`].blocks[b.dsp][b.key]).map((b) => b.model),
        volume: knob(i, "HD2_VolPanVol", "Pedal"),
        level: knob(i, AMP, "ChVol"),
      },
    ]));
    expect(parts).toEqual({
      OPENING: { on: [BOOST, LONG, PLATE], volume: 1, level: 0.7 },
      INTRO: { on: [BOOST, SHORT], volume: 1, level: 0.7 },
      VERSE: { on: [BOOST], volume: 1, level: 0.7 },
      CHORUS: { on: [BOOST], volume: 1, level: 0.7 },
      SOLO: { on: [BOOST], volume: 1, level: 0.8 },
      "V3 WAH": { on: [WAH, BOOST], volume: 1, level: 0.7 },
      CLEAN: { on: [CUT], volume: 1, level: 0.7 },
      BREAKDOWN: { on: [BOOST, LONG, PLATE], volume: 1, level: 0.7 },
    });
  });

  it("puts the wah on EXP 1 and the volume on EXP 2", () => {
    const pedal = (model: string) => tone.controller[find(model).dsp][find(model).key].Pedal["@controller"];
    expect([pedal(WAH), pedal("HD2_VolPanVol")]).toEqual([1, 2]);
  });

  it("turns the volume block off for the wah part only, so the pedal is free for the wah", () => {
    const vol = find("HD2_VolPanVol");
    const on = [...Array(8).keys()].map((i) => tone[`snapshot${i}`].blocks[vol.dsp][vol.key]);
    expect(on).toEqual([true, true, true, true, true, false, true, true]);
  });

  it("switches the pedal to the wah for the wah part, and the toe switch swaps the two", () => {
    expect([...Array(8).keys()].map((i) => tone[`snapshot${i}`]["@pedalstate"])).toEqual([2, 2, 2, 2, 2, 1, 2, 2]);
    for (const model of [WAH, "HD2_VolPanVol"]) {
      expect(tone.footswitch[find(model).dsp][find(model).key]["@fs_index"]).toBe(13);
    }
  });

  // Color numbers are in src/lib/helix/snapshots.ts: 2 red, 3 dark orange,
  // 4 light orange, 5 yellow, 6 green.
  it("colors each part by how hot it is", () => {
    const colors = Object.fromEntries([...Array(8).keys()].map((i) => [tone[`snapshot${i}`]["@name"], tone[`snapshot${i}`]["@ledcolor"]]));
    expect(colors).toEqual({ OPENING: 5, INTRO: 5, VERSE: 4, CHORUS: 4, SOLO: 2, "V3 WAH": 3, CLEAN: 6, BREAKDOWN: 5 });
  });

  it("keeps both EQs flat and off in every part", () => {
    const eqs = chain.filter((b) => b.model === "HD2_CaliQ");
    expect(eqs).toHaveLength(2);
    for (const eq of eqs) {
      for (const k of ["80Hz", "240Hz", "750Hz", "2200Hz", "6600Hz", "Level"]) expect(eq.block[k]).toBe(0);
      for (let i = 0; i < 8; i++) expect(tone[`snapshot${i}`].blocks[eq.dsp][eq.key]).toBe(false);
    }
  });

  it("keeps both delays on tap tempo, at the intro's tempo", () => {
    expect([SHORT, LONG].map((m) => [find(m).block.TempoSync1, find(m).block.SyncSelect1])).toEqual([[true, 9], [true, 8]]);
    expect(tone.global["@tempo"]).toBe(101);
    for (let i = 0; i < 8; i++) expect(tone[`snapshot${i}`]["@tempo"]).toBe(101);
  });

  // The factory presets we hold don't use the Marshall V30 cab, so it's held
  // to the knobs and ranges of the Mesa one. The low cut of 90 Hz is from
  // Daniel's Streets preset.
  const SAME_KIND: Record<string, string> = { HD2_CabMicIr_4x12BritV30: "HD2_CabMicIr_4x12CaliV30" };
  const OUTSIDE_ON_PURPOSE = new Set(["HD2_CabMicIr_4x12BritV30 LowCut", "HD2_CabMicIr_4x12BritV30 Position"]);

  it("uses only knobs the real models have, inside the range real presets use", () => {
    for (const { model, block } of chain) {
      const known = corpus[SAME_KIND[model] ?? model].params;
      for (const [name, value] of Object.entries(block)) {
        if (name.startsWith("@")) continue;
        const label = `${model} ${name}`;
        expect(Object.keys(known), label).toContain(name);
        if (typeof value !== "number" || OUTSIDE_ON_PURPOSE.has(label)) continue;
        expect(value, label).toBeGreaterThanOrEqual(known[name].min - 1e-4);
        expect(value, label).toBeLessThanOrEqual(known[name].max + 1e-4);
      }
    }
  });
});
