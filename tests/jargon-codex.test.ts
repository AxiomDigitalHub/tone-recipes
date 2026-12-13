import { describe, it, expect } from "vitest";
import { loadCodex, mustUnpack, isUnpacked, matchForms, engineerSpeak, type JargonTerm } from "../scripts/audit-jargon";
import { getAllWriters } from "../src/lib/writers";

/**
 * The jargon codex and the per-writer rules. The point of the rules is
 * variety: the youngest writers explain "sag", the oldest do not.
 */

const codex = loadCodex();
const term = (name: string): JargonTerm => {
  const t = codex.terms.find((x) => x.term.toLowerCase() === name);
  if (!t) throw new Error(`no codex term ${name}`);
  return t;
};

describe("jargon codex", () => {
  it("has a rule for every writer on the masthead, with the same birth year", () => {
    for (const w of getAllWriters()) {
      const rule = codex.writers[w.slug];
      expect(rule, w.slug).toBeDefined();
      expect(rule.birthYear, w.slug).toBe(w.identity?.birthYear ?? 0);
    }
  });

  it("gives every term a meaning, a short drop-in clause and a valid tier", () => {
    const seen = new Set<string>();
    for (const t of codex.terms) {
      expect(t.meaning.length, t.term).toBeGreaterThan(10);
      expect(t.unpack.split(/\s+/).length, t.term).toBeLessThanOrEqual(14);
      expect([1, 2, 3], t.term).toContain(t.tier);
      expect(seen.has(t.term.toLowerCase()), `duplicate ${t.term}`).toBe(false);
      seen.add(t.term.toLowerCase());
    }
  });

  it("makes the youngest writer explain sag and lets the oldest use it bare", () => {
    const sag = term("sag");
    expect(mustUnpack(sag, codex.writers["dev-okonkwo"])).toBe(true);
    expect(mustUnpack(sag, codex.writers["sean-nakamura"])).toBe(true);
    expect(mustUnpack(sag, codex.writers["rick-dalton"])).toBe(false);
    expect(mustUnpack(sag, codex.writers["hank-presswood"])).toBe(false);
  });

  it("makes the older writers explain the digital words", () => {
    const snapshot = term("snapshot");
    expect(mustUnpack(snapshot, codex.writers["rick-dalton"])).toBe(true);
    expect(mustUnpack(snapshot, codex.writers["sean-nakamura"])).toBe(false);
    expect(mustUnpack(snapshot, codex.writers["nathan-cross"])).toBe(false);
  });

  it("recognises a term explained where it first appears", () => {
    const hit = (text: string, word: string) => isUnpacked(text, text.indexOf(word), word.length);
    expect(hit("You want some sag (the soft give when you dig in) here.", "sag")).toBe(true);
    expect(hit("That give is called sag and it matters.", "sag")).toBe(true);
    expect(hit("Sag, which is the amp running out of breath, helps.", "Sag")).toBe(true);
    expect(hit("Add more sag and turn the bias down.", "sag")).toBe(false);
  });

  it("does not match loose one-word descriptions as jargon", () => {
    for (const t of codex.terms) {
      for (const f of matchForms(t)) expect(["level", "cut", "chain", "attack", "dry"], t.term).not.toContain(f.toLowerCase());
    }
  });

  it("counts sound-engineer figures in prose", () => {
    expect(engineerSpeak("Set it to 381 ms and cut at 150 Hz. " + "word ".repeat(92))).toBeGreaterThan(15);
    expect(engineerSpeak("Tap it in and roll off the lows. " + "word ".repeat(93))).toBe(0);
  });
});
