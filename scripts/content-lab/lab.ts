/**
 * Content lab: the blog and news routines test one change at a time and keep
 * what wins. Same idea as the social loop (scripts/social/experiments.ts),
 * built for search instead of Instagram.
 *
 * How it works, in plain words:
 *  1. scripts/content-lab/lab.json lists tests per channel (blog, news). Each
 *     test changes one thing, like reading grade or the opening paragraph, and
 *     has two versions, A and B, with writing instructions for each.
 *  2. Every day the routine records yesterday's numbers (Search Console and
 *     GA4, pulled with the OpenSEO tools) into docs/content-lab/metrics/.
 *  3. When the routine writes or refreshes a post, `assign` gives it A or B of
 *     the running test. A and B take turns, so each version gets the same
 *     number of posts.
 *  4. A test hands out versions for about a week (`runDays`), longer if a
 *     version is still short of posts. Then it stops handing out versions and
 *     waits for those posts to collect search data (`windowDays` after an
 *     indexing gap). The next test starts handing out versions meanwhile.
 *  5. Once every post in a test has its data, the test is scored. A version
 *     wins when it beats the other by at least `minLift` and a shuffle test
 *     says luck is an unlikely cause. The winner becomes the new default in
 *     the playbook (docs/content-lab/PLAYBOOK.md). No clear winner: the
 *     default stays.
 *  6. The routine can add a test of its own (`propose`), with a hypothesis and
 *     a source. Proposals join the end of the queue.
 *
 * Search data runs about 3 days behind, and a new post takes days to be
 * indexed, so a blog test takes about 3 to 5 weeks from first post to verdict.
 *
 * Traffic floor (2026-12-29, same thinking as social-v3's reach floor): a
 * test only runs where posts get enough Google impressions to read. Tests on
 * new or refreshed posts wait until recent new posts in that channel reach
 * `minMedianImpressionsPerDay` in their first window; tests on live posts
 * only take pages above the same floor. Below it, a test would only measure
 * noise. Daily numbers are still recorded either way, so the gate opens on
 * its own once traffic grows.
 */
import fs from "fs";
import path from "path";

export type Channel = "blog" | "news";
export type Arm = "A" | "B";
/** new = posts written during the test. refresh = posts rewritten during the test.
 * existing = live posts picked for the test; A is left alone, B gets the change. */
export type Kind = "new" | "refresh" | "existing";
export type MetricName =
  | "clicks_per_day"
  | "impressions_per_day"
  | "ctr"
  | "position"
  | "question_impressions_per_day"
  | "engaged_seconds_per_view"
  | "views_per_day";

export const METRICS: Record<MetricName, { label: string; better: "higher" | "lower" }> = {
  clicks_per_day: { label: "Google clicks per day", better: "higher" },
  impressions_per_day: { label: "Google impressions per day", better: "higher" },
  ctr: { label: "Google click rate", better: "higher" },
  position: { label: "average Google position", better: "lower" },
  question_impressions_per_day: { label: "impressions per day on question searches (AEO proxy)", better: "higher" },
  engaged_seconds_per_view: { label: "engaged seconds per view", better: "higher" },
  views_per_day: { label: "page views per day", better: "higher" },
};

export interface ArmSpec {
  value: string;
  /** What the writer does for this version. */
  instruction: string;
}

export interface LabTest {
  id: string;
  channel: Channel;
  variable: string;
  kind: Kind;
  metric: MetricName;
  arms: Record<Arm, ArmSpec>;
  hypothesis: string;
  source?: string;
  proposedBy?: "daniel" | "routine";
  proposedAt?: string;
}

export interface LabRules {
  runDays: number;
  maxRunDays: number;
  minPostsPerArm: number;
  maxPostsPerArm: number;
  offsetDays: number;
  windowDays: number;
  gscLagDays: number;
  minLift: number;
  maxP: number;
  /** ctr only counts posts with at least this many impressions in the window. */
  minImpressionsForCtr: number;
  /** Traffic floor: median Google impressions per day a post needs before tests on it can read. */
  minMedianImpressionsPerDay?: number;
  /** How many recent new posts (with a full window of data) the floor looks at. */
  floorLookbackPosts?: number;
}

/** Median impressions per day of a channel's recent new posts, from the recorded numbers. */
export interface ChannelTraffic {
  median: number | null;
  posts: number;
  measuredOn: string;
}

export interface LabConfig {
  rules: LabRules;
  /** The playbook before any test: variable → { value, instruction }. */
  defaults: Record<Channel, Record<string, ArmSpec>>;
  queue: LabTest[];
}

export interface Assignment {
  slug: string;
  arm: Arm;
  kind: Kind;
  /** Publish, refresh or change date (YYYY-MM-DD, Pacific). */
  start: string;
  assignedAt: string;
  /** Measured by `check`, so we know the version really went in. */
  measured?: Record<string, number | string | boolean>;
}

