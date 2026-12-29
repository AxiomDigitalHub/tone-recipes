import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import { buildTakeHtml, lintTake, loadTakes, parseTake, type NewsTake } from "@/lib/syndication/takes";
import { PLATFORMS, isEnabled, mediumImportEmail } from "@/lib/syndication/platforms";
import { getRecipeBySlug } from "@/lib/data";

const ORIGIN = "https://faderandknob.com";

const BODY = Array.from({ length: 70 }, (_, i) => `word${i}`).join(" ");

const TAKE: NewsTake = {
  newsSlug: "some-news",
  title: "A take",
  relatedPath: "/recipe/some-recipe",
  relatedTitle: "Some recipe",
  body: `${BODY}\n\nSecond **bold** paragraph & more.`,
};

describe("parseTake", () => {
  it("reads the frontmatter and body", () => {
    const t = parseTake(
      `---\nnews_slug: some-news\ntitle: "A take"\nrelated_path: /recipe/x\nrelated_title: "X"\n---\nHello.\n`,
      "some-news",
    );
    expect(t).toMatchObject({ newsSlug: "some-news", title: "A take", relatedPath: "/recipe/x", body: "Hello." });
  });

  it("refuses a missing field and a slug that doesn't match the file", () => {
    expect(() => parseTake(`---\ntitle: "A"\n---\nx`, "s")).toThrow(/related_path/);
    expect(() =>
      parseTake(`---\nnews_slug: other\ntitle: A\nrelated_path: /recipe/x\nrelated_title: X\n---\nx`, "s"),
    ).toThrow(/doesn't match/);
  });
});

describe("lintTake", () => {
  it("passes a clean take", () => {
    expect(lintTake(TAKE)).toEqual([]);
  });

  it("catches dashes, brackets, links, authorship lines, length and bad paths", () => {
    expect(lintTake({ ...TAKE, body: `${BODY} \u2014 aside` }).join()).toMatch(/dash/);
    expect(lintTake({ ...TAKE, body: `${BODY} [check this]` }).join()).toMatch(/bracket/);
    expect(lintTake({ ...TAKE, body: `${BODY} https://example.com` }).join()).toMatch(/link/);
    expect(lintTake({ ...TAKE, body: `${BODY} This was written by AI.` }).join()).toMatch(/who or what wrote/);
    expect(lintTake({ ...TAKE, body: "too short" }).join()).toMatch(/at least/);
    expect(lintTake({ ...TAKE, relatedPath: "https://elsewhere.com/x" }).join()).toMatch(/related_path/);
  });

  it("doesn't flag ordinary words like 'written' or 'AI' in gear news", () => {
    expect(lintTake({ ...TAKE, body: `${BODY} The song was written by Page. AI-trained captures.` })).toEqual([]);
  });
});

describe("buildTakeHtml", () => {
  const html = buildTakeHtml(TAKE, ORIGIN, "The <News> headline");

  it("links home to the story and the related page, nowhere else", () => {
    expect(html).toContain(`href="${ORIGIN}/news/some-news"`);
    expect(html).toContain(`href="${ORIGIN}/recipe/some-recipe"`);
    expect(html.match(/href="/g)).toHaveLength(2);
  });

  it("escapes text and keeps bold", () => {
    expect(html).toContain("The &lt;News&gt; headline");
    expect(html).toContain("<strong>bold</strong> paragraph &amp; more.");
    expect(html.match(/<p>/g)?.length).toBe(4);
  });
});

describe("the take files in the repo", () => {
  const { takes, errors } = loadTakes();

  it("all parse and pass the lint", () => {
    expect(errors).toEqual([]);
    expect(takes.length).toBeGreaterThan(0);
    for (const t of takes) expect({ slug: t.newsSlug, problems: lintTake(t) }).toEqual({ slug: t.newsSlug, problems: [] });
  });

  it("each points at a News story that exists", () => {
    for (const t of takes) {
      expect(fs.existsSync(path.join(process.cwd(), "content", "news", `${t.newsSlug}.md`)), t.newsSlug).toBe(true);
    }
  });

  it("each related recipe link points at a recipe that exists", () => {
    for (const t of takes.filter((x) => x.relatedPath.startsWith("/recipe/"))) {
      expect(getRecipeBySlug(t.relatedPath.replace("/recipe/", "")), t.relatedPath).toBeDefined();
    }
  });

  it("each related blog link points at a post that exists", () => {
    for (const t of takes.filter((x) => x.relatedPath.startsWith("/blog/"))) {
      const slug = t.relatedPath.replace("/blog/", "");
      const exists = [".mdx", ".md"].some((ext) => fs.existsSync(path.join(process.cwd(), "content", "blog", slug + ext)));
      expect(exists, t.relatedPath).toBe(true);
    }
  });
});

describe("platforms", () => {
  it("Blogger posts news takes, never copies of articles", () => {
    const blogger = PLATFORMS.find((p) => p.id === "blogger")!;
    expect(blogger.source).toBe("news");
    expect(blogger.mode).toBe("excerpt");
  });

  it("medium-import is a hand-off that waits between items and yields to an old API token", () => {
    const mi = PLATFORMS.find((p) => p.id === "medium-import")!;
    expect(mi.handoff).toBe(true);
    expect(mi.minGapDays).toBeGreaterThan(0);
    const before = { ...process.env };
    process.env.SYNDICATE_HANDOFF_TO = "owner@example.com";
    process.env.RESEND_API_KEY = "x";
    delete process.env.MEDIUM_TOKEN;
    expect(isEnabled(mi)).toBe(true);
    process.env.MEDIUM_TOKEN = "old-token";
    expect(isEnabled(mi)).toBe(false);
    process.env = before;
  });

  it("the import email names the page to paste and the import address", () => {
    const e = mediumImportEmail({
      slug: "x",
      title: "A <Title>",
      description: "",
      author: "",
      date: "2026-12-01",
      tags: [],
      canonicalUrl: `${ORIGIN}/blog/x`,
    });
    expect(e.subject).toContain("A <Title>");
    expect(e.html).toContain(`${ORIGIN}/blog/x`);
    expect(e.html).toContain("A &lt;Title>");
    expect(e.text).toMatch(/medium\.com\/p\/import/);
    expect(e.text).not.toMatch(/&amp;/);
  });
});
