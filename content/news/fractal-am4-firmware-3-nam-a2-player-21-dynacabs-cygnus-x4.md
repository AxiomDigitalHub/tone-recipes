---
title: "Fractal AM4 Firmware 3.0 Adds a NAM A2 Player — and It Drops to Lite the Moment You Add an Amp Block"
date: "2026-12-14"
category: "firmware-update"
slug: "fractal-am4-firmware-3-nam-a2-player-21-dynacabs-cygnus-x4"
excerpt: "Fractal released AM4 firmware 3.0 on December 10. It brings the AM4 in line with Axe-Fx III firmware 34.00: Cygnus X-4 amp modeling, a NAM Player block for NAM A2 captures with TONE3000 built into AM4-Edit, remastered drives, 21 new DynaCabs and a Pitch block. The NAM block decides Full or Lite processing on its own, and that rule should shape how you build presets."
source_url: "https://forum.fractalaudio.com/threads/am4-firmware-v3-00-release.224052/"
image_url: ""
author_slug: "viktor-kessler"
---

Fractal posted AM4 firmware 3.0 on the Fractal forum on December 10. The release notes open by saying the AM4 now matches Axe-Fx III firmware 34.00. When the AM4 got [V2.00 in March](/news/fractal-am4-v2-firmware-now-shipping), it caught up to 32.02. This time it jumps past the 33 release that put [NAM into the Axe-Fx III](/news/fractal-axe-fx-iii-firmware-33-nam-a2-player-tone3000-axe-edit) and lands at the current version.

You need two files: the firmware and DynaCabs V1.11. The order matters. Install AM4-Edit 1.01.01 first, then flash the firmware with Fractal-Bot. The unit will show a DynaCabs error after it reboots. Press EXIT, then send the new DynaCabs. Fractal recommends backing up the unit in Fractal-Bot's Receive mode before you start, and you should. Release notes like these get a backup from me every time.

## The NAM Player block, and the rule that decides its CPU

The new block plays NAM A2 captures only. Older NAM architectures aren't supported. You get two NAM Player blocks per preset, storage for 128 captures in a new bank, and a scratchpad for auditioning. AM4-Edit now has a Manage NAM window, and TONE3000 is built into the editor under the Tools menu. Sign in, browse, and captures install straight to the unit. Fractal also includes an optional free bank of captures from Amalgam Audio.

The rule you need to know is the processing mode. NAM A2 comes in Full and Lite versions, and the AM4 picks one automatically:

| Preset contents | NAM processing |
|---|---|
| One NAM Player, no Amp block | Full |
| NAM Player + Amp block | Lite |
| Two NAM Players, no Amp block | One Full, one Lite |
| Two NAM Players + Amp block | Both Lite |

Remove the Amp block and the NAM block goes back to Full, unless you set Processing Mode to LITE yourself in Expert Edit.

Here's what that means for your presets. If you want to run a captured drive pedal into a modeled amp, that capture runs in Lite. If the capture is your amp, delete the Amp block so the capture gets Full. Don't leave an Amp block sitting bypassed out of habit. The notes word the rule as an Amp block being "in a preset," and they don't say whether a bypassed one still forces Lite. Assume it does until Fractal says otherwise, or until you've checked the block's Processing Mode with the amp bypassed. If your patch has two NAM blocks, an amp capture plus a drive capture, put the one you care most about in the Full slot.

## The tone stack is flat at noon, on purpose

Each NAM block gets 12 modeled passive tone stacks, Bright and Bright Cap controls, an Active EQ type, and a switchable 8- or 5-band graphic EQ. Fractal changed one thing about these stacks. At noon they're flat, without the midrange dip a real passive stack has, because the capture already includes that dip.

So don't EQ the capture the way you'd EQ the real amp. If you set the bass, mids and treble to the positions you'd use on the real amp, you'll stack a second scoop on top of the one already in the capture. Start everything at noon and adjust from there. Fractal's own guidance on placement: use **PRE** for Fender-style captures (Deluxe, Twin) and **POST** for Marshall-family and high-gain captures (Plexi, Friedman, Recto, 5150). For the high-gain captures I play, POST is where I'd start too. Cutting after the clipping stage leaves the palm-mute attack alone.

## Your old presets will sound different

This section matters if you play live. The notes say plainly that existing presets may sound different. Here's what changed:

- **Cygnus X-4 amp modeling.** Fractal reworked preamp, power amp and triode modeling and voltage sag, and added a new output transformer model with core saturation ("transformer grind"). Cathode-follower amps get a tighter response.
- **Hi Cut Freq is gone** from the Amp block's Expert Edit. If a preset used it to tame fizz, that filtering is gone now. Put an EQ or Filter block after the amp to get it back.
- **Drives are remastered** with "virtual analog" modeling, and Fractal added composite diode types (e.g. FET+BAT41). Some models have new defaults, but **your existing presets keep their old values**. To hear the new defaults, reset the Drive block: right-click it in AM4-Edit, or use HOME > Tools > Reset on the unit. There's also a new High/Normal oversampling setting in the Drive block's Expert Edit.
- **The Amp block's Out Boost now goes to +10 dB** instead of +4. Your existing settings stay where they were.

The workflow is the same one I use after every amp-modeling revision. Back up, update, then run your set's presets at gig volume and [level-match them](/blog/level-match-modeler-presets) before you save anything. Don't run *Tools > Utilities > Update All Presets* until you're sure you won't roll back, because Fractal says it can't be undone. One harmless quirk: you may hear a short gap when switching to a preset saved on older firmware. Saving it again on 3.0 gets rid of it.

## 21 DynaCabs, and new amp-to-cab pairings

The new DynaCabs include three 1960B variants (Creamback, T1221 Pre-Rola, T75), Uber T75 and V30 4x12s, a 2x12 DSL K100, a 1x12 Suhr ACE50 and a 4x10 1965B G10L. Selecting an amp type now loads a matching cab automatically. Plexi 50W and 100W load the 4x12 1960B T1221 Pre-Rola, Brit 800 loads the 4x12 1960B T75, and Suhr Badger loads the 1x12 Suhr ACE50. That only happens when you pick a new amp type. The firmware update won't touch the cabs in your existing presets. If you want the new pairings in an old preset, select the amp type again.

For my tones, the Uber V30 4x12 is the one I'll audition first. A modeled Uber that loads a V30 cab is the high-gain pairing most players would choose themselves.

## Also in 3.0

- A new Pitch block that matches the Axe-Fx III v33 Pitch block, including Virtual Capo 2.0 (one per preset)
- Ladder Filter and Touch-Ladder types in the Filter block (Moog-style. It will self-oscillate near max Resonance, so be careful with it)
- Improved Vibe phaser types, an improved tuner, Bank +1/−1 remote commands and a USB 1/2 record level setting
- Better CPU performance overall, and no more "LOADING CABS" screen at startup
- A fix for the occasional silent outputs after power-up

If you were waiting for the AM4 to get NAM, it's here. It is a Lite NAM whenever there's an Amp block in the preset, so build your presets with that in mind.

## Dig deeper on Fader & Knob

- [Fractal tone recipes](/platforms/fractal), which you should re-check against 3.0 before a gig
- [Axe-Fx III firmware 33 and the NAM Player block](/news/fractal-axe-fx-iii-firmware-33-nam-a2-player-tone3000-axe-edit)
- [What NAM A2 is and why it matters](/news/tone3000-nam-architecture-2-a2-open-source-modeling)
- [Captures vs. models: when to use which](/blog/quad-cortex-captures-vs-models)