export interface TestRun {
  id: string;
  startedAt: string;
  status: "assigning" | "maturing";
  stoppedAssigningAt?: string;
  assignments: Assignment[];
}

export interface Decision {
  id: string;
  channel: Channel;
  variable: string;
  decidedAt: string;
  result: "winner" | "no_difference" | "not_enough_data";
  winner?: Arm;
  value?: string;
  summary: string;
}

export interface LabState {
  /** variable → winning spec, per channel. Overrides defaults. */
  champions: Record<Channel, Record<string, ArmSpec>>;
  running: TestRun[];
  decided: Decision[];
  proposed: LabTest[];
  /** Written by `daily`, read by `assign` the same day. */
  traffic?: Partial<Record<Channel, ChannelTraffic>>;
}

export interface PageDay {
  date: string;
  path: string;
  clicks?: number;
  impressions?: number;
  /** Sum of position × impressions, so averages can be pooled. */
  positionWeighted?: number;
  questionImpressions?: number;
  views?: number;
  engagedSeconds?: number;
}

export const ROOT = process.cwd();
export const LAB_DIR = path.join(ROOT, "scripts", "content-lab");
export const DATA_DIR = process.env.CONTENT_LAB_DIR ? path.resolve(process.env.CONTENT_LAB_DIR) : path.join(ROOT, "docs", "content-lab");
export const CONFIG_FILE = path.join(LAB_DIR, "lab.json");
export const stateFile = (dir = DATA_DIR) => path.join(dir, "state.json");
export const metricsDir = (dir = DATA_DIR) => path.join(dir, "metrics");
export const logFile = (dir = DATA_DIR) => path.join(dir, "log.md");
export const playbookFile = (dir = DATA_DIR) => path.join(dir, "PLAYBOOK.md");

const DAY = 86_400_000;
export const addDays = (d: string, n: number) => new Date(Date.parse(`${d}T12:00:00Z`) + n * DAY).toISOString().slice(0, 10);
export const daysBetween = (a: string, b: string) => Math.round((Date.parse(`${b}T12:00:00Z`) - Date.parse(`${a}T12:00:00Z`)) / DAY);

export function todayPacific(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(now);
}

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(file, "utf-8")) as T;
}
function writeJson(file: string, data: unknown): void {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
}

export function loadConfig(file = CONFIG_FILE): LabConfig {
  return readJson<LabConfig>(file);
}

export function emptyState(): LabState {
  return { champions: { blog: {}, news: {} }, running: [], decided: [], proposed: [] };
}

export function loadState(dir = DATA_DIR): LabState {
  try {
    const s = readJson<LabState>(stateFile(dir));
    return { ...emptyState(), ...s, champions: Object.assign({ blog: {}, news: {} }, s.champions) };
  } catch {
    return emptyState();
  }
}

export function saveState(state: LabState, dir = DATA_DIR): void {
  writeJson(stateFile(dir), state);
}

// ── Queue ─────────────────────────────────────────────────────────────────

export function allTests(cfg: LabConfig, state: LabState): LabTest[] {
  return [...cfg.queue, ...state.proposed];
}

export function testById(cfg: LabConfig, state: LabState, id: string): LabTest | undefined {
  return allTests(cfg, state).find((t) => t.id === id);
}

/** Floor in impressions per day, or 0 when the config sets none. */
export const floorOf = (rules: LabRules) => rules.minMedianImpressionsPerDay ?? 0;

/**
 * Can a test of this kind run in this channel now? Live-post tests check each
 * page at `assign`; new and refresh tests need recent new posts above the floor.
 */
export function gateFor(kind: Kind, channel: Channel, state: LabState, rules: LabRules): { open: boolean; reason: string } {
  const floor = floorOf(rules);
  if (!floor || kind === "existing") return { open: true, reason: "" };
  const t = state.traffic?.[channel];
  if (!t || t.median === null) {
    return { open: false, reason: `paused: not enough recorded numbers yet to see how ${channel} posts do (floor ${floor} Google impressions a day)` };
  }
  if (t.median < floor) {
    return { open: false, reason: `paused: recent new ${channel} posts get a median ${t.median.toFixed(1)} Google impressions a day (${t.posts} posts); tests need ${floor}` };
  }
  return { open: true, reason: "" };
}

/** The test now handing out versions for this channel, starting the next one whose traffic gate is open. */
export function currentTest(cfg: LabConfig, state: LabState, channel: Channel, today: string): { test: LabTest; run: TestRun } | null {
  for (const run of state.running) {
    const t = testById(cfg, state, run.id);
    if (t?.channel === channel && run.status === "assigning") return { test: t, run };
  }
  const touched = new Set([...state.running.map((r) => r.id), ...state.decided.map((d) => d.id)]);
  const next = allTests(cfg, state).find((t) => t.channel === channel && !touched.has(t.id) && gateFor(t.kind, channel, state, cfg.rules).open);
  if (!next) return null;
  const run: TestRun = { id: next.id, startedAt: today, status: "assigning", assignments: [] };
  state.running.push(run);
  return { test: next, run };
}

