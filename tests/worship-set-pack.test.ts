import { describe, expect, it } from "vitest";
import corpus from "../data/helix-corpus/models.json";
import { fitsOnDevice } from "@/lib/helix/dsp-costs";
import { WORSHIP_SNAPSHOTS, generateWorshipSetPack } from "@/lib/helix/generate-set-pack";

/* eslint-disable @typescript-eslint/no-explicit-any */
const file: any = JSON.parse(generateWorshipSetPack());
const tone = file.data.tone;
const DSPS = ["dsp0", "dsp1"] as const;

/** Every block in the file, by model id. */
const blocks: Record<string, { dsp: "dsp0" | "dsp1"; key: string; entry: any }> = {};
for (const dsp of DSPS) {
  for (const [key, entry] of Object.entries<any>(tone[dsp])) {
    if (key.startsWith("block")) blocks[entry["@model"]] = { dsp, key, entry };
  }
}

const KLON = "HD2_DistMinotaur";
const SCREAM = "HD2_DistScream808";
const AMP = "HD2_AmpEssexA30";
const CHORUS = "HD2_Chorus70sChorus";
const TAPE = "HD2_DelayTransistorTape";
const DIGITAL = "HD2_DelayVintageDigitalV2";
const PLATE = "HD2_ReverbPlate";
const GLITZ = "HD2_ReverbGlitz";

const snap = (name: string) => tone[`snapshot${WORSHIP_SNAPSHOTS.indexOf(name)}`];
const isOn = (name: string, model: string) => snap(name).blocks[blocks[model].dsp][blocks[model].key];
const knob = (name: string, model: string, param: string) =>
  snap(name).controllers[blocks[model].dsp][blocks[model].key][param]["@value"];

describe("Worship Set Pack file", () => {
  it("gives every block a plain on or off in all eight snapshots", () => {
    for (let i = 0; i < 8; i++) {
      const s = tone[`snapshot${i}`];
      expect(s["@valid"]).toBe(true);
      for (const dsp of DSPS) {
        const inFile = Object.keys(tone[dsp]).filter((k) => k.startsWith("block")).sort();
        expect(Object.keys(s.blocks[dsp]).sort()).toEqual(inFile);
        for (const v of Object.values(s.blocks[dsp])) expect(typeof v).toBe("boolean");
      }
    }
  });

  it("declares each moving knob once and gives it a value in every snapshot", () => {
    let declared = 0;
    for (const dsp of DSPS) {
      for (const [key, params] of Object.entries<any>(tone.controller[dsp])) {
        for (const [param, def] of Object.entries<any>(params)) {
          declared++;
          expect(def["@controller"]).toBe(19);
          expect(tone[dsp][key]).toHaveProperty(param);
          for (let i = 0; i < 8; i++) {
            const value = tone[`snapshot${i}`].controllers[dsp][key][param]["@value"];
            expect(value).toBeGreaterThanOrEqual(def["@min"]);
            expect(value).toBeLessThanOrEqual(def["@max"]);
          }
        }
      }
      for (let i = 0; i < 8; i++) {
        expect(Object.keys(tone[`snapshot${i}`].controllers[dsp])).toEqual(Object.keys(tone.controller[dsp]));
      }
    }
    expect(declared).toBeGreaterThan(0);
    expect(declared).toBeLessThanOrEqual(64);
  });

  it("loads in the first snapshot's state", () => {
    expect(tone.global["@current_snapshot"]).toBe(0);
    for (const dsp of DSPS) {
      for (const [key, on] of Object.entries(tone.snapshot0.blocks[dsp])) {
        expect(tone[dsp][key]["@enabled"]).toBe(on);
      }
      for (const [key, params] of Object.entries<any>(tone.snapshot0.controllers[dsp])) {
        for (const [param, v] of Object.entries<any>(params)) expect(tone[dsp][key][param]).toBe(v["@value"]);
      }
    }
  });

  it("only uses block types and knob names found in Line 6's factory presets", () => {
    for (const [model, { entry }] of Object.entries(blocks)) {
      const real = (corpus as any).models[model];
      expect(real, model).toBeDefined();
      expect(real.blockTypes, model).toContain(entry["@type"]);
      for (const [param, value] of Object.entries(entry)) {
        if (param.startsWith("@")) continue;
        expect(Object.keys(real.params), `${model} ${param}`).toContain(param);
        expect(real.params[param].types.includes("boolean"), `${model} ${param}`).toBe(typeof value === "boolean");
      }
    }
  });

  it("runs both delays on the tap tempo, a quarter note and a dotted eighth", () => {
    // Helix's note codes: 6 is 1/4 and 8 is 1/8 Dotted.
    for (const [model, code, beats] of [[TAPE, 6, 1], [DIGITAL, 8, 0.75]] as const) {
      const delay = blocks[model].entry;
      expect(delay.TempoSync1).toBe(true);
      expect(delay.SyncSelect1).toBe(code);
      expect(delay.Time).toBeCloseTo((beats * 60) / tone.global["@tempo"]);
    }
  });

  it("fits a Helix and runs path 1 into path 2", () => {
    for (const dsp of DSPS) {
      const slots = Object.values(blocks).filter((b) => b.dsp === dsp).map((b) => b.entry["@position"]);
      expect(new Set(slots).size).toBe(slots.length);
      expect(Math.max(...slots)).toBeLessThanOrEqual(7);
      expect(tone[dsp].join["@position"]).toBe(8);
    }
    expect(tone.dsp0.outputA["@output"]).toBe(2);
    expect(tone.dsp1.inputA["@input"]).toBe(0);
    expect(tone.dsp1.outputA["@output"]).toBe(1);

    const verdict = fitsOnDevice(
      Object.entries(blocks).map(([model, b]) => ({
        model,
        variant: "amp" as const,
        path: b.dsp === "dsp0" ? (1 as const) : (2 as const),
      })),
      "helix_lt",
    );
    expect(verdict.detail).toMatch(/^Fits/);
    expect(verdict.hasUnknownModels).toBe(false);
  });
});

