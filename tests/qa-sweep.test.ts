import { describe, it, expect } from "vitest";
import { guitarFor, wiringLink } from "../src/lib/gear/guitars";
import { dialsFor, gateDecayMs } from "../src/lib/gear/recipe-gear";
import type { PreviewBlockData } from "../src/components/v3/preview-helpers";

describe("guitarFor", () => {
  it("draws a Guild S-100 as an SG, not a Les Paul", () => {
    expect(guitarFor({ model_name: "Guild S-100 (Thayil)", pickup_config: "HH", body_type: "solid" })).toBe("sg");
  });
  it("draws a G&L Rampage as a superstrat", () => {
    expect(guitarFor({ model_name: "1984 G&L Rampage 'Blue Dress'", pickup_config: "H", body_type: "solid" })).toBe("rg");
  });
});

describe("wiringLink", () => {
  it("links the HSH diagram only from a guitar with HSH pickups", () => {
    expect(wiringLink("rg", "HSH")?.href).toMatch(/hsh-on-a-5-way/);
    expect(wiringLink("rg", "H")).toBeNull();
    expect(wiringLink("les-paul", "HH")?.label).toBe("a Les Paul");
  });
});

describe("gate decay", () => {
  const gate = (v: number): PreviewBlockData => ({
    name: "Noise Gate",
    sub: "",
    variant: "pedal",
    category: "Dynamics",
    controls: ["Threshold", "Decay"],
    values: { Threshold: -54, Decay: v },
    ranges: { Decay: { min: 0, max: 10, neutral: 3, unit: "s" } },
  });
  it("reads values above 1 as milliseconds", () => {
    expect(gateDecayMs(20)).toBe(20);
    expect(gateDecayMs(0.3)).toBe(300);
  });
  it("prints a gate decay in ms, never as 20 s", () => {
    expect(dialsFor(gate(20)).find((d) => d.key === "Decay")?.display).toBe("20 ms");
    expect(dialsFor(gate(0.3)).find((d) => d.key === "Decay")?.display).toBe("300 ms");
  });
  it("leaves reverb decay in seconds", () => {
    const verb: PreviewBlockData = { ...gate(2.5), name: "Room", category: "Reverb" };
    expect(dialsFor(verb).find((d) => d.key === "Decay")?.display).toBe("2.5 s");
  });
});
