import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { getRecipeBySlug } from "@/lib/data";
import { generateHelixPreset } from "@/lib/helix/generate-hlx";

/* eslint-disable @typescript-eslint/no-explicit-any */
const his: any = JSON.parse(readFileSync(path.resolve(__dirname, "fixtures/streets-daniel.hlx"), "utf8")).data.tone;
const ours: any = JSON.parse(
  generateHelixPreset(getRecipeBySlug("edge-where-the-streets-have-no-name")!.platform_translations.helix!, "Test"),
).data.tone;

/** Every block in signal order, with where it sits in the file. */
const chain = (tone: any) =>
  ["dsp0", "dsp1"].flatMap((dsp) =>
    Object.entries<any>(tone[dsp])
      .filter(([key]) => key.startsWith("block"))
      .map(([key, block]) => ({ dsp, key, block }))
      .sort((a, b) => a.block["@position"] - b.block["@position"]));

const EQ = "HD2_CaliQ";

describe("the Streets download matches the preset Daniel built by hand", () => {
  it("has the same blocks, in the same order, on the same paths", () => {
    const list = (tone: any) => chain(tone).map((b) => `${b.dsp} ${b.block["@model"]}`);
    expect(list(ours)).toEqual(list(his));
    expect(ours.dsp0.outputA["@output"]).toBe(his.dsp0.outputA["@output"]);
  });

  it("has the same value for every setting", () => {
    const mine = chain(ours);
    chain(his).forEach(({ block }, i) => {
      for (const key of new Set([...Object.keys(block), ...Object.keys(mine[i].block)])) {
        // Spacing on the path has no sound. Time is unused while a delay is on tap.
        if (key === "@position" || (key === "Time" && block.TempoSync1)) continue;
        // His EQs are flat and on. He asked for flat and off.
        const want = key === "@enabled" && block["@model"] === EQ ? false : block[key];
        const label = `${block["@model"]} ${key}`;
        if (typeof want === "number") expect(mine[i].block[key], label).toBeCloseTo(want, 4);
        else expect(mine[i].block[key], label).toBe(want);
      }
    });
  });

  it("turns the same blocks on and off in every part, apart from the two EQs", () => {
    for (let i = 0; i < 5; i++) {
      const states = (tone: any) =>
        chain(tone).filter((b) => b.block["@model"] !== EQ).map((b) => tone[`snapshot${i}`].blocks[b.dsp][b.key]);
      expect(ours[`snapshot${i}`]["@name"]).toBe(his[`snapshot${i}`]["@name"]);
      expect(ours[`snapshot${i}`]["@tempo"]).toBe(his[`snapshot${i}`]["@tempo"]);
      expect(states(ours)).toEqual(states(his));
      for (const b of chain(ours).filter((c) => c.block["@model"] === EQ)) {
        expect(ours[`snapshot${i}`].blocks[b.dsp][b.key]).toBe(false);
      }
    }
  });
});
