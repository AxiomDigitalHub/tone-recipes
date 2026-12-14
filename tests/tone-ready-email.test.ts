import { describe, it, expect, vi, beforeEach } from "vitest";

/**
 * "Your tone is live" email: the template, the address check, and the
 * admin route that sends it when a request is marked Completed.
 *
 * No network: Resend, Supabase and the recipe catalog are mocked, per
 * vitest.config.ts.
 */

const h = vi.hoisted(() => ({
  send: vi.fn(),
  profiles: [] as { label: string; url: string }[],
}));

vi.mock("resend", () => ({
  Resend: class {
    emails = { send: h.send };
    batch = { send: vi.fn() };
  },
}));

vi.mock("@/lib/social-profiles", () => ({
  get SOCIAL_PROFILES() {
    return h.profiles;
  },
}));

const r = vi.hoisted(() => ({
  user: null as null | { role: string; isModerator: boolean },
  row: null as null | Record<string, unknown>,
  accountEmail: "player@gmail.com" as string | null,
  live: new Set<string>(["van-halen-humans-being-lead"]),
  sendReady: vi.fn(),
}));

vi.mock("@/lib/auth/request-user", () => ({
  getUserFromRequest: async () => r.user,
}));

vi.mock("@/lib/data", () => ({
  getRecipeBySlug: (slug: string) => (r.live.has(slug) ? { slug } : undefined),
}));

vi.mock("@supabase/supabase-js", () => ({
  createClient: () => ({
    from: () => ({
      select: () => ({
        eq: () => ({
          single: async () =>
            r.row ? { data: r.row, error: null } : { data: null, error: { message: "nope" } },
        }),
      }),
    }),
    auth: {
      admin: {
        getUserById: async () => ({
          data: { user: r.accountEmail ? { email: r.accountEmail } : null },
        }),
      },
    },
  }),
}));

const INPUT = {
  songName: "Humans Being",
  artistName: "Van Halen",
  recipeSlug: "van-halen-humans-being-lead",
};

async function loadEmail() {
  vi.doUnmock("@/lib/email");
  vi.resetModules();
  return import("@/lib/email");
}

beforeEach(() => {
  vi.clearAllMocks();
  h.profiles = [];
  h.send.mockResolvedValue({ data: { id: "em_1" }, error: null });
  process.env.RESEND_API_KEY = "re_test";
  delete process.env.NEXT_PUBLIC_SITE_URL;
});

describe("buildToneReadyEmail", () => {
  it("names the song and artist and links the recipe", async () => {
    const { buildToneReadyEmail } = await loadEmail();
    const { subject, html, text } = buildToneReadyEmail(INPUT);

    expect(subject).toBe("Your tone is live: Humans Being by Van Halen");
    const url = "https://faderandknob.com/recipe/van-halen-humans-being-lead";
    expect(html).toContain(`href="${url}"`);
    expect(text).toContain(`Open the recipe: ${url}`);
    expect(html).toContain("Humans Being");
    expect(html).toContain("Van Halen");
  });

  it("asks for a private reply, never a public rating", async () => {
    const { buildToneReadyEmail } = await loadEmail();
    const { html, text } = buildToneReadyEmail(INPUT);
    expect(text).toContain("Just reply to this email");
    for (const s of [html, text]) {
      expect(s).not.toMatch(/\brat(e|ing)\b/i);
      expect(s).not.toMatch(/review/i);
      expect(s).not.toContain("#rate");
    }
  });

  it("has no em dashes and no AI-made line", async () => {
    const { buildToneReadyEmail } = await loadEmail();
    const { subject, html, text } = buildToneReadyEmail(INPUT);
    for (const s of [subject, html, text]) {
      expect(s).not.toContain("—");
      expect(s).not.toMatch(/\bAI\b/);
    }
  });

  it("escapes song and artist names in the HTML", async () => {
    const { buildToneReadyEmail } = await loadEmail();
    const { html } = buildToneReadyEmail({
      ...INPUT,
      songName: `<script>alert(1)</script>`,
    });
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
  });

  it("hides the follow line when no social profiles are set", async () => {
    const { buildToneReadyEmail } = await loadEmail();
    const { html, text } = buildToneReadyEmail(INPUT);
    expect(html).not.toContain("Follow us");
    expect(text).not.toContain("Follow us");
  });

  it("shows a follow link for each configured profile", async () => {
    h.profiles = [{ label: "Instagram", url: "https://www.instagram.com/example" }];
    const { buildToneReadyEmail } = await loadEmail();
    const { html, text } = buildToneReadyEmail(INPUT);
    expect(html).toContain('href="https://www.instagram.com/example"');
    expect(html).toContain("Follow us on Instagram");
    expect(text).toContain("Post your take and tag us.");
    expect(text).toContain("Instagram: https://www.instagram.com/example");
  });
});

describe("isLikelyDeliverable", () => {
  it.each([
    ["player@gmail.com", true],
    ["first.last+tones@example.co.uk", true],
    ["player@gmail.com.com", false],
    ["player@gmail.con", false],
    ["player@gmail", false],
    ["player gmail.com", false],
    ["", false],
    [null, false],
  ])("%s -> %s", async (addr, ok) => {
    const { isLikelyDeliverable } = await loadEmail();
    expect(isLikelyDeliverable(addr as string | null)).toBe(ok);
  });
});

