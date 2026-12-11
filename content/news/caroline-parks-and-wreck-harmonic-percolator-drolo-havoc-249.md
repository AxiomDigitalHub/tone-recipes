---
title: "Caroline's Parks & Wreck Rebuilds the Harmonic Percolator for $249 — and Puts a Drolo Sample-Rate Crusher on Its Own Footswitch"
seo_title: "Caroline Parks & Wreck: Harmonic Percolator Fuzz, $249"
date: "2026-12-11"
category: "new-gear"
slug: "caroline-parks-and-wreck-harmonic-percolator-drolo-havoc-249"
excerpt: "Caroline Guitar Company's Parks & Wreck is out at $249. It's the company's first new circuit in years: a reworked Harmonic Percolator with a transformer pickup simulator on the input and a clipping-symmetry knob, plus a parallel sample-rate reducer from David Rolo of Drolo Effects on a second footswitch. Here's what the input transformer means for buffers and modelers, where it goes in a Helix or HX Stomp rig, and how to rough out the sound with stock blocks."
source_url: "https://www.guitarpedalx.com/news/gpx-blog/caroline-guitar-cos-parks--wreck-evolves-the-harmonic-percolator-fuzz-and-further-adds-parallel-havoc-sample-rate-reduction-courtesy-of-david-rolo"
image_url: ""
author_slug: "jess-kowalski"
---

