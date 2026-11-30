---
title: "Death By Audio's Mini Fuzz War Shrinks the Flagship to a Quarter of the Size at $145 — Same Circuit, Same Three Knobs, and the Real Question Is What It Does to Your Modeler's Input"
seo_title: "Death By Audio Mini Fuzz War: Same Circuit, $145"
date: "2026-11-30"
category: "new-gear"
slug: "death-by-audio-mini-fuzz-war-quarter-size-145"
excerpt: "Death By Audio's Mini Fuzz War is out at $145: the Fuzz War circuit in a 76 × 58 mm box, Volume/Fuzz/Tone, 9V at 1 mA, true bypass, plus a 300-unit Combat Green run on Reverb. It costs less than the full-size pedal and takes up roughly a quarter of the board space. Here's what's actually changed (almost nothing), where to put it in front of a Helix or HX Stomp, and why the input block and gate matter more than which amp you pick."
source_url: "https://deathbyaudio.com/products/mini-fuzz-war"
image_url: ""
author_slug: "jess-kowalski"
---

Death By Audio put out the **Mini Fuzz War** at the end of last week. It's **$145** direct from DBA and at the usual US dealers, and the standard version is shipping now. There's also a **Combat Green** edition limited to **300 units**, sold only through Reverb. Nobody has published its price yet.

Here's what you get, per DBA and the launch coverage at [No Treble](https://www.notreble.com/buzz/2026/11/28/death-by-audio-mini-fuzz-war/) and [Delicious Audio](https://delicious-audio.com/death-by-audio-mini-fuzz-war/):

- **The same Fuzz War circuit** as the full-size pedal. DBA's pitch is "zero sacrifices," and none of the coverage mentions a circuit change
- **Three controls:** Fuzz, Tone, and a small Volume knob on the top edge. No switches
- **76 × 58 × 56 mm**, 196 g. That's about a quarter of the original's footprint
- **9V DC**, center-negative, at **1 mA**
- **True bypass**, full-size jacks, lifetime warranty, built in Queens

Normally this is where I'd complain about boutique pricing. I can't this time. The full-size Fuzz War has lived around $180–$210 at retail for years. This one costs less, uses less board space, and has the same circuit. Mini versions usually cost the same and drop a feature, so this is the rare case where the small one is just the better deal.

## The Knobs Mean Something Different Here Than on Most Fuzzes

On most fuzzes, the gain knob takes you from a little fuzzy to very fuzzy. DBA describes the Fuzz War's **Fuzz** control as sweeping from low-gain drive through overdrive and distortion before you get to full fuzz. If that's accurate, the bottom third of the knob is the most useful territory on the pedal, and most people skip it.

The **Tone** control is the other one to learn. DBA calls it a multi-curve filter that goes from bass rumble to scooped treble. At the bottom of the knob, retailers have described it as a fixed, parked-wah sound. In practice, Tone sets your EQ and also changes the character of the fuzz. Don't leave it at noon and fix things later in the amp block.

I haven't played the Mini. I'm working from the published spec and the full-size pedal's reputation, so treat the settings below as starting points.

## Where It Goes in a Helix or HX Stomp Rig

Put it **before the modeler, on the floor, first in line.** Ignore anyone who says you can run fuzz in the loop or after the input. Fuzz responds to whatever is feeding it, and the thing it most wants to see is your guitar pickups.

Then set up the modeler's input properly. This is where most fuzz-into-modeler rigs go wrong:

**1. Input impedance.** On Helix and HX hardware, the input block's impedance setting can follow the first block in the chain (Auto) or be fixed. With an external fuzz in front, the Helix never sees your pickups, only the fuzz's output stage. Fix it at **1MΩ** and leave it there, so the setting doesn't change underneath you when you rearrange blocks. [Modeler input impedance: what to set it to](/blog/modeler-input-impedance-setting-what-to-set-it-to) explains the full logic. If you run a buffer or a buffered tuner anywhere upstream, read [fuzz and buffers](/blog/impedance-buffers-fuzz) before you blame the pedal for sounding thin.

**2. The input gate.** Turn the gate on the input block **off**, or set its threshold very low. A high-gain fuzz feeding a gate that sits before everything else chokes your decays and gives you that choppy, chewed-off sound on sustained chords. If you need a gate, put it after the amp block, where it's reacting to the level the amp actually produces. [Noise gate placement in a modeler preset](/blog/noise-gate-placement-modeler-preset) covers why.

**3. Amp block: go clean and loud.** The fuzz is doing the distortion work, so the amp's job is to take it. Use a clean, high-headroom model with the Drive around 3 and the Master high. A Fender-style clean or a Hiwatt-style platform works well. Stacking a high-gain amp on top of a high-gain fuzz just turns into mud. [Big Muff vs. Hiwatt](/blog/big-muff-vs-hiwatt-comfortably-numb) is a good example of the fuzz-into-clean-platform approach done right.

**4. Watch your input level.** At high Fuzz settings with the Volume up, this pedal can hit the modeler's A/D harder than any guitar does. If the input meter or the first block looks hot, turn the Mini's Volume down and make up the level at the output block. The small top-edge Volume knob makes this easy to forget, so check it every time you move the board.

## If You Don't Want the Pedal: Helix Blocks to Try

There's no Fuzz War model in the Helix, and I won't pretend one of the built-in blocks is the same circuit. If you want to audition this type of high-gain silicon fuzz before spending $145, here's where I'd start:

- **Triangle Fuzz** (Big Muff family): the closest match for the thick, saturated end of the Fuzz knob. Pull the Tone back to reproduce the Mini's bass-heavy side
- **Industrial Fuzz** (Z.Vex Fuzz Factory): closest to the unstable, filtered sounds the Fuzz War's Tone knob produces near the bottom of its range
- **Ram's Head**: the more polite option, for the drive-to-distortion range at the lower part of the Fuzz knob

Put a **Parametric EQ** block after any of them and pull a wide notch around 500–800 Hz to get the scooped-treble end of the Tone knob. All three behave differently from a real fuzz with your guitar's volume knob. That's a common gap between fuzz pedals and fuzz blocks, and it's worth spending $145 to close if fuzz is a big part of your sound. [Overdrive vs. distortion vs. fuzz](/blog/overdrive-vs-distortion-vs-fuzz) and [germanium vs. silicon fuzz](/blog/germanium-vs-silicon-fuzz) cover the background, and the [Big Muff settings guide](/blog/big-muff-settings-guide) is the closest companion piece for knob positions.

## Who It's For

**Buy it if:** you've wanted a Fuzz War but couldn't fit it on your board, you run a small HX Stomp board and have room for one analog pedal in front, or you play shoegaze or noise and want a fuzz that goes from drive to destruction with one knob. [The shoegaze wall-of-sound recipe](/blog/shoegaze-wall-of-sound-recipe) and [Jack White's lo-fi garage tone](/blog/jack-white-lo-fi-garage-tone) both have places for it.

**Skip it if:** you need presets, footswitchable gain levels, or anything you can recall without bending down. It's three knobs and a switch, and there's no MIDI, no second channel, and no way to save a setting. If that's a dealbreaker, the Helix blocks above are free and switchable.

It's the same pedal for less money and a quarter of the space. In a market where small versions usually cost the same and lose a feature, that's a good deal.
