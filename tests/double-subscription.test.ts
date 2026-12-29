import { beforeEach, describe, expect, it, vi } from "vitest";

/**
 * One customer, one subscription. Switching plans used to open a second
 * Stripe subscription, so the customer paid for both; and the webhook
 * ignored plan changes, so a switch never reached the site.
 */

const db = vi.hoisted(() => ({
  profile: null as Record<string, unknown> | null,
  readError: null as { message: string } | null,
  updates: [] as Record<string, unknown>[],
  released: 0,
}));
const s = vi.hoisted(() => ({
  event: null as unknown,
  subRetrieve: vi.fn(),
  subList: vi.fn(),
  customerRetrieve: vi.fn(),
  portal: vi.fn(),
  checkout: vi.fn(),
}));

vi.mock("@supabase/supabase-js", () => ({
  createClient: () => ({
    auth: {
      getUser: async () => ({
        data: { user: { id: "u1", email: "player@example.com" } },
      }),
    },
    from: (table: string) => {
      const read = async () => ({
        data: db.readError ? null : db.profile,
        error: db.readError,
      });
      return {
        select: () => ({ eq: () => ({ single: read, maybeSingle: read }) }),
        insert: async () => ({ error: null }),
        delete: () => ({
          eq: async () => {
            db.released++;
            return { error: null };
          },
        }),
        update: (values: Record<string, unknown>) => {
          if (table === "profiles") db.updates.push(values);
          const result = { data: [{ id: "u1" }], error: null, status: 200 };
          return {
            eq: () =>
              Object.assign(Promise.resolve(result), {
                select: async () => result,
              }),
          };
        },
      };
    },
  }),
}));

vi.mock("@/lib/stripe", () => {
  const client = {
    subscriptions: { retrieve: s.subRetrieve, list: s.subList },
    customers: { retrieve: s.customerRetrieve },
    billingPortal: { sessions: { create: s.portal } },
    checkout: { sessions: { create: s.checkout } },
    webhooks: { constructEvent: () => s.event },
  };
  return { getStripe: () => client, stripe: client };
});
vi.mock("@/lib/email", () => ({
  sendOwnerAlert: vi.fn(async () => {}),
  sendPurchaseWelcome: vi.fn(async () => {}),
}));
vi.mock("@/lib/rate-limit", () => ({
  rateLimit: () => ({ limited: false }),
  getClientIp: () => "test",
}));

const sub = (id: string, price: string, status = "active") => ({
  id,
  status,
  customer: "cus_1",
  metadata: { supabase_user_id: "u1" },
  items: { data: [{ id: "si_1", price: { id: price } }] },
});
const missing = Object.assign(new Error("No such subscription"), {
  code: "resource_missing",
});

async function buy(tier: string, interval = "annual") {
  const { POST } = await import("@/app/api/checkout/route");
  const res = await POST(
    new Request("https://faderandknob.com/api/checkout", {
      method: "POST",
      headers: { authorization: "Bearer t" },
      body: JSON.stringify({ tier, interval }),
    }) as never,
  );
  return { status: res.status, body: await res.json() };
}

async function webhook(type: string, object: unknown) {
  s.event = { id: "evt_1", type, livemode: false, data: { object } };
  const { POST } = await import("@/app/api/webhooks/stripe/route");
  return POST(
    new Request("https://faderandknob.com/api/webhooks/stripe", {
      method: "POST",
      headers: { "stripe-signature": "sig" },
      body: "{}",
    }) as never,
  );
}

beforeEach(() => {
  vi.resetAllMocks();
  Object.assign(db, { profile: null, readError: null, updates: [], released: 0 });
  Object.assign(process.env, {
    NEXT_PUBLIC_SUPABASE_URL: "https://db.example.com",
    NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon",
    SUPABASE_SERVICE_ROLE_KEY: "service",
    STRIPE_WEBHOOK_SECRET: "whsec",
    STRIPE_PASS_PRICE_ID_ANNUAL: "pass_y",
    STRIPE_PASS_PRICE_ID_MONTHLY: "pass_m",
    STRIPE_PRO_PRICE_ID_ANNUAL: "pro_y",
    STRIPE_PRO_PRICE_ID_MONTHLY: "pro_m",
  });
  s.portal.mockResolvedValue({ url: "https://portal" });
  s.checkout.mockResolvedValue({ url: "https://checkout" });
  s.customerRetrieve.mockResolvedValue({ id: "cus_1" });
  s.subList.mockResolvedValue({ data: [] });
});

const passMember = {
  role: "pass",
  stripe_customer_id: "cus_1",
  stripe_subscription_id: "sub_1",
};

