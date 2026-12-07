/**
 * Experiment loop: the routine tests one thing at a time and keeps what wins.
 *
 * How it works, in plain words:
 *  1. scripts/social/experiments.json lists tests in order (send vs save CTA,
 *     hook style, post time, caption length, hashtags). Each test has two
 *     versions, A and B.
 *  2. `plan` gives each slot a version of the test that is running now. It
 *     balances A and B, within each format too, so a format mix can't fake a
 *     winner. Everything else uses its current winner.
 *  3. The ledger and the Zernio tags record which version each post got.
 *  4. Every day (`run.ts daily`, and the Monday `digest`) scores both
 *     versions with the KPI we already use:
 *     (saves + shares) per 1,000 reach, counting only posts at least
 *     `matureDays` old. A version wins when it has enough posts and reach, beats
 *     the other by at least `minLift`, and a shuffle test says luck is an
 *     unlikely cause (p <= maxP). At `maxPostsPerArm` with no clear winner,
 *     the test ends as "no real difference" and the default stays.
 *  5. The winner is saved to docs/social-queue/v2/experiments-state.json
 *     (runtime state, gitignored) and the next test in the queue starts.
 *  6. Time box (Daniel, 2026-12-07: "run an experiment ... over the next
 *     week"): a test is not called before `runDays`, and one with no clear
 *     winner by `maxRunDays` ends as "no real difference".
 *  7. When the queue runs out, the routine researches and adds its own test
 *     with `run.ts propose` (stored in the state file, with a hypothesis and
 *     a source). Only variables the renderer supports can be proposed.
 */
import fs from "fs";
import path from "path";
import { latestByKey, SENT_STATES } from "./ledger";
import { score } from "./metrics";
import { SOCIAL_DIR, STATE_DIR, readJson, writeJson } from "./paths";
import type { Format, HookStyle, LedgerRow, MetricRow, SlotPlan } from "./types";

export type Variable = "cta" | "hook" | "post_time" | "caption_length" | "hashtags";
export type Arm = "A" | "B";

export interface Variants {
  /** "format" = the per-format line used before experiments; "save" | "send". */
  cta: string;
  /** "alternate" = H1/H2 by turns per format; "H1" | "H2". */
  hook: string;
  /** "HH:MM" local. */
  post_time: string;
  caption_length: string; // "long" | "short"
  hashtags: string; // max count, as a string ("0".."5")
}

export interface Test {
  id: string;
  variable: Variable;
  arms: Record<Arm, string>;
  why?: string;
  /** Research or data behind a routine-proposed test. */
  source?: string;
  proposedAt?: string;
}

export interface Rules {
  minPostsPerArm: number;
  maxPostsPerArm: number;
  minReachPerArm: number;
  matureDays: number;
  minLift: number;
  maxP: number;
  /** Don't call a test before it has run this many days. */
  runDays?: number;
  /** End a test with no clear winner after this many days. */
  maxRunDays?: number;
}

export interface ExperimentsConfig {
  rules: Rules;
  defaults: Variants;
  queue: Test[];
}

export interface Finished {
  id: string;
  variable: Variable;
  decidedAt: string;
  result: "winner" | "no_difference";
  winner?: Arm;
  value?: string;
  summary: string;
}

export interface ExperimentsState {
  champions: Partial<Variants>;
  finished: Finished[];
  /** The test now running and the day it started. */
  running?: { id: string; startedAt: string };
  /** Tests the routine added after the queue ran out. */
  proposed?: Test[];
}

export const EXPERIMENTS_FILE = path.join(SOCIAL_DIR, "experiments.json");
export const EXPERIMENTS_STATE_FILE = path.join(STATE_DIR, "experiments-state.json");

/** Caption body word cap per caption_length version. */
export const CAPTION_MAX_WORDS: Record<string, number> = { long: 60, short: 25 };

