# Fader & Knob redesign: build brief for Claude Code

Updated November 29, 2026. This version adds Pricing, Artist, the lower half of Recipe, The experiment and the Account area.

## Goal

Restyle faderandknob.com as a sister site to diagramwiring.com. Same family, not a copy.
Build it on a test environment first. Do not change production until Daniel approves the switch.

## Ground rules for the build

1. Work on the branch that deploys to redesign.faderandknob.com. Never commit to `main`. `main` deploys to faderandknob.com.
2. The Vercel project is `tone-recipes` (Next.js, Node 24). Every push to `redesign` gets a Vercel preview URL. That preview is the test environment. Previews are already behind Vercel login.
3. Keep all data, routes, URLs, redirects, feeds, sitemap and structured data as they are. This is a reskin plus three structural changes (listed under "Structure changes").
4. Build page by page in the order under "Build order". After each page, share the preview URL and wait for a yes.
5. Do not merge to `main`. The switch is a separate step Daniel will ask for.

## What is in this package

- `reference/*.html`: static renders of every designed page. Open them in a browser. They are the visual source of truth. Guitar images show a red stand-in shape here (see "Guitars").
- `generator/gear.py`: draws every pedal, amp, cab, mic and dial as SVG. Port this to React components (one `<Gear kind= vals= />` and one `<Dial value= />`). Keep the geometry and colours exactly.
- `generator/build.py`: the page markup, tokens, thumbnail patterns and framings. Read it for exact sizes and spacing.
- `generator/logo.py`: the existing Fader & Knob logo paths. Use the logo already in the repo.
- `tokens.json`: colour, type, spacing and radius tokens, light and dark.

## Design system

Shared with Diagram Wiring:
- Fonts: Geist (400, 500, 600) and Geist Mono. Remove Fraunces and Oswald.
- White pages, `wash` tiles, one dark `inverse` band at the top of the home page, hairlines.
- Squircle corners. Pill buttons, chips and search field. Primary button is ink.
- Sentence case headings. No eyebrow labels, no tag pills, no all caps, no italics, no em dashes.
- Mono only for real data: knob values, counts, dates, prices.

Fader & Knob's own:
- Accent is amber `#E4A235`. Use it for the active nav underline, step numerals, dial arcs and one accent button per screen. Text on amber is ink. Amber text links use `#7A5200`. Never use copper.
- Logo stays as is.
- Signature element: the tone recipe card with knobs drawn as dials.

Dark mode: tokens are in `tokens.json`. Light is the default. Dark was not drawn, so build light first and show Daniel dark before shipping it.

## Pages

| Page | Reference | Notes |
| --- | --- | --- |
| Home | `Main.html` | Hero recipe card uses real recipe data. Popular tones use the real album covers already on the site. |
| Recipe | `Recipe.html` | Album cover sits by the title. Guitar card with the guitar tilted 10 degrees, neck off the right edge. Signal chain has no cables and no guitar. Amp dials break into two rows after Master. |
| Recipe, Pedalboard platform | `RecipePedalboard.html` | Real gear names, buy rows, shopping list. See "Affiliate". |
| Browse | `Browse.html` | Filter rail (Era, Platform, Genre), search, sort, album cover cards. |
| Learn | `Learn.html` | Replaces the blog index. Topic tiles, starter paths, platform hubs, every guide, new this week. |
| Guide | `Article.html` | Replaces the blog post template. |
| News | `News.html` | Lead story, compact rows, firmware box. See "News images". |
| Pricing | `Pricing.html` | Three plan cards, compare table, Set Packs, questions. Keep the Stripe links, plan IDs and toggle logic. Pull monthly prices from the current page. |
| Artist | `Artist.html` | Signature sound card with dials, tones, eras with guitar drawings, related guides, similar players. Needs two new optional fields per artist: signature sound and eras. Skip those sections when empty. |
| Recipe, lower half | `RecipeLower.html` | What we checked, the mic, sources, rating and comments, guides, more like this. Sits under the existing `Recipe.html` top half. |
| The experiment | `Experiment.html` | A case study. See "Experiment page". |
| Account area | `AccountMap.html`, `AccountHome.html`, `AccountFirst.html`, `AccountTones.html`, `AccountRig.html`, `AccountRequests.html`, `AccountAccount.html` | Replaces `/dashboard`. See "Account area". Read `AccountMap.html` first. |

