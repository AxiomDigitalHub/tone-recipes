---
title: "Darkglass Anagram 1.21 Firmware: Every Guitar Essentials Block Goes Free, Plus a Soldano, a Fortin Meshuggah and a Diezel"
seo_title: "Darkglass Anagram 1.21 Adds Guitar Amps Free"
date: "2026-12-18"
category: "firmware-update"
slug: "darkglass-anagram-firmware-1-21-guitar-essentials-free-10-new-blocks"
excerpt: "Darkglass posted Anagram firmware 1.21.1 on December 17. It's free, and it gives every Anagram the 15 blocks that used to be exclusive to the $1,300 Guitar Essentials Edition. On top of those come 10 new guitar blocks, built on a Soldano SLO-100, a Fortin Meshuggah, a Diezel VH4, an Orange Rockerverb, a Tone King Imperial MKII, an official ENGL Fireball 100, a DS-1, an OD-1 and a Darkglass fuzz. So a standard Anagram no longer has to lean on NAM captures for its guitar amps, and that changes how you budget a preset."
source_url: "https://www.darkglass.com/en-gb/products/anagram"
image_url: ""
author_slug: "sean-nakamura"
---

Darkglass posted firmware 1.21.1 for the Anagram on December 17 (the build file on the product page carries that date). Guitar World wrote it up on December 18. It is a free update. The changelog describes it in two parts.

1. **Every Guitar Essentials block, on every Anagram.** That's 15 blocks: Victory Amps The Deputy, Leonardo Deluxe, Leonardo Twin, Admiral Supreme Drive, HiWoltt 103, Admiral JJM800, Magner Delicacy Blue and Red, Patchless C-III Emerald and Crimson, Pheobe SISO, Infante Triode Current, Valve Crier 808, Kentauri and Indigo Carrier.
2. **Ten new guitar blocks.** Guitar World identifies them like this:
   - **Seattle SEA-100**, based on the Soldano SLO-100
   - **Fortress Kolossus**, based on the Fortin Meshuggah
   - **Kingpin Royal MKII Lead** and **Rhythm**, the two channels of the Tone King Imperial MKII
   - **Fruity RV100**, based on the Orange Rockerverb 100 MKIII
   - **Panzer V44**, based on the Diezel VH4
   - **ENGL Fireball 100**, an officially licensed model
   - **Distant Source-1** (Boss DS-1), **Overdensity-1** (Boss OD-1) and **Fuzzodon**, Darkglass's own fuzz

The changelog also lists effect-block filters by instrument and subcategory, plus bug fixes.

There's one discrepancy. Guitar World says the update also adds four delays: Reverse, Ping Pong, Tape and Reverse Ping Pong. Darkglass's own changelog doesn't list them. Until it does, I'd treat those four as Marketplace items, not part of 1.21.1.

## Why This Is a Bigger Deal Than the Model Count

When we covered the [Guitar Essentials Edition in June](/news/darkglass-anagram-guitar-essentials-edition), it was a Sweetwater-exclusive build at $1,299.99. Its whole reason to exist was the guitar content. I said then that the Anagram's future as a guitar unit depended on whether Darkglass kept shipping guitar models after launch. This answers that question. The guitar content is no longer a separate product: it's in the base firmware, and the base unit is now listed at $1,199.99 in Guitar World's piece. Darkglass's UK page shows the unit at £953 and sold out, so check US stock before you plan around it.

If you paid the Essentials premium in the summer, you got the blocks six months early. Everyone else now gets them for nothing. On value, the gap between the two editions is gone.

## What Changes at the Preset Level

The settings question is the interesting part. Darkglass lists the Anagram's NAM ceiling as **5 NAM A2 Full or 9 A2 Lite** captures, with up to **12 blocks in series or 24 across parallel paths**. Before this update, a guitarist on a standard Anagram had almost no native guitar amps, so most rigs ran on NAM captures from TONE3000. That meant every amp spent part of the NAM budget.

Now you have a choice for each amp slot, and a few habits follow from it.

- **Use native blocks for the amps the list now covers, and save NAM for the ones it doesn't.** A Soldano, Diezel, Rockerverb, Fireball and Fortin now exist as native blocks. If your high-gain preset was spending a NAM slot on a Soldano capture, try the SEA-100 in that slot and keep the NAM slots for the oddball amp or boutique pedal no factory list will ever include. Darkglass doesn't publish per-block DSP costs, so measure it yourself. Build the same preset both ways and watch how many blocks the unit still lets you add.
- **Level-match before you judge.** Native blocks and NAM captures almost never come in at the same output level. A capture that sounds "better" is often just 2 dB louder. Use the method in our [preset level-matching guide](/blog/level-match-modeler-presets) before deciding which one stays.
- **The drive blocks map to settings we've already published.** The Distant Source-1 is a DS-1, so the knob positions in our [Boss DS-1 settings guide](/blog/boss-ds1-settings-guide) should get you close. The names Kentauri and Valve Crier 808 point to a Klon and a TS808. Our [Klon settings guide](/blog/klon-centaur-settings-guide) and [TS-and-Klon stacking guide](/blog/stacking-ts-and-klon-into-marshall) both carry over: low gain and volume up, used as a push into the amp block rather than as the main distortion. (Darkglass doesn't name the circuits behind those Essentials blocks, so those two are my read of the names.)
- **Fortress Kolossus is the djent block.** The Fortin Meshuggah is a tight, mid-forward amp built to be driven by a boost. The usual chain applies: an 808-style drive in front with gain near zero and level high, then a tight low cut before the amp. Our [Misha Mansoor / Periphery tone breakdown](/blog/misha-mansoor-periphery-djent-tone) walks through that front end, and it moves straight to the Kolossus with the Valve Crier 808 doing the boosting.

## Where It Sits Now

In June I said the Anagram was a trade between a thin onboard amp list and the whole NAM ecosystem. With roughly two dozen guitar amp and drive blocks native, the onboard list isn't thin anymore. It's still smaller than a Helix's, but it now covers the high-gain basics. The NAM side remains the reason to buy it: it runs open `.nam` files directly, including [NAM A2](/news/tone3000-nam-architecture-2-a2-open-source-modeling). A Quad Cortex can't do that. Line 6 has promised official NAM support for Helix but [hasn't given a date, and it is warning owners off the hacked firmware](/news/line6-warns-against-hacked-hx-nam-a2-firmware) in the meantime.

My recommendation hasn't changed. Don't sell a working Helix to chase this. But if you already own an Anagram for bass, or you're a NAM-library person shopping for dedicated hardware, install 1.21.1 tonight and rebuild your heaviest preset with native blocks where you can. Then see how much NAM budget you get back.
