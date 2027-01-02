import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { getRecipeBySlug, toneRecipes } from "@/lib/data";
import { generateHelixPreset } from "@/lib/helix/generate-hlx";
import { MAX_SNAPSHOT_NAME, resolveSnapshots, snapshotCards } from "@/lib/helix/snapshots";
import { buildToneNotes } from "@/lib/downloads/sidecar";
import type { PlatformTranslation, ToneRecipe } from "@/types/recipe";

vi.spyOn(console, "warn").mockImplementation(() => {});

const FIRST_SET: Record<string, string[]> = {
  "edge-where-the-streets-have-no-name": ["INTRO", "VERSE", "CHORUS", "BRIDGE", "VERSE 3"],
  "cobain-teen-spirit-grunge": ["INTRO", "VERSE", "CHORUS", "SOLO"],
  "greenwood-creep-clean-to-crunch": ["VERSE", "CHORUS"],
  "moore-way-maker": ["VERSE", "CHORUS"],
  "schon-send-her-my-love-lead": ["INTRO", "SOLO"],
  "slash-welcome-to-jungle-aggressive-riff": ["OPENING", "INTRO", "VERSE", "CHORUS", "SOLO", "V3 WAH", "CLEAN", "BREAKDOWN"],
  "deville-nothin-but-a-good-time-lead": ["RHYTHM", "SOLO"],
};

/* eslint-disable @typescript-eslint/no-explicit-any */
const helix = (slug: string) => getRecipeBySlug(slug)!.platform_translations.helix as PlatformTranslation;
const toneOf = (slug: string): any => JSON.parse(generateHelixPreset(helix(slug), "Test")).data.tone;

/** Find a block in the file by its model id: [dsp, block key]. */
function find(tone: any, model: string): [string, string] {
  for (const dsp of ["dsp0", "dsp1"]) {
    for (const [key, block] of Object.entries<any>(tone[dsp])) {
      if (key.startsWith("block") && block["@model"] === model) return [dsp, key];
    }
  }
  throw new Error(`${model} is not in the file`);
}

