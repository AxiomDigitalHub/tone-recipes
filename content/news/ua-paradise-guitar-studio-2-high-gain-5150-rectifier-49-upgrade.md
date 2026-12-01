---
title: "Paradise Guitar Studio 2: UA Adds Three High-Gain Amps, Smart Search and a $49 Upgrade"
seo_title: "UA Paradise Guitar Studio 2 Adds 3 High-Gain Amps"
date: "2026-12-01"
category: "new-gear"
slug: "ua-paradise-guitar-studio-2-high-gain-5150-rectifier-49-upgrade"
excerpt: "Universal Audio released Paradise Guitar Studio 2 on November 30, one year after the original. It adds three high-gain amps (Beast '83, ANTI 1992 and Knuckles '92), an Alchemy '74 preamp, five new effects and a preset search that takes artist or tone descriptions. It lists at $199, with $149 introductory pricing and a $49 upgrade for v1 owners. Here's what's confirmed, what isn't, and how to set up the new amps in a DAW."
source_url: "https://sonicstate.com/news/2026/12/01/ua-announces-paradise-guitar-studio-2"
image_url: ""
author_slug: "dev-okonkwo"
---

Universal Audio released Paradise Guitar Studio 2 on November 30, almost exactly a year after the first version came out. The original was built around vintage and modified tube amps, and the biggest complaint about it was that it stopped well short of metal. Version 2 goes after that gap directly with three high-gain amps.

It's a native plugin, so you don't need an Apollo or any other UA hardware to run it.

## What's Confirmed

- **Amps:** 15 in total, up from 11. The new ones are **Beast '83**, **ANTI 1992** and **Knuckles '92**, plus an **Alchemy '74 Preamp** that UA pitches as "the definitive jam band amp tone"
- **Cabs and mics:** 50+ curated speaker cab and studio mic pairings
- **Effects:** five new studio and stompbox effects, including a **Shimmer Reverb** and a **Reverse Delay**. UA puts the total at 30+
- **Smart Search:** a preset search where you describe an artist or a tone and it returns matching presets
- **Price:** $199 list. UA's press release quotes $149 introductory pricing during its holiday sale
- **Upgrade:** existing Paradise Guitar Studio owners can upgrade for **$49**
- **Hardware:** none required. It's sold on its own and also included in the UAD Spark subscription

### What the New Amps Are Chasing

UA doesn't name the real amps behind its models, so these descriptions come from Guitar World's launch coverage, not from UA:

| Paradise model | What it's chasing |
|---|---|
| Beast '83 | Marshall JCM-style crunch, the boosted Iron Maiden and Slayer thrash sound |
| ANTI 1992 | Peavey 5150, with wider EQ and gain range and a built-in noise gate |
| Knuckles '92 | Mesa/Boogie Dual Rectifier |

Two of those names will be familiar if you follow UA's pedals. ANTI 1992 and Knuckles '92 are both existing UAFX amp pedals, so the plugin versions are most likely related to that modeling work, though UA hasn't said how closely.

## What UA Hasn't Said

From the launch material I could find:

- Plugin formats (AU, VST3, AAX) and whether there's a standalone app
- Whether you can load your own IRs
- Any NAM or capture support. Nothing suggests there is, and the cab section reads as a fixed curated list
- The other three of the five new effects
- When the $149 price ends. Guitar World described a one-day Cyber Monday discount, and one retailer card on its page showed a different sale price, so check the price at checkout instead of trusting a headline number
- What the Alchemy '74 is based on

## Should v1 Owners Pay $49?

If you only play clean and edge-of-breakup parts, probably not yet. Shimmer and reverse delay are nice to have, but you likely already own a reverb plugin that does shimmer.

If you've been switching to a second plugin every time a song needs real gain, it's a different question. Three high-gain amps in the same chain as your cleans means one preset can go from verse to wall-of-Rectifier without leaving the plugin. For $49 that's a reasonable price to stop juggling two rigs in one session.

## The Settings Layer: Dialing High-Gain Amps in a DAW

High-gain amp sims are where in-the-box recordings fall apart most often. It's usually not the model. It's the setup around it. These apply to all three new amps and to any plugin with similar models.

