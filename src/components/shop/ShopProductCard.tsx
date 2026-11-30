"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { ShopProduct } from "@/lib/printful";

function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(cents % 100 === 0 ? 0 : 2)}`;
}

export default function ShopProductCard({
  product,
  checkoutOpen = false,
}: {
  product: ShopProduct;
  /** Beta: false shows the product with a disabled "Checkout opens soon" button. */
  checkoutOpen?: boolean;
}) {
  const colors = useMemo(
    () => [...new Set(product.variants.map((v) => v.color ?? ""))],
    [product.variants],
  );
  const firstAvailable = product.variants.find((v) => v.available);
  const [color, setColor] = useState(firstAvailable?.color ?? colors[0]);
  const forColor = product.variants.filter((v) => (v.color ?? "") === (color ?? ""));
  const [variantId, setVariantId] = useState<number | null>(
    firstAvailable?.id ?? null,
  );
  const selected =
    forColor.find((v) => v.id === variantId) ?? forColor.find((v) => v.available);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const image = selected?.image ?? product.thumbnail;
  const prices = product.variants.filter((v) => v.available).map((v) => v.priceCents);
  const minPrice = Math.min(...prices);

  async function buy() {
    if (!selected?.available) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/shop/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id, variantId: selected.id }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error ?? "Checkout failed.");
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Checkout failed.");
      setBusy(false);
    }
  }

  return (
    <article className="shop-card">
      <div className="shop-card-img">
        {image ? (
          <Image
            src={image}
            alt={selected?.name ?? product.name}
            fill
            sizes="(max-width: 700px) 100vw, 400px"
          />
        ) : null}
      </div>

      <div className="shop-card-body">
        <h2 className="shop-card-title">{product.name}</h2>
        <p className="shop-card-price">
          {selected ? formatPrice(selected.priceCents) : `From ${formatPrice(minPrice)}`}
        </p>

        {colors.length > 1 && (
          <div className="shop-opt">
            <span className="shop-opt-label">Color</span>
            <div className="shop-opt-row">
              {colors.map((c) => (
                <button
                  key={c}
                  type="button"
                  className="shop-chip"
                  aria-pressed={c === color}
                  onClick={() => {
                    setColor(c);
                    setVariantId(null);
                  }}
                >
                  {c || "Default"}
                </button>
              ))}
            </div>
          </div>
        )}

        {forColor.length > 1 && (
          <div className="shop-opt">
            <span className="shop-opt-label">Size</span>
            <div className="shop-opt-row">
              {forColor.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  className="shop-chip"
                  aria-pressed={v.id === selected?.id}
                  disabled={!v.available}
                  onClick={() => setVariantId(v.id)}
                >
                  {v.size ?? v.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          className="shop-buy"
          onClick={buy}
          disabled={!checkoutOpen || busy || !selected?.available}
        >
          {!checkoutOpen
            ? "Checkout opens soon"
            : busy
              ? "Opening checkout…"
              : selected?.available
                ? "Buy now"
                : "Sold out"}
        </button>
        {error && (
          <p className="shop-error" role="alert">
            {error}
          </p>
        )}
      </div>
    </article>
  );
}
