"use client";

import { useState } from "react";

/**
 * A maker's press photo for a news story. The image loads from the maker's
 * own site, so if it ever stops loading the whole picture (credit line
 * included) hides and the story reads as text.
 */
export default function NewsPhotoImg({
  src,
  alt,
  credit,
  fit,
  size,
  radius,
}: {
  src: string;
  alt: string;
  credit: string;
  fit: "light" | "dark" | "cover";
  size: "lead" | "card" | "row" | "article";
  radius: string;
}) {
  const [broken, setBroken] = useState(false);
  if (broken) return null;
  return (
    <figure className={`fk-newspic is-${size} is-photo`}>
      <div className={`fk-newspic-stage is-${fit} ${radius}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading={size === "row" ? "lazy" : "eager"}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setBroken(true)}
        />
      </div>
      {(size === "lead" || size === "article") && <figcaption className="fk-caption">Image credit: {credit}</figcaption>}
    </figure>
  );
}