**1. Check your input level first.** Plugin amps respond to how hot your signal is coming in, just like a real amp responds to pickup output. If your interface gain is set so a hard strum peaks near the top of the meter, the amp sees much more drive than the knob suggests. Aim for peaks somewhere around −12 to −6 dBFS on the interface, then set the amp's gain. If the gain knob feels too sensitive, lower the input before blaming the model. Our [latency and monitoring guide](/blog/guitar-recording-latency-budget-buffer-size-monitoring) covers the rest of the interface setup.

**2. Use less amp gain and a boost in front.** The 5150 and Rectifier tones on records are tighter than most people expect. The usual approach is a Tube Screamer–style drive with its own gain near zero and level up, which tightens the low end going into the amp. The reasoning is in [Tube Screamer before a high-gain amp](/blog/tube-screamer-before-high-gain-amp).

**3. Know which knobs do what on each amp family.**

- **ANTI 1992 (5150 family):** The 5150 has a lot of gain on tap, and the lead channel rarely needs more than about half. The low-end response sits in the Resonance and Low controls more than in Bass. Full starting points are in the [Peavey 5150 settings guide](/blog/peavey-5150-settings-guide).
- **Knuckles '92 (Rectifier family):** Rectifiers get muddy fast. Keep Bass lower than feels natural and use Presence to cut through. Speaker choice matters a lot on this amp; [Mesa Rectifier V30 alternatives](/blog/mesa-rectifier-v30-replacement) explains why the V30 is the default.
- **Beast '83 (JCM family):** This is the least saturated of the three, and it's the one that wants a boost the most. The [JCM800 settings guide](/blog/jcm800-settings-guide) is a good place to start.

**4. Put the gate where it can do its job.** Guitar World reports the ANTI 1992 has a noise gate built in. If you add another gate before the amp, set it lightly. Two gates stacked with heavy settings will clip note tails. [Noise gate placement in a modeler preset](/blog/noise-gate-placement-modeler-preset) covers where each one should go.

**5. Check the tone on more than headphones.** High-gain tones that sound huge in closed-back headphones often turn fizzy on speakers, because headphones exaggerate certain upper frequencies. If it sounds harsh, try a different cab or mic before turning down the treble. [Tone good in headphones, bad in the room](/blog/tone-good-in-headphones-bad-in-room) explains how to tell what's actually wrong.

### Matching F&K Recipes

If you want to compare a Paradise preset against a known target, these recipes cover the sounds Guitar World associates with the new amps:

- Beast '83 territory: [Slayer's Raining Blood rhythm tone](/recipe/slayer-raining-blood-rhythm) and [Dave Murray's Aces High gallop](/recipe/murray-aces-high-gallop)
- Knuckles '92 territory: [Brad Delson's Papercut rhythm](/recipe/delson-papercut-rhythm) and [Godsmack's Awake riff](/recipe/rombola-awake-riff), both built on a Dual Rectifier

Recipes are written for hardware modelers, so treat their amp settings as a direction, not exact numbers to copy into a different model.

### The New Shimmer and Reverse Delay

We don't know these specific effects' parameters yet. If you're using them for ambient parts, the same rules apply as with any shimmer: keep the mix lower than you think and roll off the low end of the reverb so the octave-up doesn't mask the guitar. [Shimmer reverb without a BigSky](/blog/shimmer-reverb-without-bigsky) and [reverse reverb swells](/blog/reverse-reverb-guitar-swells-and-textures) cover the basics.

## Where It Sits

This is the fourth amp-modeling plugin from a big company in the last few months. Line 6 put out [Helix Stadium Native Intro](/news/line6-helix-stadium-native-intro-free-plugin) for free, Kemper shipped [Profiler Native](/news/kemper-profiler-native-plugin-249-euro-au-vst3-clap-no-aax), and Fractal released [ICONS: Class-A](/news/fractal-icons-class-a-plugin-27-amps-ac30-149-holiday-sale). Paradise is the one built most around a curated studio sound instead of deep editing. With version 2, it no longer stops short of metal.
