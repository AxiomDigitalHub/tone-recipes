import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { generateHelixPreset, planHelixChain } from "@/lib/helix/generate-hlx";
import { houseRig } from "@/lib/helix/sunday-set/rig";
import { KNOWN_SONGS } from "@/lib/helix/sunday-set/songs";
import {
  SOUND_IDS, buildSong, cueFile, matchSounds, planSong, readParts, readPreset, soundsIn, suggestSounds, zip,
  type Song,
} from "@/lib/helix/sunday-set/engine";

/* eslint-disable @typescript-eslint/no-explicit-any */
const corpus = JSON.parse(readFileSync("data/helix-corpus/models.json", "utf8")).models;
const house = readPreset(generateHelixPreset(houseRig, "Sunday rig"));
const export8 = readPreset(readFileSync("scripts/reference-preset.hlx", "utf8"));
const streets = readPreset(readFileSync("tests/fixtures/streets-daniel.hlx", "utf8"));

const song = (over: Partial<Song> & { text: string }, base = house): Song => {
  const parts = readParts(over.text);
  const ids = suggestSounds(parts.map((p) => p.label));
  const match = matchSounds(soundsIn(base));
  return { title: "Test", key: "E", bpm: 68, meter: "4/4", ...over, parts: parts.map((p, i) => ({ ...p, sound: match[ids[i]] })) };
};
const known = (title: string, base = house): Song => {
  const k = KNOWN_SONGS.find((x) => x.title === title)!;
  const s = song({ text: k.parts, ...k } as any, base);
  const match = matchSounds(soundsIn(base));
  if (k.sounds) s.parts.forEach((p, i) => (p.sound = match[k.sounds![i]]));
  return { title: k.title, key: k.key, bpm: k.bpm, meter: k.meter, parts: s.parts };
};

describe("the house rig", () => {
  it("writes every block, in Daniel's layout, with both EQs off", () => {
    const plan = planHelixChain(houseRig);
    expect(plan.skipped).toEqual([]);
    expect(plan.dsp0Slots.at(-1)!.modelId).toBe("HD2_AmpA30FawnBrt");
    expect(plan.dsp1Slots[0].modelId).toBe("HD2_CabMicIr_2x12BlueBell");
    for (let i = 0; i < 6; i++) {
      const on = house.data.tone[`snapshot${i}`].blocks;
      expect([on.dsp0.block1, on.dsp1.block4]).toEqual([false, false]);
    }
  });

  it("keeps the settings Daniel tuned by ear", () => {
    const his = [...Object.values<any>(streets.data.tone.dsp0), ...Object.values<any>(streets.data.tone.dsp1)];
    const ours = [...Object.values<any>(house.data.tone.dsp0), ...Object.values<any>(house.data.tone.dsp1)];
    for (const model of ["HD2_CompressorDeluxeComp", "HD2_DistTopSecretOD", "HD2_AmpA30FawnBrt", "HD2_CabMicIr_2x12BlueBell"]) {
      const a = his.find((b) => b["@model"] === model);
      const b = ours.find((x) => x["@model"] === model);
      for (const knob of Object.keys(a).filter((k) => !k.startsWith("@"))) {
        if (typeof a[knob] === "number") expect(b[knob], `${model} ${knob}`).toBeCloseTo(a[knob], 2);
      }
    }
  });

  it("only uses knobs the models have", () => {
    for (const path of ["dsp0", "dsp1"]) {
      for (const [key, b] of Object.entries<any>(house.data.tone[path])) {
        if (!key.startsWith("block") || !corpus[b["@model"]]) continue;
        for (const knob of Object.keys(b).filter((k) => !k.startsWith("@"))) {
          expect(Object.keys(corpus[b["@model"]].params), b["@model"]).toContain(knob);
        }
      }
    }
  });

  it("gives six different sounds", () => {
    const states = soundsIn(house).map((s) => JSON.stringify([house.data.tone[`snapshot${s.slot}`].blocks, house.data.tone[`snapshot${s.slot}`].controllers]));
    expect(new Set(states).size).toBe(6);
    expect(SOUND_IDS.map((id) => soundsIn(house)[matchSounds(soundsIn(house))[id]].name.toLowerCase())).toEqual(SOUND_IDS);
  });
});

describe("reading a set list", () => {
  it("reads short and long forms, repeats, and bars", () => {
    expect(readParts("I V1 C x2 B2 (8)").map((p) => p.label)).toEqual(["Intro", "Verse 1", "Chorus", "Chorus", "Bridge 2"]);
    expect(readParts("Intro (4), Verse 1 (16 bars), Pre Chorus, Chorus x2 (8)")).toEqual([
      { label: "Intro", bars: 4 }, { label: "Verse 1", bars: 16 }, { label: "Pre-Chorus" },
      { label: "Chorus", bars: 8 }, { label: "Chorus", bars: 8 },
    ]);
  });
  it("has one sound for each part of every song it knows", () => {
    for (const k of KNOWN_SONGS) if (k.sounds) expect(k.sounds.length, k.title).toBe(readParts(k.parts).length);
  });
});

