import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { toneRecipes } from "@/lib/data";
import { generateHelixPreset } from "@/lib/helix/generate-hlx";
import type { PlatformBlock, PlatformTranslation } from "@/types/recipe";

vi.spyOn(console, "warn").mockImplementation(() => {});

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

  it("refuses a knob the block doesn't have", () => {
    const bad = { ...wah, hlx: { ...wah.hlx, expression: { Nope: "EXP1" as const } } };
    expect(() => toneOf({ ...chain, chain_blocks: [bad, ...chain.chain_blocks.slice(1)] })).toThrow(/no knob called Nope/);
  });
});

describe("the volume pedal", () => {
  const volume = block("Volume Pedal", "Volume/Pan", { settings: { Pedal: 1 } });
  const withVolume = { ...chain, chain_blocks: [volume, ...chain.chain_blocks] };

  it("is on EXP 2, and the wah stays on EXP 1", () => {
    const { controller } = toneOf(withVolume);
    expect(controller.dsp0.block0.Pedal["@controller"]).toBe(2);
    expect(controller.dsp0.block1.Pedal["@controller"]).toBe(1);
  });

  it("keeps a volume that a part sets for itself", () => {
    const tone = toneOf({
      ...withVolume,
      snapshots: [1, 0.3].map((Pedal, i) => ({ name: `P${i}`, notes: "", changes: [{ block: "Volume Pedal", settings: { Pedal } }] })),
    });
    expect(tone.controller.dsp0.block0.Pedal["@controller"]).toBe(2);
    expect([0, 1].map((i) => tone[`snapshot${i}`].controllers.dsp0.block0.Pedal["@value"])).toEqual([1, 0.3]);
  });

  it("uses the number a real export gives a volume pedal on EXP 2", () => {
    const real = JSON.parse(readFileSync(path.resolve(__dirname, "../scripts/reference-preset.hlx"), "utf8")).data.tone;
    expect(real.dsp0.block5["@model"]).toBe("HD2_VolPanVol");
    expect(real.controller.dsp0.block5.Pedal["@controller"]).toBe(2);
  });

  it("is on EXP 2 in every recipe that has one", () => {
    let count = 0;
    for (const r of toneRecipes) {
      const helix = r.platform_translations.helix;
      if (!helix?.chain_blocks?.length) continue;
      const tone = toneOf(helix);
      for (const dsp of ["dsp0", "dsp1"]) {
        for (const [key, b] of Object.entries<any>(tone[dsp])) {
          if (b?.["@model"] !== "HD2_VolPanVol") continue;
          count++;
          expect(tone.controller[dsp]?.[key]?.Pedal?.["@controller"], r.slug).toBe(2);
          expect(typeof tone.snapshot0.controllers[dsp][key].Pedal["@value"], r.slug).toBe("number");
        }
      }
    }
    expect(count).toBeGreaterThan(50);
  });

  it("leaves EXP 2 to itself: no recipe with a volume pedal tells players to put anything else there", () => {
    for (const r of toneRecipes) {
      const blocks = r.platform_translations.helix?.chain_blocks ?? [];
      if (!blocks.some((b) => b.block_name === "Volume Pedal")) continue;
      for (const b of blocks) {
        expect(b.notes ?? "", `${r.slug}: ${b.block_name}`).not.toMatch(b.block_name === "Volume Pedal" ? /EXP 1/ : /EXP 2/);
      }
    }
  });

  it.each([
    ["dimebag-walk-groove-metal", ["HD2_WahChrome", "HD2_PitchPitchWham"]],
    ["slash-welcome-to-jungle-aggressive-riff", ["HD2_Wah"]],
    ["bellamy-plug-in-baby-fuzz-whammy", ["HD2_PitchPitchWham"]],
  ])("%s has its wah or Whammy on EXP 1", (slug, models) => {
    const tone = toneOf(toneRecipes.find((r) => r.slug === slug)!.platform_translations.helix!);
    for (const model of models) {
      const [key] = Object.entries<any>(tone.dsp0).find(([, b]) => b?.["@model"]?.startsWith(model))!;
      expect(tone.controller.dsp0[key].Pedal["@controller"]).toBe(1);
    }
  });
});

