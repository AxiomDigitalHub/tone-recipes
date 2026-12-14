/**
 * Catches mistyped email addresses before they become an account.
 *
 * Context: a tone request arrived from an account whose address was
 * "...@gmail.com.com". Nobody can reach that person, and the request form
 * itself has no email field: it uses the account's address. So the check
 * runs where the address is typed (sign-up) and is flagged on the server
 * when a request comes in.
 *
 * Deliberately small. It only rejects shapes that are almost certainly
 * typos; anything plausible passes. Pure function, safe on client and
 * server.
 */

export type EmailCheck =
  | { ok: true; email: string }
  | { ok: false; error: string; suggestion?: string };

/** Popular inbox domains and the typos people actually make for them. */
const DOMAIN_TYPOS: Record<string, string> = {
  // gmail.com
  "gmial.com": "gmail.com",
  "gmai.com": "gmail.com",
  "gmal.com": "gmail.com",
  "gmaill.com": "gmail.com",
  "gamil.com": "gmail.com",
  "gnail.com": "gmail.com",
  "gmail.co": "gmail.com",
  "gmail.cm": "gmail.com",
  "gmail.om": "gmail.com",
  "gmail.con": "gmail.com",
  "gmail.cmo": "gmail.com",
  "gmail.comm": "gmail.com",
  "gmailcom": "gmail.com",
  // yahoo.com
  "yaho.com": "yahoo.com",
  "yahooo.com": "yahoo.com",
  "yahoo.co": "yahoo.com",
  "yahoo.cm": "yahoo.com",
  "yahoo.con": "yahoo.com",
  // hotmail.com
  "hotmial.com": "hotmail.com",
  "hotmal.com": "hotmail.com",
  "hotmai.com": "hotmail.com",
  "hotmail.co": "hotmail.com",
  "hotmail.con": "hotmail.com",
  // outlook.com
  "outlok.com": "outlook.com",
  "outloook.com": "outlook.com",
  "outlook.co": "outlook.com",
  "outlook.con": "outlook.com",
  // icloud.com
  "iclod.com": "icloud.com",
  "icloud.co": "icloud.com",
  "icloud.con": "icloud.com",
  // aol.com
  "aol.co": "aol.com",
  "aol.con": "aol.com",
};

/** Endings that are never a real top-level domain but look like ".com". */
const BAD_TLDS = new Set(["con", "cmo", "ocm", "comm", "coom", "vom", "xom"]);

const SHAPE_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function fail(error: string, suggestion?: string): EmailCheck {
  return suggestion ? { ok: false, error, suggestion } : { ok: false, error };
}

export function checkEmail(raw: string): EmailCheck {
  const email = String(raw ?? "").trim();
  if (!email) return fail("Enter your email address.");
  if (email.length > 254 || !SHAPE_RE.test(email)) {
    return fail("That doesn't look like a valid email address.");
  }

  const at = email.lastIndexOf("@");
  const local = email.slice(0, at);
  const domain = email.slice(at + 1).toLowerCase();

  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) {
    return fail("That doesn't look like a valid email address.");
  }

  const labels = domain.split(".");
  if (labels.some((l) => l === "" || l.startsWith("-") || l.endsWith("-"))) {
    return fail("That doesn't look like a valid email address.");
  }

  const tld = labels[labels.length - 1];
  if (!/^[a-z]{2,}$/.test(tld) && !/^xn--[a-z0-9-]+$/.test(tld)) {
    return fail("That doesn't look like a valid email address.");
  }

  // Repeated ending: "gmail.com.com", "mail.net.net".
  if (labels.length >= 3 && labels[labels.length - 2] === tld) {
    const fixed = labels.slice(0, -1).join(".");
    return fail(
      `The address ends in ".${tld}.${tld}". Did you mean ${local}@${fixed}?`,
      `${local}@${fixed}`,
    );
  }

  const typoFix = DOMAIN_TYPOS[domain];
  if (typoFix) {
    return fail(
      `Did you mean ${local}@${typoFix}? Check the spelling after the @.`,
      `${local}@${typoFix}`,
    );
  }

  if (BAD_TLDS.has(tld)) {
    const fixed = [...labels.slice(0, -1), "com"].join(".");
    return fail(
      `".${tld}" isn't a real ending. Did you mean ${local}@${fixed}?`,
      `${local}@${fixed}`,
    );
  }

  return { ok: true, email };
}