describe.each([["the house rig", house], ["a player's own eight-snapshot export", export8], ["Daniel's Streets preset", streets]])("songs built from %s", (_, base) => {
  it.each(KNOWN_SONGS.map((k) => k.title))("%s", (title) => {
    const before = JSON.stringify(base);
    const s = known(title, base);
    const { hlx, plan } = buildSong(base, s, 1, 1);
    const tone = hlx.data.tone;
    expect(JSON.stringify(base)).toBe(before);

    // The Helix's limits
    expect(plan.snapshots.length).toBeLessThanOrEqual(8);
    expect(plan.steps.length).toBe(s.parts.length);
    for (const snap of plan.snapshots) expect(snap.name.length).toBeLessThanOrEqual(10);
    expect(new Set(plan.snapshots.map((x) => x.name)).size).toBe(plan.snapshots.length);

    // Each part plays the sound it was given, straight from the base preset
    const sounds = soundsIn(base);
    s.parts.forEach((part, i) => {
      const made = tone[`snapshot${plan.steps[i]}`];
      const from = base.data.tone[`snapshot${sounds[part.sound].slot}`];
      expect(made.blocks).toEqual(from.blocks);
      expect(made.controllers).toEqual(from.controllers);
    });

    // Tempo everywhere, and it opens in the state snapshot 1 describes
    expect(tone.global["@tempo"]).toBe(s.bpm);
    for (let i = 0; i < 8; i++) expect(tone[`snapshot${i}`]["@tempo"]).toBe(s.bpm);
    for (const path of ["dsp0", "dsp1"]) {
      for (const [key, on] of Object.entries(tone.snapshot0.blocks[path] ?? {})) expect(tone[path][key]["@enabled"]).toBe(on);
      for (const [key, knobs] of Object.entries<any>(tone.snapshot0.controllers?.[path] ?? {})) {
        for (const [knob, v] of Object.entries<any>(knobs)) expect(tone[path][key][knob]).toBe(v["@value"]);
      }
    }

    // Nothing else in the preset moved
    for (const path of ["dsp0", "dsp1"]) {
      expect(Object.keys(tone[path])).toEqual(Object.keys(base.data.tone[path]));
      for (const [key, b] of Object.entries<any>(base.data.tone[path])) {
        const moves = Object.keys(tone.snapshot0.controllers?.[path]?.[key] ?? {});
        for (const [knob, v] of Object.entries(b)) {
          if (["@enabled", "Time", "SyncSelect1", "Scale", ...moves].includes(knob)) continue;
          expect(tone[path][key][knob], `${path} ${key} ${knob}`).toEqual(v);
        }
      }
    }
  });
});

describe("delays", () => {
  const syncs = (hlx: any) => ["dsp0", "dsp1"].flatMap((p) => Object.values<any>(hlx.data.tone[p])).filter((b) => b["TempoSync1"] === true).map((b) => b.SyncSelect1);
  it("keeps dotted eighths in 4/4 and moves to the 6/8 grid in 6/8", () => {
    expect(syncs(buildSong(house, known("Way Maker"), 1).hlx)).toEqual([8, 6]);
    expect(syncs(buildSong(house, known("Graves Into Gardens"), 1).hlx)).toEqual([9, 5]);
    expect(buildSong(house, known("Graves Into Gardens"), 1).delays.map((d) => d.ms)).toEqual([429, 1286]);
  });
  it("has room for every known song in the house rig", () => {
    for (const k of KNOWN_SONGS) expect(buildSong(house, known(k.title), 1).delays.filter((d) => d.problem), k.title).toEqual([]);
  });
  it("warns when a player's delay can't hold the note", () => {
    const { delays } = buildSong(streets, known("Way Maker", streets), 1);
    expect(delays.find((d) => d.name === "Elephant Man")!.problem).toMatch(/can't hold a dotted eighth at 68 BPM/);
    expect(delays.find((d) => d.name === "Vintage Digital")!.problem).toBeUndefined();
  });
});

describe("track cues", () => {
  it("needs bars for every part", () => {
    const s = song({ text: "I (4) V1 C (8)" });
    expect(cueFile(s, planSong(s, soundsIn(house).map((x) => x.name)))).toBeNull();
  });
  it("sends the right snapshot at the start of each part", () => {
    const s = song({ text: "I (4) V1 (8) C (8) V1 (8)", meter: "6/8", bpm: 70 });
    const plan = planSong(s, soundsIn(house).map((x) => x.name));
    const midi = Array.from(cueFile(s, plan, 3)!);
    // Read it back: walk the track, adding up the waits.
    let at = 22, now = 0; const sent: [number, number][] = [];
    while (at < midi.length) {
      let wait = 0, b: number;
      do { b = midi[at++]; wait = (wait << 7) | (b & 0x7f); } while (b & 0x80);
      now += wait;
      if (midi[at] === 0xff) { at += 3 + midi[at + 2]; continue; }
      expect([midi[at], midi[at + 1]]).toEqual([0xb2, 69]);
      sent.push([now / 480, midi[at + 2]]); at += 3;
    }
    expect(sent).toEqual([[0, plan.steps[0]], [12, plan.steps[1]], [36, plan.steps[2]], [60, plan.steps[1]]]);
  });
});

describe("files it can't use", () => {
  it("says so in plain words", () => {
    expect(() => readPreset("nope")).toThrow(/isn't a Helix preset/);
    expect(() => readPreset("{}")).toThrow(/isn't a single Helix preset/);
    expect(() => buildSong(house, { ...known("Way Maker"), bpm: 0 }, 1)).toThrow(/tempo/);
  });
});

it("zips", () => {
  const out = zip([{ name: "a.txt", data: new TextEncoder().encode("hello") }]);
  expect(Array.from(out.slice(0, 4))).toEqual([0x50, 0x4b, 3, 4]);
});
