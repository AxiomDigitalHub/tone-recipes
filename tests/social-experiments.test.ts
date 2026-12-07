import { describe, it, expect } from "vitest";
import fs from "fs";
import os from "os";
import path from "path";
import { activeTest, assignArm, evaluate, recentPostLines, resolveSlot, reviewExperiments, validateProposal, type ExperimentsConfig, type Rules, type Sample, type Test, type Variants } from "../scripts/social/experiments";
import type { Format, LedgerRow, MetricRow } from "../scripts/social/types";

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
    expect(lines.join(" ")).toMatch(/Next test starts today: t2/);
    expect(st.running).toEqual({ id: "t2", startedAt: "2026-11-30" });
    fs.rmSync(dir, { recursive: true, force: true });
  });

  describe("time box (Daniel, 2026-12-07)", () => {
    const timed: Rules = { ...rules, runDays: 7, maxRunDays: 21 };
    const clear = samples(
      Array.from({ length: 6 }, (_, i): [number, number] => [2 + (i % 2), 100]),
      Array.from({ length: 6 }, (_, i): [number, number] => [8 + (i % 2), 100]),
    );
    it("doesn't call a test before day 7", () => {
      const v = evaluate(test, clear, timed, 3);
      expect(v.status).toBe("running");
      expect(v.summary).toMatch(/Day 3 of at least 7/);
      expect(evaluate(test, clear, timed, 7).status).toBe("winner");
    });
    it("ends with no winner at day 21", () => {
      const thin = samples([[5, 100], [5, 100]], [[9, 100]]);
      expect(evaluate(test, thin, timed, 20).status).toBe("running");
      const v = evaluate(test, thin, timed, 21);
      expect(v.status).toBe("no_difference");
      expect(v.summary).toMatch(/Out of time after 21 days/);
    });
    it("records the start day and counts days from it", () => {
      const dir = fs.mkdtempSync(path.join(os.tmpdir(), "fk-exp-"));
      const stateFile = path.join(dir, "state.json");
      const cfg: ExperimentsConfig = { rules: timed, defaults: base, queue: [test] };
      reviewExperiments("2026-12-01", [], [], cfg, stateFile);
      expect(JSON.parse(fs.readFileSync(stateFile, "utf-8")).running).toEqual({ id: "t1", startedAt: "2026-12-01" });
      const lines = reviewExperiments("2026-12-05", [], [], cfg, stateFile);
      expect(lines[0]).toMatch(/day 4/);
      fs.rmSync(dir, { recursive: true, force: true });
    });
  });

  describe("routine proposals", () => {
    const cfg: ExperimentsConfig = { rules, defaults: base, queue: [test] };
    const good: Test = { id: "time-early-vs-late", variable: "post_time", arms: { A: "11:30", B: "20:00" }, why: "Evening posts got more saves in last month's log.", source: "experiments-log.md 2026-12" };
    it("accepts a supported test with a reason and a source", () => {
      expect(validateProposal(good, cfg, { champions: {}, finished: [] })).toEqual([]);
    });
    it("refuses variables and values the renderer can't produce", () => {
      expect(validateProposal({ ...good, variable: "format" as never }, cfg, { champions: {}, finished: [] }).join(" ")).toMatch(/needs code first/);
      expect(validateProposal({ ...good, arms: { A: "11:30", B: "25:00" } }, cfg, { champions: {}, finished: [] }).join(" ")).toMatch(/isn't a value/);
      expect(validateProposal({ ...good, id: "t1" }, cfg, { champions: {}, finished: [] }).join(" ")).toMatch(/already used/);
      expect(validateProposal({ ...good, source: undefined }, cfg, { champions: {}, finished: [] }).join(" ")).toMatch(/source/);
    });
    it("runs proposals after the committed queue", () => {
      const state = { champions: {}, finished: [{ id: "t1", variable: "cta" as const, decidedAt: "", result: "no_difference" as const, summary: "" }], proposed: [good] };
      expect(activeTest(cfg, state)?.id).toBe("time-early-vs-late");
    });
  });

  it("summarises the last week of posts for the daily log", () => {
    const m = (day: string, reach: number, saves: number): MetricRow => ({ pulledAt: "", zernioPostId: day, fkKey: "k", platform: "instagram", format: "knob_card", hookStyle: "H1", publishedAt: `${day}T18:00:00Z`, syncStatus: "synced", reach, impressions: 0, views: 0, saves, shares: 1, likes: 3, comments: 0, profileViews: 0, follows: null });
    const lines = recentPostLines("2026-12-07", [m("2026-12-05", 200, 3), m("2026-12-06", 100, 1), m("2026-11-20", 999, 9)]);
    expect(lines[0]).toMatch(/Last 7 days: 2 posts, reach 300, score 20\.0/);
    expect(lines).toHaveLength(3);
    expect(recentPostLines("2026-12-07", [])[0]).toMatch(/No Instagram posts/);
  });
});