export function loadExperiments(file = EXPERIMENTS_FILE): ExperimentsConfig {
  return readJson<ExperimentsConfig>(file);
}

export function loadExperimentState(file = EXPERIMENTS_STATE_FILE): ExperimentsState {
  try {
    return readJson<ExperimentsState>(file);
  } catch {
    return { champions: {}, finished: [] };
  }
}

export function activeTest(cfg: ExperimentsConfig, state: ExperimentsState): Test | null {
  const done = new Set(state.finished.map((f) => f.id));
  return [...cfg.queue, ...(state.proposed ?? [])].find((t) => !done.has(t.id)) ?? null;
}

/** Values the renderer can actually produce, per variable. */
export const SUPPORTED: Record<Variable, (v: string) => boolean> = {
  cta: (v) => ["format", "save", "send"].includes(v),
  hook: (v) => ["alternate", "H1", "H2"].includes(v),
  post_time: (v) => /^([01]\d|2[0-3]):[0-5]\d$/.test(v),
  caption_length: (v) => v in CAPTION_MAX_WORDS,
  hashtags: (v) => /^[0-5]$/.test(v),
};

/** Problems with a routine-proposed test; empty means it can be queued. */
export function validateProposal(t: Partial<Test>, cfg: ExperimentsConfig, state: ExperimentsState): string[] {
  const errs: string[] = [];
  if (!t.id || !/^[a-z0-9-]+$/.test(t.id)) errs.push("id: lowercase letters, numbers and dashes");
  if (t.id && [...cfg.queue, ...(state.proposed ?? [])].some((x) => x.id === t.id)) errs.push(`id ${t.id} already used`);
  const check = t.variable && (SUPPORTED as Record<string, (v: string) => boolean>)[t.variable];
  if (!check) errs.push(`variable: one of ${Object.keys(SUPPORTED).join(", ")}. A new kind of change needs code first; write it in the log as an idea for Daniel.`);
  for (const arm of ["A", "B"] as Arm[]) {
    const v = t.arms?.[arm];
    if (!v) errs.push(`arms.${arm} is required`);
    else if (check && !check(v)) errs.push(`arms.${arm}: "${v}" isn't a value the renderer supports for ${t.variable}`);
  }
  if (t.arms?.A && t.arms.A === t.arms.B) errs.push("arms A and B must differ");
  if (!t.why || t.why.length < 20) errs.push("why: say what you expect and why");
  if (!t.source) errs.push("source: the research or data behind it");
  return errs;
}

/** Defaults overlaid with every winner so far. */
export function baseVariants(cfg: ExperimentsConfig, state: ExperimentsState): Variants {
  return { ...cfg.defaults, ...state.champions };
}

/** Ledger tag "testId:arm" → parts. */
export function parseTag(tag: string | undefined): { id: string; arm: Arm } | null {
  if (!tag) return null;
  const i = tag.lastIndexOf(":");
  const arm = tag.slice(i + 1);
  return i > 0 && (arm === "A" || arm === "B") ? { id: tag.slice(0, i), arm } : null;
}

/** fkKey → experiment tag, from any ledger row that carries one (the planned row does; later rows may not). */
export function experimentByKey(ledger: LedgerRow[]): Map<string, string> {
  const m = new Map<string, string>();
  for (const r of ledger) if (r.experiment) m.set(r.fkKey, r.experiment);
  return m;
}

/**
 * Pick A or B for one slot. Balance within the format first, then overall,
 * so neither version ends up with all the strong formats.
 */