describe("song-part snapshots", () => {
  it("covers the first set of songs, with the parts in song order", () => {
    const withParts = toneRecipes.filter((r) => r.platform_translations.helix?.snapshots);
    expect(Object.fromEntries(withParts.map((r) => [r.slug, r.platform_translations.helix!.snapshots!.map((s) => s.name)])))
      .toEqual(FIRST_SET);
  });

  for (const slug of Object.keys(FIRST_SET)) {
    describe(slug, () => {
      const tone = toneOf(slug);
      const names = FIRST_SET[slug];

      it("names each part and leaves the spare snapshots empty", () => {
        for (let i = 0; i < 8; i++) {
          const snap = tone[`snapshot${i}`];
          expect(snap["@valid"]).toBe(i < names.length);
          expect(snap["@name"]).toBe(names[i] ?? `SNAPSHOT ${i + 1}`);
          expect(snap["@name"].length).toBeLessThanOrEqual(MAX_SNAPSHOT_NAME);
        }
        expect(tone.global["@current_snapshot"]).toBe(0);
      });

      it("gives every block a plain on or off in every part", () => {
        names.forEach((_, i) => {
          for (const dsp of ["dsp0", "dsp1"]) {
            const inFile = Object.keys(tone[dsp]).filter((k) => k.startsWith("block")).sort();
            const states = tone[`snapshot${i}`].blocks[dsp] ?? {};
            expect(Object.keys(states).sort()).toEqual(inFile);
            for (const v of Object.values(states)) expect(typeof v).toBe("boolean");
          }
        });
      });

      it("loads in the first part's state", () => {
        const first = tone.snapshot0;
        for (const [dsp, states] of Object.entries<any>(first.blocks)) {
          for (const [key, on] of Object.entries(states)) expect(tone[dsp][key]["@enabled"]).toBe(on);
        }
        for (const [dsp, blocks] of Object.entries<any>(first.controllers)) {
          for (const [key, params] of Object.entries<any>(blocks)) {
            for (const [param, v] of Object.entries<any>(params)) expect(tone[dsp][key][param]).toBe(v["@value"]);
          }
        }
      });

      it("declares every moving knob once, and gives it a value in range in every part", () => {
        const paths = (tree: any) =>
          Object.entries<any>(tree).flatMap(([d, bs]) =>
            Object.entries<any>(bs).flatMap(([b, ps]) => Object.keys(ps).map((p) => `${d}.${b}.${p}`))).sort();
        names.forEach((_, i) => {
          expect(paths(tone[`snapshot${i}`].controllers)).toEqual(paths(tone.controller));
        });
        for (const p of paths(tone.controller)) {
          const [d, b, k] = p.split(".");
          const c = tone.controller[d][b][k];
          expect([1, 2, 19]).toContain(c["@controller"]); // EXP 1, EXP 2, or the snapshots
          names.forEach((_, i) => {
            const v = tone[`snapshot${i}`].controllers[d][b][k]["@value"];
            expect(v).toBeGreaterThanOrEqual(c["@min"]);
            expect(v).toBeLessThanOrEqual(c["@max"]);
          });
        }
      });

      // These two keep one sound for more than one part, on purpose.
      const sharesSounds = ["edge-where-the-streets-have-no-name", "slash-welcome-to-jungle-aggressive-riff"];
      it.skipIf(sharesSounds.includes(slug))("never gives two parts the same sound", () => {
        const sounds = names.map((_, i) => JSON.stringify([tone[`snapshot${i}`].blocks, tone[`snapshot${i}`].controllers]));
        expect(new Set(sounds).size).toBe(names.length);
      });
    });
  }

  it("Teen Spirit: the DS-1 and the Small Clone follow the parts Guitar World gives", () => {
    const tone = toneOf("cobain-teen-spirit-grunge");
    const [d1, ds1] = find(tone, "HD2_DistDeezOneVintage");
    const [d2, clone] = find(tone, "HD2_ChorusPlastiChorus");
    const states = [0, 1, 2, 3].map((i) => [tone[`snapshot${i}`].blocks[d1][ds1], tone[`snapshot${i}`].blocks[d2][clone]]);
    expect(states).toEqual([[false, false], [false, true], [true, false], [true, true]]);
    // Helix calls this knob Drive. Under any other name it would be ignored.
    expect(tone[d1][ds1].Drive).toBe(0.8);
  });

  it("Send Her My Love: the amp, the boost, and the reverb move together", () => {
    const tone = toneOf("schon-send-her-my-love-lead");
    const [da, amp] = find(tone, "HD2_AmpWhoWatt100");
    const [db, boost] = find(tone, "HD2_DistMinotaur");
    const [dr, hall] = find(tone, "HD2_ReverbHall");
    const at = (i: number) => {
      const s = tone[`snapshot${i}`];
      return [s.blocks[db][boost], s.controllers[da][amp].Drive["@value"], s.controllers[dr][hall].Mix["@value"]];
    };
    expect(at(0)).toEqual([false, 0.35, 0.38]);
    expect(at(1)).toEqual([true, 0.8, 0.32]);
  });

  it("Streets: the boost is off for the intro, and the quarter-note delay is off for the bridge", () => {
    const tone = toneOf("edge-where-the-streets-have-no-name");
    const [db, boost] = find(tone, "HD2_DistTopSecretOD");
    const [d1, dotted] = find(tone, "HD2_DelayElephantMan");
    const [d2, quarter] = find(tone, "HD2_DelayVintageDigitalV2");
    const at = [0, 1, 2, 3, 4].map((i) => {
      const s = tone[`snapshot${i}`].blocks;
      return [s[db][boost], s[d1][dotted], s[d2][quarter]];
    });
    expect(at).toEqual([
      [false, true, true],
      [true, true, true],
      [true, true, true],
      [true, true, false],
      [true, true, true],
    ]);
  });

  it("uses the same layout as a real HX Edit export", () => {
    const real = JSON.parse(readFileSync(path.resolve(__dirname, "../scripts/reference-preset.hlx"), "utf8")).data.tone;
    const ours = toneOf("schon-send-her-my-love-lead");
    const keys = (o: object) => Object.keys(o).sort();
    expect(keys(ours.snapshot0)).toEqual(keys(real.snapshot0));
    const leaf = (t: any) => Object.values<any>(Object.values<any>(Object.values<any>(t)[0])[0])[0];
    expect(keys(leaf(ours.snapshot0.controllers))).toEqual(keys(leaf(real.snapshot0.controllers)));
    for (const k of Object.keys(leaf(ours.controller))) expect(leaf(real.controller)).toHaveProperty([k]);
  });

  it("leaves a recipe with no song parts as it was: one snapshot, no moving knobs", () => {
    const tone = toneOf("page-stairway-to-heaven-clean-build");
    // The volume pedal on EXP 2 is the only thing that moves.
    expect(tone.controller).toEqual({ dsp0: { block0: { Pedal: { "@controller": 2, "@min": 0, "@max": 1, "@snapshot_disable": false } } } });
    expect([0, 1, 2, 3, 4, 5, 6, 7].map((i) => tone[`snapshot${i}`]["@valid"])).toEqual([true, ...Array(7).fill(false)]);
  });

  it("refuses a change that names a block or a knob the recipe doesn't have", () => {
    const base = helix("moore-way-maker");
    const withChange = (change: object) =>
      ({ ...base, snapshots: [{ name: "X", notes: "", changes: [change] }] }) as PlatformTranslation;
    expect(() => resolveSnapshots(withChange({ block: "Nope", enabled: true }))).toThrow(/0 blocks/);
    expect(() => resolveSnapshots(withChange({ block: "Minotaur", settings: { Nope: 1 } }))).toThrow(/no setting/);
  });

  it("the page and the tone notes list what the file does", () => {
    const cards = snapshotCards(helix("schon-send-her-my-love-lead"));
    expect(cards.map((c) => c.rows.map((r) => `${r.label}: ${r.value}`))).toEqual([
      ["Minotaur: Off", "WhoWatt 100 Drive: 3.5", "Hall Mix: 38"],
      ["Minotaur: On", "WhoWatt 100 Drive: 8", "Hall Mix: 32"],
    ]);
    const recipe = getRecipeBySlug("schon-send-her-my-love-lead") as ToneRecipe;
    const notes = buildToneNotes(recipe, helix(recipe.slug), "Helix");
    expect(notes).toContain("1. INTRO");
    expect(notes).toContain("- WhoWatt 100 Drive: 3.5");
    expect(snapshotCards(undefined)).toEqual([]);
  });

  it("uses no em dashes in the part notes", () => {
    for (const slug of Object.keys(FIRST_SET)) {
      for (const s of helix(slug).snapshots!) expect(s.notes).not.toMatch(/\u2014|--/);
    }
  });
});
