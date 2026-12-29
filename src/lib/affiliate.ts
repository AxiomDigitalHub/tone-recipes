/**
 * Affiliate-link assembly.
 *
 * Tags are read from environment variables so the actual program IDs
 * never live in code. When a tag is unset, we fall back to an
 * unattributed link so the UX still works (and existing posts don't
 * 404) — we just don't get paid for that click.
 *
 * Programs supported today:
 *   - Sweetwater  (best for new boutique/amp gear, US-centric)
 *   - Reverb      (best for used + vintage; international)
 *   - Amazon Associates (broad, mediocre commission, fastest approval)
 *
 * Tags bake into SSG pages at BUILD time, so they must be present in the
 * image build (Dockerfile ARG + build-image.yml build-arg from the GitHub
 * repo variable), not just runtime env:
 *   AMAZON_ASSOCIATES_TAG="fktracking-20"   <- this site's own tracking
 *     ID, under the axiomdigital-20 store, so sales here are counted apart
 *     from Diagram Wiring's. The old "faderandknob-20" account is closed
 *     and earns nothing. (Doc examples become config, so keep this exact.)
 *   SWEETWATER_AFFILIATE_ID="<impact id>"
 *   REVERB_AFFILIATE_ID="<impact id>"
 *
 * Then rebuild + deploy. No code change required to start earning.
 *
 * Note on Sweetwater / Reverb: both programs run through Impact /
 * Avantlink with click-tracking redirects rather than URL tag params,
 * so even with an ID set, the destination URL is the plain search URL.
 * The tag lives on the redirect layer (configured in the network
 * dashboard, not in this file).
 */

import { amazonProductId } from "@/lib/gear/amazon-products";

export interface AffiliateLinks {
  sweetwater?: string;
  reverb?: string;
  amazon?: string;
  pluginBoutique?: string;
}

const AFFILIATE_TAGS = {
  amazon: process.env.AMAZON_ASSOCIATES_TAG ?? "",
  sweetwater: process.env.SWEETWATER_AFFILIATE_ID ?? "",
  reverb: process.env.REVERB_AFFILIATE_ID ?? "",
};

/**
 * Build the three retailer URLs for a given product. Manufacturer is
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

  const sweetwater = `https://www.sweetwater.com/store/search.php?s=${query}`;
  const reverb = `https://reverb.com/marketplace?query=${query}`;
  const productId = amazonProductId(productName, manufacturer);
  const tag = AFFILIATE_TAGS.amazon;
  const amazon = productId
    ? `https://www.amazon.com/dp/${productId}${tag ? `?tag=${tag}` : ""}`
    : `https://www.amazon.com/s?k=${query}${tag ? `&tag=${tag}` : ""}`;

  return { sweetwater, reverb, amazon };
}

/**
 * True until we join Sweetwater's program. While it pays nothing, Amazon
 * leads every buy row; setting SWEETWATER_AFFILIATE_ID restores the old order.
 */
export const AMAZON_LEADS = AFFILIATE_TAGS.sweetwater.length === 0;

/** True when at least one affiliate program has a tag configured. */
export function hasAffiliateProgram(): boolean {
  return Object.values(AFFILIATE_TAGS).some((tag) => tag.length > 0);
}
