import { describe, it, expect } from "vitest";
import { renderWeeklyEmail, trimExcerpt, type WeeklyEmail } from "../src/lib/email-weekly";

/**
 * The weekly email layout. These pin the things an inbox punishes: a missing
 * unsubscribe link, relative links, unescaped content, and a body Gmail
 * clips at 102 KB.
 */

const LONG = "The delay sits at 381 ms with three repeats and the mix at 22 percent. ".repeat(7);

function email(over: Partial<WeeklyEmail> = {}): WeeklyEmail {
  return {
    intro: "First Sunday of Advent. The set runs from 68 to 148 BPM.",
    sundayDate: "November 29",
    songs: Array.from({ length: 6 }, (_, i) => ({
      title: `Song ${i + 1}`,
      artist: "Artist",
      tone: LONG,
      key: "A",
      bpm: 118,
      delayMs: 381,
      featured: i === 2,
      links: [
        { label: "Full recipe", url: "/recipe/some-recipe" },
        { label: "Guide", url: "/blog/some-guide" },
      ],
    })),
    news: Array.from({ length: 6 }, (_, i) => ({
      headline: `Story ${i + 1}`,
      excerpt: "A maker shipped a thing. It costs money. Here is what it means for your rig.",
      url: `/news/story-${i + 1}`,
      category: "New gear",
      date: "2026-11-23",
      image: i === 0 ? { src: "https://maker.example/shot.png", credit: "Maker", fit: "light" as const } : undefined,
    })),
    open: "Advent starts Sunday.\n\nFirst, the news.",
    takeaway: "Owners should buy it. Everyone else can wait.",
    fact: { value: "358 ms", text: "The gap between the shortest and longest delay." },
    outro: "Reply with your setlist.",
    ...over,
  };
}

const OPTS = { unsubscribeUrl: "https://faderandknob.com/api/unsubscribe?token=abc", issueDate: new Date("2026-11-24T14:00:00Z") };

describe("renderWeeklyEmail", () => {
  it("carries the unsubscribe link and says nothing about who wrote it", () => {
    const html = renderWeeklyEmail(email(), OPTS);
    expect(html).toContain('href="https://faderandknob.com/api/unsubscribe?token=abc"');
    expect(html).not.toMatch(/\bAI\b/);
    expect(html).not.toMatch(/human/i);
  });

  it("shows at most four stories, lead first, with a credit on the photo", () => {
    const html = renderWeeklyEmail(email(), OPTS);
    expect(html).toContain("Story 1");
    expect(html).toContain("Story 4");
    expect(html).not.toContain("Story 5");
    expect(html).toContain("Image credit: Maker");
    expect(html.match(/<img /g)).toHaveLength(2); // logo + lead photo only
  });

  it("drops the story, its takeaway and the short items when there is no news", () => {
    const html = renderWeeklyEmail(email({ news: [] }), OPTS);
    expect(html).not.toContain("What it means for your rig");
    expect(html).not.toContain("What else is new");
    expect(html).toContain("Sunday&rsquo;s set, November 29");
  });

  it("runs one story in depth, with the takeaway under it", () => {
    const html = renderWeeklyEmail(email(), OPTS);
    expect(html.indexOf("Story 1")).toBeLessThan(html.indexOf("What it means for your rig"));
    expect(html.indexOf("What it means for your rig")).toBeLessThan(html.indexOf("Sunday&rsquo;s set"));
    expect(html.indexOf("Sunday&rsquo;s set")).toBeLessThan(html.indexOf("What else is new"));
    expect(html.match(/What it means for your rig/g)).toHaveLength(1);
  });

  it("shows one song in full and trims the rest to a line or two", () => {
    const html = renderWeeklyEmail(email(), OPTS);
    // The featured song leads the set and keeps its whole note and both links.
    expect(html.indexOf("Song 3")).toBeLessThan(html.indexOf("Song 1"));
    expect(html.match(new RegExp(LONG.trim(), "g"))).toHaveLength(1);
    expect(html.match(/>Guide</g)).toHaveLength(1);
    expect(html.match(/>Full recipe</g)).toHaveLength(6);
  });

  it("splits the opening into paragraphs and closes on the number of the week", () => {
    const html = renderWeeklyEmail(email(), OPTS);
    expect(html).toContain(">Advent starts Sunday.</p>");
    expect(html).toContain(">First, the news.</p>");
    expect(html).toContain("358 ms");
    expect(renderWeeklyEmail(email({ fact: undefined }), OPTS)).not.toContain("Number of the week");
  });

  it("shows the song data row only when the draft has the numbers", () => {
    expect(renderWeeklyEmail(email(), OPTS)).toContain("Key A &middot; 118 BPM &middot; dotted eighth 381 ms");
    const bare = email();
    bare.songs = bare.songs.map((s) => ({ ...s, key: undefined, bpm: undefined, delayMs: undefined }));
    expect(renderWeeklyEmail(bare, OPTS)).not.toContain("dotted eighth 381 ms");
  });

  it("makes every link absolute", () => {
    const html = renderWeeklyEmail(email(), OPTS);
    const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    expect(hrefs.length).toBeGreaterThan(10);
    for (const h of hrefs) expect(h).toMatch(/^https:\/\//);
  });

  it("escapes draft content", () => {
    const html = renderWeeklyEmail(email({ headline: "<script>x</script>", intro: 'A "quoted" <b>intro</b>' }), OPTS);
    expect(html).not.toContain("<script>x");
    expect(html).not.toContain("<b>intro</b>");
  });

  it("stays under Gmail's 102 KB clip with a full issue", () => {
    const html = renderWeeklyEmail(email(), OPTS);
    expect(Buffer.byteLength(html, "utf8")).toBeLessThan(90_000);
  });

  it("keeps the template's own words free of em dashes and all caps labels", () => {
    const html = renderWeeklyEmail(email(), OPTS);
    expect(html).not.toContain("—");
    expect(html).not.toMatch(/text-transform:\s*uppercase/);
  });
});

describe("trimExcerpt", () => {
  it("keeps whole sentences inside the limit", () => {
    expect(trimExcerpt("One short sentence. A second one that is rather longer than the first.", 30)).toBe("One short sentence.");
  });
  it("does not split a sentence on a decimal point", () => {
    expect(trimExcerpt("It plays Profiling 2.0, and carries 80 effects. It costs money and more words follow here.", 60)).toBe(
      "It plays Profiling 2.0, and carries 80 effects.",
    );
  });
  it("cuts on a word when the first sentence is too long", () => {
    const out = trimExcerpt("A single sentence that goes on for a good while with no stop at all", 30);
    expect(out.length).toBeLessThanOrEqual(30);
    expect(out.endsWith("…")).toBe(true);
  });
});
