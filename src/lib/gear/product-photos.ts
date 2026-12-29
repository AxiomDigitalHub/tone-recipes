import { gearKey } from "@/lib/gear/amazon-products";

/**
 * Real product photos for the gear cards.
 *
 * Every photo is openly licensed, from Wikimedia Commons. Amazon's rules bar
 * copying its product images, and retailer photos need permission, so don't
 * add either here. Only add a photo of the exact product, whose uploader
 * clearly took it or had the right to share it. `credit` is shown on the card
 * because these licenses require it.
 *
 * Keys match gearKey() in amazon-products.ts.
 */
export interface ProductPhoto {
  src: string;
  /** Photographer. */
  by: string;
  license: string;
  licenseUrl: string;
  /** The page the photo came from. */
  sourceUrl: string;
}

const TS9: ProductPhoto = {
  src: "/images/products/ibanez-ts9.webp",
  by: "Mataresephotos",
  license: "CC BY 3.0 US",
  licenseUrl: "https://creativecommons.org/licenses/by/3.0/us/",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Ibanez_ts9_tube_screamer.jpg",
};

const PHOTOS: Record<string, ProductPhoto> = {
  "ibanez tube screamer ts9": TS9,
  "ibanez ts9 tube screamer": TS9,
  "ibanez ts9": TS9,
  "shure sm57": {
    src: "/images/products/shure-sm57.webp",
    by: "Anil Öztas",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Shure_SM57_--_2023_--_0021.jpg",
  },
  "mxr carbon copy": {
    src: "/images/products/mxr-carbon-copy.webp",
    by: "Roadside Guitars",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:MXR_M-166_Carbon_Copy_Analog_Delay.jpg",
  },
  "fender 65 deluxe reverb reissue": {
    src: "/images/products/fender-deluxe-reverb.webp",
    by: "Diego, English Wikipedia",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:DlxReverbFront.jpg",
  },
};

/** The photo for a product, or null when we have no licensed one. */
export function productPhoto(name: string, manufacturer = ""): ProductPhoto | null {
  return PHOTOS[gearKey(name, manufacturer)] ?? null;
}
