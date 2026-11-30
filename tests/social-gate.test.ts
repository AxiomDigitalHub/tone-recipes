import { describe, it, expect } from "vitest";
import { numberTokens, keyMentions } from "../scripts/social/tokens";
import {
  checkBanned,
  checkNovelty,
  checkNumbers,
  jaccard,
  runGate,
  verifyRendered,
} from "../scripts/social/gate";
import { composeCaption, composeSlides } from "../scripts/social/render/compose";
import type { Copy, Critic, Fact, FactSheet, Format, LedgerRow, MetricRow, SlideSpec } from "../scripts/social/types";
import { ctaFor } from "../scripts/social/factsheet";
import { assignArm, evaluate, resolveSlot, reviewExperiments, type ExperimentsConfig, type Rules, type Sample, type Test, type Variants } from "../scripts/social/experiments";
import fs from "fs";
import os from "os";
import path from "path";

function fact(id: string, kind: Fact["kind"], display: string, extra: Partial<Fact> = {}): Fact {
  return { id, kind, display, numbers: numberTokens(display).map((t) => t.norm), sourcePath: `test.${id}`, ...extra };
}

/** Synthetic Sunday Sound sheet — no dependency on the live catalog. */
function sheet(over: Partial<FactSheet> = {}): FactSheet {
  return {
    schema: "fk.factsheet.v1",
    slotId: "2026-11-03-sunday_sound",
    format: "sunday_sound",
    hookStyle: "H1",
    source: { kind: "recipe", slug: "test-recipe", url: "https://faderandknob.com/recipe/test-recipe", path: "/recipe/test-recipe" },
    entityKey: "song:test",
    display: { title: "T", song: "Goodness of God", band: "Bethel Music", album: "Victory (Live)", year: 2019, platformLabel: "Helix", otherPlatforms: ["Quad Cortex", "Katana"] },
    attribution: { confidence: "pool", line: "Victory (Live) credits electric guitar to a pool of players, not per song. Rebuilt from the recording.", bannedNames: ["David Hislop", "Hislop"] },
    facts: [
      fact("d01", "display", "Goodness of God", { label: "song" }),
      fact("d02", "display", "Bethel Music", { label: "band" }),
      fact("d04", "display", "2019", { label: "year" }),
      fact("k01", "key", "Key of Ab", { value: "Ab" }),
      fact("bpm01", "bpm", "82 BPM", { value: 82 }),
      fact("bn01", "text", "Deluxe Comp", { blockId: "b01" }),
      fact("f01", "setting", "-32 dB", { label: "Threshold", blockId: "b01", value: -32 }),
      fact("f02", "setting", "4:1", { label: "Ratio", blockId: "b01", value: 4 }),
      fact("bn02", "text", "Adriatic Delay", { blockId: "b02" }),
      fact("f03", "setting", "549 ms", { label: "Time", blockId: "b02", value: 549 }),
      fact("f04", "setting", "5500 Hz", { label: "HighCut", blockId: "b02", value: 5500 }),
    ],
    blocks: [
      { blockId: "b01", name: "Deluxe Comp", category: "Compressor", enabled: true, factIds: ["f01", "f02"], notes: "" },
      { blockId: "b02", name: "Adriatic Delay", category: "Delay", enabled: true, factIds: ["f03", "f04"], notes: "" },
    ],
    tables: [],
    takeawayFactIds: [],
    recentHooks: ["Your Deluxe model sounds thin and flat tonight"],
    recentLine1s: ["Swell in with the volume pedal and let the reverb carry the verse."],
    hashtags: ["worshipguitar", "line6helix"],
    cta: "Send this to whoever runs your Sunday rig.",
    ...over,
  };
}

