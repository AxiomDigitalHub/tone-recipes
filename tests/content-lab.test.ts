import { describe, it, expect } from "vitest";
import fs from "fs";
import os from "os";
import path from "path";
import {
  addDays,
  assign,
  channelTraffic,
  contentPath,
  emptyState,
  evaluate,
  gateFor,
  isQuestion,
  loadState,
  measurePost,
  nextArm,
  postValue,
  readingGrade,
  readMetrics,
  recordRows,
  renderPlaybook,
  review,
  saveState,
  shouldStopAssigning,
  snapshotToRows,
  validateProposal,
  type LabConfig,
  type LabRules,
  type LabTest,
  type PageDay,
  type TestRun,
} from "../scripts/content-lab/lab";

const rules: LabRules = {
  runDays: 7,
  maxRunDays: 21,
  minPostsPerArm: 4,
  maxPostsPerArm: 10,
  offsetDays: 3,
  windowDays: 14,
  gscLagDays: 3,
  minLift: 0.2,
  maxP: 0.1,
  minImpressionsForCtr: 50,
};

const gradeTest: LabTest = {
  id: "grade",
  channel: "blog",
  variable: "reading_grade",
  kind: "new",
  metric: "clicks_per_day",
  arms: { A: { value: "as now", instruction: "as now" }, B: { value: "grade 6", instruction: "short sentences" } },
  hypothesis: "Simpler posts keep readers longer.",
  source: "test",
};
const titleTest: LabTest = { ...gradeTest, id: "title", variable: "title_form", kind: "existing", metric: "ctr", arms: { A: { value: "descriptive", instruction: "leave it" }, B: { value: "question", instruction: "question title" } } };
const newsTest: LabTest = { ...gradeTest, id: "news-short", channel: "news", variable: "headline_length" };

const cfg = (): LabConfig => ({
  rules,
  defaults: {
    blog: { reading_grade: { value: "as now", instruction: "as now" }, title_form: { value: "descriptive", instruction: "song + platform" } },
    news: { headline_length: { value: "full", instruction: "as now" } },
  },
  queue: [gradeTest, titleTest, newsTest],
});

const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), "fk-lab-"));

describe("content lab: snapshots", () => {
  it("keeps only blog and news pages and turns OpenSEO rows into page-days", () => {
    const rows = snapshotToRows({
      gscDate: "2026-12-04",
      gscPages: [
        { keys: ["https://faderandknob.com/blog/big-muff-settings-guide"], clicks: 4, impressions: 200, position: 6 },
        { keys: ["https://faderandknob.com/recipe/x"], clicks: 9, impressions: 90, position: 3 },
        { keys: ["https://faderandknob.com/news/fender-buys-gl/"], clicks: 1, impressions: 50, position: 9 },
      ],
      gscQueryPages: [
        { keys: ["how to set a big muff", "https://faderandknob.com/blog/big-muff-settings-guide"], impressions: 30 },
        { keys: ["big muff settings", "https://faderandknob.com/blog/big-muff-settings-guide"], impressions: 170 },
      ],
      ga4Date: "2026-12-06",
      ga4Pages: [{ hostName: "faderandknob.com", pagePath: "/blog/big-muff-settings-guide", screenPageViews: 18, userEngagementDuration: 1229 }],
    });
    const muff = rows.find((r) => r.date === "2026-12-04" && r.path === "/blog/big-muff-settings-guide")!;
    expect(muff.clicks).toBe(4);
    expect(muff.positionWeighted).toBe(1200);
    expect(muff.questionImpressions).toBe(30);
    expect(rows.find((r) => r.path === "/news/fender-buys-gl")).toBeTruthy();
    expect(rows.some((r) => r.path.startsWith("/recipe"))).toBe(false);
    expect(rows.find((r) => r.date === "2026-12-06")!.views).toBe(18);
  });

  it("takes a date-and-page backfill without a gscDate", () => {
    const rows = snapshotToRows({ gscPages: [
      { keys: ["2026-12-01", "https://faderandknob.com/blog/a#section"], clicks: 1, impressions: 10, position: 5 },
      { keys: ["2026-12-01", "https://faderandknob.com/blog/a"], clicks: 0, impressions: 5, position: 8 },
      { keys: ["2026-12-02", "https://faderandknob.com/blog/a"], clicks: 2, impressions: 20, position: 4 },
    ] });
    expect(rows).toHaveLength(2);
    expect(rows.find((r) => r.date === "2026-12-01")).toMatchObject({ path: "/blog/a", impressions: 15, clicks: 1 });
  });

  it("recognises question searches and content paths", () => {
    expect(isQuestion("what delay for king of kings")).toBe(true);
    expect(isQuestion("big muff settings")).toBe(false);
    expect(isQuestion("big muff settings?")).toBe(true);
    expect(contentPath("https://faderandknob.com/blog/a-b/")).toBe("/blog/a-b");
    expect(contentPath("/browse")).toBeNull();
  });

  it("merges a second pull of the same day instead of doubling it", () => {
    const dir = tmp();
    recordRows([{ date: "2026-12-04", path: "/blog/a", clicks: 2, impressions: 20 }], dir);
    recordRows([{ date: "2026-12-04", path: "/blog/a", clicks: 3, impressions: 30 }, { date: "2026-12-04", path: "/blog/a", views: 5 } as PageDay], dir);
    const rows = readMetrics(dir);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ clicks: 3, impressions: 30, views: 5 });
    fs.rmSync(dir, { recursive: true, force: true });
  });
});

