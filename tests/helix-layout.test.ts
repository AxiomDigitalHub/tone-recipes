import { describe, expect, it } from "vitest";
import { generateHelixPreset } from "@/lib/helix/generate-hlx";
import type { PlatformBlock, PlatformTranslation } from "@/types/recipe";

/* eslint-disable @typescript-eslint/no-explicit-any */
const block = (block_name: string, block_category: string, rest: Partial<PlatformBlock> = {}): PlatformBlock => ({
  position: 1, block_name, block_category, original_gear: "", settings: {}, notes: "", ...rest,
});
const wah = block("Fassel", "Wah", {
  settings: { Pedal: 0.5 }, hlx: { model: "HD2_WahFassel", expression: { Pedal: "EXP1" } },
});
const chain: PlatformTranslation = {
  notes: "",
  helix_layout: "amp-ends-path-1",
  chain_blocks: [
    wah,
    block("Jazz Rivet 120", "Amp", { enabled: false }),
    block("Brit 2204", "Amp"),
    block("4x12 Greenback 25", "Cab"),
    block("70s Chorus", "Modulation", { hlx: { type: 0, stereo: true } }),
  ],
};
const toneOf = (t: PlatformTranslation): any => JSON.parse(generateHelixPreset(t, "Test")).data.tone;
const models = (dsp: any) => Object.keys(dsp).filter((k) => k.startsWith("block")).map((k) => dsp[k]["@model"]);

describe("the two-path layout", () => {
  it("keeps two amps on path 1, and starts path 2A at the cab", () => {
    const tone = toneOf(chain);
    expect(models(tone.dsp0)).toEqual(["HD2_WahFassel", "HD2_AmpJazzRivet120", "HD2_AmpBrit2204"]);
    expect(models(tone.dsp1)).toEqual(["HD2_Cab4x12Greenback25", "HD2_Chorus70sChorus"]);
  });

  it("writes a chorus as type 0 when the recipe asks, with no trails", () => {
    const chorus = toneOf(chain).dsp1.block1;
    expect([chorus["@type"], chorus["@stereo"], "@trails" in chorus]).toEqual([0, true, false]);
  });
});

describe("a knob on an expression pedal", () => {
  const value = { "@fs_enabled": false, "@value": 0.5 };

  it("puts the wah on EXP 1, with a value in every snapshot", () => {
    const tone = toneOf({
      ...chain,
      snapshots: ["RHYTHM", "SOLO"].map((name, i) => ({
        name, notes: "", changes: [{ block: "Fassel", enabled: i === 1 }],
      })),
    });
    expect(tone.controller.dsp0.block0.Pedal).toEqual({
      "@controller": 1, "@min": 0, "@max": 1, "@snapshot_disable": false,
    });
    for (const i of [0, 1]) expect(tone[`snapshot${i}`].controllers.dsp0.block0.Pedal).toEqual(value);
  });

  it("works on a recipe with no song parts", () => {
    const tone = toneOf(chain);
    expect(tone.controller.dsp0.block0.Pedal["@controller"]).toBe(1);
    expect(tone.snapshot0.controllers.dsp0.block0.Pedal).toEqual(value);
  });

  it("refuses a knob the block doesn't have, or one the snapshots also move", () => {
    const only = (b: PlatformBlock, extra = {}) => () => toneOf({ ...chain, chain_blocks: [b, ...chain.chain_blocks.slice(1)], ...extra });
    expect(only({ ...wah, hlx: { ...wah.hlx, expression: { Nope: "EXP1" } } })).toThrow(/no knob called Nope/);
    expect(only(wah, { snapshots: [{ name: "X", notes: "", changes: [{ block: "Fassel", settings: { Pedal: 1 } }] }] }))
      .toThrow(/both a pedal and the snapshots/);
  });
});