/** Current playbook: defaults overlaid with every winner so far. */
export function playbook(cfg: LabConfig, state: LabState, channel: Channel): Record<string, ArmSpec> {
  return { ...cfg.defaults[channel], ...state.champions[channel] };
}

// ── Assignment ───────────────────────────────────────────────────────────

/** A or B for the next post, so the two versions stay level (and level within each kind). */
export function nextArm(run: TestRun, kind: Kind): Arm {
  const count = (arm: Arm, k?: Kind) => run.assignments.filter((a) => a.arm === arm && (!k || a.kind === k)).length;
  const inKind = count("A", kind) - count("B", kind);
  if (inKind !== 0) return inKind < 0 ? "A" : "B";
  const all = count("A") - count("B");
  if (all !== 0) return all < 0 ? "A" : "B";
  return run.assignments.length % 2 === 0 ? "A" : "B";
}

export interface AssignResult {
  testId: string | null;
  arm: Arm | null;
  /** What the writer must do for this post: the playbook, with the test's version swapped in. */
  instructions: { variable: string; value: string; instruction: string; testing: boolean }[];
  note: string;
}

export function assign(cfg: LabConfig, state: LabState, channel: Channel, slug: string, kind: Kind, start: string, today: string, impressions28?: number): AssignResult {
  const base = playbook(cfg, state, channel);
  const toList = (over?: { variable: string; spec: ArmSpec }) =>
    Object.entries(base).map(([variable, spec]) =>
      over && over.variable === variable
        ? { variable, value: over.spec.value, instruction: over.spec.instruction, testing: true }
        : { variable, value: spec.value, instruction: spec.instruction, testing: false },
    );
  // Same post again (a re-run): keep its version.
  for (const run of state.running) {
    const prior = run.assignments.find((a) => a.slug === slug);
    const t = prior && testById(cfg, state, run.id);
    if (prior && t?.channel === channel) {
      return { testId: t.id, arm: prior.arm, instructions: toList({ variable: t.variable, spec: t.arms[prior.arm] }), note: `Already in ${t.id} as version ${prior.arm}.` };
    }
  }
  const cur = currentTest(cfg, state, channel, today);
  if (!cur) {
    const gate = gateFor(kind, channel, state, cfg.rules);
    return { testId: null, arm: null, instructions: toList(), note: gate.open ? "No test running for this channel. Follow the playbook." : `Tests on ${kind} ${channel} posts are ${gate.reason}. Follow the playbook.` };
  }
  if (cur.test.kind !== kind) {
    const gate = gateFor(kind, channel, state, cfg.rules);
    const why = gate.open ? "" : ` Tests on ${kind} ${channel} posts are ${gate.reason}.`;
    return { testId: null, arm: null, instructions: toList(), note: `The running test (${cur.test.id}) is for ${cur.test.kind} posts, not ${kind} ones.${why} Follow the playbook for this post.` };
  }
  const floor = floorOf(cfg.rules);
  if (kind === "existing" && floor && !(impressions28 !== undefined && impressions28 >= floor * 28)) {
    return {
      testId: null,
      arm: null,
      instructions: toList(),
      note: `Not added to ${cur.test.id}: a live post needs ${floor * 28}+ Google impressions in the last 28 days (pass --impressions28 from Search Console)${impressions28 !== undefined ? `; this one had ${impressions28}` : ""}. Leave it as it is.`,
    };
  }
  const arm = nextArm(cur.run, kind);
  cur.run.assignments.push({ slug, arm, kind, start, assignedAt: today });
  const variable = cur.test.variable;
  return {
    testId: cur.test.id,
    arm,
    instructions: toList({ variable, spec: cur.test.arms[arm] }),
    note: `Version ${arm} of ${cur.test.id}: ${cur.test.arms[arm].instruction}`,
  };
}

// ── Metrics ──────────────────────────────────────────────────────────────

const QUESTION = /^(how|what|which|why|when|where|who|can|do|does|is|are|should|best)\b|\?$/i;
export const isQuestion = (q: string) => QUESTION.test(q.trim());

