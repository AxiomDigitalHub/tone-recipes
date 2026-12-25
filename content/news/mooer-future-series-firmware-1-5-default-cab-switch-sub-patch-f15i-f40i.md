---
title: "Mooer Future Series V1.5.0 Adds a Cab Off Switch: When to Flip It on the F15i and F40i, and When to Leave It Alone"
seo_title: "Mooer F15i and F40i V1.5.0: Cab Off Switch, Sub Patch"
date: "2026-12-25"
category: "firmware-update"
slug: "mooer-future-series-firmware-1-5-default-cab-switch-sub-patch-f15i-f40i"
excerpt: "Mooer's V1.5.0 update lets F15i and F40i owners turn off the built-in cabinet, which matters if your NAM captures sound dull. It also adds two-state switching and expression control through the F4 wireless footswitch, plus cloud presets shared with the Future Flex. Here's which cab setting goes with which capture, and a verse/chorus setup to try first."
source_url: "https://www.mooeraudio.com/news/33.html"
image_url: ""
author_slug: "jess-kowalski"
---

Mooer posted a free update today for its Future Series desktop amps, the F15i and F40i, with some of it reaching the Future Flex. If you've loaded a NAM file (a free, community-made capture of a real amp) and it sounded like the amp was in the next room, one new switch may fix it.

## What V1.5.0 changes

- **Default Cabinet switch.** You can now turn off the amp's built-in speaker simulation. Mooer lists this for the F15i and F40i app.
- **Sub Patch.** One footswitch flips a group of effects on and off inside a single preset, with no gap in the sound. It needs Mooer's F4 wireless footswitch.
- **Expression control from the F4** for the F15i and F40i.
- **Shared cloud presets** across the F15i, F40i and [Future Flex](/news/mooer-future-flex-209-battery-modeler-stereo-speakers-nam-a2).
- **A faster amp screen** on the unit, with less lag when you turn a control.
- **Reworked factory presets,** according to the download notes.

You need two updates: the amp's firmware, through Mooer's desktop software, and the iAMP phone app. Updating the app doesn't update the amp.

## Cab on or cab off?

A guitar speaker cuts a lot of harsh top end. A modeler has to fake that speaker, and it should happen once. Skip it and you get a wasp in a can. Do it twice and everything goes dull.

Some captures include the speaker and microphone. Others are only the amp. So the right setting depends on the file:

| What you loaded | Default CAB | If you get it wrong |
|---|---|---|
| Capture of the amp only | On | Thin, fizzy, painful |
| Capture of amp, speaker and mic | Off | Muffled, boxy, buried |
| Amp-only capture plus your own speaker file (IR) | Off | Muffled, because two cabs are stacked |

The creator's description should say which kind you have. Look for "full rig," "with cab" or a microphone name like SM57. If it says "DI," "head" or "amp only," leave the cab on. No description? Flip the switch while you play one open chord. The wrong choice is rarely subtle.

One catch: in Mooer's screenshots, Default CAB sits on the app's main Setting page, next to Global Bypass and Global EQ. It isn't shown inside a preset. That suggests it applies to everything, so turning it off for one full-rig capture could leave your amp-only presets buzzing. Mooer doesn't spell this out. Check two presets before you trust it.

If it does turn out to be global, pick a side. Load only full-rig captures and leave it off, or only amp captures and leave it on. Our [IR guide](/blog/impulse-response-ir-guide) can help you choose a speaker file if you go the separate route.

## Sub Patch: build one preset for the whole song

Sub Patch gives each effect a State 1 and a State 2, either on or off. Mooer only describes switching blocks on and off. It doesn't mention changing knob settings between states, so don't plan on one switch turning your amp gain from 4 to 7.

That makes the drive block your chorus. Try this as a starting point:

| Block | State 1: verse | State 2: chorus |
|---|---|---|
| Noise gate | On | On |
| Drive | Off | On: drive low, level high |
| Amp | On, just breaking up | On, same setting |
| Delay | On, mix around 20% | Off |
| Reverb | On | On |

Set the amp first with the drive off. Then turn the drive on and raise its level until the chorus feels bigger. If it only gets fuzzier, back the drive knob down. I'd keep the amp on in both states, too. Mooer's own example screen has it switching off in State 2, which is worth checking if your sound suddenly goes thin.

The delay comes off in the chorus because repeats pile up under full chords. For a lead sound, do the opposite. The [delay settings guide](/blog/delay-pedal-settings-guide) has times and repeats for both.

## The "expression pedal" is a button

Mooer's page talks about the F4's expression pedal, but the app draws the F4 as four footswitches with no rocking treadle. The setup screen has two positions, plus **attack time** and **release**. That looks like a button that glides a control from one value to another, with those two settings deciding how fast it moves.

If that's how it works, it's good for swells and bad for wah. Try reverb mix from 15 to 40 with a slow attack, so an outro blooms when you step on it. Mooer's example sweeps a pitch effect's mix from 0 to 100; use a much smaller range for reverb. If you want to steer the sound with your foot, you still want a real treadle, and [expression vs. volume pedal](/blog/expression-pedal-vs-volume-pedal) explains the difference.

## Shared presets still need a volume check

The F15i has a pair of 2-inch speakers. The F40i has 4-inch ones. A preset built on the smaller amp probably has extra bass, because its maker was trying to hear some.

When you load a stranger's preset on an F40i, turn the amp's bass down a little before you judge it. Going the other way, don't chase the missing low end on an F15i with the bass knob. Those speakers can't give it to you, and you'll have mud as soon as you use the line outs. The same thing happens when a [headphone tone hits a real room](/blog/tone-good-in-headphones-bad-in-room).

## Before you update

1. **Back up your presets with the desktop software you have now.** Mooer says to do this before installing the new version.
2. **Write down your Default CAB setting afterward.** You'll want to know what changed if something sounds off.
3. **Plug USB straight into the computer.** Mooer says no hubs, and don't unplug or power off partway through.
4. **Pick the right model's firmware.** Mooer warns about installing the wrong package.

Update now if you use NAM files on an F15i or F40i. The cab switch alone is worth the evening. If you only play the built-in amps and don't own an F4, most of this won't touch you, and it can wait until after the holidays. Flex owners mainly get the shared presets, and Mooer's notes don't list the cab switch or the wireless expression control for that model.

Mooer's [Future Series download page](https://www.mooeraudio.com/Downloads_xq/8.html) has the desktop software and the Android app file. iPhone users get iAMP from the App Store.
