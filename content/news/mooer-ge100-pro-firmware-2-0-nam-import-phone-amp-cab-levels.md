---
title: "Mooer GE100 Pro V2.0.0 Converts NAM Files on Your Phone: It Also Rebalances the Amp and Cab Levels, So Back Up Before You Update"
date: "2026-12-24"
category: "firmware-update"
slug: "mooer-ge100-pro-firmware-2-0-nam-import-phone-amp-cab-levels"
excerpt: "Mooer's V2.0.0 firmware for the GE100 Pro moves NAM conversion into the phone app, upgrades eight delay algorithms, adds a CTRL function and gives the expression pedal a min/max range. It also rebalances amp and cab volume, which can shift presets you've already leveled. Here's what to do before you update, and where to set the new pedal range."
source_url: "https://www.mooeraudio.com/news/32.html"
image_url: ""
author_slug: "jess-kowalski"
---

Mooer has a big free update out for the GE100 Pro, the floor modeler that [launched in June at $96](/news/mooer-ge100-pro-ai-modeler-under-100). Mooer's release notes date the V2.0.0 firmware December 18 and the matching MOOER Cloud phone app December 21.

The NAM part will get the attention. If you already have presets you like, read the part about amp levels first.

## What V2.0.0 changes

- **NAM import on your phone.** NAM files are free, community-made captures of real amps. You can now open a .nam file in MOOER Cloud, convert it, preview it, adjust gain and EQ, and sync it to the pedal without a computer.
- **Better level matching for NAM files** imported through the desktop software.
- **Eight upgraded delays:** Digital, Analog, Echo, Tape, Modulated, Reverse, Digital Dynamic and Dual.
- **Upgraded modulation effects.** Pitch Shift now lives in the Mod category, and Mooer says it has less distortion and fewer phase artifacts.
- **Rebalanced amp and cab volume,** for more consistent output from one model to the next.
- **New default settings** across the effects.
- **CTRL,** a function for switching effects on and off from a footswitch while you play.
- **Expression pedal range:** set a minimum, a maximum and a direction for whatever the pedal controls.
- **A newer version of the AI preset generator** in the app.

## Your presets may come back at different volumes

If Mooer changed how loud the amps and cabs are, a preset you leveled on the old firmware may not sit where you left it. Mooer doesn't list which models moved or by how much. The delay and modulation algorithms changed too, so a preset can keep every setting and still sound a little different.

A backup protects your settings. I wouldn't count on it to bring back the old sound, because a restored preset still runs through the new firmware. So do this in order:

1. **Back up with the desktop software you already have.** Mooer specifically says to use the previous version for this, before you install anything new.
2. **Record your three most-used presets over USB.** Play the same riff through your clean, crunch and lead sounds, and don't touch the recording level. Two minutes, tops.
3. **Update.** Plug the pedal into power. On the battery model, Mooer wants more than 60% charge.
4. **Record the same riff again and compare.** Fix volume first, then decide whether the tone changed. Louder almost always sounds better, so an unmatched comparison will fool you.

Adjust the preset's overall volume before you reach for the amp's gain. Gain changes how dirty the amp is as well as how loud it is. The [preset level-matching guide](/blog/level-match-modeler-presets) uses bigger units as its examples, but the method is the same.

Got a gig this weekend? Update after it.

## NAM on your phone still means conversion

The GE100 Pro doesn't run a .nam file as-is. The app translates it into something the pedal's own processor can use. Mooer's [NAM A2 page](https://www.mooeraudio.com/news/29.html) draws the same line: the GE1000 and GS1000 run A2 Lite files directly, while the GE100 Pro converts.

That's fine at this price, but it means the converted version is the one to judge. A2 is the newer NAM format, and support for it arrived on the GE100 Pro in August with V1.3.3. Mooer's V2.0.0 notes don't say whether the phone app handles A2 files the same way the desktop software does. If one won't import, try the desktop route before you blame the file. Our [A2 explainer](/news/tone3000-nam-architecture-2-a2-open-source-modeling) covers the difference between the versions.

When a capture sounds wrong, check the cab before you touch the EQ:

- **Thin, buzzy, like a wasp in a can:** the capture is probably just the amp. Turn a cab or [impulse response](/blog/impulse-response-ir-guide) on after it.
- **Dull, like there's a blanket over it:** the capture probably already includes a speaker. Turn the pedal's cab off.

Then set gain. A capture is a snapshot of one amp at one setting, so the app's gain control won't necessarily behave like the knob on the real amp. If you need a lot more dirt, find a dirtier capture.

## The pedal range is the upgrade I'd use first

Mooer lists the minimum and maximum settings as new in V2.0.0, and they're what makes an expression pedal usable on stage. Without one, you're trying to stop your foot at exactly the right spot in the middle of a chorus.

Starting points, given as a share of each control's full travel:

| Pedal controls | Heel down | Toe down | What you get |
|---|---|---|---|
| Volume | 70% | 100% | A solo boost that can't mute you by accident |
| Delay mix | 0% | 35% | Dry verses, echo on the last line, never a wash |
| Amp gain | 30% | 60% | Verse to chorus on one preset |
| Reverb mix | 10% | 45% | A slow bloom for an intro or outro |

These are places to start, not measurements from the unit. Set the toe-down position first, at your loudest useful sound, then bring the heel up until the quiet end still works with a band.

One thing to test: Mooer says EXP mode adds the pedal's movement to the setting's current value. If the range feels off, check where that setting sits in the saved preset before you redo the min and max. If you're deciding what the pedal should do in the first place, start with [expression pedal vs. volume pedal](/blog/expression-pedal-vs-volume-pedal).

## Recheck your delays, too

Eight delays got new algorithms, so listen to any preset that leans on one. Check the mix and the number of repeats before the time setting. A small change in how repeats fade can crowd a part, and turning the mix down a notch usually fixes it. The [delay settings guide](/blog/delay-pedal-settings-guide) has numbers for slapback, dotted eighths and longer trails.

## Should you update?

New owner with nothing saved: yes, today. You get better defaults and you skip the computer for NAM files.

Playing out with presets you trust: yes, once you've backed up and have an evening to re-level. A $96 pedal getting a real feature update six months in is a good sign for anyone who bought one. I'd just rather find the volume jump at home than at soundcheck.

Downloads and full release notes are on [Mooer's GE100 Pro page](https://www.mooeraudio.com/Downloads_xq/12.html).