describe("content lab: assigning versions", () => {
  it("alternates A and B and keeps a post's version on a re-run", () => {
    const state = emptyState();
    const c = cfg();
    const r1 = assign(c, state, "blog", "p1", "new", "2026-12-07", "2026-12-07");
    const r2 = assign(c, state, "blog", "p2", "new", "2026-12-07", "2026-12-07");
    expect([r1.arm, r2.arm].sort()).toEqual(["A", "B"]);
    expect(assign(c, state, "blog", "p1", "new", "2026-12-07", "2026-12-07").arm).toBe(r1.arm);
    expect(state.running[0].assignments).toHaveLength(2);
    const tested = r2.instructions.find((i) => i.testing)!;
    expect(tested.variable).toBe("reading_grade");
    expect(r2.instructions.find((i) => i.variable === "title_form")?.testing).toBe(false);
  });

  it("follows the playbook for a post of the wrong kind", () => {
    const state = emptyState();
    const r = assign(cfg(), state, "blog", "old-post", "refresh", "2026-12-07", "2026-12-07");
    expect(r.arm).toBeNull();
    expect(r.note).toMatch(/for new posts/);
  });

  it("runs news tests separately from blog tests", () => {
    const state = emptyState();
    const r = assign(cfg(), state, "news", "n1", "new", "2026-12-07", "2026-12-07");
    expect(r.testId).toBe("news-short");
  });

  it("balances within a kind first", () => {
    const run: TestRun = { id: "x", startedAt: "2026-12-01", status: "assigning", assignments: [
      { slug: "a", arm: "A", kind: "new", start: "", assignedAt: "" },
      { slug: "b", arm: "B", kind: "refresh", start: "", assignedAt: "" },
    ] };
    expect(nextArm(run, "new")).toBe("B");
    expect(nextArm(run, "refresh")).toBe("A");
  });

  it("stops handing out versions after a week only if both have enough posts", () => {
    const run = (n: number, start: string): TestRun => ({
      id: "x", startedAt: start, status: "assigning",
      assignments: Array.from({ length: n }, (_, i) => ({ slug: `s${i}`, arm: i % 2 ? "B" : "A", kind: "new", start, assignedAt: start })),
    });
    expect(shouldStopAssigning(run(8, "2026-12-01"), rules, "2026-12-07")).toBe(false); // day 6
    expect(shouldStopAssigning(run(8, "2026-12-01"), rules, "2026-12-08")).toBe(true); // day 7, 4 each
    expect(shouldStopAssigning(run(4, "2026-12-01"), rules, "2026-12-08")).toBe(false); // 2 each
    expect(shouldStopAssigning(run(4, "2026-12-01"), rules, "2026-12-22")).toBe(true); // day 21
  });
});

