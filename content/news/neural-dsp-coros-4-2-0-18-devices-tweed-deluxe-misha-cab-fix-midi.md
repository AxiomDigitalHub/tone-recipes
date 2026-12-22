---
title: "CorOS 4.2.0 Adds 18 Free Devices to Quad Cortex, and One Cab Fix You Have to Apply Yourself"
seo_title: "CorOS 4.2.0: 18 New Devices and a Cab Fix"
date: "2026-12-22"
category: "firmware-update"
slug: "neural-dsp-coros-4-2-0-18-devices-tweed-deluxe-misha-cab-fix-midi"
excerpt: "Neural DSP released CorOS 4.2.0 on December 16 as a free update for Quad Cortex and Quad Cortex mini. It adds four amps, a BigSky Cloud-style reverb, a POG2-style octaver, an organ synth and bass effects, plus new MIDI control. If you use Misha Cab 3 (ST), it was loading the wrong impulse responses, and the update won't correct your existing presets until you reselect the mics."
source_url: "https://neuraldsp.com/quad-cortex-updates/coros-and-quad-cortex-control-4-2-0-are-now-available"
image_url: ""
author_slug: "sean-nakamura"
---

Neural DSP released **CorOS 4.2.0** on December 16. It's free for Quad Cortex and Quad Cortex mini, and none of the 18 new devices need a plugin license. The desktop app was updated alongside it and has a new name: Cortex Control is now **Quad Cortex Control**.

Start with the bug fix, because it's the one item that needs something from you.

## Check This First: Misha Cab 3 (ST)

The stereo **Misha Cab 3** device was using the wrong impulse responses, meaning the recordings that make it sound like a particular cab and mic. Neural DSP fixed it, but presets you've already saved keep the old sound so your tone doesn't change without warning.

To get the correct cab in an existing preset, open the block and **reselect a microphone in each mic slot**. Save it as a copy first. If you built your EQ around the wrong IRs, the right ones may need different cuts, and you'll want the original to compare against. If you like how the preset sounds now, leave it alone.

## The Devices Worth Loading First

**US DLX Tweed 57** is based on the Fender '57 Tweed Deluxe. Its Jump switch blends the Mic and Instrument channels, and a Mod switch gives earlier breakup with a tighter low end. Start with Jump off and find the point where hard picking breaks up. Then turn Jump on, and expect more body along with more gain. If it goes woolly on humbuckers, try Mod before you reach for an EQ. Our [guide to jumping channels](/blog/jumping-amp-channels-what-the-patch-cable-actually-does) explains what that switch is imitating.

**US Tweed Basslad Reissue** replaces four separate tweed Bassman devices with one. Normal, Normal Patch, Bright and Bright Patch are now modes, and you can switch them with Scenes. So one block can cover a warm verse and a brighter chorus without a second amp in the preset. Existing presets still work. If you're new to Scenes, here's [how they differ from Stomp Mode](/blog/quad-cortex-scenes-vs-stomp-mode).

**Cielo (ST)** is based on the Cloud mode of the Strymon BigSky, a wide, soft reverb with long decays. For worship and ambient players it's the headline of this release. Place it after your delays, and cut some low end from the reverb so held chords don't pile up under the keys. The Quad Cortex already had a take on another BigSky mode, Bloom, in [the CorOS 4.0 reverbs](/blog/coros-4-reverbs-nordic-studio-plate-blossom-ranked). That one swells in after the note, so choose between them by whether you want the wash right away.

**Harmony Reverb** adds two pitched voices to the reverb tail, each with its own level and pan. You can set them to a fixed interval or to a key and scale. For a shimmer sound, begin with one voice an octave up, kept low. In key-and-scale mode, remember to change the key for each song. A voice set to the wrong key will clash on every held chord.

**Poly Octaver Ensemble** is based on the EHX POG2, with voices at -2, -1, +1 and +2 octaves. Its Attack control lets the octaves fade in behind your picking. For a pad under a quiet section, use a little +1, a slower Attack, and a long reverb after it.

The rest of the list:

- **Corn Vixen**, based on the Cornford Hellcat, with Vintage and Modern channels
- **Rocklad 100**, based on the Rockman X100, the 1980s headphone amp with compression, chorus and echo built in
- **Drawbar Organ Synth**, polyphonic, with a rotary speaker simulation
- **Timefall**, based on the JAM Pedals WaterFall chorus and vibrato
- **Four bass devices:** a 9-band EQ, a modded Russian Big Muff, a modded CE-2 chorus and an auto wah
- **Stereo versions** of the four sidechain compressors and the Adaptive Gate

## New MIDI Control

If a computer or a MIDI controller runs your set, three additions matter.

| What you want | How to send it |
|---|---|
| Previous or next preset | CC#63, value 0 for previous, 1 for next |
| Bypass blocks, Input Gate, Output Mute or Solo | CC#65 to 68, one CC for each row of The Grid |
| Open or close the Looper X editor | CC#48, 0–63 closes, 64–127 opens |

That last one is a change in behavior. **If you already send CC#48, check your values**, because 0 to 63 now closes the editor.

The footswitch knobs can also send relative MIDI, so they can nudge a setting up or down on another device or on a Neural DSP plugin, without jumping to a new value. Neural DSP offers ready-made MIDI clips for preset and Scene changes that you can drag into a DAW.

## Before You Update

Back up first. If you have a service or a gig this week, wait until it's done. Afterwards, open the presets you use most and check three things: any Misha Cab 3 block, any CC#48 message, and the new full-screen Main Menu, where you can pin up to nine shortcuts. Pin the ones you'd need in a hurry on stage.

The last big release, [CorOS 4.1.0](/news/neural-dsp-coros-4-1-0-ships-device-presets-virtual-devices), was about saving individual blocks. This one gives you more blocks worth saving, and all 18 come with their own device presets.