function copy(over: Partial<Copy> = {}): Copy {
  return {
    schema: "fk.copy.v1",
    slotId: "2026-11-03-sunday_sound",
    hook_style: "H1",
    slide1_headline: "Your Goodness of God swells sound choppy? Start with the volume pedal.",
    slide1_fact_ids: ["f03", "bpm01", "k01"],
    caption_line1: "Let the delay and the reverb carry the verses.",
    caption_body: "The 549 ms delay is a dotted eighth at 82 BPM. The comp at −32 dB keeps each swell even.",
    cited_facts: [
      { fact_id: "f03", text: "549 ms" },
      { fact_id: "bpm01", text: "82 BPM" },
      { fact_id: "f01", text: "−32 dB" },
    ],
    ...over,
  };
}

const critic = (over: Partial<Critic> = {}): Critic => ({
  schema: "fk.critic.v1",
  slotId: "2026-11-03-sunday_sound",
  independent: true,
  C1_stranger: 1,
  C2_question: "Q4",
  C3_specific: 1,
  C4_hook_style_match: 1,
  C5_honest: 1,
  reasons: [],
  ...over,
});

describe("tokenizer", () => {
  it("treats the Unicode minus as a sign (Sasha #2)", () => {
    expect(numberTokens("Threshold −32 dB")[0].norm).toBe("-32db");
    expect(numberTokens("-32")[0].num).toBe("-32");
  });
  it("does not turn a range into a negative number", () => {
    expect(numberTokens("About 3-4").map((t) => t.num)).toEqual(["3", "4"]);
    expect(numberTokens("About 3–4").map((t) => t.num)).toEqual(["3", "4"]);
  });
  it("normalizes thousands and units without eating words", () => {
    expect(numberTokens("5,500 Hz")[0].norm).toBe("5500hz");
    expect(numberTokens("5 knobs")[0].norm).toBe("5");
    expect(numberTokens("6.8k resistor")[0].norm).toBe("6.8k");
  });
});

describe("D1 number fidelity", () => {
  it("passes when every number is a cited fact, including −32 vs -32 dB", () => {
    expect(checkNumbers(sheet(), copy()).pass).toBe(true);
  });
  it("rejects an invented number", () => {
    const r = checkNumbers(sheet(), copy({ caption_body: "Set feedback to 40 and the delay to 549 ms." }));
    expect(r.pass).toBe(false);
    expect(r.detail).toContain('"40"');
  });
  it("rejects −33 when the fact is -32", () => {
    expect(checkNumbers(sheet(), copy({ caption_body: "The comp at −33 dB." })).pass).toBe(false);
  });
  it("rejects a real number that was not cited", () => {
    const c = copy({ caption_body: "The high cut sits at 5500 Hz." });
    expect(checkNumbers(sheet(), c).pass).toBe(false);
  });
  it("rejects a unit swap (549 Hz is not 549 ms)", () => {
    expect(checkNumbers(sheet(), copy({ caption_body: "549 Hz delay." })).pass).toBe(false);
  });
  it("rejects a missing fact id", () => {
    expect(checkNumbers(sheet(), copy({ cited_facts: [{ fact_id: "zz9", text: "1" }] })).pass).toBe(false);
  });
});

describe("D1 musical keys (Sasha #1)", () => {
  it("parses keys case-sensitively so 'in a room' is not a key", () => {
    expect(keyMentions("play it in a small room")).toEqual([]);
    expect(keyMentions("it's in Ab tonight, key of F#m later")).toEqual(["Ab", "F#m"]);
  });
  it("accepts a cited key fact", () => {
    const c = copy({ caption_line1: "It sits in Ab, so the open strings ring.", cited_facts: [...copy().cited_facts, { fact_id: "k01", text: "Key of Ab" }] });
    expect(checkNumbers(sheet(), c).pass).toBe(true);
  });
  it("rejects a wrong key", () => {
    const c = copy({ caption_line1: "It sits in G, so capo up.", cited_facts: [...copy().cited_facts, { fact_id: "k01", text: "Key of Ab" }] });
    const r = checkNumbers(sheet(), c);
    expect(r.pass).toBe(false);
    expect(r.detail).toContain('key "G"');
  });
  it("rejects the right key when it was not cited", () => {
    expect(checkNumbers(sheet(), copy({ caption_line1: "Key of Ab, open strings ring." })).pass).toBe(false);
  });
});