/** Daily rows for a page: `perDay(day)` clicks and 100 impressions a day. */
function series(p: string, from: string, days: number, perDay: (i: number) => number): PageDay[] {
  return Array.from({ length: days }, (_, i) => ({ date: addDays(from, i), path: p, clicks: perDay(i), impressions: 100, positionWeighted: 800 }));
}

describe("content lab: scoring", () => {
  const start = "2026-11-01";
  const run = (arms: ("A" | "B")[]): TestRun => ({
    id: "grade", startedAt: start, status: "maturing",
    assignments: arms.map((arm, i) => ({ slug: `p${i}`, arm, kind: "new", start, assignedAt: start })),
  });

  it("measures a new post over its first window after indexing", () => {
    const rows = series("/blog/p0", "2026-11-01", 30, (i) => (i < 3 ? 100 : 2));
    const v = postValue(gradeTest, { slug: "p0", arm: "A", kind: "new", start, assignedAt: start }, rows, rules);
    expect(v).toBe(2);
  });

  it("compares a changed live post with itself", () => {
    const rows = series("/blog/old", "2026-10-15", 40, (i) => (i < 17 ? 1 : 3)); // change on 11-01
    const t: LabTest = { ...titleTest, metric: "clicks_per_day" };
    const v = postValue(t, { slug: "old", arm: "B", kind: "existing", start, assignedAt: start }, rows, rules);
    expect(v).toBeCloseTo((3 + 0.1) / (1 + 0.1), 5);
  });

  it("waits until every post has its data", () => {
    const arms: ("A" | "B")[] = ["A", "B", "A", "B", "A", "B", "A", "B"];
    const v = evaluate(gradeTest, run(arms), [], rules, "2026-11-10");
    expect(v.status).toBe("maturing");
  });

  it("names a clear winner and keeps a small lead as no difference", () => {
    const arms: ("A" | "B")[] = ["A", "B", "A", "B", "A", "B", "A", "B", "A", "B"];
    const big: PageDay[] = arms.flatMap((arm, i) => series(`/blog/p${i}`, start, 30, () => (arm === "B" ? 6 + (i % 3) : 2 + (i % 3))));
    const v = evaluate(gradeTest, run(arms), big, rules, "2026-12-01");
    expect(v.status).toBe("winner");
    expect(v.winner).toBe("B");
    const small: PageDay[] = arms.flatMap((arm, i) => series(`/blog/p${i}`, start, 30, () => (arm === "B" ? 5 + (i % 3) : 5 + ((i + 1) % 3))));
    expect(evaluate(gradeTest, run(arms), small, rules, "2026-12-01").status).toBe("no_difference");
  });

  it("treats lower position as better", () => {
    const t: LabTest = { ...gradeTest, metric: "position" };
    const arms: ("A" | "B")[] = ["A", "B", "A", "B", "A", "B", "A", "B", "A", "B"];
    const rows: PageDay[] = arms.flatMap((arm, i) =>
      Array.from({ length: 30 }, (_, d) => ({ date: addDays(start, d), path: `/blog/p${i}`, impressions: 100, positionWeighted: 100 * (arm === "A" ? 4 + (i % 2) : 12 + (i % 2)) })),
    );
    const v = evaluate(t, run(arms), rows, rules, "2026-12-01");
    expect(v.winner).toBe("A");
  });

  it("says not enough data when versions are short of posts", () => {
    const v = evaluate(gradeTest, run(["A", "B", "A"]), series("/blog/p0", start, 30, () => 1), rules, "2026-12-01");
    expect(v.status).toBe("not_enough_data");
  });
});

