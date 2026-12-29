/**
 * Exact Amazon products, by item number (ASIN), for gear we link most.
 *
 * getAffiliateLinks() uses these instead of a search when the product name
 * matches. Keys are lower-case "manufacturer model" with punctuation removed.
 * Titles were matched on 2026-12-28. Only add an entry when the listing is
 * the single, current product: no bundles, no older version of a new model.
 */
const PRODUCTS: Record<string, string> = {
  "ibanez tube screamer ts9": "B000T4PJC6",
  "ibanez ts9 tube screamer": "B000T4PJC6",
  "ibanez ts9": "B000T4PJC6",
  "boss sd 1 super overdrive": "B0013NDBS6",
  "boss sd 1": "B0013NDBS6",
  "boss bd 2 blues driver": "B0002CZV6E",
  "boss bd 2": "B0002CZV6E",
  "boss ge 7 equalizer": "B000RW0O02",
  "boss ge 7": "B000RW0O02",
  "boss ga fc ex": "B0BCR1BWB2",
  "mxr carbon copy": "B0016ZZKJO",
  "mxr carbon copy analog delay": "B0016ZZKJO",
  "shure sm57": "B0000AQRST",
};

/** Lower-case "manufacturer model" with punctuation removed. */
export function gearKey(name: string, manufacturer = ""): string {
  const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const full = clean(name);
  const maker = clean(manufacturer);
  // Some records already carry the maker inside the name ("Shure SM57").
  return maker && !full.startsWith(`${maker} `) ? `${maker} ${full}` : full;
}

/** The item number for a product, or null when we have not matched one. */
export function amazonProductId(name: string, manufacturer = ""): string | null {
  return PRODUCTS[gearKey(name, manufacturer)] ?? null;
}