describe("D2 banned patterns", () => {
  it("passes clean copy", () => {
    expect(checkBanned(sheet(), copy()).pass).toBe(true);
  });
  it.each([
    ["Here's what makes it work", "here"],
    ["A lush wash for Sunday", "lush"],
    ["This will unlock your sound", "unlock"],
    ["Whether you're new or not", "whether"],
    ["I tested this on Sunday", "tested"],
  ])("rejects %s", (body) => {
    expect(checkBanned(sheet(), copy({ caption_body: body })).pass).toBe(false);
  });
  it("applies the escalator list to the headline only", () => {
    expect(checkBanned(sheet(), copy({ slide1_headline: "The best preset for Goodness of God" })).pass).toBe(false);
    expect(checkBanned(sheet(), copy({ caption_body: "Every block is listed in order." })).pass).toBe(true);
  });
  it("rejects a banned player name on pool attribution", () => {
    const r = checkBanned(sheet(), copy({ caption_line1: "Hislop runs the swells like this." }));
    expect(r.pass).toBe(false);
    expect(r.detail).toContain("Hislop");
  });
});

describe("D4 novelty", () => {
  it("rejects a hook that opens like a recent one", () => {
    expect(checkNovelty(sheet(), copy({ slide1_headline: "Your Deluxe model sounds thin and boxy?" })).pass).toBe(false);
  });
  it("rejects a near-duplicate caption line", () => {
    expect(jaccard("Swell in with the volume pedal and let the reverb carry the verse.", "Swell in with the volume pedal and let the reverb carry it.")).toBeGreaterThanOrEqual(0.5);
    expect(checkNovelty(sheet(), copy({ caption_line1: "Swell in with the volume pedal and let the reverb carry it." })).pass).toBe(false);
  });
  it("passes fresh copy", () => {
    expect(checkNovelty(sheet(), copy()).pass).toBe(true);
  });
});

describe("D1b rendered text (Mara #4)", () => {
  it("passes the composed slides and caption", () => {
    const fsx = sheet();
    const c = copy();
    expect(verifyRendered(fsx, composeSlides(fsx, c), composeCaption(fsx, c)).pass).toBe(true);
  });
  it("catches a hardcoded number in template text", () => {
    const fsx = sheet();
    const c = copy();
    const slides = composeSlides(fsx, c);
    const bad: SlideSpec[] = [...slides];
    bad[bad.length - 1] = { ...bad[bad.length - 1], lines: [...bad[bad.length - 1].lines, { text: "Full settings for Helix and 6 other rigs." }] };
    const r = verifyRendered(fsx, bad, composeCaption(fsx, c));
    expect(r.pass).toBe(false);
    expect(r.detail).toContain('"6"');
  });
  it("derives the platform line from otherPlatforms (no count)", () => {
    const cap = composeCaption(sheet(), copy());
    expect(cap).toContain("Also written for Quad Cortex, Katana.");
    expect(composeCaption(sheet({ display: { ...sheet().display, otherPlatforms: [] } }), copy())).not.toContain("Also written for");
  });
});