export function assignArm(test: Test, format: Format, ledger: LedgerRow[], planned: SlotPlan[]): Arm {
  const tags = experimentByKey(ledger);
  const sent = [...latestByKey(ledger).values()].filter((r) => SENT_STATES.includes(r.state));
  const used: { format: Format; arm: Arm }[] = [];
  for (const r of sent) {
    const t = parseTag(tags.get(r.fkKey));
    if (t?.id === test.id) used.push({ format: r.format, arm: t.arm });
  }
  for (const p of planned) if (p.experiment?.id === test.id) used.push({ format: p.format, arm: p.experiment.arm });
  const count = (arm: Arm, f?: Format) => used.filter((u) => u.arm === arm && (!f || u.format === f)).length;
  const inFormat = count("A", format) - count("B", format);
  if (inFormat !== 0) return inFormat < 0 ? "A" : "B";
  const overall = count("A") - count("B");
  if (overall !== 0) return overall < 0 ? "A" : "B";
  return used.length % 2 === 0 ? "A" : "B";
}

export interface SlotVariants {
  variants: Variants;
  experiment?: { id: string; variable: Variable; arm: Arm; value: string };
}

export function resolveSlot(lab: { test: Test | null; base: Variants }, format: Format, ledger: LedgerRow[], planned: SlotPlan[]): SlotVariants {
  const variants = { ...lab.base };
  if (!lab.test) return { variants };
  const arm = assignArm(lab.test, format, ledger, planned);
  const value = lab.test.arms[arm];
  variants[lab.test.variable] = value;
  return { variants, experiment: { id: lab.test.id, variable: lab.test.variable, arm, value } };
}

export function hookFromVariant(v: string | undefined): HookStyle | null {
  return v === "H1" || v === "H2" ? v : null;
}

// ── Scoring ────────────────────────────────────────────────────────────────

export interface Sample {
  arm: Arm;
  saves: number;
  shares: number;
  reach: number;
}

function pooled(xs: Sample[]): number | null {
  return score(
    xs.reduce((n, x) => n + x.saves, 0),
    xs.reduce((n, x) => n + x.shares, 0),
    xs.reduce((n, x) => n + x.reach, 0),
  );
}