/** URL or path → "/blog/slug" style path, or null if not a blog/news page. */
export function contentPath(urlOrPath: string): string | null {
  let p = urlOrPath.trim();
  try {
    if (/^https?:/i.test(p)) p = new URL(p).pathname;
  } catch {
    return null;
  }
  p = p.replace(/\/+$/, "").split(/[?#]/)[0];
  return /^\/(blog|news)\/[^/]+$/.test(p) ? p : null;
}

export const slugOf = (p: string) => p.split("/").pop() ?? p;
export const channelOf = (p: string): Channel => (p.startsWith("/news/") ? "news" : "blog");

type AnyRow = Record<string, unknown>;
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : Number(v) || 0);

/**
 * A daily snapshot, saved by the routine from the OpenSEO tools (gscPages may
 * instead be grouped by ["date","page"] over many days, for a first backfill):
 *   { gscDate, gscPages: <rows of get_search_console_performance, dimensions ["page"]>,
 *     gscQueryPages?: <rows with dimensions ["query","page"]>,
 *     ga4Date, ga4Pages: <rows of get_google_analytics_page_performance> }
 * Either half may be missing (say so in the log); the other is still recorded.
 */
export interface Snapshot {
  gscDate?: string;
  gscPages?: AnyRow[];
  gscQueryPages?: AnyRow[];
  ga4Date?: string;
  ga4Pages?: AnyRow[];
}

export function snapshotToRows(s: Snapshot): PageDay[] {
  const out = new Map<string, PageDay>();
  const get = (date: string, p: string) => {
    const k = `${date}|${p}`;
    if (!out.has(k)) out.set(k, { date, path: p });
    return out.get(k)!;
  };
  for (const r of s.gscPages ?? []) {
    // Rows grouped by ["date","page"] (a backfill) carry their own date.
    const keys = ((r.keys as unknown[] | undefined) ?? []).map(String);
    const dated = keys.length === 2 && /^\d{4}-\d{2}-\d{2}$/.test(keys[0]);
    const date = dated ? keys[0] : s.gscDate;
    const p = contentPath(dated ? keys[1] : String(keys[0] ?? r.page ?? r.path ?? ""));
    if (!p || !date) continue;
    {
      const row = get(date, p);
      const impr = num(r.impressions);
      row.clicks = (row.clicks ?? 0) + num(r.clicks);
      row.impressions = (row.impressions ?? 0) + impr;
      row.positionWeighted = (row.positionWeighted ?? 0) + num(r.position) * impr;
    }
  }
  if (s.gscDate) {
    if (s.gscQueryPages) {
      for (const r of s.gscQueryPages) {
        const keys = (r.keys as unknown[] | undefined) ?? [r.query, r.page];
        const p = contentPath(String(keys[1] ?? ""));
        if (!p) continue;
        const row = get(s.gscDate, p);
        row.questionImpressions = (row.questionImpressions ?? 0) + (isQuestion(String(keys[0] ?? "")) ? num(r.impressions) : 0);
      }
    }
  }
  if (s.ga4Date) {
    for (const r of s.ga4Pages ?? []) {
      const p = contentPath(String(r.pagePath ?? r.path ?? ""));
      if (!p) continue;
      const row = get(s.ga4Date, p);
      row.views = (row.views ?? 0) + num(r.screenPageViews ?? r.views);
      row.engagedSeconds = (row.engagedSeconds ?? 0) + num(r.userEngagementDuration ?? r.engagedSeconds);
    }
  }
  return [...out.values()];
}

export function readMetrics(dir = DATA_DIR): PageDay[] {
  const d = metricsDir(dir);
  if (!fs.existsSync(d)) return [];
  const rows: PageDay[] = [];
  for (const f of fs.readdirSync(d).filter((x) => x.endsWith(".jsonl")).sort()) {
    for (const line of fs.readFileSync(path.join(d, f), "utf-8").split("\n")) if (line.trim()) rows.push(JSON.parse(line));
  }
  return rows;
}

/** Merge rows into the monthly files. A later pull of the same day and page replaces the fields it carries. */
export function recordRows(rows: PageDay[], dir = DATA_DIR): number {
  const byMonth = new Map<string, PageDay[]>();
  for (const r of rows) byMonth.set(r.date.slice(0, 7), [...(byMonth.get(r.date.slice(0, 7)) ?? []), r]);
  for (const [month, fresh] of byMonth) {
    const file = path.join(metricsDir(dir), `${month}.jsonl`);
    const existing = new Map<string, PageDay>();
    if (fs.existsSync(file)) {
      for (const line of fs.readFileSync(file, "utf-8").split("\n")) {
        if (!line.trim()) continue;
        const r = JSON.parse(line) as PageDay;
        existing.set(`${r.date}|${r.path}`, r);
      }
    }
    for (const r of fresh) existing.set(`${r.date}|${r.path}`, { ...existing.get(`${r.date}|${r.path}`), ...r });
    const sorted = [...existing.values()].sort((a, b) => (a.date + a.path).localeCompare(b.date + b.path));
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, sorted.map((r) => JSON.stringify(r)).join("\n") + "\n");
  }
  return rows.length;
}

interface Totals {
  days: number;
  clicks: number;
  impressions: number;
  positionWeighted: number;
  questionImpressions: number;
  views: number;
  engagedSeconds: number;
}