describe("runGate", () => {
  it("passes good copy with an independent critic", () => {
    const r = runGate(sheet(), copy(), critic(), [], { fixItAllowlist: [] });
    expect(r.blocking.filter((c) => !c.pass)).toEqual([]);
    expect(r.pass).toBe(true);
    expect(r.forceApproval).toBe(false);
  });
  it("C2 = none blocks (Sasha #3)", () => {
    expect(runGate(sheet(), copy(), critic({ C2_question: "none" }), [], { fixItAllowlist: [] }).pass).toBe(false);
  });
  it("a non-independent critic forces approval (Mara #3)", () => {
    const r = runGate(sheet(), copy(), critic({ independent: false }), [], { fixItAllowlist: [] });
    expect(r.pass).toBe(true);
    expect(r.forceApproval).toBe(true);
  });
  it("missing critic fails D0", () => {
    expect(runGate(sheet(), copy(), null, [], { fixItAllowlist: [] }).pass).toBe(false);
  });
  it("rejects the bad demo copy (invented number, wrong key, banned phrase)", () => {
    const bad = copy({
      slide1_headline: "Here's what makes Goodness of God sound so lush on a preset",
      caption_line1: "David Hislop plays it in G with the delay feedback at 40.",
      caption_body: "Set the 549 ms delay and push the reverb mix to 55 for that wash.",
      cited_facts: [{ fact_id: "f03", text: "549 ms" }],
    });
    const r = runGate(sheet(), bad, critic(), [], { fixItAllowlist: [] });
    const failed = r.blocking.filter((c) => !c.pass).map((c) => c.id);
    expect(r.pass).toBe(false);
    expect(failed).toEqual(expect.arrayContaining(["D1", "D2"]));
  });
});

describe("new_tone (song + chain)", () => {
  const svg = '<svg viewBox="0 0 32 32"><path d="M4 22 L10 22"/></svg>';
  function toneSheet(og: string, over: Partial<FactSheet> = {}): FactSheet {
    const base = sheet();
    return sheet({
      slotId: "2026-11-05-new_tone",
      format: "new_tone",
      cta: "Save this for when you build it.",
      facts: [
        ...base.facts,
        fact("d06", "display", "2 blocks", { label: "blockCount" }),
        fact("og01", "text", og, { blockId: "b01" }),
        fact("og02", "text", "Strymon Timeline", { blockId: "b02" }),
        fact("f05", "setting", "1", { label: "125Hz", blockId: "b02", value: 1 }),
      ],
      blocks: [
        { ...base.blocks[0], originalGearFactId: "og01", tile: { kind: "Comp", color: "teal", iconSvg: svg } },
        { ...base.blocks[1], factIds: ["f03", "f04", "f05"], originalGearFactId: "og02", tile: { kind: "Delay", color: "green", iconSvg: svg } },
      ],
      eyebrowFactIds: ["d04", "d06"],
      ...over,
    });
  }
  const c = () => copy({ slotId: "2026-11-05-new_tone", slide1_fact_ids: ["f03"] });

  it("composes cover, signal path, knob cards and close", () => {
    const slides = composeSlides(toneSheet("Walrus Audio Deep Six"), c());
    expect(slides.map((s) => s.kind)).toEqual(["song", "chain", "block", "close"]);
    expect(slides[1].chain!.nodes.map((n) => n.gear?.text)).toEqual(["Walrus Audio Deep Six", "Strymon Timeline"]);
  });

  it("licenses data labels like 125Hz and data-derived chain text", () => {
    const fs = toneSheet("Walrus Audio Deep Six");
    expect(verifyRendered(fs, composeSlides(fs, c()), composeCaption(fs, c())).pass).toBe(true);
  });

  it("blocks an undocumented player named in real-gear data", () => {
    const fs = toneSheet("Hislop's pedalboard comp");
    const r = runGate(fs, c(), null, [], { fixItAllowlist: [] });
    const d6 = r.blocking.find((x) => x.id === "D6")!;
    expect(d6.pass).toBe(false);
    expect(d6.detail).toMatch(/Hislop/);
  });

  it("still catches an invented number in chain template text", () => {
    const fs = toneSheet("Walrus Audio Deep Six");
    const slides = composeSlides(fs, c());
    slides[1].chain!.meta.push({ text: "Line 6 Helix" });
    expect(verifyRendered(fs, slides, composeCaption(fs, c())).detail).toMatch(/unlicensed "6"/);
  });
});

