import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { SITE_URL } from "@/lib/constants";
import {
  getShopVariant,
  printfulConfigured,
  shopCheckoutOpen,
  MERCH_MAX_QTY,
  MERCH_SHIP_COUNTRIES,
  MERCH_SHIPPING_CENTS,
} from "@/lib/printful";

/**
 * POST /api/shop/checkout  { productId, variantId, quantity? }
 *
 * Creates a one-time Stripe Checkout session for one Printful variant.
 * Guest checkout — no sign-in needed to buy a hoodie. The price is re-read
 * from Printful here (never from the client), Checkout collects the
 * shipping address, and the Stripe webhook's merch branch turns the paid
 * session into a Printful order (see src/lib/printful.ts).
 */
export async function POST(req: NextRequest) {
  const { limited } = rateLimit(`shop-checkout:${getClientIp(req)}`, 10, 60_000);
  if (limited) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }
  if (!printfulConfigured() || !shopCheckoutOpen()) {
    return NextResponse.json({ error: "Checkout isn't open yet. The shop is in beta." }, { status: 503 });
  }

  const body = (await req.json().catch(() => null)) as {
    productId?: unknown;
    variantId?: unknown;
    quantity?: unknown;
  } | null;
  const productId = Number(body?.productId);
  const variantId = Number(body?.variantId);
  const quantity = Number(body?.quantity ?? 1);
  if (
    !Number.isInteger(productId) ||
    !Number.isInteger(variantId) ||
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > MERCH_MAX_QTY
  ) {
    return NextResponse.json({ error: "Invalid item." }, { status: 400 });
  }

  try {
    const found = await getShopVariant(productId, variantId);
    if (!found || !found.variant.available) {
      return NextResponse.json(
        { error: "That item isn't available right now." },
        { status: 404 },
      );
    }
    const { variant } = found;

    // Kept short and flat — Stripe metadata values cap at 500 chars, and the
    // webhook reads these back to build the Printful order.
    const metadata = {
      fk_merch: "1",
      pf_product: String(productId),
      pf_variant: String(variantId),
      pf_qty: String(quantity),
      pf_unit_cents: String(variant.priceCents),
    };

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          quantity,
          price_data: {
            currency: variant.currency,
            unit_amount: variant.priceCents,
            product_data: {
              name: variant.name,
              ...(variant.image ? { images: [variant.image] } : {}),
            },
          },
        },
      ],
      shipping_address_collection: {
        allowed_countries: [...MERCH_SHIP_COUNTRIES],
      },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            display_name: "Standard shipping",
            fixed_amount: { amount: MERCH_SHIPPING_CENTS, currency: "usd" },
            delivery_estimate: {
              minimum: { unit: "business_day", value: 5 },
              maximum: { unit: "business_day", value: 10 },
            },
          },
        },
      ],
      // Requires Stripe Tax to be activated in the dashboard first —
      // session create fails if it's on without that.
      ...(process.env.STRIPE_TAX_ENABLED === "true"
        ? { automatic_tax: { enabled: true } }
        : {}),
      success_url: `${SITE_URL}/shop?ordered=1`,
      cancel_url: `${SITE_URL}/shop`,
      metadata,
      payment_intent_data: { metadata, description: variant.name },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("[shop-checkout] error:", err);
    return NextResponse.json(
      { error: "Couldn't start checkout. Try again." },
      { status: 500 },
    );
  }
}