## Structure changes

1. "Blog" becomes "Learn" in the nav. Keep every `/blog/...` URL working. If the path changes, add 301 redirects.
2. "Platforms" leaves the top nav and becomes the "Learn your platform" section of Learn. Keep `/platforms` working.
3. Open question for Daniel: song tone posts in the blog ("Blessed Be Your Name on the Helix") may move under Tones. Do not move them until he decides.

## Fixes found on the redesign preview

- Recipe page: Harmonic Flanger is drawn and labelled as a delay. It should use the modulation pedal.
- Recipe page: block notes still contain em dashes and "DEFAULT-OFF." in caps.
- Recipe page: a card sits alone on a row before the wide amp card. Fill the row.
- Recipe page: show the floating download button only after the top download button scrolls out of view.
- Artist page: "Field notes" shows guides that are not about the artist. Only show related guides.
- Recipe page: "Field notes on this tone" has the same problem.
- Sources: show the article title, not just the domain.
- Dashboard upgrade card says "Tone Pass is $7/mo". Pricing says Pass is $49 a year. Use one name and one price.
- Signed out, `/dashboard` shows an empty shell, some sub pages redirect to login and some hang on "Loading". Send every signed-out visit to one sign-in page.

## Account area

Customers only. Admin moves to its own address and is not in this menu.

Five tabs replace the eight menu items:
- Home: recent tones with "Download again", "New for you", a meter for this month's downloads and PDFs, request status, saved tones.
- My tones: one list with filters (Saved, Downloaded, Shared by you). "My recipes" moves here as "Shared by you".
- My rig: platform, guitars, pedals and amps. The primary platform moves here from Settings.
- Requests: the request form, the player's requests with status, and the public queue with votes. Replaces `/request` plus `/dashboard/my-tones`. Keep `/request` working as a redirect or the same page.
- Account: plan and usage, profile, Set Packs, email choices, billing for paid plans.

First visit (`AccountFirst.html`): one screen with platform, guitar and a song search. It replaces the three step checklist.

New features these screens assume. Confirm each with Daniel before building:
- A per-user download history.
- The monthly usage meter (the quota counter exists; this only shows it).
- A "your file is out of date" alert when a downloaded recipe is corrected.
- Votes on other players' requests.
- Per-type email choices.
- Downloading a tone again does not use up a download. This is a proposed rule.
- The free request limit is shown as 2 a month. Use the real limit.

## Experiment page

It is a case study on building the site with AI. Order: headline and four facts, the verdict card with a dial, the five stage signal chain, who does what and costs, the audit chart, results (player use first), what is still broken, six lessons, the log, ways to help, email signup.

Data rules:
- Every number comes from the same generated data the page uses today. Nothing is typed in.
- `[N]` and `[AI cost]` are placeholders. Player use numbers come from the admin growth data.
- The audit chart in the reference is a sketch. Draw it from the audit history as today.
- The log shows newest first, six entries, then "Show older". Each entry needs a type and a short summary. Count entries by type from the data.
- Log types are a fixed set of five: Correction, New feature, Improvement, Quality check, Behind the scenes. Add a required `type` field to `ExperimentLogEntry` in `src/data/experiment-log.ts`. Every new entry gets exactly one type when it is written.
- `experiment-log-tags.json` in this folder has a proposed type for each of the 40 existing entries. Apply it only after Daniel has checked it. Do not change any entry's facts.
- "26 public corrections" on the page is a different count from the 17 log entries typed Correction. Keep both, and label each clearly.
- The bar strip counts log entries per month from the data.
- "What is still broken" and the platform meters must come from live audit data, not fixed text. The meters have three levels: full, half, empty.
- The six lessons and the verdict lists are editorial. Keep them in one content file Daniel can edit.