describe("no AI line on posts (Daniel, 2026-11-30)", () => {
  it("captions and slides carry no AI disclosure line", () => {
    for (const fsx of [sheet(), sheet({ format: "knob_card", cta: ctaFor("knob_card", "format") })]) {
      const cp = copy();
      const text = [composeCaption(fsx, cp), ...composeSlides(fsx, cp).flatMap((sl) => [sl.title.text, ...sl.lines.map((l) => l.text)])].join("\n");
      expect(text).not.toMatch(/\bAI\b|written by AI|researched and written/i);
    }
  });
});

describe("experiment variants", () => {
  it("swaps the CTA between save and send per format", () => {
    expect(ctaFor("knob_card", "send")).toMatch(/^Send this/);
    expect(ctaFor("sunday_sound", "save")).toMatch(/^Save this/);
    expect(ctaFor("knob_card", "format")).toBe("Save this for your next rehearsal.");
    const slides = composeSlides(sheet({ cta: ctaFor("sunday_sound", "save") }), copy());
    expect(slides[slides.length - 1].kicker?.text).toBe("Save it");
  });
  it("drops the hashtag line when the hashtag version is 0", () => {
    expect(composeCaption(sheet({ hashtags: [] }), copy())).not.toContain("#");
    expect(composeCaption(sheet(), copy())).toContain("#worshipguitar");
  });
  it("the gate enforces the short caption cap", () => {
    const long = copy({ caption_body: "Swell in slowly and let the reverb carry each chord through the verse while the band stays quiet and the room fills up around you before the chorus lands." });
    expect(runGate(sheet(), long, critic(), [], { fixItAllowlist: [] }).pass).toBe(true);
    const r = runGate(sheet({ captionMaxWords: 25 }), long, critic(), [], { fixItAllowlist: [] });
    expect(r.blocking.find((x) => x.id === "D3")?.detail).toMatch(/> 25 words/);
  });
});