export function totals(rows: PageDay[], p: string, from: string, to: string): Totals {
  const t: Totals = { days: daysBetween(from, to) + 1, clicks: 0, impressions: 0, positionWeighted: 0, questionImpressions: 0, views: 0, engagedSeconds: 0 };
  for (const r of rows) {
    if (r.path !== p || r.date < from || r.date > to) continue;
    t.clicks += r.clicks ?? 0;
    t.impressions += r.impressions ?? 0;
    t.positionWeighted += r.positionWeighted ?? 0;
    t.questionImpressions += r.questionImpressions ?? 0;
    t.views += r.views ?? 0;
    t.engagedSeconds += r.engagedSeconds ?? 0;
  }
  return t;
}

/** One number per post for a metric over a window, or null when it can't be measured. */
export function metricValue(metric: MetricName, t: Totals, rules: LabRules): number | null {
  switch (metric) {
    case "clicks_per_day":
      return t.clicks / t.days;
    case "impressions_per_day":
      return t.impressions / t.days;
    case "question_impressions_per_day":
      return t.questionImpressions / t.days;
    case "views_per_day":
      return t.views / t.days;
    case "ctr":
      return t.impressions >= rules.minImpressionsForCtr ? t.clicks / t.impressions : null;
    case "position":
      return t.impressions > 0 ? t.positionWeighted / t.impressions : null;
    case "engaged_seconds_per_view":
      return t.views > 0 ? t.engagedSeconds / t.views : null;
  }
}

/**
 * Median impressions per day of the most recent new posts that have a full
 * window of data. `published` maps "/blog/slug" to its publish date.
 */
export function channelTraffic(channel: Channel, rows: PageDay[], published: Record<string, string>, rules: LabRules, dataThrough: string): ChannelTraffic {
  const lookback = rules.floorLookbackPosts ?? 10;
  const firstDay = rows.reduce((m, r) => (r.date < m ? r.date : m), "9999-12-31");
  const posts = Object.entries(published)
    .filter(([p, d]) => p.startsWith(`/${channel}/`) && addDays(d, rules.offsetDays) >= firstDay && addDays(d, rules.offsetDays + rules.windowDays - 1) <= dataThrough)
    .sort((a, b) => b[1].localeCompare(a[1]))
    .slice(0, lookback);
  const values = posts
    .map(([p, d]) => totals(rows, p, addDays(d, rules.offsetDays), addDays(d, rules.offsetDays + rules.windowDays - 1)))
    .map((t) => t.impressions / t.days)
    .sort((a, b) => a - b);
  const median = values.length >= 3 ? (values.length % 2 ? values[(values.length - 1) / 2] : (values[values.length / 2 - 1] + values[values.length / 2]) / 2) : null;
  return { median, posts: values.length, measuredOn: dataThrough };
}

/** The last day whose data the post needs before it can be scored. */
export function matureOn(a: Assignment, rules: LabRules): string {
  return addDays(a.start, rules.offsetDays + rules.windowDays - 1);
}

/**
 * Per-post value. New posts: the metric over their first window after
 * indexing. Refreshed and existing posts: after ÷ before, so each post is
 * compared with itself (a page that was already strong doesn't skew it).
 */
export function postValue(test: LabTest, a: Assignment, rows: PageDay[], rules: LabRules): number | null {
  const p = `/${test.channel}/${a.slug}`;
  const from = addDays(a.start, rules.offsetDays);
  const to = matureOn(a, rules);
  const after = metricValue(test.metric, totals(rows, p, from, to), rules);
  if (test.kind === "new" || after === null) return after;
  const before = metricValue(test.metric, totals(rows, p, addDays(a.start, -rules.windowDays), addDays(a.start, -1)), rules);
  if (before === null) return null;
  // Small floor so a page with almost nothing before doesn't explode the ratio.
  const floor = test.metric === "ctr" ? 0.002 : test.metric === "position" ? 1 : 0.1;
  return (after + floor) / (before + floor);
}

// ── Scoring ─────────────────────────────────────────────────────────────

const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);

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

/** Shuffle test on the gap in means, in the leader's favour. `sign` is +1 when higher is better, -1 when lower is. */
export function shuffleP(values: { arm: Arm; v: number }[], leader: Arm, sign: 1 | -1, seed: string, iters = 5000): number {
  const gap = (xs: { arm: Arm; v: number }[]) =>
    sign * (mean(xs.filter((x) => x.arm === leader).map((x) => x.v)) - mean(xs.filter((x) => x.arm !== leader).map((x) => x.v)));
  const observed = gap(values);
  const arms = values.map((x) => x.arm);
  const rand = rng(seed);
  let hits = 0;
  for (let i = 0; i < iters; i++) {
    const s = [...arms];
    for (let j = s.length - 1; j > 0; j--) {
      const k = Math.floor(rand() * (j + 1));
      [s[j], s[k]] = [s[k], s[j]];
    }
    if (gap(values.map((x, j) => ({ ...x, arm: s[j] }))) >= observed - 1e-12) hits++;
  }
  return (hits + 1) / (iters + 1);
}

export interface LabVerdict {
  status: "assigning" | "maturing" | "winner" | "no_difference" | "not_enough_data";
  winner?: Arm;
  n: Record<Arm, number>;
  mature: Record<Arm, number>;
  value: Record<Arm, number | null>;
  lift: number | null;
  p: number | null;
  summary: string;
}

