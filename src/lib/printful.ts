/* -------------------------------------------------------------------------- */
/*  Printful print-on-demand merch                                             */
/* -------------------------------------------------------------------------- */
/*                                                                             */
/*  Printful is the source of truth for the catalog: products, variants,       */
/*  artwork and RETAIL PRICES are all set in the Printful dashboard (an        */
/*  "API" / Manual Order store). /shop reads them from here, so adding or      */
/*  repricing a product needs no deploy.                                       */
/*                                                                             */
/*  Flow: /shop → POST /api/shop/checkout (Stripe Checkout, price re-read      */
/*  from Printful server-side) → checkout.session.completed in the existing    */
/*  Stripe webhook → createPrintfulOrder() → Printful prints + ships.          */
/*                                                                             */
/*  Env: PRINTFUL_API_TOKEN (required), PRINTFUL_STORE_ID (only for an         */
/*  account-level token), PRINTFUL_CONFIRM_ORDERS=false to create orders as    */
/*  drafts you confirm by hand in Printful (default: confirm → auto-fulfil).   */
/*                                                                             */
/* -------------------------------------------------------------------------- */

const PRINTFUL_API = "https://api.printful.com";

/** Countries Stripe Checkout will accept a shipping address from. */
export const MERCH_SHIP_COUNTRIES = ["US"] as const;

/**
 * Flat shipping charged at checkout. Printful's real US rate for a single
 * hoodie/tee is ~$5–9; a flat rate keeps Checkout simple (no address →
 * rate round trip). Revisit if multi-item or international orders start.
 */
export const MERCH_SHIPPING_CENTS = 799;

/** Max units of one variant per checkout. */
export const MERCH_MAX_QTY = 5;

export type ShopVariant = {
  id: number; // Printful sync_variant_id
  name: string;
  size: string | null;
  color: string | null;
  priceCents: number;
  currency: string;
  image: string | null;
  available: boolean;
};

export type ShopProduct = {
  id: number; // Printful sync_product id
  name: string;
  thumbnail: string | null;
  variants: ShopVariant[];
};

type PrintfulEnvelope<T> = {
  code: number;
  result: T;
  error?: { reason?: string; message?: string };
};

type SyncProduct = {
  id: number;
  name: string;
  thumbnail_url: string | null;
  is_ignored?: boolean;
};

type SyncVariant = {
  id: number;
  name: string;
  size?: string | null;
  color?: string | null;
  retail_price: string | null;
  currency: string;
  is_ignored?: boolean;
  availability_status?: string;
  product?: { image?: string };
  files?: { type: string; preview_url?: string | null }[];
};

/** A Printful API error. `status` < 500 (except 429) means "don't retry". */
export class PrintfulError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = "PrintfulError";
  }
  get retryable(): boolean {
    return this.status >= 500 || this.status === 429 || this.status === 0;
  }
}

export function printfulConfigured(): boolean {
  return Boolean(process.env.PRINTFUL_API_TOKEN);
}

async function printfulFetch<T>(
  path: string,
  init: RequestInit & { next?: { revalidate?: number | false; tags?: string[] } } = {},
): Promise<T> {
  const token = process.env.PRINTFUL_API_TOKEN;
  if (!token) throw new PrintfulError("PRINTFUL_API_TOKEN is not set", 0);

  const headers: Record<string, string> = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
  if (process.env.PRINTFUL_STORE_ID) {
    headers["X-PF-Store-Id"] = process.env.PRINTFUL_STORE_ID;
  }

  let res: Response;
  try {
    res = await fetch(`${PRINTFUL_API}${path}`, { ...init, headers });
  } catch (err) {
    throw new PrintfulError(`Printful unreachable: ${String(err)}`, 0);
  }
  const body = (await res.json().catch(() => null)) as PrintfulEnvelope<T> | null;
  if (!res.ok || !body) {
    const msg =
      body?.error?.message ??
      (typeof body?.result === "string" ? body.result : null) ??
      res.statusText;
    throw new PrintfulError(`Printful ${res.status}: ${msg}`, res.status);
  }
  return body.result;
}

function toCents(price: string | null): number {
  const n = Number.parseFloat(price ?? "");
  return Number.isFinite(n) ? Math.round(n * 100) : 0;
}

function toShopVariant(v: SyncVariant): ShopVariant {
  const preview = v.files?.find((f) => f.type === "preview")?.preview_url;
  const priceCents = toCents(v.retail_price);
  return {
    id: v.id,
    name: v.name,
    size: v.size ?? null,
    color: v.color ?? null,
    priceCents,
    currency: (v.currency || "USD").toLowerCase(),
    image: preview ?? v.product?.image ?? null,
    // A variant with no retail price set in Printful can't be sold.
    available:
      priceCents > 0 &&
      (!v.availability_status || v.availability_status === "active"),
  };
}