/** Small seeded RNG so the same data always gives the same answer. */
function rng(seedText: string): () => number {
  let a = 0;
  for (const c of seedText) a = (Math.imul(a, 31) + c.charCodeAt(0)) | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Shuffle test: if the A/B labels didn't matter, how often would a random
 * relabelling give a gap at least this big in the leader's favour?
 */
export function shuffleP(samples: Sample[], leader: Arm, seed: string, iters = 5000): number {
  const diff = (xs: Sample[]) => {
    const a = pooled(xs.filter((x) => x.arm === leader)) ?? 0;
    const b = pooled(xs.filter((x) => x.arm !== leader)) ?? 0;
    return a - b;
  };
  const observed = diff(samples);
  const arms = samples.map((s) => s.arm);
  const rand = rng(seed);
  let hits = 0;
  for (let i = 0; i < iters; i++) {
    const shuffled = [...arms];
    for (let j = shuffled.length - 1; j > 0; j--) {
      const k = Math.floor(rand() * (j + 1));
      [shuffled[j], shuffled[k]] = [shuffled[k], shuffled[j]];
    }
    if (diff(samples.map((s, j) => ({ ...s, arm: shuffled[j] }))) >= observed - 1e-12) hits++;
  }
  return (hits + 1) / (iters + 1);
}

export interface Verdict {
  status: "running" | "winner" | "no_difference";
  winner?: Arm;
  n: Record<Arm, number>;
  reach: Record<Arm, number>;
  score: Record<Arm, number | null>;
  lift: number | null;
  p: number | null;
  summary: string;
}

const f1 = (x: number | null) => (x === null ? "n/a" : x.toFixed(1));

export function evaluate(test: Test, samples: Sample[], rules: Rules, daysRunning?: number): Verdict {
  const by = (arm: Arm) => samples.filter((s) => s.arm === arm);
  const n = { A: by("A").length, B: by("B").length };
  const reach = { A: by("A").reduce((t, s) => t + s.reach, 0), B: by("B").reduce((t, s) => t + s.reach, 0) };
  const sc = { A: pooled(by("A")), B: pooled(by("B")) };
  const label = (arm: Arm) => `${arm} (${test.arms[arm]})`;
  const line = `${label("A")} ${f1(sc.A)} on ${n.A} posts · ${label("B")} ${f1(sc.B)} on ${n.B} posts`;
  const base = { n, reach, score: sc };
  const tooEarly = daysRunning !== undefined && rules.runDays !== undefined && daysRunning < rules.runDays;
  const timeUp = daysRunning !== undefined && rules.maxRunDays !== undefined && daysRunning >= rules.maxRunDays;
  if (tooEarly) {
    return { ...base, status: "running", lift: null, p: null, summary: `${line}. Day ${daysRunning} of at least ${rules.runDays}; not calling it yet.` };
  }
  if (n.A < rules.minPostsPerArm || n.B < rules.minPostsPerArm || reach.A < rules.minReachPerArm || reach.B < rules.minReachPerArm) {
    if (timeUp) return { ...base, status: "no_difference", lift: null, p: null, summary: `${line}. Out of time after ${daysRunning} days without enough posts or reach to call it; keeping the default.` };
    return { ...base, status: "running", lift: null, p: null, summary: `${line}. Still collecting: needs ${rules.minPostsPerArm} posts and ${rules.minReachPerArm} reach per version.` };
  }
  const leader: Arm = (sc.A ?? 0) >= (sc.B ?? 0) ? "A" : "B";
  const other: Arm = leader === "A" ? "B" : "A";
  const lead = sc[leader] ?? 0;
  const trail = sc[other] ?? 0;
  const lift = trail > 0 ? lead / trail - 1 : lead > 0 ? Infinity : 0;
  const p = shuffleP(samples, leader, test.id);
  const pct = Number.isFinite(lift) ? `${Math.round(lift * 100)}%` : "from zero";
  if (lift >= rules.minLift && p <= rules.maxP) {
    return { ...base, status: "winner", winner: leader, lift, p, summary: `${line}. ${label(leader)} wins: ${pct} better, chance it's luck about ${p.toFixed(2)}.` };
  }
  if ((n.A >= rules.maxPostsPerArm && n.B >= rules.maxPostsPerArm) || timeUp) {
    return { ...base, status: "no_difference", lift, p, summary: `${line}. No real difference after ${timeUp ? `${daysRunning} days` : `${rules.maxPostsPerArm} posts each`}; keeping the default.` };
  }
  return { ...base, status: "running", lift, p, summary: `${line}. ${label(leader)} leads by ${pct}, but not clearly yet (luck chance ${p.toFixed(2)}).` };
}

export function daysSince(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T12:00:00Z`) - Date.parse(`${from}T12:00:00Z`)) / 86_400_000);
}

/** Append one day's lines to the plain-language experiment log in the state dir. */
export function appendDailyLog(today: string, lines: string[], file = path.join(STATE_DIR, "experiments-log.md")): void {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  if (!fs.existsSync(file)) fs.writeFileSync(file, "# Social experiment log\n\nOne entry per daily run.\n");
  fs.appendFileSync(file, `\n## ${today}\n\n${lines.map((l) => `- ${l}`).join("\n")}\n`);
}

/** Instagram samples for one test: matured posts with reach, tagged with their version. */
export function samplesFor(test: Test, ledger: LedgerRow[], metrics: MetricRow[], today: string, rules: Rules): Sample[] {
  const tags = experimentByKey(ledger);
  const cutoff = Date.parse(`${today}T12:00:00Z`) - rules.matureDays * 86_400_000;
  const out: Sample[] = [];
  for (const m of metrics) {
    if (m.platform !== "instagram" || !m.fkKey || !m.publishedAt || Date.parse(m.publishedAt) > cutoff || m.reach <= 0) continue;
    const t = parseTag(tags.get(m.fkKey));
    if (t?.id !== test.id) continue;
    out.push({ arm: t.arm, saves: m.saves, shares: m.shares, reach: m.reach });
  }
  return out;
}

/**
 * Monday review. Scores the running test, records a decision when there is
 * one, and returns plain-language lines for the digest. Writes only the
 * runtime state file, never committed config.
 */
export function reviewExperiments(today: string, ledger: LedgerRow[], metrics: MetricRow[], cfg = loadExperiments(), stateFile = EXPERIMENTS_STATE_FILE): string[] {
  const state = loadExperimentState(stateFile);
  const lines: string[] = [];
  const test = activeTest(cfg, state);
  const save = () => {
    fs.mkdirSync(path.dirname(stateFile), { recursive: true });
    writeJson(stateFile, state);
  };
  if (test) {
    let running = state.running;
    if (!running || running.id !== test.id) {
      running = { id: test.id, startedAt: today };
      state.running = running;
      save();
    }
    const days = daysSince(running.startedAt, today);
    const v = evaluate(test, samplesFor(test, ledger, metrics, today, cfg.rules), cfg.rules, days);
    lines.push(`Running: ${test.id} (${test.variable}), day ${days}. ${v.summary}`);
    if (v.status !== "running") {
      const fin: Finished = { id: test.id, variable: test.variable, decidedAt: today, result: v.status, summary: v.summary };
      if (v.status === "winner" && v.winner) {
        fin.winner = v.winner;
        fin.value = test.arms[v.winner];
        state.champions[test.variable] = fin.value;
      }
      state.finished.push(fin);
      const next = activeTest(cfg, state);
      state.running = next ? { id: next.id, startedAt: today } : undefined;
      save();
      lines.push(`Decided. ${next ? `Next test starts today: ${next.id}.` : "The test queue is empty. Research best practices and add the next test with `run.ts propose`."}`);
    }
  } else {
    lines.push("No test running: the queue is empty. Research best practices and add the next test with `run.ts propose`.");
  }
  const base = baseVariants(cfg, state);
  lines.push(`Current settings: CTA ${base.cta}, hook ${base.hook}, post time ${base.post_time}, caption ${base.caption_length}, hashtags ${base.hashtags}.`);
  for (const f of state.finished.slice(-3)) lines.push(`Past: ${f.id} (${f.decidedAt}): ${f.result === "winner" ? `kept ${f.value}` : "no real difference"}.`);
  return lines;
}

/**
 * Plain lines on how recent Instagram posts are doing, for the daily log.
 * Numbers for a post a day old are early; the test only scores posts after
 * `matureDays`.
 */
export function recentPostLines(today: string, metrics: MetricRow[], days = 7): string[] {
  const end = Date.parse(`${today}T00:00:00Z`);
  const start = end - days * 86_400_000;
  const recent = metrics
    .filter((m) => m.platform === "instagram" && m.publishedAt && Date.parse(m.publishedAt) >= start && Date.parse(m.publishedAt) < end)
    .sort((a, b) => (a.publishedAt ?? "").localeCompare(b.publishedAt ?? ""));
  if (!recent.length) return [`No Instagram posts with numbers in the last ${days} days.`];
  const lines = recent.map((m) => {
    const s = score(m.saves, m.shares, m.reach);
    return `${(m.publishedAt ?? "").slice(0, 10)} ${m.format ?? "?"}${m.fkKey ? "" : " (not in ledger)"}: reach ${m.reach}, saves ${m.saves}, shares ${m.shares}, likes ${m.likes}, comments ${m.comments}, score ${s === null ? "n/a" : s.toFixed(1)}`;
  });
  const tot = recent.reduce((t, m) => ({ reach: t.reach + m.reach, saves: t.saves + m.saves, shares: t.shares + m.shares }), { reach: 0, saves: 0, shares: 0 });
  const s = score(tot.saves, tot.shares, tot.reach);
  return [`Last ${days} days: ${recent.length} posts, reach ${tot.reach}, score ${s === null ? "n/a" : s.toFixed(1)} (saves + shares per 1,000 reach).`, ...lines];
}