describe("sendToneRequestReady", () => {
  it("sends one email to the requester", async () => {
    const { sendToneRequestReady } = await loadEmail();
    const res = await sendToneRequestReady({ ...INPUT, to: "player@gmail.com" });
    expect(res).toEqual({ success: true });
    expect(h.send).toHaveBeenCalledTimes(1);
    const arg = h.send.mock.calls[0][0];
    expect(arg.to).toBe("player@gmail.com");
    expect(arg.subject).toBe("Your tone is live: Humans Being by Van Halen");
    expect(arg.text).toBeTruthy();
    // Replies are the feedback channel, so they must reach the owner.
    expect(arg.replyTo).toBe("hello@faderandknob.com");
  });

  it("skips a mistyped address without calling Resend", async () => {
    const { sendToneRequestReady } = await loadEmail();
    const res = await sendToneRequestReady({ ...INPUT, to: "player@gmail.com.com" });
    expect(res).toEqual({ success: false, skipped: "invalid_address" });
    expect(h.send).not.toHaveBeenCalled();
  });

  it("skips when email is not configured", async () => {
    delete process.env.RESEND_API_KEY;
    const { sendToneRequestReady } = await loadEmail();
    const res = await sendToneRequestReady({ ...INPUT, to: "player@gmail.com" });
    expect(res).toEqual({ success: false, skipped: "no_key" });
    expect(h.send).not.toHaveBeenCalled();
  });

  it("reports a Resend error instead of throwing", async () => {
    h.send.mockResolvedValue({ data: null, error: { message: "bad" } });
    const { sendToneRequestReady } = await loadEmail();
    const res = await sendToneRequestReady({ ...INPUT, to: "player@gmail.com" });
    expect(res.success).toBe(false);
  });
});

/* -------------------------------------------------------------------------- */
/*  Route                                                                      */
/* -------------------------------------------------------------------------- */

describe("POST /api/tone-requests/[id]/notify", () => {
  async function call(id = "req_1") {
    vi.resetModules();
    vi.doMock("@/lib/email", () => ({ sendToneRequestReady: r.sendReady }));
    const { POST } = await import("@/app/api/tone-requests/[id]/notify/route");
    const res = await POST(new Request("https://faderandknob.com/x", { method: "POST" }) as never, {
      params: Promise.resolve({ id }),
    });
    return { status: res.status, body: await res.json() };
  }

  beforeEach(() => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
    process.env.SUPABASE_SERVICE_ROLE_KEY = "service-role-test";
    r.user = { role: "admin", isModerator: false };
    r.accountEmail = "player@gmail.com";
    r.row = {
      id: "req_1",
      song_name: "Humans Being",
      artist_name: "Van Halen",
      status: "completed",
      completed_recipe_slug: "van-halen-humans-being-lead",
      requested_by: "user_1",
      requested_by_email: "old@example.com",
    };
    r.sendReady.mockReset();
    r.sendReady.mockResolvedValue({ success: true });
  });

  it("rejects a caller who is not an admin or moderator", async () => {
    r.user = { role: "pro", isModerator: false };
    const { status } = await call();
    expect(status).toBe(401);
    expect(r.sendReady).not.toHaveBeenCalled();
  });

  it("lets a moderator send", async () => {
    r.user = { role: "free", isModerator: true };
    const { body } = await call();
    expect(body).toEqual({ sent: true });
  });

  it("emails the account address with the song, artist and slug", async () => {
    const { status, body } = await call();
    expect(status).toBe(200);
    expect(body).toEqual({ sent: true });
    expect(r.sendReady).toHaveBeenCalledWith({
      to: "player@gmail.com",
      songName: "Humans Being",
      artistName: "Van Halen",
      recipeSlug: "van-halen-humans-being-lead",
    });
  });

  it("falls back to the address stored on the request", async () => {
    r.accountEmail = null;
    await call();
    expect(r.sendReady.mock.calls[0][0].to).toBe("old@example.com");
  });

  it("does not send for a request that is not Completed", async () => {
    r.row = { ...r.row, status: "in_progress" };
    const { status, body } = await call();
    expect(status).toBe(409);
    expect(body.reason).toBe("not_completed");
    expect(r.sendReady).not.toHaveBeenCalled();
  });

  it("does not send when the recipe is not live yet", async () => {
    r.row = { ...r.row, completed_recipe_slug: "not-built-yet" };
    const { body } = await call();
    expect(body.reason).toBe("recipe_not_live");
    expect(r.sendReady).not.toHaveBeenCalled();
  });

  it("passes a skipped send back as the reason", async () => {
    r.sendReady.mockResolvedValue({ success: false, skipped: "invalid_address" });
    const { body } = await call();
    expect(body).toEqual({ sent: false, reason: "invalid_address" });
  });
});

describe("SOCIAL_PROFILES", () => {
  it("points Instagram at the faderandknobb profile with no tracking query", async () => {
    const actual = await vi.importActual<typeof import("@/lib/social-profiles")>("@/lib/social-profiles");
    expect(actual.SOCIAL_PROFILES).toContainEqual({
      label: "Instagram",
      url: "https://www.instagram.com/faderandknobb",
    });
  });
});