describe("content lab: the daily review", () => {
  it("moves a test from assigning to decided, updates the playbook and starts the next", () => {
    const dir = tmp();
    const c = cfg();
    const state = emptyState();
    const startDay = "2026-11-01";
    const arms: ("A" | "B")[] = [];
    for (let i = 0; i < 10; i++) arms.push(assign(c, state, "blog", `p${i}`, "new", startDay, startDay).arm!);
    const rows = arms.flatMap((arm, i) => series(`/blog/p${i}`, startDay, 30, () => (arm === "B" ? 6 + (i % 3) : 2 + (i % 3))));
    const lines = review(c, state, rows, "2026-12-07");
    expect(lines.join(" ")).toMatch(/stopped handing out versions/);
    expect(lines.join(" ")).toMatch(/B \(grade 6\) wins/);
    expect(lines.join(" ")).toMatch(/next test title starts today/);
    expect(state.champions.blog.reading_grade.value).toBe("grade 6");
    expect(state.decided[0]).toMatchObject({ id: "grade", result: "winner", winner: "B" });
    saveState(state, dir);
    expect(loadState(dir).running.map((r) => r.id)).toContain("title");
    const pb = renderPlaybook(c, state, "2026-12-07");
    expect(pb).toMatch(/reading_grade\*\* \(grade 6, won grade on 2026-12-07\)/);
    expect(pb).toMatch(/Testing now: \*\*title\*\*/);
    fs.rmSync(dir, { recursive: true, force: true });
  });

  it("keeps the default when there is no clear difference", () => {
    const c = cfg();
    const state = emptyState();
    for (let i = 0; i < 10; i++) assign(c, state, "blog", `p${i}`, "new", "2026-11-01", "2026-11-01");
    const rows = state.running[0].assignments.flatMap((a, i) => series(`/blog/${a.slug}`, "2026-11-01", 30, () => 3 + (i % 3)));
    review(c, state, rows, "2026-12-07");
    expect(state.decided[0].result).toBe("no_difference");
    expect(state.champions.blog.reading_grade).toBeUndefined();
  });

  it("asks for research when the queue is empty", () => {
    const c: LabConfig = { ...cfg(), queue: [] };
    const lines = review(c, emptyState(), [], "2026-12-07");
    expect(lines.join(" ")).toMatch(/blog: the test queue is empty/);
  });
});

describe("content lab: proposals", () => {
  it("needs a hypothesis, a source and known fields", () => {
    const c = cfg();
    const errs = validateProposal({ id: "Bad Id", channel: "blog", kind: "new", metric: "ctr" } as Partial<LabTest>, c, emptyState());
    expect(errs.join(" ")).toMatch(/id:/);
    expect(errs.join(" ")).toMatch(/hypothesis/);
    expect(errs.join(" ")).toMatch(/source/);
    expect(validateProposal({ ...gradeTest, id: "faq-count", variable: "faq_count" }, c, emptyState())).toEqual([]);
    expect(validateProposal({ ...gradeTest }, c, emptyState()).join(" ")).toMatch(/already used/);
  });
});

describe("content lab: measuring a post", () => {
  it("scores simple prose lower than dense prose", () => {
    const simple = "Turn the gain down. Set the bass to five. Add a short delay. Play the riff.";
    const dense = "Approximating the characteristic harmonic saturation necessitates considerable attenuation of preamplifier gain, alongside deliberate equalization adjustments emphasizing intermediate frequencies.";
    expect(readingGrade(simple)).toBeLessThan(4);
    expect(readingGrade(dense)).toBeGreaterThan(14);
  });

  it("reads the title, opening and FAQ from a post", () => {
    const post = `---\ntitle: King of Kings Guitar Tone\nseo_title: What Delay Does King of Kings Use?\nfaq:\n  - q: What key?\n    a: D.\n  - q: What BPM?\n    a: 68.\n---\n\nKing of Kings is in D at 68 BPM, and a dotted eighth delay at 662 ms sets the pulse for the whole song.\n\n## What amp should I use?\n\nA clean one.\n`;
    const m = measurePost(post);
    expect(m.titleIsQuestion).toBe(true);
    expect(m.titleHasNumber).toBe(false);
    expect(m.faqItems).toBe(2);
    expect(m.questionHeadings).toBe(1);
    expect(m.firstParagraphWords).toBe(24);
  });
});

