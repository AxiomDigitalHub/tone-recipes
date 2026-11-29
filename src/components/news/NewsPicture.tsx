import Thumb from "@/components/gear/Thumb";
import { drawPattern } from "@/lib/gear/thumbs";
import { GUITARS, guitarSrc } from "@/lib/gear/guitars";
import type { NewsArt } from "@/lib/news-art";
import NewsPhotoImg from "@/components/news/NewsPhotoImg";

/**
 * The picture for a news story, or nothing. See src/lib/news-art.ts for
 * the rules. `size` picks the lead (wide), row (small square) or article
 * form.
 */
export default function NewsPicture({
  art,
  size,
  alt = "",
}: {
  art: NewsArt;
  size: "lead" | "card" | "row" | "article";
  /** Only the article photo needs words; rows and the lead sit beside their headline. */
  alt?: string;
}) {
  if (art.kind === "none") return null;
  const ratio = size === "row" ? "4 / 3" : size === "article" ? "16 / 9" : "16 / 10";
  const radius = size === "row" ? "r-md" : "r-lg";

  if (art.kind === "photo") {
    return <NewsPhotoImg src={art.src} alt={alt} credit={art.credit} fit={art.fit} size={size} radius={radius} />;
  }
  if (art.kind === "guitar") {
    const { bg } = drawPattern("plain", "g", art.spec.color);
    return (
      <div className={`fk-newspic is-${size}`}>
        <div className={`fk-thumb ${radius}`} style={{ background: bg, aspectRatio: ratio }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={guitarSrc(art.guitar)} alt={GUITARS[art.guitar]} className="fk-newspic-guitar" loading="lazy" />
        </div>
      </div>
    );
  }
  return (
    <div className={`fk-newspic is-${size}`}>
      <Thumb spec={art.spec} gearHeight={size === "row" ? 84 : size === "card" ? 130 : 230} ratio={ratio} radius={radius} />
    </div>
  );
}
