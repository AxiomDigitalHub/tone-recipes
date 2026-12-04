---
title: "Voodoo Lab's Amp Selector PRO Puts Four Transformer-Isolated Outputs Under MIDI Control — $479 for the Box That Makes Modeler-Plus-Amp Rigs Behave"
seo_title: "Voodoo Lab Amp Selector PRO: 4 Isolated Outputs, MIDI"
date: "2026-12-04"
category: "new-gear"
slug: "voodoo-lab-amp-selector-pro-four-isolated-outputs-midi-presets-479"
excerpt: "Voodoo Lab announced the Amp Selector PRO ($479.99) and Amp Selector ABY ($299.99) on December 2. The PRO has four transformer-isolated outputs, each with its own level, ground lift and phase invert, plus MIDI-recallable presets and a thru jack for a tuner, DI or reamp feed. Here's what that solves in a Helix or Quad Cortex rig that runs into a real amp and an FRFR at the same time, and what Voodoo Lab still hasn't published."
source_url: "https://voodoolab.com/product/amp-selector-pro/"
image_url: ""
author_slug: "sean-nakamura"
---

Voodoo Lab announced two switchers on December 2: the **Amp Selector PRO** and the **Amp Selector ABY**. [Premier Guitar ran the release](https://www.premierguitar.com/news/voodoo-lab-introduces-amp-selector-aby-and-amp-selector-pro-switchers), and both are listed as in stock on Voodoo Lab's site.

Neither is a tone pedal. Both of them fix problems that show up as soon as a modeler and a real amp share a stage. That's a lot of the people reading this site.

## The Specs

**Amp Selector PRO, $479.99** ([product page](https://voodoolab.com/product/amp-selector-pro/))

- **Four transformer-isolated outputs** using custom nickel-core transformers, plus a 1/4" **thru** output that Voodoo Lab pitches for a tuner, a DI or a DAW reamp feed
- Each output has its own **level control**, **ground lift** and **phase invert**
- **User presets that you store and recall over MIDI.** Turning on one amp, two or all four is a single program change
- Switching uses Voodoo Lab's JFET/zero-crossing "Quiet Switching". The input buffer is built around a TI LME49720 op-amp
- 11" × 3.75" × 1.38", 1.3 lb. Runs from an isolated 9V DC supply. Five-year warranty

**Amp Selector ABY, $299.99** ([product page](https://voodoolab.com/product/amp-selector-aby/))

- **Two transformer-isolated outputs**, each with level and ground lift, a phase invert, and the same thru output
- **Three modes:** A/B/Y (classic switch and blend), Direct Access (each output on and off independently), and Exclusive (one press flips from one amp to the other)
- No MIDI. 6" × 3.75" × 1.38", 0.7 lb

**What Voodoo Lab hasn't published:** the number of PRO presets, which MIDI channel and CC options it supports, footswitch layout, current draw, and input impedance. If you're planning to sync it to a Helix or a Morningstar, wait for the manual before you design the rig around it. One more thing: the ABY's product page images are dated earlier than the PRO's, so the ABY may have been around in some form before this announcement. The PRO is the new part here.

## The Problem This Actually Solves

The most common hybrid rig we get emails about looks like this. A Helix or Quad Cortex does the effects. One output runs to a real amp's front end or effects return. Another output feeds an FRFR or front-of-house. Sometimes there's a second amp for wet/dry/wet. That rig needs three things, and the PRO puts all three on one box:

**1. Ground isolation on every leg.** As soon as a modeler's outputs touch two amps on different circuits, you'll get hum. A ground-lift switch alone sometimes fixes it. A transformer breaks the loop properly. We covered the difference in [ground lift vs. transformer isolation for wet/dry/wet hum](/blog/ground-lift-vs-transformer-isolation-wet-dry-wet-hum). The PRO uses transformers on all four outputs. Most budget splitters isolate one or two of their outputs and leave the rest directly coupled. That's the main thing you're paying for. See [the budget three-output splitter roundup](/blog/wet-dry-wet-budget-three-isolated-output-splitter) for how much cheaper options compromise.

**2. Phase invert per output.** If two amps or an amp plus a modeled path are out of polarity, the blend loses low end and sounds thin and hollow. That's the issue in [phase cancellation in dual-amp modeler presets](/blog/phase-cancellation-dual-amp-modeler-presets). Inside a Helix you can fix it with a block's polarity setting. Once the signal goes out to physical amps, you need a switch on the hardware. The PRO has one on each output, so you can correct the amp that's backwards without re-patching.

**3. Recall with the preset.** This is the part a passive ABY box can't do. With a MIDI-controlled PRO, "clean verse on the Deluxe only, chorus on both amps, solo adds the third" happens automatically when you change presets. You don't need a tap-dance on a separate box.

## How I'd Set It Up With a Helix

This is a rig plan, not a test. We don't have a unit and Voodoo Lab hasn't released the MIDI implementation yet. But the routing logic is the same no matter which switcher you use.

- **Put the PRO after the modeler, not before it.** If the PRO goes first and splits your dry guitar to four places, each amp sees a buffered and transformer-coupled signal before any effects. That's fine for a pure amp rig but pointless if the Helix is processing everything. Feed it from a Helix output (or from the 1/4" outs set to Instrument level if it's going into amp inputs) so every leg gets the processed signal.
- **Send a program change from the Helix preset.** Use a Command Center *Instant* command on each preset to send a PC to the PRO's channel, so your amp selection changes with the patch. If you want the switch on a snapshot instead, check whether your controller can fire MIDI on scene or snapshot changes before you rely on it.
- **Use the thru jack for a clean DI.** Patching the thru output to an interface gives you a dry or Helix-processed track for later re-amping. That's the workflow in [hybrid reamping: real amp plus amp sim from one DI](/blog/hybrid-reamp-real-amp-plus-amp-sim-blend-one-di). It also gives you a constant tuner feed that doesn't depend on which outputs are on.
- **Level-match before you trust the blend.** Each output has its own level knob, so set them with a meter or by ear at gig volume. An amp that's 3 dB louder always sounds "better" in an A/B, and that will skew every decision after it.
- **If you run the 4-cable method,** keep the Helix-to-amp-input and amp-send-to-Helix cables direct. The PRO belongs only on the Helix output that feeds the amp's effects return (and on any extra FRFR or DI leg), not inside the preamp loop. See [where to put the noise gate in a 4-cable rig](/blog/where-to-put-noise-gate-4-cable-method) for the signal path.

## Should You Buy the PRO or the ABY?

If your rig is a modeler plus **one** real amp, or two amps you blend all the time, the **ABY at $299.99** covers it. Two isolated outputs, phase invert, and Exclusive mode for straight A/B switching are enough. Use the Helix for the switching logic instead of the box.

The **PRO** makes sense when there are three or more destinations, such as a stereo pair plus FRFR, or wet/dry/wet plus a recording feed, or when amp selection has to follow presets. At $479.99 it's not cheap, but it does the job of three DIs and a MIDI switcher in one box.

Check out [wet/dry/wet with a modeler and a real amp](/blog/wet-dry-wet-hybrid-modeler-and-real-amp) for the full rig breakdown. If you're still choosing between an amp and an FRFR, [FRFR vs. guitar cab for modelers](/blog/frfr-vs-guitar-cab-for-modelers) is the place to start.