describe("experiment loop", () => {
  const test: Test = { id: "t1", variable: "cta", arms: { A: "save", B: "send" } };
  const rules: Rules = { minPostsPerArm: 6, maxPostsPerArm: 12, minReachPerArm: 300, matureDays: 7, minLift: 0.2, maxP: 0.1 };
  const base: Variants = { cta: "format", hook: "alternate", post_time: "11:30", caption_length: "long", hashtags: "5" };
  const row = (i: number, format: Format, arm: "A" | "B"): LedgerRow => ({
    fkKey: `k${i}`, slotId: `2026-12-0${i}-${format}`, date: "2026-12-01", platform: "instagram", format, entityKey: `e${i}`, sourceSlug: `s${i}`, hookStyle: "H1", experiment: `t1:${arm}`, state: "published", at: `2026-12-01T00:00:0${i}Z`,
  });

  it("balances versions within a format, then overall", () => {
    const ledger = [row(1, "knob_card", "A"), row(2, "knob_card", "A"), row(3, "new_tone", "B")];
    expect(assignArm(test, "knob_card", ledger, [])).toBe("B");
    expect(assignArm(test, "fix_it", ledger, [])).toBe("B");
    expect(assignArm(test, "new_tone", [row(3, "new_tone", "B")], [])).toBe("A");
  });

  it("reads the version from the planned row even when later rows drop it", () => {
    const planned = row(1, "knob_card", "A");
    const published = { ...planned, experiment: undefined, state: "published" as const };
    expect(assignArm(test, "knob_card", [{ ...planned, state: "planned" }, published], [])).toBe("B");
  });

  it("plans the running test's version and the post time per slot", () => {
    const tt: Test = { id: "t2", variable: "post_time", arms: { A: "11:30", B: "18:00" } };
    const v1 = resolveSlot({ test: tt, base }, "knob_card", [], []);
    expect(v1.experiment?.arm).toBe("A");
    expect(v1.variants.post_time).toBe("11:30");
    const prior = { slotId: "x", date: "2026-12-01", weekday: "mon", format: "knob_card" as Format, requestedFormat: "knob_card" as Format, item: null, hookStyle: "H1" as const, scheduledFor: "", experiment: v1.experiment };
    expect(resolveSlot({ test: tt, base }, "knob_card", [], [prior]).variants.post_time).toBe("18:00");
    expect(resolveSlot({ test: null, base }, "knob_card", [], []).experiment).toBeUndefined();
  });

  const samples = (a: [number, number][], b: [number, number][]): Sample[] => [
    ...a.map(([sv, r]) => ({ arm: "A" as const, saves: sv, shares: 0, reach: r })),
    ...b.map(([sv, r]) => ({ arm: "B" as const, saves: sv, shares: 0, reach: r })),
  ];

  it("keeps collecting until both versions have enough posts and reach", () => {
    const v = evaluate(test, samples([[5, 100], [5, 100]], [[9, 100]]), rules);
    expect(v.status).toBe("running");
    expect(v.summary).toMatch(/Still collecting/);
  });

  it("names a clear winner", () => {
    const a = Array.from({ length: 6 }, (_, i): [number, number] => [2 + (i % 2), 100]);
    const b = Array.from({ length: 6 }, (_, i): [number, number] => [8 + (i % 2), 100]);
    const v = evaluate(test, samples(a, b), rules);
    expect(v.status).toBe("winner");
    expect(v.winner).toBe("B");
    expect(v.p!).toBeLessThanOrEqual(0.1);
  });

  it("calls no real difference at the cap", () => {
    const a = Array.from({ length: 12 }, (_, i): [number, number] => [4 + (i % 3), 100]);
    const b = Array.from({ length: 12 }, (_, i): [number, number] => [4 + ((i + 1) % 3), 100]);
    expect(evaluate(test, samples(a, b), rules).status).toBe("no_difference");
  });

  it("does not crown a small lead", () => {
    const a = Array.from({ length: 6 }, (_, i): [number, number] => [5 + (i % 3), 100]);
    const b = Array.from({ length: 6 }, (_, i): [number, number] => [6 + (i % 3), 100]);
    expect(evaluate(test, samples(a, b), rules).status).toBe("running");
  });

  it("records a winner in the state file and moves to the next test", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "fk-exp-"));
    const stateFile = path.join(dir, "state.json");
    const cfg: ExperimentsConfig = { rules, defaults: base, queue: [test, { id: "t2", variable: "hook", arms: { A: "H1", B: "H2" } }] };
    const ledger: LedgerRow[] = [];
    const metrics: MetricRow[] = [];
    for (let i = 0; i < 12; i++) {
      const arm = i % 2 ? "B" : "A";
      ledger.push({ ...row(i, "knob_card", arm), fkKey: `m${i}` });
      metrics.push({ pulledAt: "", zernioPostId: `z${i}`, fkKey: `m${i}`, platform: "instagram", format: "knob_card", hookStyle: "H1", publishedAt: "2026-11-01T18:00:00Z", syncStatus: "synced", reach: 100, impressions: 0, views: 0, saves: arm === "B" ? 8 + (i % 3) : 2 + (i % 3), shares: 0, likes: 0, comments: 0, profileViews: 0, follows: null });
    }
    // A post younger than matureDays is ignored.
    metrics.push({ ...metrics[0], zernioPostId: "young", publishedAt: "2026-11-28T18:00:00Z" });
    const lines = reviewExperiments("2026-11-30", ledger, metrics, cfg, stateFile);
    expect(lines[0]).toMatch(/B \(send\) wins/);
    const st = JSON.parse(fs.readFileSync(stateFile, "utf-8"));
    expect(st.champions.cta).toBe("send");
    expect(st.finished[0].id).toBe("t1");
    expect(lines.join(" ")).toMatch(/Next test from this week's plan: t2/);
    fs.rmSync(dir, { recursive: true, force: true });
  });
});
