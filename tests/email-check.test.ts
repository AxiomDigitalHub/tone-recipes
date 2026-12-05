import { describe, it, expect } from "vitest";
import { checkEmail } from "@/lib/email-check";

describe("checkEmail", () => {
  it.each([
    "rugg@gmail.com",
    "first.last+tone@example.co.uk",
    "player@sub.mail.example.io",
    "  padded@yahoo.com  ",
    "me@gmail.cm.example.com",
  ])("accepts a valid address: %s", (email) => {
    expect(checkEmail(email).ok).toBe(true);
  });

  it("trims whitespace on success", () => {
    const r = checkEmail("  a@b.com ");
    expect(r).toEqual({ ok: true, email: "a@b.com" });
  });

  it("catches a doubled ending like gmail.com.com and suggests the fix", () => {
    const r = checkEmail("rugg1755@gmail.com.com");
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.suggestion).toBe("rugg1755@gmail.com");
      expect(r.error).toContain("rugg1755@gmail.com?");
    }
    expect(checkEmail("x@mail.net.net").ok).toBe(false);
  });

  it.each([
    ["a@gmial.com", "a@gmail.com"],
    ["a@gmail.co", "a@gmail.com"],
    ["a@gmail.con", "a@gmail.com"],
    ["a@hotmial.com", "a@hotmail.com"],
    ["a@yaho.com", "a@yahoo.com"],
  ])("catches the domain typo %s", (email, fix) => {
    const r = checkEmail(email);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.suggestion).toBe(fix);
  });

  it("catches a fake .con ending on any domain", () => {
    const r = checkEmail("a@mystore.con");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.suggestion).toBe("a@mystore.com");
  });

  it.each(["", "nope", "a@b", "a@@b.com", "a b@c.com", "a@b..com", ".a@b.com", "a@b.c0m"])(
    "rejects a malformed address: %s",
    (email) => {
      expect(checkEmail(email).ok).toBe(false);
    },
  );
});
