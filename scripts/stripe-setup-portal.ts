/**
 * Stripe: create the billing portal configuration that lets subscribers
 * switch between Pass and Pro. Checkout sends plan switches there.
 *
 * Safe to re-run: it updates the Fader & Knob configuration if one exists and
 * never touches the account's default portal, which another product shares.
 * Upgrades charge the price difference right away.
 *
 * Usage (rehearse with a sk_test_ key first):
 *   STRIPE_SECRET_KEY=... npx tsx scripts/stripe-setup-portal.ts
 *
 * Then add the printed line to /opt/faderandknob/.env.production and run
 * `docker compose up -d app`.
 */

import Stripe from "stripe";

const TAG = "fk_plan_switch";
const LOOKUP_KEYS = [
  "fk_pass_monthly",
  "fk_pass_annual",
  "fk_pro_monthly",
  "fk_pro_annual",
];

async function main() {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key || key.startsWith("pk_")) {
    throw new Error("Set STRIPE_SECRET_KEY to a secret or restricted key.");
  }
  console.log(`Mode: ${key.includes("_live_") ? "LIVE" : "test"}`);
  const stripe = new Stripe(key);

  const { data: prices } = await stripe.prices.list({
    lookup_keys: LOOKUP_KEYS,
    active: true,
  });
  if (prices.length !== LOOKUP_KEYS.length) {
    throw new Error(
      `Found ${prices.length} of 4 plan prices. Run scripts/stripe-setup-plans.ts first.`,
    );
  }
  const byProduct = new Map<string, string[]>();
  for (const p of prices) {
    const id = typeof p.product === "string" ? p.product : p.product.id;
    byProduct.set(id, [...(byProduct.get(id) ?? []), p.id]);
  }

  const settings = {
    metadata: { [TAG]: "1" },
    features: {
      customer_update: {
        enabled: true,
        allowed_updates: ["email" as const, "address" as const],
      },
      invoice_history: { enabled: true },
      payment_method_update: { enabled: true },
      subscription_cancel: { enabled: true, mode: "at_period_end" as const },
      subscription_update: {
        enabled: true,
        default_allowed_updates: ["price" as const],
        proration_behavior: "always_invoice" as const,
        products: [...byProduct].map(([product, ids]) => ({
          product,
          prices: ids,
        })),
      },
    },
  };

  const { data: configs } = await stripe.billingPortal.configurations.list({
    active: true,
    limit: 100,
  });
  const existing = configs.find((c) => c.metadata?.[TAG] === "1");
  const config = existing
    ? await stripe.billingPortal.configurations.update(existing.id, settings)
    : await stripe.billingPortal.configurations.create(settings);

  console.log(`${existing ? "Updated" : "Created"} the portal configuration.`);
  console.log(`\nSTRIPE_PORTAL_CONFIGURATION_ID=${config.id}`);
}

main().catch((err) => {
  console.error((err as Error).message);
  process.exit(1);
});