const fmt = (m: MetricName, x: number | null, ratio: boolean) =>
  x === null ? "n/a" : ratio ? `${x.toFixed(2)}x before` : m === "ctr" ? `${(x * 100).toFixed(2)}%` : x.toFixed(m === "position" ? 1 : 2);

/**
 * Where a test stands today. `today` is the last day with search data in
 * hand (the routine passes today minus the Search Console lag).
 */
export function evaluate(test: LabTest, run: TestRun, rows: PageDay[], rules: LabRules, dataThrough: string): LabVerdict {
  const ratio = test.kind !== "new";
  const by = (arm: Arm) => run.assignments.filter((a) => a.arm === arm);
  const n = { A: by("A").length, B: by("B").length };
  const matured = (arm: Arm) => by(arm).filter((a) => matureOn(a, rules) <= dataThrough);
  const mature = { A: matured("A").length, B: matured("B").length };
  const vals: { arm: Arm; v: number }[] = [];
  for (const arm of ["A", "B"] as Arm[]) {
    for (const a of matured(arm)) {
      const v = postValue(test, a, rows, rules);
      if (v !== null) vals.push({ arm, v });
    }
  }
  const armVals = (arm: Arm) => vals.filter((x) => x.arm === arm).map((x) => x.v);
  const value = { A: armVals("A").length ? mean(armVals("A")) : null, B: armVals("B").length ? mean(armVals("B")) : null };
  const label = (arm: Arm) => `${arm} (${test.arms[arm].value})`;
  const m = METRICS[test.metric];
  const line = `${m.label}: ${label("A")} ${fmt(test.metric, value.A, ratio)} on ${armVals("A").length} posts, ${label("B")} ${fmt(test.metric, value.B, ratio)} on ${armVals("B").length} posts`;
  const base = { n, mature, value };
  if (run.status === "assigning") {
    return { ...base, status: "assigning", lift: null, p: null, summary: `Handing out versions since ${run.startedAt}: ${n.A} posts got A, ${n.B} got B.` };
  }
  const allMature = mature.A === n.A && mature.B === n.B;
  if (!allMature) {
    const last = run.assignments.map((a) => matureOn(a, rules)).sort().pop();
    return { ...base, status: "maturing", lift: null, p: null, summary: `Waiting for search data. ${mature.A + mature.B} of ${n.A + n.B} posts have it; the last is due ${last ? addDays(last, rules.gscLagDays) : "soon"}.` };
  }
  const usable = { A: armVals("A").length, B: armVals("B").length };
  if (usable.A < rules.minPostsPerArm || usable.B < rules.minPostsPerArm) {
    return { ...base, status: "not_enough_data", lift: null, p: null, summary: `${line}. Too few posts with data to call it (needs ${rules.minPostsPerArm} per version). Keeping the default.` };
  }
  const sign: 1 | -1 = m.better === "higher" ? 1 : -1;
  const leader: Arm = sign * ((value.A ?? 0) - (value.B ?? 0)) >= 0 ? "A" : "B";
  const other: Arm = leader === "A" ? "B" : "A";
  const lead = value[leader] ?? 0;
  const trail = value[other] ?? 0;
  const lift = sign > 0 ? (trail > 0 ? lead / trail - 1 : lead > 0 ? Infinity : 0) : lead > 0 ? trail / lead - 1 : 0;
  const p = shuffleP(vals, leader, sign, test.id);
  const pct = Number.isFinite(lift) ? `${Math.round(lift * 100)}%` : "from zero";
  if (lift >= rules.minLift && p <= rules.maxP) {
    return { ...base, status: "winner", winner: leader, lift, p, summary: `${line}. ${label(leader)} wins: ${pct} better, chance it's luck about ${p.toFixed(2)}.` };
  }
  return { ...base, status: "no_difference", lift, p, summary: `${line}. ${label(leader)} leads by ${pct}, but that could be luck (${p.toFixed(2)}). Keeping the default.` };
}

/** Stop handing out versions after runDays if both versions have enough posts, or at maxRunDays regardless. */
export function shouldStopAssigning(run: TestRun, rules: LabRules, today: string): boolean {
  const days = daysBetween(run.startedAt, today);
  const a = run.assignments.filter((x) => x.arm === "A").length;
  const b = run.assignments.filter((x) => x.arm === "B").length;
  if (a >= rules.maxPostsPerArm && b >= rules.maxPostsPerArm) return true;
  if (days >= rules.maxRunDays) return true;
  return days >= rules.runDays && a >= rules.minPostsPerArm && b >= rules.minPostsPerArm;
}

/**
 * Daily review for every test: moves tests along, records decisions, adopts
 * winners into the playbook. Returns plain lines for the log. Mutates state.
 */