describe("one pedal for volume and wah, as in Daniel's Sweet Child preset", () => {
  const his = JSON.parse(readFileSync(path.resolve(__dirname, "fixtures/sweet-child-daniel.hlx"), "utf8")).data.tone;
  const volume = block("Volume Pedal", "Volume/Pan", { settings: { Pedal: 1 } });
  const weeper = { ...wah, block_name: "Weeper", enabled: false };
  const both = { ...chain, chain_blocks: [volume, weeper, ...chain.chain_blocks.filter((b) => b !== wah)] };
  const withParts = {
    ...both,
    snapshots: [0, 1, 2, 3, 4, 5].map((i) => ({
      name: `P${i}`, notes: "", changes: i === 4 ? [{ block: "Weeper", enabled: true }] : [],
    })),
  };

  it("matches his toe switch, pedal, and on/off in every part", () => {
    const tone = toneOf(withParts);
    expect(tone.footswitch).toEqual(his.footswitch);
    for (let i = 0; i < 6; i++) {
      expect(tone[`snapshot${i}`]["@pedalstate"], `part ${i}`).toBe(his[`snapshot${i}`]["@pedalstate"]);
      for (const key of ["block0", "block1"]) {
        expect(tone[`snapshot${i}`].blocks.dsp0[key], `part ${i} ${key}`).toBe(his[`snapshot${i}`].blocks.dsp0[key]);
      }
    }
  });

  it("loads on the wah when the wah is what the preset opens on", () => {
    const tone = toneOf({ ...both, chain_blocks: both.chain_blocks.map((b) => (b === weeper ? { ...b, enabled: true } : b)) });
    expect([tone.global["@pedalstate"], tone.snapshot0["@pedalstate"]]).toEqual([1, 1]);
    expect([tone.dsp0.block0["@enabled"], tone.dsp0.block1["@enabled"]]).toEqual([false, true]);
    expect(tone.snapshot0.blocks.dsp0).toMatchObject({ block0: false, block1: true });
    expect(tone.footswitch.dsp0.block1["@fs_enabled"]).toBe(true);
  });

  it("leaves the volume pedal alone when the wah is parked, or there isn't one", () => {
    const parked = { ...weeper, enabled: true, hlx: undefined };
    for (const blocks of [[volume, parked], [volume]]) {
      const tone = toneOf({ ...both, chain_blocks: [...blocks, ...both.chain_blocks.slice(2)] });
      expect(tone.footswitch).toEqual({});
      expect(tone.snapshot0["@pedalstate"]).toBe(2);
      expect(tone.snapshot0.blocks.dsp0.block0).toBe(true);
    }
  });

  it("loads on EXP 1 when the wah is the only thing on a pedal, and keeps it on or off", () => {
    for (const enabled of [true, false]) {
      const tone = toneOf({ ...both, chain_blocks: [{ ...weeper, enabled }, ...both.chain_blocks.slice(2)] });
      const snapshots = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => tone[`snapshot${i}`]["@pedalstate"]);
      expect([tone.global["@pedalstate"], ...snapshots]).toEqual(Array(9).fill(1));
      expect(tone.footswitch).toEqual({});
      expect(tone.snapshot0.blocks.dsp0.block0).toBe(enabled);
    }
  });

  it("puts every recipe's wah on EXP 1, except the ones parked in one spot", () => {
    // Each loads where its page parks it.
    const parked: Record<string, number> = {
      "rhoads-crazy-train-lead": 0.7, "mccready-alive-solo": 0.55, "homme-green-machine-riff": 0.45,
      "scholz-peace-of-mind-lead": 0.6, "tatler-lightning-to-the-nations-riff": 0.35, "howe-roundabout-lead": 0.45,
    };
    const loose: Record<string, unknown> = {};
    for (const r of toneRecipes) {
      const helix = r.platform_translations.helix;
      if (!helix?.chain_blocks?.length) continue;
      const tone = toneOf(helix);
      for (const dsp of ["dsp0", "dsp1"]) {
        for (const [key, b] of Object.entries<any>(tone[dsp])) {
          if (!b?.["@model"]?.startsWith("HD2_Wah")) continue;
          if (tone.controller[dsp]?.[key]?.Pedal?.["@controller"] !== 1) loose[r.slug] = b.Pedal;
        }
      }
    }
    expect(loose).toEqual(parked);
  });
});

describe("snapshot colors", () => {
  const colored = (color?: "red" | "green") => toneOf({ ...chain, snapshots: [{ name: "A", color, notes: "", changes: [] }] });

  it("writes the color's place in Helix's list, and lets Helix pick without one", () => {
    expect([colored("red"), colored("green"), colored()].map((t) => t.snapshot0["@ledcolor"])).toEqual([2, 6, 0]);
  });

  it("gives every part of every song a color", () => {
    const parts = toneRecipes.flatMap((r) => r.platform_translations.helix?.snapshots ?? []);
    expect(parts.length).toBeGreaterThan(0);
    for (const part of parts) expect(part.color, part.name).toBeDefined();
  });
});
