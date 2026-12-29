# Helix and Katana libraries

Two reference libraries, at `/helix` and `/katana`. Each has a user guide by task, a list of what the models are based on, a page for each classic model or amp type, sourced tips, and a tutorial roundup.

## How they relate to the platform pages

| Page | The reader wants | Search it aims at |
|---|---|---|
| `/platforms/helix`, `/platforms/katana` | Settings for a song | "helix presets," "katana settings for [song]" |
| `/helix`, `/katana` | To know how the unit works | "helix manual," "what is [model] based on," "katana master volume" |

Each links to the other. Keep song settings on the platform pages and how-it-works copy in the library.

Blog posts stay where they are, and the library links to them. The nearest overlap is `/helix/models` with `helix-amp-model-cheat-sheet` and `helix-cab-models-decoded`. The list is the full lookup, and the posts are the shorter, opinionated picks. If Search Console shows them trading places for the same searches, choose one.

## Where things live

| What | File in `src/lib/library/` |
|---|---|
| User guides | `helix-guide.ts`, `katana-guide.ts` |
| Classic models and amp types | `helix-classics.ts`, `katana-amps.ts` |
| Every Helix model | `helix-models.json`, grouped in `helix-models.ts` |
| Katana effects | `katana-effects.ts` |
| Tips | `helix-tips.ts`, `katana-tips.ts` |
| Tutorials | `tutorials.ts` |
| Source links | `sources.ts` |
| Knob tables, worked out from our recipes | `recipe-settings.ts` |

Page layouts are in `src/components/library/`, and the route files only pick the data. Copy fields take `[text](url)` and `**bold**`, and nothing else.

## Add or change a page

1. Add an entry to the right data file. The route, menu, sitemap, and structured data follow.
2. Add its source to `sources.ts`. Open the source yourself first.
3. For a classic model, set `match` to the block names our recipes use. That fills in the knob table and the song list. A knob needs five recipes before it shows.
4. Change `LIBRARY_UPDATED` in `index.ts`.
5. Do the ten-pass edit, then run `npx vitest run tests/library.test.ts tests/internal-links.test.ts`.

When Line 6 ships new firmware, compare `helix-models.json` with the list at line6.com/helix-models and the owner's manual.

## Rules for the copy

- Every fact has a source that someone opened. Write it in our own words.
- Boss says the Katana amp types are original designs. Don't name a real amp behind one unless Boss does.
- Boss says Master sets how hard the power amp is pushed. It doesn't say to turn it all the way up, so don't write that it does.
- Buttons in the Helix guide are for Helix Floor and LT. `/helix/guide/hx-stomp` has the HX Stomp equivalents.

## What's next

- Classic pages for more models: Tweed Blues (Fender Bassman), PV Panama (Peavey 5150), Cali Texas (Mesa Lone Star), Vermin Dist (RAT), and the plate and shimmer reverbs.
- A guide page for HX Edit, and one for Command Center.
- The original Katana's effects list, which differs from the MkII and Gen 3.
- Helix Stadium, which has its own models and manual.