describe("content lab: traffic floor (2026-12-29)", () => {
  const floored: LabRules = { ...rules, minMedianImpressionsPerDay: 25, floorLookbackPosts: 10 };
  const fcfg = (): LabConfig => ({ ...cfg(), rules: floored });
  /** Posts published every other day from 11-01, each with `perDay` impressions a day. */
  const world = (perDay: number) => {
    const published: Record<string, string> = {};
    const rows: PageDay[] = [];
    for (let i = 0; i < 6; i++) {
      const d = addDays("2026-11-01", i * 2);
      published[`/blog/n${i}`] = d;
      for (let k = 0; k < 30; k++) rows.push({ date: addDays(d, k), path: `/blog/n${i}`, impressions: perDay, clicks: 0, positionWeighted: perDay * 9 });
    }
    return { published, rows };
  };

  it("measures recent new posts over their first window", () => {
    const { published, rows } = world(2);
    const t = channelTraffic("blog", rows, published, floored, "2026-12-20");
    expect(t.posts).toBe(6);
    expect(t.median).toBe(2);
    expect(channelTraffic("news", rows, published, floored, "2026-12-20").median).toBeNull();
  });

  it("pauses new-post tests below the floor but still records and starts live-post tests", () => {
    const { published, rows } = world(0.6);
    const c: LabConfig = { ...fcfg(), queue: [gradeTest, titleTest, newsTest] };
    const state = emptyState();
    const lines = review(c, state, rows, "2026-12-23", published);
    expect(lines.join(" ")).toMatch(/blog traffic: recent new posts get a median 0\.6/);
    expect(state.running.map((r) => r.id)).toEqual(["title"]);
    expect(lines.join(" ")).toMatch(/news: 1 test waiting, paused: not enough recorded numbers/);
    expect(gateFor("new", "blog", state, floored).open).toBe(false);
    const r = assign(c, state, "blog", "fresh", "new", "2026-12-23", "2026-12-23");
    expect(r.arm).toBeNull();
    expect(r.note).toMatch(/Tests on new blog posts are paused/);
    expect(renderPlaybook(c, state, "2026-12-23")).toMatch(/Tests on new and refreshed posts are paused/);
  });

  it("opens the gate once new posts pass the floor", () => {
    const { published, rows } = world(40);
    const state = emptyState();
    review(fcfg(), state, rows, "2026-12-23", published);
    expect(state.running.map((r) => r.id)).toContain("grade");
    expect(gateFor("new", "blog", state, floored).open).toBe(true);
  });

  it("takes only live posts above the floor into a live-post test", () => {
    const c: LabConfig = { ...fcfg(), queue: [titleTest] };
    const state = emptyState();
    expect(assign(c, state, "blog", "quiet", "existing", "2026-12-23", "2026-12-23", 300).note).toMatch(/needs 700\+ Google impressions/);
    expect(assign(c, state, "blog", "no-number", "existing", "2026-12-23", "2026-12-23").arm).toBeNull();
    expect(assign(c, state, "blog", "busy", "existing", "2026-12-23", "2026-12-23", 1200).testId).toBe("title");
  });

  it("stays paused with no recorded numbers at all", () => {
    const state = emptyState();
    const lines = review({ ...fcfg(), queue: [gradeTest] }, state, [], "2026-12-29", {});
    expect(state.running).toHaveLength(0);
    expect(lines.join(" ")).toMatch(/blog: 1 test waiting, paused/);
  });
});
