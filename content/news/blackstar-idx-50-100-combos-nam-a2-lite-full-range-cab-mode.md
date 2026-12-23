---
title: "Blackstar's ID:X Combos Now Load NAM Captures, and the Amp Changes How Its Speaker Behaves When They Do"
seo_title: "Blackstar ID:X 50 and 100 Combos Get Free NAM A2-Lite"
date: "2026-12-23"
category: "firmware-update"
slug: "blackstar-idx-50-100-combos-nam-a2-lite-full-range-cab-mode"
excerpt: "A free firmware update lets the Blackstar ID:X 50 and ID:X 100 combos load NAM A2-Lite captures from TONE3000. Pick one and the amp switches itself into Full Range Cab Mode, which Blackstar says is there so the capture plays back accurately through the built-in speaker. Here's how that changes the way you set the amp, and the pre FX question to answer before you rebuild a high-gain patch."
source_url: "https://www.audiotechnology.com/by-brand/blackstar/blackstar-combos-add-nam"
image_url: ""
author_slug: "jess-kowalski"
---

Blackstar has a free firmware update out for the ID:X 50 and ID:X 100 that lets both combos load Neural Amp Modeler (NAM) A2-Lite captures, [AudioTechnology reported on December 23](https://www.audiotechnology.com/by-brand/blackstar/blackstar-combos-add-nam). A capture is a digital snapshot of one real amp at one set of knob positions. You get them from TONE3000, the big free community library, through Architect, Blackstar's desktop editor.

[The ID:X Floor boards got the same thing in November](/news/blackstar-idx-floor-nam-a2-lite-tone3000-pre-fx-disabled). The combos have a problem the floorboards don't, though: a guitar speaker is bolted to the front.

## Why the speaker matters

Lots of captures include the whole rig: amp, speaker cab and microphone. Play one through a normal guitar combo and you hear a mic'd cab coming out of a second cab. It gets dark and honky, and people blame the capture.

Blackstar's fix is automatic. [Its ID:X page](https://blackstaramps.com/idx/) says that selecting a NAM model engages **Full Range Cab Mode**, which is meant to make the capture play back accurately through the built-in speaker. Blackstar doesn't say what the mode does to the signal. It's still a single 12-inch Anthem speaker in a combo box, so expect closer to the capture, not studio monitors.

It's the same trap you hit running a Helix or HX Stomp into a combo, where you have to deal with it by hand. We walk through that in [Disable the Cab IR for Your FRFR](/blog/disable-cab-ir-for-voiced-frfr-preset-rebuild).

## Setting it up

1. **Back up your patches in Architect first.** Firmware updates and unsaved sounds don't mix.
2. **Set your level again.** The [owner's manual](https://blackstaramps.com/wp-content/uploads/2025/07/261401M-VA-1-IDX-100-and-50-Owners-Manual-ENGLISH.pdf) says Master and the 1W/10W/full power switch are global, so neither is saved with a patch. If a capture comes in louder than your stock patch, fix it with the patch's Volume. Otherwise you'll be grabbing Master between songs.
3. **Start with Volume low and Master up.** On this amp, Volume is what drives the power amp simulation. A capture of a cranked amp already has that breakup baked in. Blackstar doesn't say whether the power amp section stays active under a capture, so turn Volume up and listen: if it gets dirtier as well as louder, keep it down.
4. **Leave the EQ flat until you've heard it at playing volume.** Everything sounds thin when it's quiet. If it's still thin when it's loud, try [these five fixes](/blog/fix-thin-modeler-tone).

## Check your pre FX before you trust a high-gain patch

On the ID:X Floor, loading a capture switches off the pre FX block, the slot in front of the amp where your boost or overdrive lives. The combos have a pre FX slot too, and the announcement doesn't say whether it survives.

It takes ten seconds to find out. Load a crunchy capture and hit the PRE FX button. If nothing changes, your boost is gone, and you have two good options:

- Put a real drive pedal between the guitar and the input.
- Pick a capture that was made with a boost already in front of the amp. TONE3000 uploaders often say so in the title or description.

Don't put the drive in the effects loop. The manual puts the loop after pre FX, ahead of the power amp controls, so a pedal there isn't pushing the front of the amp. It's distorting what already came out of it.

## What Blackstar hasn't said

- **How many captures fit.** The Floor boards hold 24. I haven't found a number for the combos, so don't assume it carries over.
- **Which capture types load.** The Floor launched with Amp + Cab captures only. Blackstar just says "compatible" here.
- **What happens at the direct outputs.** CabRig, Blackstar's speaker simulation, normally feeds the line out, USB and the ID:X 100's XLR. A capture with a cab in it doesn't need a second one. If your direct sound turns muffled with a capture loaded, look at CabRig first.

If you already own one, take the update. The six stock voices are still there. If you're shopping, NAM alone isn't the reason to buy, because [plenty of gear under $500](/blog/best-modeler-under-500) loads captures now. The better reason is that this one has a speaker, and Blackstar thought about what a capture does when it hits it.