## Gear drawings

- Set: volume pedal, compressor, overdrive, boost, fuzz, chorus, delay (two colourways), reverb, EQ, combo amp, amp head, preamp, cab, ribbon mic.
- These are original designs. Do not add maker logos or copy a real pedal's look.
- Knob angle is `-135 + value / 10 * 270` degrees. Sliders and the delay readout also take values.
- On recipe pages, drive every knob from the recipe's stored settings.
- Dial positions for Hz, dB and time values in the reference are estimates. Map each parameter's real min and max from the data.

## Guitars

The 13 guitar drawings come from Diagram Wiring (its Guitars asset group, SVG, 400 by 316, neck to the right). Copy them into this repo. Use them whole. The drawings have a short neck, which is why the recipe card tilt is only 10 degrees.

## Thumbnail system (Learn, Guide, News)

Each thumbnail = drawing + framing + pattern + colour. All are in `build.py` (`PAL`, `pat`, `FRAME`, `thumb`).
- Pattern by topic: drive and compression = waveform, delay and reverb = ripples, amps = tolex, cabs and mics = cloth, signal chain = path. Others use dots, stripes or plain.
- Drawing = the post's main gear.
- Framing and colour: pick by a stable hash of the post slug so they never change between builds and neighbours differ.
- Store the choice in front matter so it can be overridden by hand.

## News images

Three tiers, in this order:
1. Maker's press photo with a credit line, taken only from the maker's own site or press release. Never from another publication.
2. No image. The row is text only.
3. Our drawings, only for firmware, tips and industry items.
Guitar stories may use the matching guitar style drawing. Build the image field as optional so mixed rows look tidy.

## Affiliate (Pedalboard view)

- Disclosure text sits above the first link and again on the shopping list.
- Every affiliate link gets `rel="sponsored nofollow"`.
- Prices and product photos come live from the retailer feed. Never hard-code a price.
- "I own this" ties to the existing rig feature. Owned pieces drop off the shopping list.
- Gear built into the amp (cab, reverb) is not listed for sale.
- Out-of-production gear links to a current stand-in.
- Placeholders Daniel must fill: `[RETAILER]`, `[KLONE PICK]`, `[VOLUME PEDAL PICK]`, `[EQ PEDAL PICK]`. The real amp's knob mapping needs his check.

## Known gaps

- Platform logos: slots only. Use each maker's official logo file under its usage rules, or leave the name as text.
- Platform hub topics on Learn are placeholders. Only 4 platform guides exist today.
- The Platform filter on Browse shows 271 for every option. Suggest replacing it with "has a downloadable preset".
- Starter path groupings on Learn are a first guess.
- Pages not designed yet: gear, compare, community, tone chat, about, how it works, login and signup, admin. Apply the tokens and components, then show Daniel.

## Build order

1. Tokens, fonts, header, footer, buttons, chips, cards. Ship behind the branch only.
2. `Gear` and `Dial` components, with a `/dev/gear` page that shows the whole set.
3. Recipe page, then the Pedalboard view.
4. Home.
5. Browse.
6. Learn, then Guide.
7. News.
8. Pricing, then Artist, then the lower half of Recipe.
9. The experiment.
10. Account area: Home and First visit, then My tones, My rig, Requests, Account.
11. Remaining pages with the shared components.
12. Dark mode.

## Before asking for the switch

- Every existing URL returns the same content or a 301.
- Lighthouse accessibility is no lower than production. Text contrast is 4.5:1 or better.
- Pages work at 390px wide.
- Feed, sitemap, `llms.txt` and structured data are unchanged.
- Daniel has seen every page on the preview URL.
