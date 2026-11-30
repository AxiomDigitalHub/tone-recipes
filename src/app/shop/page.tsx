import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getShopProducts, shopCheckoutOpen } from "@/lib/printful";
import ShopProductCard from "@/components/shop/ShopProductCard";
import OrderedBanner from "@/components/shop/OrderedBanner";

// Catalog comes from Printful (cached 10 min in src/lib/printful.ts).
export const revalidate = 600;

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Fader & Knob hoodies and tees, printed to order and shipped from Printful.",
  alternates: { canonical: "/shop" },
  // Beta: keep it out of search until the shop opens.
  robots: { index: false, follow: false },
};

export default async function ShopPage() {
  const products = await getShopProducts();
  const checkoutOpen = shopCheckoutOpen();

  return (
    <div className="container">
      <section className="shop-page">
        <div className="recipe-crumbs">
          <Link href="/">Home</Link>
          <span className="sep">/</span>
          <span style={{ color: "var(--ink)" }}>Shop</span>
        </div>

        <header className="archive-page-head browse-page-head">
          <h1 className="archive-title">Shop</h1>
          <p className="shop-lede">
            Hoodies and tees with the Fader &amp; Knob script. Printed to order,
            so give it about a week to ship.
          </p>
        </header>

        <Suspense fallback={null}>
          <OrderedBanner />
        </Suspense>

        {products.length === 0 ? (
          <p className="shop-empty">
            The shop isn&apos;t open yet. Check back soon.
          </p>
        ) : (
          <div className="shop-grid">
            {products.map((p) => (
              <ShopProductCard key={p.id} product={p} checkoutOpen={checkoutOpen} />
            ))}
          </div>
        )}

        <p className="shop-fineprint">
          US shipping only for now. Checkout is handled by Stripe. Questions
          about an order? Reply to your confirmation email.
        </p>
      </section>
    </div>
  );
}