export function review(cfg: LabConfig, state: LabState, rows: PageDay[], today: string, published: Record<string, string> = {}): string[] {
  const lines: string[] = [];
  const dataThrough = addDays(today, -cfg.rules.gscLagDays);
  if (floorOf(cfg.rules)) {
    state.traffic = {};
    for (const channel of ["blog", "news"] as Channel[]) {
      const t = channelTraffic(channel, rows, published, cfg.rules, dataThrough);
      state.traffic[channel] = t;
      lines.push(
        t.median === null
          ? `${channel} traffic: not enough recorded numbers yet to judge new posts (needs 3 posts with ${cfg.rules.offsetDays + cfg.rules.windowDays} days of data).`
          : `${channel} traffic: recent new posts get a median ${t.median.toFixed(1)} Google impressions a day (${t.posts} posts; floor ${floorOf(cfg.rules)}).`,
      );
    }
  }
  for (const run of [...state.running]) {
    const test = testById(cfg, state, run.id);
    if (!test) {
      lines.push(`${run.id}: no longer in the queue; dropped.`);
      state.running = state.running.filter((r) => r !== run);
      continue;
    }
    if (run.status === "assigning" && shouldStopAssigning(run, cfg.rules, today)) {
      run.status = "maturing";
      run.stoppedAssigningAt = today;
      lines.push(`${test.channel} ${test.id}: stopped handing out versions (${run.assignments.length} posts). Waiting for their search data.`);
    }
    const v = evaluate(test, run, rows, cfg.rules, dataThrough);
    lines.push(`${test.channel} ${test.id} (${test.variable}): ${v.summary}`);
    if (v.status === "winner" || v.status === "no_difference" || v.status === "not_enough_data") {
      const d: Decision = { id: test.id, channel: test.channel, variable: test.variable, decidedAt: today, result: v.status, summary: v.summary };
      if (v.status === "winner" && v.winner) {
        d.winner = v.winner;
        d.value = test.arms[v.winner].value;
        state.champions[test.channel][test.variable] = test.arms[v.winner];
        lines.push(`Playbook updated: ${test.channel} ${test.variable} is now "${d.value}".`);
      }
      state.decided.push(d);
      state.running = state.running.filter((r) => r !== run);
    }
  }
  for (const channel of ["blog", "news"] as Channel[]) {
    const assigning = state.running.some((r) => r.status === "assigning" && testById(cfg, state, r.id)?.channel === channel);
    if (assigning) continue;
    const cur = currentTest(cfg, state, channel, today);
    if (cur) {
      lines.push(`${channel}: next test ${cur.test.id} starts today (${cur.test.kind} posts). ${cur.test.hypothesis}`);
      continue;
    }
    const touched = new Set([...state.running.map((r) => r.id), ...state.decided.map((d) => d.id)]);
    const waiting = allTests(cfg, state).filter((t) => t.channel === channel && !touched.has(t.id));
    lines.push(
      waiting.length
        ? `${channel}: ${waiting.length} test${waiting.length > 1 ? "s" : ""} waiting, ${gateFor(waiting[0].kind, channel, state, cfg.rules).reason}. Numbers are still recorded; the next test starts when traffic passes the floor.`
        : `${channel}: the test queue is empty. Research and propose the next test.`,
    );
  }
  return lines;
}

// ── Proposals ───────────────────────────────────────────────────────────

export function validateProposal(t: Partial<LabTest>, cfg: LabConfig, state: LabState): string[] {
  const errs: string[] = [];
  if (!t.id || !/^[a-z0-9-]+$/.test(t.id)) errs.push("id: lowercase letters, numbers and dashes");
  if (t.id && allTests(cfg, state).some((x) => x.id === t.id)) errs.push(`id ${t.id} already used`);
  if (t.channel !== "blog" && t.channel !== "news") errs.push("channel: blog or news");
  if (!t.variable) errs.push("variable is required");
  if (!t.kind || !["new", "refresh", "existing"].includes(t.kind)) errs.push("kind: new, refresh or existing");
  if (!t.metric || !(t.metric in METRICS)) errs.push(`metric: one of ${Object.keys(METRICS).join(", ")}`);
  for (const arm of ["A", "B"] as Arm[]) {
    const a = t.arms?.[arm];
    if (!a?.value || !a?.instruction) errs.push(`arms.${arm} needs value and instruction`);
  }
  if (!t.hypothesis || t.hypothesis.length < 20) errs.push("hypothesis: say what you expect and why");
  if (!t.source) errs.push("source: the research or data behind it (a URL or a log line)");
  if (t.channel && t.variable && state.running.some((r) => testById(cfg, state, r.id)?.variable === t.variable && testById(cfg, state, r.id)?.channel === t.channel)) {
    errs.push(`${t.variable} is already being tested`);
  }
  return errs;
}

// ── Checking a post ─────────────────────────────────────────────────────

