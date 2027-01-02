import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { getRecipeBySlug } from "@/lib/data";
import { generateHelixPreset } from "@/lib/helix/generate-hlx";

/* eslint-disable @typescript-eslint/no-explicit-any */
const his: any = JSON.parse(readFileSync(path.resolve(__dirname, "fixtures/sweet-child-daniel.hlx"), "utf8")).data.tone;
const ours: any = JSON.parse(
  generateHelixPreset(getRecipeBySlug("slash-sweet-child-o-mine-lead")!.platform_translations.helix!, "Test"),
).data.tone;

const PARTS = [0, 1, 2, 3, 4, 5];
const PATHS = ["dsp0", "dsp1"];
const blocks = (tone: any, dsp: string) => Object.keys(tone[dsp]).filter((key) => key.startsWith("block")).sort();

/** Knobs the snapshots move. The block itself holds whichever part was open when he saved. */
const moves = (dsp: string, key: string, knob: string) => his.controller[dsp]?.[key]?.[knob] !== undefined;

describe("the Sweet Child download matches the preset Daniel edited by hand", () => {
  it("has the same blocks in the same places, with the same settings", () => {
    for (const dsp of PATHS) {
      expect(blocks(ours, dsp)).toEqual(blocks(his, dsp));
      for (const key of blocks(his, dsp)) {
        const [a, b] = [his[dsp][key], ours[dsp][key]];
        for (const knob of new Set([...Object.keys(a), ...Object.keys(b)])) {
          // He saved on SOLO 1, and ours loads on INTRO. Time is unused while the echo is on tap.
          if (knob === "@enabled" || knob === "Time" || moves(dsp, key, knob)) continue;
          const label = `${a["@model"]} ${knob}`;
          if (typeof a[knob] === "number") expect(b[knob], label).toBeCloseTo(a[knob], 4);
          else expect(b[knob], label).toBe(a[knob]);
        }
      }
    }
  });

  it("turns the same blocks on and off in every part", () => {
    for (const i of PARTS) {
      expect(ours[`snapshot${i}`]["@name"]).toBe(his[`snapshot${i}`]["@name"]);
      expect(ours[`snapshot${i}`].blocks, his[`snapshot${i}`]["@name"]).toEqual(his[`snapshot${i}`].blocks);
    }
  });

  it("sets the Marshall's Drive the way he did in every part", () => {
    for (const i of PARTS) {
      const drive = (tone: any) => tone[`snapshot${i}`].controllers.dsp0.block6.Drive["@value"];
      expect(drive(ours), his[`snapshot${i}`]["@name"]).toBeCloseTo(drive(his), 4);
    }
  });

  it("uses the same pedals, and the same toe switch", () => {
    for (const key of ["block0", "block1"]) expect(ours.controller.dsp0[key]).toEqual(his.controller.dsp0[key]);
    expect(ours.footswitch).toEqual(his.footswitch);
  });

  it("puts the pedal on the wah in SOLO 2, and on volume everywhere else", () => {
    const pedals = (tone: any) => PARTS.map((i) => tone[`snapshot${i}`]["@pedalstate"]);
    expect(pedals(his)).toEqual([2, 2, 2, 2, 1, 2]);
    expect(pedals(ours)).toEqual(pedals(his));
  });

  it("colors each part by how hot it is, with the three he named", () => {
    const colors = Object.fromEntries(PARTS.map((i) => [ours[`snapshot${i}`]["@name"], ours[`snapshot${i}`]["@ledcolor"]]));
    expect(colors).toEqual({ INTRO: 5, VERSE: 6, CHORUS: 4, "SOLO 1": 3, "SOLO 2": 2, BREAKDOWN: 8 });
  });
});
