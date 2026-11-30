"use client";

import { useSearchParams } from "next/navigation";

/** Thank-you note after Stripe redirects back with ?ordered=1. Client-side so /shop stays statically cached. */
export default function OrderedBanner() {
  const params = useSearchParams();
  if (params.get("ordered") !== "1") return null;
  return (
    <div className="shop-ordered" role="status">
      <strong>Order received.</strong> A confirmation email is on its way,
      and your order usually ships within a week.
    </div>
  );
}
