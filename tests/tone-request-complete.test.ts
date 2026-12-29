import { describe, it, expect, vi, beforeEach } from "vitest";

/** The job that completes a tone request and emails the requester. */
const s = vi.hoisted(() => ({
  rows: [] as Record<string, unknown>[],
  notices: [] as Record<string, unknown>[],
  sendReady: vi.fn(),
}));

vi.mock("@/lib/email", () => ({ sendToneRequestReady: s.sendReady }));
vi.mock("@/lib/data", () => ({
  getRecipeBySlug: (slug: string) => (slug === "live-one" ? { slug } : undefined),
}));
vi.mock("@supabase/supabase-js", () => ({
  createClient: () => ({
    auth: { admin: { getUserById: async () => ({ data: { user: { email: "player@gmail.com" } } }) } },
    from: (table: string) => {
      if (table === "notifications") {
        return { insert: async (n: Record<string, unknown>) => (s.notices.push(n), { error: null }) };
      }
      const openRows = () => s.rows.filter((r) => ["pending", "in_progress"].includes(String(r.status)));
      return {
        select: () => ({ in: async () => ({ data: openRows(), error: null }) }),
        update: (patch: Record<string, unknown>) => ({
          eq: (_c: string, id: string) => ({
            in: () => ({
              select: () => ({
                maybeSingle: async () => {
                  const row = openRows().find((r) => r.id === id);
                  if (row) Object.assign(row, patch);
                  return { data: row ?? null, error: null };
                },
              }),
            }),
          }),
        }),
      };
    },
  }),
}));

import { POST } from "@/app/api/cron/tone-request-complete/route";

const ID = "3e682981-0000-4000-8000-000000000001";
const call = (body: unknown, auth = "Bearer s3cret") =>
  POST(
    new Request("http://localhost/api/cron/tone-request-complete", {
      method: "POST",
      headers: { authorization: auth },
      body: JSON.stringify(body),
    }) as never,
  );

beforeEach(() => {
  process.env.CRON_SECRET = "s3cret";
  process.env.NEXT_PUBLIC_SUPABASE_URL = "http://db";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "k";
  s.rows = [
    { id: ID, status: "pending", song_name: "Song", artist_name: "Band", requested_by: "u1", requested_by_email: null },
  ];
  s.notices = [];
  s.sendReady.mockReset().mockResolvedValue({ success: true });
});

describe("tone-request-complete", () => {
  it("needs the secret", async () => {
    expect((await call({ id: "3e682981", slug: "live-one" }, "Bearer nope")).status).toBe(401);
    expect(s.rows[0].status).toBe("pending");
  });

  it("completes by short id, leaves a notice and emails once", async () => {
    const res = await call({ id: "3e682981", slug: "live-one" });
    expect(await res.json()).toEqual({ completed: true, email: { sent: true } });
    expect(s.rows[0]).toMatchObject({ status: "completed", completed_recipe_slug: "live-one" });
    expect(s.notices).toHaveLength(1);
    expect((await call({ id: "3e682981", slug: "live-one" })).status).toBe(409);
    expect(s.sendReady).toHaveBeenCalledTimes(1);
  });

  it("won't touch a request when the recipe isn't live, or the id is loose", async () => {
    expect((await call({ id: "3e682981", slug: "missing" })).status).toBe(409);
    expect((await call({ id: "3", slug: "live-one" })).status).toBe(400);
    expect((await call({ id: "ffffffff", slug: "live-one" })).status).toBe(409);
    expect(s.rows[0].status).toBe("pending");
    expect(s.sendReady).not.toHaveBeenCalled();
  });

  it("says why when the email can't go", async () => {
    s.sendReady.mockResolvedValue({ success: false, skipped: "invalid_address" });
    const res = await call({ id: ID, slug: "live-one" });
    expect(await res.json()).toEqual({ completed: true, email: { sent: false, reason: "invalid_address" } });
  });
});
