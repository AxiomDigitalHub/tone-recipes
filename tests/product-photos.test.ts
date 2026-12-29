import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { productPhoto } from "@/lib/gear/product-photos";

describe("productPhoto", () => {
  it("finds the photo however the gear record spells the name", () => {
    expect(productPhoto("Shure SM57", "Shure")).toBe(productPhoto("SM57", "Shure"));
    expect(productPhoto("Tube Screamer TS9", "Ibanez")).not.toBeNull();
    expect(productPhoto("'65 Deluxe Reverb Reissue", "Fender")).not.toBeNull();
  });

  it("never shows one product's photo on another", () => {
    expect(productPhoto("Beta SM57", "Shure")).toBeNull();
    expect(productPhoto("Tube Screamer Mini", "Ibanez")).toBeNull();
  });

  it("has a file, a photographer, and a license for each photo", () => {
    for (const [name, maker] of [["SM57", "Shure"], ["TS9", "Ibanez"], ["Carbon Copy", "MXR"], ["'65 Deluxe Reverb Reissue", "Fender"]]) {
      const photo = productPhoto(name, maker)!;
      expect(existsSync(join(process.cwd(), "public", photo.src))).toBe(true);
      expect(photo.by).toBeTruthy();
      expect(photo.licenseUrl).toContain("creativecommons.org");
    }
  });
});
