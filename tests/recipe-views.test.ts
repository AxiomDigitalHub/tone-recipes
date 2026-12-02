import { describe, expect, it } from "vitest";
import { isBotUserAgent, rankRecipeViews } from "@/lib/recipe-views";

describe("isBotUserAgent", () => {
  it("lets real browsers through", () => {
    expect(
      isBotUserAgent(
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
      ),
    ).toBe(false);
    expect(
      isBotUserAgent(
        "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1",
      ),
    ).toBe(false);
  });

  it("rejects crawlers, headless browsers and scripts", () => {
    for (const ua of [
      "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
      "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2; +https://openai.com/gptbot)",
      "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/130.0.0.0 Safari/537.36",
      "curl/8.6.0",
      "python-requests/2.32.3",
      "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
    ]) {
      expect(isBotUserAgent(ua), ua).toBe(true);
    }
  });

  it("rejects a missing or stub user agent", () => {
    expect(isBotUserAgent(null)).toBe(true);
    expect(isBotUserAgent("")).toBe(true);
    expect(isBotUserAgent("Mozilla")).toBe(true);
  });
});

describe("rankRecipeViews", () => {
  it("sums days per recipe, sorts by count then slug, and caps the list", () => {
    const ranked = rankRecipeViews(
      [
        { recipe_slug: "b", views: 2 },
        { recipe_slug: "a", views: 3 },
        { recipe_slug: "b", views: 4 },
        { recipe_slug: "c", views: 3 },
        { recipe_slug: "d", views: 1 },
      ],
      3,
    );
    expect(ranked).toEqual([
      { slug: "b", count: 6 },
      { slug: "a", count: 3 },
      { slug: "c", count: 3 },
    ]);
  });
});
