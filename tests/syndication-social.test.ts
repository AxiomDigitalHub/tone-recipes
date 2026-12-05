import { describe, expect, it } from "vitest";
import type { SyndicationPost } from "@/lib/syndication/content";
import { parseRssFeed } from "@/lib/syndication/feed";
import { BRANDS, checkTake, platformLength, templateTake, type TakePlatform } from "@/lib/syndication/takes";

const POST: SyndicationPost = {
  slug: "learn/treble-bleed",
  title: "Treble bleed: keep the highs as you turn down",
  description: "Turn a plain volume pot down and the guitar gets darker as well as quieter. A treble bleed fixes that.",
  author: "Diagram Wiring",
  date: "2026-11-28",
  tags: ["wiring", "Strat", "treble-bleed"],
  takeaways: [
    "A good first try is a 1.2 nF cap in series with a 130k resistor",
    "A Les Paul style guitar takes one per volume",
    "Clip parts in with test leads before you solder",
  ],
  canonicalUrl: "https://diagramwiring.com/learn/treble-bleed",
};

const PLATFORMS: TakePlatform[] = ["x", "linkedin", "instagram", "substack"];

describe("social takes", () => {
  it("template takes pass every rule and differ per platform", () => {
    const texts = PLATFORMS.map((p) => templateTake(p, POST, BRANDS.dw));
    PLATFORMS.forEach((p, i) => expect(checkTake(p, texts[i], POST)).toEqual([]));
    expect(new Set(texts).size).toBe(PLATFORMS.length);
  });

  it("Instagram has no link; the others carry a tagged article link", () => {
    expect(templateTake("instagram", POST, BRANDS.dw)).not.toMatch(/https?:\/\//);
    expect(templateTake("x", POST, BRANDS.dw)).toContain("utm_source=x");
    expect(templateTake("linkedin", POST, BRANDS.dw)).toContain("utm_source=linkedin");
  });

  it("X counts a link as 23 characters", () => {
    expect(platformLength("Hi https://diagramwiring.com/a/very/long/path?utm_source=x", "x")).toBe(3 + 23);
  });

  it("rejects dashes, AI mentions, invented numbers and missing links", () => {
    const problems = checkTake("x", "Big news — our AI found 3 tricks for this one, read it now.", POST);
    expect(problems).toEqual(
      expect.arrayContaining(["em or en dash", "mentions AI", "missing the article link", "numbers not in the article: 3"]),
    );
  });

  it("allows numbers that are in the article and ignores digits inside hashtags", () => {
    const text = `Start with a 1.2 nF cap and a 130k resistor, then play at full volume and roll it back. #line6helix\n\n${POST.canonicalUrl}`;
    expect(checkTake("x", text, POST)).toEqual([]);
  });
});

describe("sister-site RSS feed", () => {
  const XML = `<?xml version="1.0"?><rss version="2.0"><channel><title>Diagram Wiring</title>
<item><title><![CDATA[Treble bleed]]></title><link>https://diagramwiring.com/learn/treble-bleed</link>
<description>Keep the highs &amp; more</description><pubDate>Fri, 28 Nov 2026 12:00:00 GMT</pubDate>
<category>wiring</category><enclosure url="https://diagramwiring.com/og/tb.jpg" type="image/jpeg" length="0"/></item>
<item><title>Elsewhere</title><link>https://example.com/x</link></item>
<item><title>Plain http</title><link>http://diagramwiring.com/y</link></item>
</channel></rss>`;

  it("keeps only https items on the site's own host", () => {
    const posts = parseRssFeed(XML, "https://diagramwiring.com");
    expect(posts).toHaveLength(1);
    expect(posts[0]).toMatchObject({
      slug: "learn/treble-bleed",
      title: "Treble bleed",
      description: "Keep the highs & more",
      tags: ["wiring"],
      imageUrl: "https://diagramwiring.com/og/tb.jpg",
      canonicalUrl: "https://diagramwiring.com/learn/treble-bleed",
    });
    expect(posts[0].date).toBe("2026-11-28T12:00:00.000Z");
  });
});