async function getProductDetail(
  id: number,
  revalidate: number | false,
): Promise<ShopProduct | null> {
  const detail = await printfulFetch<{
    sync_product: SyncProduct;
    sync_variants: SyncVariant[];
  }>(`/store/products/${id}`, {
    next: revalidate === false ? undefined : { revalidate, tags: ["printful"] },
    cache: revalidate === false ? "no-store" : undefined,
  });
  const variants = detail.sync_variants
    .filter((v) => !v.is_ignored)
    .map(toShopVariant);
  if (variants.length === 0) return null;
  return {
    id: detail.sync_product.id,
    name: detail.sync_product.name,
    thumbnail: detail.sync_product.thumbnail_url,
    variants,
  };
}

/**
 * Every sellable product in the Printful store, for /shop. Cached for
 * 10 minutes. Returns [] when Printful isn't configured or is down, so
 * the page degrades to its empty state instead of erroring.
 */
export async function getShopProducts(): Promise<ShopProduct[]> {
  if (!printfulConfigured()) return [];
  try {
    const list = await printfulFetch<SyncProduct[]>("/store/products?limit=100", {
      next: { revalidate: 600, tags: ["printful"] },
    });
    const products = await Promise.all(
      list.filter((p) => !p.is_ignored).map((p) => getProductDetail(p.id, 600)),
    );
    return products.filter(
      (p): p is ShopProduct => p !== null && p.variants.some((v) => v.available),
    );
  } catch (err) {
    console.error("[printful] catalog fetch failed:", err);
    return [];
  }
}

/**
 * Fresh (uncached) lookup of one variant for checkout. Never trust a
 * price from the client: this is what Stripe gets charged.
 */
export async function getShopVariant(
  productId: number,
  variantId: number,
): Promise<{ product: ShopProduct; variant: ShopVariant } | null> {
  const product = await getProductDetail(productId, false);
  const variant = product?.variants.find((v) => v.id === variantId);
  return product && variant ? { product, variant } : null;
}

export type PrintfulRecipient = {
  name: string;
  address1: string;
  address2?: string;
  city: string;
  state_code?: string;
  country_code: string;
  zip: string;
  email?: string;
  phone?: string;
};

/**
 * Look up an order by our external id (the Stripe PaymentIntent id).
 * Returns null on 404. Used to make the webhook idempotent: Stripe can
 * redeliver, and we must never print the same order twice.
 */
export async function getPrintfulOrder(
  externalId: string,
): Promise<{ id: number; status: string } | null> {
  try {
    return await printfulFetch<{ id: number; status: string }>(
      `/orders/@${encodeURIComponent(externalId)}`,
      { cache: "no-store" },
    );
  } catch (err) {
    if (err instanceof PrintfulError && err.status === 404) return null;
    throw err;
  }
}

/**
 * Create a Printful order. Beta default: a DRAFT that nothing ships or bills
 * until someone confirms it in the Printful dashboard. Set
 * PRINTFUL_CONFIRM_ORDERS=true to confirm automatically, which submits it for
 * fulfilment and charges the Printful account's billing method.
 */
/**
 * Beta switch. Checkout stays closed until SHOP_CHECKOUT_ENABLED=true, because
 * the live Stripe webhook only creates Printful orders on a build that has the
 * merch branch; anywhere else a paid session would charge and never ship.
 */
export function shopCheckoutOpen(): boolean {
  return process.env.SHOP_CHECKOUT_ENABLED === "true";
}

export async function createPrintfulOrder(opts: {
  externalId: string; // ≤32 chars, [A-Za-z0-9_-]
  recipient: PrintfulRecipient;
  items: { syncVariantId: number; quantity: number; retailPriceCents: number }[];
  shippingCents?: number;
  taxCents?: number;
}): Promise<{ id: number; status: string }> {
  const confirm = process.env.PRINTFUL_CONFIRM_ORDERS === "true";
  const dollars = (c: number) => (c / 100).toFixed(2);
  return printfulFetch<{ id: number; status: string }>(
    `/orders?confirm=${confirm ? "true" : "false"}`,
    {
      method: "POST",
      cache: "no-store",
      body: JSON.stringify({
        external_id: opts.externalId,
        shipping: "STANDARD",
        recipient: opts.recipient,
        items: opts.items.map((i) => ({
          sync_variant_id: i.syncVariantId,
          quantity: i.quantity,
          retail_price: dollars(i.retailPriceCents),
        })),
        retail_costs: {
          shipping: opts.shippingCents != null ? dollars(opts.shippingCents) : undefined,
          tax: opts.taxCents != null ? dollars(opts.taxCents) : undefined,
        },
      }),
    },
  );
}
