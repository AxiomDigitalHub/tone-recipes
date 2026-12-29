/**
 * Affiliate-link assembly.
 *
 * Tags are read from environment variables so the actual program IDs
 * never live in code. When a tag is unset, we fall back to an
 * unattributed link so the UX still works (and existing posts don't
 * 404) — we just don't get paid for that click.
 *
 * Amazon Associates is the only programme we belong to, so Amazon is the
 * only retailer the site links to. Don't add buttons for stores that pay
 * nothing (Sweetwater and Reverb were removed 2026-12-29 for that reason).
 *
 * Tags bake into SSG pages at BUILD time, so they must be present in the
 * image build (Dockerfile ARG + build-image.yml build-arg from the GitHub
 * repo variable), not just runtime env:
 *   AMAZON_ASSOCIATES_TAG="fktracking-20"   <- this site's own tracking
 *     ID, under the axiomdigital-20 store, so sales here are counted apart
 *     from Diagram Wiring's. The old "faderandknob-20" account is closed
 *     and earns nothing. (Doc examples become config, so keep this exact.)
 *
 * Then rebuild + deploy.
 */

import { amazonProductId } from "@/lib/gear/amazon-products";

export interface AffiliateLinks {
  amazon: string;
}

const AMAZON_TAG = process.env.AMAZON_ASSOCIATES_TAG ?? "";

/**
 * Build the buy link for a given product. Manufacturer is
 * prepended when present so "Tube Screamer" alone doesn't collide
 * with knockoffs. Amazon goes straight to the product when we have
 * matched one (lib/gear/amazon-products.ts), and to a search otherwise.
 */
export function getAffiliateLinks(
  productName: string,
  manufacturer?: string,
): AffiliateLinks {
  const query = encodeURIComponent(
    `${manufacturer || ""} ${productName}`.trim(),
  );

  const productId = amazonProductId(productName, manufacturer);
  const tag = AMAZON_TAG;
  const amazon = productId
    ? `https://www.amazon.com/dp/${productId}${tag ? `?tag=${tag}` : ""}`
    : `https://www.amazon.com/s?k=${query}${tag ? `&tag=${tag}` : ""}`;

  return { amazon };
}

/** True when the affiliate tag is configured. */
export function hasAffiliateProgram(): boolean {
  return AMAZON_TAG.length > 0;
}
