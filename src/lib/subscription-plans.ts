import type Stripe from "stripe";

/**
 * Pass and Pro, as Stripe sees them. Shared by the checkout route (which
 * price to sell) and the webhook (which plan a price means), so the two
 * can't disagree. Env is read per call: price IDs are runtime env.
 */

export type Tier = "pass" | "pro";
export type Interval = "annual" | "monthly";

export function priceIdFor(tier: Tier, interval: Interval): string | undefined {
  const ids: Record<Tier, Record<Interval, string | undefined>> = {
    pass: {
      annual: process.env.STRIPE_PASS_PRICE_ID_ANNUAL,
      monthly: process.env.STRIPE_PASS_PRICE_ID_MONTHLY,
    },
    pro: {
      annual: process.env.STRIPE_PRO_PRICE_ID_ANNUAL,
      monthly: process.env.STRIPE_PRO_PRICE_ID_MONTHLY,
    },
  };
  return ids[tier][interval];
}

/** The plan a Stripe price belongs to, or null if it isn't one of ours. */
export function tierForPriceId(priceId: string | undefined): Tier | null {
  if (!priceId) return null;
  for (const tier of ["pass", "pro"] as const) {
    for (const interval of ["annual", "monthly"] as const) {
      if (priceIdFor(tier, interval) === priceId) return tier;
    }
  }
  return null;
}

/** Statuses where Stripe can still bill the customer for this subscription. */
const BILLABLE = new Set(["active", "trialing", "past_due", "unpaid", "paused"]);

export function isBillable(sub: Stripe.Subscription): boolean {
  return BILLABLE.has(sub.status);
}

function isMissing(err: unknown): boolean {
  return (err as { code?: string } | null)?.code === "resource_missing";
}

/**
 * Find the subscription a returning user is already paying for.
 *
 * Only "Stripe says this doesn't exist" counts as not subscribed. Any other
 * error is thrown: guessing "no subscription" during a Stripe outage would
 * sell the customer a second one.
 */
export async function findExistingSubscription(
  stripe: Stripe,
  profile: {
    stripe_customer_id?: string | null;
    stripe_subscription_id?: string | null;
  },
): Promise<{
  subscription: Stripe.Subscription | null;
  customerId: string | null;
}> {
  if (profile.stripe_subscription_id) {
    try {
      const sub = await stripe.subscriptions.retrieve(
        profile.stripe_subscription_id,
      );
      if (isBillable(sub)) {
        return {
          subscription: sub,
          customerId:
            typeof sub.customer === "string" ? sub.customer : sub.customer.id,
        };
      }
    } catch (err) {
      if (!isMissing(err)) throw err;
    }
  }

  if (!profile.stripe_customer_id) {
    return { subscription: null, customerId: null };
  }

  // The stored subscription is gone or ended. Check the customer for another
  // Pass or Pro one, and make sure the customer itself can still be reused.
  try {
    const customer = await stripe.customers.retrieve(profile.stripe_customer_id);
    if (customer.deleted) return { subscription: null, customerId: null };
    const subs = await stripe.subscriptions.list({
      customer: customer.id,
      status: "all",
      limit: 100,
    });
    const live = subs.data.find(
      (s) => isBillable(s) && tierForPriceId(s.items.data[0]?.price.id),
    );
    return { subscription: live ?? null, customerId: customer.id };
  } catch (err) {
    if (!isMissing(err)) throw err;
    return { subscription: null, customerId: null };
  }
}
