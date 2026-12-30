import { afterEach, describe, expect, it, vi } from "vitest";
import { buildIgLinks, fetchZernioPosts, linksForPost, pageExists, parseZernioPosts, SAVED_POSTS, todayInPostTimezone, type IgPost } from "@/lib/social/ig-links";

const post = (slotId: string, path: string, headline = slotId): IgPost => ({ slotId, format: "knob_card", path, headline });
const KATANA = "/blog/worship-guitar-tone-boss-katana";
const MUDDY = "/blog/why-delay-sounds-muddy";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("saved Instagram posts", () => {
  it("every saved post leads to a page on the site", () => {
    expect(SAVED_POSTS.length).toBeGreaterThan(0);
    for (const p of SAVED_POSTS) {
      const links = linksForPost(p);
      expect(links.length, p.slotId).toBe(p.entityKey?.startsWith("pair:") ? 2 : 1);
    }
  });

  it("lists all of them for the approved week of January 4, 2027, with Zernio down", () => {
    const week = SAVED_POSTS.filter((p) => p.slotId >= "2027-01-04" && p.slotId < "2027-01-11");
    expect(week).toHaveLength(7);
    for (const today of ["2026-12-30", "2027-01-04", "2027-01-07", "2027-01-10"]) {
      const { live, upcoming } = buildIgLinks(SAVED_POSTS, [], today);
      const slots = new Set([...live, ...upcoming].map((l) => l.slotId));
      for (const p of week) expect(slots.has(p.slotId), `${p.slotId} on ${today}`).toBe(true);
    }
  });
});

describe("buildIgLinks", () => {
  it("puts today's post first, then older ones, and keeps later ones apart", () => {
    const saved = [post("2027-01-03-a", KATANA), post("2027-01-04-b", MUDDY), post("2027-01-05-c", "/blog/khruangbin-hx-stomp-tone")];
    const { live, upcoming } = buildIgLinks(saved, [], "2027-01-04");
    expect(live.map((l) => l.slotId)).toEqual(["2027-01-04-b", "2027-01-03-a"]);
    expect(upcoming.map((l) => l.slotId)).toEqual(["2027-01-05-c"]);
  });

  it("merges Zernio posts by slot, and shows a repeated page once, under its newest post", () => {
    const saved = [post("2027-01-03-a", KATANA), post("2027-01-04-b", MUDDY)];
    const { live } = buildIgLinks(saved, [post("2027-01-04-b", MUDDY), post("2027-01-05-c", KATANA)], "2027-01-06");
    expect(live.map((l) => l.slotId)).toEqual(["2027-01-05-c", "2027-01-04-b"]);
  });

  it("gives a two-song post a link to each song", () => {
    const links = linksForPost({ ...post("2027-01-09-this_or_that", "/recipe/hetfield-disposable-heroes-rhythm"), entityKey: "pair:hetfield-disposable-heroes-rhythm+hetfield-creeping-death-rhythm" });
    expect(links.map((l) => l.title)).toEqual(['A: "Disposable Heroes" by Metallica', 'B: "Creeping Death" by Metallica']);
  });

  it("drops links to pages that don't exist", () => {
    expect(pageExists("/blog/no-such-post")).toBe(false);
    expect(pageExists("https://example.com/")).toBe(false);
    expect(linksForPost(post("2027-01-04-b", "/recipe/no-such-recipe"))).toEqual([]);
  });

  it("uses the date where the posts go out", () => {
    expect(todayInPostTimezone(new Date("2027-01-05T07:00:00Z"))).toBe("2027-01-04");
  });
});

describe("Zernio", () => {
  const meta = { slotId: "2027-01-04-knob_card", sourcePath: MUDDY, headline: "h", format: "knob_card" };

  it("keeps sent and scheduled posts, and skips unapproved ones and other brands", () => {
    const posts = [
      { status: "published", metadata: meta },
      { status: "scheduled", metadata: { ...meta, slotId: "2027-01-05-fix_it" } },
      { status: "pending_approval", metadata: { ...meta, slotId: "2027-01-06-fix_it" } },
      { status: "published", metadata: { brand: "other", slug: "x" } },
      { status: "published", metadata: null },
    ];
    expect(parseZernioPosts({ posts }).map((p) => p.slotId)).toEqual(["2027-01-04-knob_card", "2027-01-05-fix_it"]);
    expect(parseZernioPosts(null)).toEqual([]);
  });

  it("returns nothing, without throwing, when the key is missing or Zernio fails", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.stubEnv("ZERNIO_API_KEY", "");
    expect(await fetchZernioPosts("2027-01-04")).toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();

    vi.stubEnv("ZERNIO_API_KEY", "test");
    fetchMock.mockResolvedValueOnce(new Response("no", { status: 500 }));
    expect(await fetchZernioPosts("2027-01-04")).toEqual([]);
    fetchMock.mockRejectedValueOnce(new Error("timeout"));
    expect(await fetchZernioPosts("2027-01-04")).toEqual([]);
    fetchMock.mockResolvedValueOnce(new Response("<html>"));
    expect(await fetchZernioPosts("2027-01-04")).toEqual([]);
  });
});