/** Vowel-group syllable count; good enough to compare grade levels. */
export function syllables(word: string): number {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!w) return 0;
  if (w.length <= 3) return 1;
  const trimmed = w.replace(/(?:[^laeiouy]es|[^laeiouy]ed|[^laeiouy]e)$/, "").replace(/^y/, "");
  return Math.max(1, (trimmed.match(/[aeiouy]{1,2}/g) ?? []).length);
}

/** Strip front matter, MDX/JSX, code, tables, links and markdown marks; keep prose. */
export function proseOf(source: string): string {
  return source
    .replace(/^---[\s\S]*?\n---\n?/, "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/^\s*\|.*$/gm, " ")
    .replace(/^\s*(import|export)\s.*$/gm, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s.*$/gm, " ")
    .replace(/[*_`>#]/g, " ");
}

/** Flesch-Kincaid grade level of the prose. */
export function readingGrade(source: string): number {
  const text = proseOf(source);
  const sentences = text.split(/[.!?]+(?=\s|$)/).map((s) => s.trim()).filter((s) => /[a-z]/i.test(s));
  const words = text.match(/[A-Za-z][A-Za-z'-]*/g) ?? [];
  if (!sentences.length || !words.length) return 0;
  const syl = words.reduce((n, w) => n + syllables(w), 0);
  return Math.round((0.39 * (words.length / sentences.length) + 11.8 * (syl / words.length) - 15.59) * 10) / 10;
}

function frontField(source: string, field: string): string {
  const fm = source.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  const m = fm.match(new RegExp(`^${field}:\\s*(.*)$`, "m"));
  return (m?.[1] ?? "").replace(/^['"]|['"]$/g, "").trim();
}

/** Features of a post that the tests change, so the routine can confirm the version went in. */
export function measurePost(source: string): Record<string, number | string | boolean> {
  const body = source.replace(/^---[\s\S]*?\n---\n?/, "");
  const firstPara = (proseOf(body).split(/\n\s*\n/).map((p) => p.trim()).find((p) => p.split(/\s+/).length >= 8) ?? "").replace(/\s+/g, " ");
  const title = frontField(source, "seo_title") || frontField(source, "title");
  const headings = body.match(/^##\s+.*$/gm) ?? [];
  return {
    grade: readingGrade(source),
    words: (proseOf(source).match(/[A-Za-z][A-Za-z'-]*/g) ?? []).length,
    firstParagraphWords: firstPara ? firstPara.split(" ").length : 0,
    titleChars: title.length,
    titleIsQuestion: /\?$/.test(title) || isQuestion(title),
    titleHasNumber: /\d/.test(title),
    questionHeadings: headings.filter((h) => isQuestion(h.replace(/^##\s+/, ""))).length,
    faqItems: (source.match(/^\s*-\s*q:/gm) ?? []).length,
  };
}

// ── Output ──────────────────────────────────────────────────────────────

export function renderPlaybook(cfg: LabConfig, state: LabState, today: string): string {
  const out: string[] = [
    "# Content playbook",
    "",
    `Generated by scripts/content-lab/run.ts on ${today}. Do not edit by hand: change scripts/content-lab/lab.json, or let a test win.`,
    "",
    "The blog and news routines follow these rules on every post, except the one rule a running test swaps out (`assign` says which).",
  ];
  for (const channel of ["blog", "news"] as Channel[]) {
    out.push("", `## ${channel === "blog" ? "Blog" : "News"}`, "");
    for (const [variable, spec] of Object.entries(playbook(cfg, state, channel))) {
      const won = state.decided.filter((d) => d.channel === channel && d.variable === variable && d.result === "winner").pop();
      out.push(`- **${variable}** (${spec.value}${won ? `, won ${won.id} on ${won.decidedAt}` : ""}): ${spec.instruction}`);
    }
    const gate = gateFor("new", channel, state, cfg.rules);
    if (!gate.open) out.push(`- Tests on new and refreshed posts are ${gate.reason}.`);
    const running = state.running.filter((r) => testById(cfg, state, r.id)?.channel === channel);
    for (const r of running) {
      const t = testById(cfg, state, r.id)!;
      out.push(`- Testing now: **${t.id}** (${r.status}, since ${r.startedAt}). ${t.hypothesis}`);
    }
  }
  if (state.decided.length) {
    out.push("", "## Results so far", "");
    for (const d of state.decided) out.push(`- ${d.decidedAt} ${d.channel} ${d.id}: ${d.result === "winner" ? `kept "${d.value}"` : d.result === "no_difference" ? "no real difference, default stays" : "not enough data, default stays"}.`);
  }
  return out.join("\n") + "\n";
}

export function appendLog(today: string, lines: string[], dir = DATA_DIR): void {
  const file = logFile(dir);
  fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(file)) fs.writeFileSync(file, "# Content lab log\n\nOne entry per daily run: what was recorded and where each test stands.\n");
  fs.appendFileSync(file, `\n## ${today}\n\n${lines.map((l) => `- ${l}`).join("\n")}\n`);
}