describe("each snapshot does what the sales page says", () => {
  // [Klon, 808, chorus, tape delay, dotted eighth, plate, Glitz]
  const expected: Record<string, boolean[]> = {
    CLEAN: [false, false, false, true, false, true, false],
    DRIVE: [true, false, false, true, false, true, false],
    "DRIVE+": [true, true, false, true, false, true, false],
    LEAD: [true, true, false, true, true, true, false],
    "CLN AMBI": [false, false, true, true, true, true, true],
    "AMB DRV": [true, false, true, true, true, true, true],
    ROCK: [true, true, false, true, false, true, false],
    SWELLS: [false, false, true, true, true, true, true],
  };
  for (const [name, states] of Object.entries(expected)) {
    it(name, () => {
      expect([KLON, SCREAM, CHORUS, TAPE, DIGITAL, PLATE, GLITZ].map((m) => isOn(name, m))).toEqual(states);
    });
  }

  it("no two snapshots are the same", () => {
    const seen = Array.from({ length: 8 }, (_, i) => JSON.stringify([tone[`snapshot${i}`].blocks, tone[`snapshot${i}`].controllers]));
    expect(new Set(seen).size).toBe(8);
  });

  it("colors each snapshot by how hot it is, green for clean and red for the lead", () => {
    // Helix codes: 2 red, 3 dark orange, 4 light orange, 5 yellow, 6 green, 7 turquoise, 8 blue.
    expect(Object.fromEntries(WORSHIP_SNAPSHOTS.map((s) => [s, snap(s)["@ledcolor"]]))).toEqual({
      SWELLS: 8, "CLN AMBI": 7, CLEAN: 6, DRIVE: 5, "AMB DRV": 5, "DRIVE+": 4, ROCK: 3, LEAD: 2,
    });
  });

  it("boosts the level for LEAD, pushes the amp hardest for ROCK, and drenches SWELLS", () => {
    const max = (model: string, param: string) => Math.max(...WORSHIP_SNAPSHOTS.map((s) => knob(s, model, param)));
    expect(knob("LEAD", AMP, "ChVol")).toBe(max(AMP, "ChVol"));
    expect(knob("LEAD", KLON, "Level")).toBe(max(KLON, "Level"));
    expect(knob("ROCK", AMP, "Drive")).toBe(max(AMP, "Drive"));
    for (const model of [TAPE, DIGITAL, PLATE, GLITZ]) expect(knob("SWELLS", model, "Mix")).toBe(max(model, "Mix"));
  });
});
