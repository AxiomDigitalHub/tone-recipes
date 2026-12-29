import { NextRequest, NextResponse } from "next/server";
import { unauthorized } from "@/lib/oauth-discovery";
import { createClient } from "@supabase/supabase-js";
import { getStripe } from "@/lib/stripe";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { SITE_URL } from "@/lib/constants";
import {
  findExistingSubscription,
  priceIdFor,
  type Interval,
  type Tier,
} from "@/lib/subscription-plans";

/**
 * POST /api/checkout
 *
 * Creates a Stripe Checkout Session for a subscription tier.
 *
 * Body: { tier?: "pass" | "pro"; interval: "annual" | "monthly" }
 * (`tier` defaults to "pass" if omitted, so older callers keep working.)
 *
 * Two-tier model (docs/PRICING_MODEL.md, 2026-06-15):
 *   - Pass — annual ($49) / monthly ($4.99)
 *   - Pro  — annual ($79) / monthly ($7.99); adds all Set Packs bundled
 *   (Team ships later and is not sold here yet.)
 *   - Reads Price IDs from env vars (STRIPE_{PASS,PRO}_PRICE_ID_{ANNUAL,
 *     MONTHLY}) rather than auto-creating products. The previous
 *     auto-create helper was deleted as a footgun — it would silently
 *     spawn duplicate products in live Stripe if env was misconfigured.
 *   - Tags every session with metadata.plan = tier so the webhook can
 *     route the upgrade to role='pass'|'pro'. Mirrors set-packs flow.
 *
 * Someone who already pays for a plan never gets a second subscription:
 * switching plans changes the existing one through the Stripe billing portal.
 *
 * Requires authentication via Bearer token.
 */

export async function POST(req: NextRequest) {
  // 10 checkout attempts per minute per IP — keeps a stolen anon token
  // from spamming session creation, but generous enough that a user
  // toggling annual/monthly several times doesn't get throttled.
  const { limited } = rateLimit(`checkout:${getClientIp(req)}`, 10, 60_000);
  if (limited) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  try {
    const body = await req.json();
    const { interval, tier = "pass" } = body as {
      interval?: Interval;
      tier?: Tier;
    };

    if (!interval || !["annual", "monthly"].includes(interval)) {
      return NextResponse.json(
        { error: "Invalid interval. Must be 'annual' or 'monthly'." },
        { status: 400 },
      );
    }
    if (!["pass", "pro"].includes(tier)) {
      return NextResponse.json(
        { error: "Invalid tier. Must be 'pass' or 'pro'." },
        { status: 400 },
      );
    }

    // ---- Auth (before env check so unauthenticated callers can't
    // probe whether env vars are configured) ----
    const authHeader = req.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return unauthorized({
        error: "Sign in to start your Pass subscription.",
        redirect: "/login?next=/pricing",
      });
    }
    const token = authHeader.replace("Bearer ", "");
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { global: { headers: { Authorization: `Bearer ${token}` } } },
    );

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return unauthorized({ error: "Invalid session." });
    }

    // ---- Pricing env config (after auth so we don't leak env state) ----
    const priceId = priceIdFor(tier, interval);
    if (!priceId) {
      // Misconfigured env — this is what you see during a live-mode
      // rollout if STRIPE_{tier}_PRICE_ID_* is missing from the runtime
      // env (droplet .env.production). Honest error so the caller's
      // button surfaces "Pricing not configured" rather than a generic 500.
      console.error(
        `[checkout] STRIPE_${tier.toUpperCase()}_PRICE_ID_${interval.toUpperCase()} not set`,
      );
      return NextResponse.json(
        { error: "Pricing not configured. Please contact support." },
        { status: 503 },
      );
    }

    // ---- Already a subscriber? Never open a second subscription. ----
    const { data: profileRow, error: profileError } = await supabase
      .from("profiles")
      .select("role, stripe_customer_id, stripe_subscription_id")
      .eq("id", user.id)
      .maybeSingle();
    if (profileError) {
      // Without the profile we can't tell whether they already pay us.
      throw new Error(`profile lookup failed: ${profileError.message}`);
    }
    const profile = (profileRow ?? {}) as {
      role?: string;
      stripe_customer_id?: string | null;
      stripe_subscription_id?: string | null;
    };

    const alreadySubscribed = () =>
      NextResponse.json({
        already_subscribed: true,
        redirect: "/dashboard?already_subscribed=true",
      });

    // Same tier: skip Stripe entirely (covers double-clicks).
    if (profile.role === tier && profile.stripe_subscription_id) {
      return alreadySubscribed();
    }

    const stripe = getStripe();
    const { subscription, customerId } = await findExistingSubscription(
      stripe,
      profile,
    );

    if (subscription && customerId) {
      const item = subscription.items.data[0];
      // Already paying for exactly this; the webhook just hasn't landed yet.
      if (item.price.id === priceId) return alreadySubscribed();

      const returnUrl = `${SITE_URL}/dashboard/settings?billing_updated=true`;
      try {
        // Stripe shows the price difference and asks the customer to confirm.
        // The role changes in the customer.subscription.updated webhook.
        const portal = await stripe.billingPortal.sessions.create({
          customer: customerId,
          return_url: returnUrl,
          // The account's default portal has plan switching off. Create ours
          // with scripts/stripe-setup-portal.ts.
          ...(process.env.STRIPE_PORTAL_CONFIGURATION_ID
            ? { configuration: process.env.STRIPE_PORTAL_CONFIGURATION_ID }
            : {}),
          flow_data: {
            type: "subscription_update_confirm",
            subscription_update_confirm: {
              subscription: subscription.id,
              items: [{ id: item.id, price: priceId, quantity: 1 }],
            },
            after_completion: {
              type: "redirect",
              redirect: { return_url: returnUrl },
            },
          },
        });
        return NextResponse.json({ url: portal.url, plan_switch: true });
      } catch (err) {
        // Switching isn't available (portal not configured, card past due).
        // The plain portal is a worse experience but never a second charge.
        console.error("[checkout] plan switch link failed:", err);
        const portal = await stripe.billingPortal.sessions.create({
          customer: customerId,
          return_url: returnUrl,
        });
        return NextResponse.json({ url: portal.url, plan_switch: true });
      }
    }

    // ---- Create Checkout Session ----
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${SITE_URL}/dashboard?upgraded=${tier}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${SITE_URL}/pricing`,
      client_reference_id: user.id,
      // Reuse a returning subscriber's customer record.
      ...(customerId
        ? { customer: customerId }
        : { customer_email: user.email }),
      // Allow Stripe's automatic tax calc + promo codes on the hosted
      // checkout. Users who bring an existing promo code (we run them
      // occasionally for affiliate launches) can enter it without us
      // having to re-host the payment form.
      allow_promotion_codes: true,
      metadata: {
        supabase_user_id: user.id,
        plan: tier,
        interval,
      },
      subscription_data: {
        metadata: {
          supabase_user_id: user.id,
          plan: tier,
          interval,
        },
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("[checkout] error:", err);
    return NextResponse.json(
      { error: "Couldn't start checkout. Try again." },
      { status: 500 },
    );
  }
}