describe("checkout", () => {
  it("sells a new customer one subscription", async () => {
    db.profile = { role: "free" };
    expect((await buy("pass")).body.url).toBe("https://checkout");
    expect(s.checkout.mock.calls[0][0]).toMatchObject({
      customer_email: "player@example.com",
    });
  });

  it.each([
    ["pass", "pass_y", "pro", "pro_y"],
    ["pro", "pro_y", "pass", "pass_y"],
  ])("switches %s to %s on the same subscription", async (role, from, to, price) => {
    db.profile = { ...passMember, role };
    s.subRetrieve.mockResolvedValue(sub("sub_1", from));
    expect((await buy(to)).body).toEqual({ url: "https://portal", plan_switch: true });
    expect(
      s.portal.mock.calls[0][0].flow_data.subscription_update_confirm,
    ).toEqual({
      subscription: "sub_1",
      items: [{ id: "si_1", price, quantity: 1 }],
    });
    expect(s.checkout).not.toHaveBeenCalled();
  });

  it("falls back to the plain portal, never to a second subscription", async () => {
    db.profile = passMember;
    s.subRetrieve.mockResolvedValue(sub("sub_1", "pass_y", "past_due"));
    s.portal.mockRejectedValueOnce(new Error("switching disabled"));
    expect((await buy("pro")).body.url).toBe("https://portal");
    expect(s.checkout).not.toHaveBeenCalled();
  });

  it("refuses to sell when Stripe or the profile can't be read", async () => {
    db.profile = passMember;
    s.subRetrieve.mockRejectedValue(new Error("Stripe is down"));
    expect((await buy("pro")).status).toBe(500);
    db.readError = { message: "db down" };
    expect((await buy("pro")).status).toBe(500);
    expect(s.checkout).not.toHaveBeenCalled();
  });

  it("finds a live subscription the profile doesn't point to", async () => {
    db.profile = { ...passMember, role: "free" };
    s.subRetrieve.mockRejectedValue(missing);
    s.subList.mockResolvedValue({ data: [sub("sub_2", "pass_m")] });
    expect((await buy("pro")).body.plan_switch).toBe(true);
    expect(s.checkout).not.toHaveBeenCalled();
  });

  it("doesn't resell the plan they already pay for", async () => {
    db.profile = { ...passMember, role: "free" };
    s.subRetrieve.mockResolvedValue(sub("sub_1", "pro_y"));
    expect((await buy("pro")).body.already_subscribed).toBe(true);
    expect(s.checkout).not.toHaveBeenCalled();
  });

  it("lets a canceled subscriber come back, reusing their customer", async () => {
    db.profile = { ...passMember, role: "free" };
    s.subRetrieve.mockResolvedValue(sub("sub_1", "pass_y", "canceled"));
    expect((await buy("pass")).body.url).toBe("https://checkout");
    expect(s.checkout.mock.calls[0][0]).toMatchObject({ customer: "cus_1" });
  });

  it("starts fresh when the old customer was deleted", async () => {
    db.profile = { ...passMember, role: "free" };
    s.subRetrieve.mockRejectedValue(missing);
    s.customerRetrieve.mockResolvedValue({ id: "cus_1", deleted: true });
    expect((await buy("pass")).body.url).toBe("https://checkout");
    expect(s.checkout.mock.calls[0][0]).not.toHaveProperty("customer");
  });
});

describe("webhook", () => {
  const updated = "customer.subscription.updated";
  const deleted = "customer.subscription.deleted";

  it("gives a customer the plan they switched to", async () => {
    db.profile = passMember;
    // The event is an old copy; Stripe's current answer wins.
    s.subRetrieve.mockResolvedValue(sub("sub_1", "pro_y"));
    await webhook(updated, sub("sub_1", "pass_y"));
    expect(db.updates).toEqual([{ role: "pro" }]);
  });

  it.each([
    ["unpaid switch", passMember, sub("sub_1", "pro_y", "past_due")],
    ["another product's price", passMember, sub("sub_1", "other")],
    ["a subscription they left", { ...passMember, stripe_subscription_id: "sub_9" }, sub("sub_1", "pro_y")],
    ["staff", { ...passMember, role: "admin" }, sub("sub_1", "pro_y")],
  ])("changes nothing for %s", async (_name, profile, current) => {
    db.profile = profile;
    s.subRetrieve.mockResolvedValue(current);
    expect((await webhook(updated, current)).status).toBe(200);
    expect(db.updates).toEqual([]);
  });

  it("asks Stripe to retry when the plan can't be read", async () => {
    db.profile = passMember;
    s.subRetrieve.mockRejectedValue(new Error("Stripe is down"));
    expect((await webhook(updated, sub("sub_1", "pro_y"))).status).toBe(500);
    expect(db.released).toBe(1);
  });

  it("downgrades only when the current subscription ends", async () => {
    db.profile = { ...passMember, stripe_subscription_id: "sub_2" };
    await webhook(deleted, sub("sub_1", "pass_y", "canceled"));
    expect(db.updates).toEqual([]);
    await webhook(deleted, sub("sub_2", "pro_y", "canceled"));
    expect(db.updates).toEqual([{ role: "free" }]);
  });
});