Caroline Guitar Company just released the **Parks & Wreck**, and it's the first brand-new Caroline circuit in several years. It's **$249**, and dealers including [Chuck Levin's](https://chucklevins.com/collections/guitar-pedals-effects/products/caroline-guitar-company-parks-and-wreck-harmonic-percolator-fuzz-pedal) and [Perfect Circuit](https://www.perfectcircuit.com/caroline-parks-wreck.html) list it as in stock. It comes in a Black Edition. There was also a limited Schoolbus Orange run, and [Guitar Pedal X](https://www.guitarpedalx.com/news/gpx-blog/caroline-guitar-cos-parks--wreck-evolves-the-harmonic-percolator-fuzz-and-further-adds-parallel-havoc-sample-rate-reduction-courtesy-of-david-rolo) reports that it sold out right away.

The base circuit is the **Harmonic Percolator**, the 1970s Interfax HP-1. It pairs a germanium and a silicon transistor and is best known as the grimy, splattery fuzz on Steve Albini's records. The original gives you two knobs and very little control. Caroline's version has four, plus a second effect on its own switch.

Here's the layout, from the launch coverage and dealer listings:

**Percolator side (left footswitch)**
- **Volume**
- **Harm**: gain/feed
- **Tone**: Guitar Pedal X calls it a tilt EQ, and dealers describe a dual-filter tone stage
- **Altitude**: clipping symmetry

**Havoc side (right footswitch)**
- A **sample-rate reduction** circuit designed by David Rolo of Drolo Effects
- **Havoc Mix** and **Havoc Tune**
- Guitar Pedal X describes it as **parallel**, meaning the crushed signal blends in alongside the fuzz instead of replacing it

**Also:** a **transformer-based pickup simulator** at the input, a low-impedance output, and true bypass.

I haven't played one yet. Everything below is based on the published spec, how the Percolator circuit behaves, and the existing [Russo Music review](https://www.russomusic.com/blogs/reviews/caroline-guitar-company-parks-and-wreck-distortion-review), so treat the settings as starting points.

## The Input Transformer Is the Feature That Matters for Your Rig

The sample-rate crusher is the fun part, but the input stage is the part that changes how you can use the pedal.

Vintage-style fuzzes like the Fuzz Face and the original Percolator react to what's in front of them. Feed one from a buffer, a buffered tuner, or a wireless receiver, and it usually goes thin, fizzy, and gated-sounding, because the circuit was designed to see a passive guitar pickup. That's why the usual rule is "fuzz first, before anything buffered." [Fuzz and buffers](/blog/impedance-buffers-fuzz) explains why.

Caroline's pitch for the transformer is that the Percolator circuit sees a guitar-like impedance no matter what's actually feeding it. If that holds up, you get two practical benefits:

1. **It can sit after your tuner or wireless.** You don't have to rebuild your board around the fuzz.
2. **It can work inside a modeler's effects loop.** On a Helix or HX Stomp, the Send output is a low-impedance line, which is exactly the kind of source a normal vintage fuzz handles badly. A pickup-sim input is the right tool for that job. Keep the Send at instrument level, not line level.

I'd still try it first in line, straight from the guitar, because that's how a Percolator is meant to be heard. Then try it in the loop. If the loop version sounds close, you can switch it on and off from the modeler's preset and stop bending down to stomp it.

## Settings to Start With

**Altitude** is the knob to learn first. Clipping symmetry decides whether the positive and negative halves of the wave get clipped equally. Symmetrical clipping mostly adds odd harmonics: tight, buzzy, and more like a distortion pedal. Asymmetrical clipping adds even harmonics and sounds rougher, more broken, and more like a Percolator. Start with Altitude at noon, sweep it with Harm around 1 o'clock, and listen for the point where chords stop sounding like a chord and start sounding like a texture. [Overdrive vs. distortion vs. fuzz](/blog/overdrive-vs-distortion-vs-fuzz) and [germanium vs. silicon fuzz](/blog/germanium-vs-silicon-fuzz) cover the theory behind this.

**Harm** goes lower than you'd expect. Russo's review describes a range from cleaner, low-gain drive up to thick fuzz. The bottom third is worth your time if you play noise-rock rhythm parts and need the notes to stay readable.

**Havoc Mix** should start low, around 9 o'clock. Because the crushed signal runs in parallel, the fuzz underneath keeps the low end and attack while the reduced sample rate adds aliasing on top. Turn the Mix up and the pedal stops being a fuzz with an effect and becomes a sound-design tool. Both are useful, but the first is the one you'll use in a song.

## Where It Goes in a Helix or HX Stomp Rig

If you run it in front of the modeler:

- **Input impedance:** fix it at **1MΩ** instead of Auto. The modeler only sees the pedal's output, not your pickups. [Modeler input impedance](/blog/modeler-input-impedance-setting-what-to-set-it-to) has the full reasoning.
- **Input gate:** turn it off. A sputtering fuzz feeding a gate placed before everything else gets choked and chopped. If you need a gate, put it after the amp block. See [noise gate placement](/blog/noise-gate-placement-modeler-preset).
- **Amp:** use a clean, loud platform. A Fender-style or Hiwatt-style model with Drive around 3 and the Master high works well. The Percolator should be doing the dirt.
- **Level:** with Harm and Volume both high, this can hit the A/D harder than your guitar does. Watch the input meter and make up level at the output block.

## Rough It Out With Stock Blocks First

There's no Harmonic Percolator model in the Helix, and I'm not going to claim a stock block is the same circuit. You can get the general idea, and the parallel Havoc trick, for free:

1. Split the path. On **Path A**, put a fuzz. **Arbitrator Fuzz** is the closest to the Percolator's germanium side. Try **Triangle Fuzz** if you want it thicker.
2. On **Path B**, put the **Bitcrusher** block (a Line 6 original, in the Distortion category).
3. At the merge, keep Path A at unity and bring Path B up until the crunch just shows on top. That's your Havoc Mix knob.
4. Assign the Path B Bitcrusher to its own footswitch so you get the two-switch layout.

It won't respond to your guitar's volume knob the way an actual Percolator does. That gap is the reason to buy the pedal. But it will tell you in ten minutes whether parallel crush belongs in your sound before you spend $249. Building the [Jack White lo-fi garage tone](/blog/jack-white-lo-fi-garage-tone) or the [neo-shoegaze tone](/blog/neo-shoegaze-tone) with a parallel Bitcrusher is a good way to test it.

## Who It's For

**Buy it if** you play noise rock, post-punk, or anything Albini-adjacent, you want a fuzz that tolerates buffers and effects loops, or you've wanted a Percolator but found the original's two knobs too limiting.

**Skip it if** you want a smooth, singing lead fuzz. That's never been what a Percolator does. A Big Muff-style pedal or the Helix's Triangle Fuzz will do that job for less. Also skip it if you need presets: it has four knobs, two switches, and no MIDI.

A Percolator that works after a buffer with a parallel crusher built in is a smart update to a cult circuit, and at $249 it isn't priced like a boutique collectible.
