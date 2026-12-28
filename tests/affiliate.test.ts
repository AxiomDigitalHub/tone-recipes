import { afterEach, describe, expect, it, vi } from "vitest";

async function load(env: Record<string, string>) {
  vi.resetModules();
  vi.stubEnv("AMAZON_ASSOCIATES_TAG", "test-20");
  vi.stubEnv("SWEETWATER_AFFILIATE_ID", "");
  for (const [k, v] of Object.entries(env)) vi.stubEnv(k, v);
  return import("@/lib/affiliate");
}

afterEach(() => vi.unstubAllEnvs());

describe("getAffiliateLinks", () => {
  it("links to the exact Amazon product when one is matched", async () => {
    const { getAffiliateLinks } = await load({});
    const url = "https://www.amazon.com/dp/B0000AQRST?tag=test-20";
    expect(getAffiliateLinks("SM57", "Shure").amazon).toBe(url);
    expect(getAffiliateLinks("Shure SM57").amazon).toBe(url);
    expect(getAffiliateLinks("Shure SM57", "Shure").amazon).toBe(url);
  });

  it("does not match a different model with a similar name", async () => {
    const { getAffiliateLinks } = await load({});
    expect(getAffiliateLinks("Beta SM57", "Shure").amazon).toContain("/s?k=");
    expect(getAffiliateLinks("Carbon Copy Deluxe", "MXR").amazon).toContain("/s?k=");
  });

  it("falls back to a tagged search", async () => {
    const { getAffiliateLinks } = await load({});
    expect(getAffiliateLinks("Timeline", "Strymon").amazon).toBe(
      "https://www.amazon.com/s?k=Strymon%20Timeline&tag=test-20",
    );
  });
});

describe("AMAZON_LEADS", () => {
  it("is on until a Sweetwater ID is set", async () => {
    expect((await load({})).AMAZON_LEADS).toBe(true);
    expect((await load({ SWEETWATER_AFFILIATE_ID: "x" })).AMAZON_LEADS).toBe(false);
  });
});
