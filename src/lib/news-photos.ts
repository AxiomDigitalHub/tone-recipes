/**
 * Maker press photos for news stories, kept apart from the story files so
 * the daily news commits never touch them.
 *
 * Every photo here is the maker's own product shot, taken from the maker's
 * own site, press page or press release (never a retailer, another
 * publication, or a photographer-credited artist shot). Each one runs with
 * an "Image credit: Brand" line, the way the big gear sites credit press
 * shots. Front matter `image_url` + `image_credit` on a story still wins.
 *
 * Most images load from the maker's own servers. A few press-kit shots that
 * can't be linked to directly are saved under public/images/news/press.
 * If one stops loading, the picture hides itself and the story reads as text.
 */
import data from "@/data/news-photos.json";

export interface NewsPhoto {
  /** Direct image URL on the maker's site or store CDN, or a local press-kit copy. */
  src: string;
  /** Brand name for the credit line, e.g. "Fender". */
  credit: string;
  /** The maker page the image was taken from. */
  page: string;
  /**
   * How the shot sits in its frame. "light": a cut-out on white, shown whole
   * on a white stage. "dark": a cut-out on black, shown whole on a black
   * stage. "cover": a full-frame photo that fills the box.
   */
  fit: "light" | "dark" | "cover";
}

const PHOTOS = data as unknown as Record<string, NewsPhoto>;

export function newsPhotoFor(slug: string): NewsPhoto | undefined {
  const p = PHOTOS[slug];
  return p && p.src && p.credit ? p : undefined;
}
