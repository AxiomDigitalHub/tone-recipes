/**
 * Search-facing copy for each /platforms/[slug] page.
 *
 * Why: players search "helix presets", "helix patches", "boss katana
 * patches" and "quad cortex presets" (Semrush US, Dec 2026: 140, 140, 210
 * and 90 a month, all low difficulty). The pages were titled "<Platform>
 * Tone Recipes", which matched none of those words, and F&K ranked for no
 * keyword containing "preset". Platforms with a downloadable file (Helix,
 * Quad Cortex, Katana) say "presets" or "patches". Platforms without one
 * (TONEX, Fractal, Kemper) say "settings", so no page promises a file we
 * don't ship.
 *
 * `n` is the live recipe count for the platform.
 */

export interface PlatformFaq {
  q: string;
  a: string;
}

export interface PlatformPresetCopy {
  /** Page title. The root layout adds "| Fader & Knob". */
  title: (n: number) => string;
  description: (n: number) => string;
  h1: string;
  lead: (n: number) => string;
  faq: PlatformFaq[];
}

const FREE_LINE =
  "Every recipe is free to read, with the full signal chain and settings. A free account downloads 5 presets a month, and the Pass ($4.99 a month) makes downloads unlimited.";

const CLOSE_LINE =
  "Your guitar, pickups, and speakers still change what you hear, so treat it as a strong starting point and tweak to taste.";

export const PLATFORM_PRESET_COPY: Record<string, PlatformPresetCopy> = {
  helix: {
    title: (n) => `Helix Presets and Patches From ${n} Songs`,
    description: (n) =>
      `${n} Line 6 Helix presets built from the gear on famous recordings. Read every recipe free, then download the .hlx for HX Edit.`,
    h1: "Line 6 Helix presets",
    lead: (n) =>
      `Hear a tone on a record, then load it on your Helix. ${n} presets, each matched to the amp, cab, and pedals on the session. Read the full chain free, then download the .hlx for HX Edit.`,
    faq: [
      { q: "Are these Helix presets free?", a: FREE_LINE },
      {
        q: "Which Helix units can load them?",
        a: "The .hlx files load on the Helix Floor, LT, and Rack through HX Edit. HX Stomp loads them too, but it holds fewer blocks, so a long chain may need trimming. POD Go and Helix Stadium use other file types, so on those you dial the recipe in by hand.",
      },
      {
        q: "How do I load a preset?",
        a: "Download the .hlx from the recipe, connect your Helix by USB, open HX Edit, and import the file into a setlist slot. The full steps are on this page under Load a recipe.",
      },
      {
        q: "How close will it sound to the record?",
        a: `Each preset uses the closest Helix models to the amp, cab, and pedals on the session. ${CLOSE_LINE}`,
      },
    ],
  },

  quad_cortex: {
    title: (n) => `Quad Cortex Presets From ${n} Songs`,
    description: (n) =>
      `${n} Neural DSP Quad Cortex presets built from the gear on famous recordings. Read every chain free, then download the preset file.`,
    h1: "Neural DSP Quad Cortex presets",
    lead: (n) =>
      `${n} Quad Cortex presets, each matched to the gear on the original session. Read the full chain free, then download the preset and load it on your Quad Cortex.`,
    faq: [
      { q: "Are these Quad Cortex presets free?", a: FREE_LINE },
      {
        q: "Do the presets use captures?",
        a: "They use the Quad Cortex model library by default. Where a community capture matches the original tone better, the recipe says so.",
      },
      {
        q: "How close will it sound to the record?",
        a: `Each preset uses the closest Quad Cortex models to the amp, cab, and pedals on the session. ${CLOSE_LINE}`,
      },
    ],
  },

  katana: {
    title: (n) => `Boss Katana Patches From ${n} Songs (.tsl)`,
    description: (n) =>
      `${n} Boss Katana patches built from famous recordings. Read every recipe free, then download the .tsl for Boss Tone Studio.`,
    h1: "Boss Katana patches",
    lead: (n) =>
      `${n} Katana patches, each matched to the tone on the original recording. Read the amp type and settings free, then download the .tsl for Boss Tone Studio.`,
    faq: [
      { q: "Are these Katana patches free?", a: FREE_LINE.replace("5 presets", "5 patches") },
      {
        q: "Which Katana amps can load them?",
        a: "Katana MkII and Gen 3 amps load the .tsl through Boss Tone Studio. A Gen 3 channel holds two variations, so a Gen 3 file moved to a MkII drops the second one.",
      },
      {
        q: "How do I load a patch?",
        a: "Download the .tsl from the recipe, connect the Katana by USB, open Boss Tone Studio, and import the file in the Librarian tab. The full steps are on this page under Load a recipe.",
      },
      {
        q: "How close will it sound to the record?",
        a: `Each patch picks the Katana amp type that matches the gain of the original, then fits the effects into the Katana's slots. ${CLOSE_LINE}`,
      },
    ],
  },

  tonex: {
    title: (n) => `TONEX Settings for ${n} Song Tones`,
    description: (n) =>
      `Settings for ${n} famous guitar tones on IK Multimedia TONEX. Each recipe says which Tone Model to find and sets the chain around it. Free to read.`,
    h1: "IK Multimedia TONEX tone settings",
    lead: (n) =>
      `${n} song tones for TONEX, all free to read. Each recipe says which Tone Model to look for on ToneNET and sets the short chain around it: compressor, EQ, delay, and reverb.`,
    faq: [
      {
        q: "Can I download TONEX presets here?",
        a: "No. TONEX recipes are settings you enter by hand. Helix, Quad Cortex, and Katana recipes come with preset files.",
      },
      {
        q: "Which Tone Models do the recipes use?",
        a: "Each recipe tells you what to search for on ToneNET, IK's community library, so you can pick a Tone Model of the original amp or pedal. It also sets the chain around it.",
      },
    ],
  },

  fractal: {
    title: (n) => `Axe-Fx and FM9 Settings for ${n} Song Tones`,
    description: (n) =>
      `Settings for ${n} famous guitar tones on Fractal Axe-Fx III, FM9, and FM3. Full amp, cab, and effect settings, free to read.`,
    h1: "Fractal Audio tone settings",
    lead: (n) =>
      `${n} song tones for your Axe-Fx III, FM9, or FM3, all free to read. Each recipe lists the amp, cab, and effect blocks in signal order.`,
    faq: [
      {
        q: "Can I download Fractal presets here?",
        a: "No. Fractal recipes are settings you enter by hand. Helix, Quad Cortex, and Katana recipes come with preset files.",
      },
      {
        q: "Which Fractal units do the recipes cover?",
        a: "The Axe-Fx III, FM9, and FM3. They share Fractal's amp models, so one recipe works on all three, though the FM3 has room for fewer blocks.",
      },
    ],
  },

  kemper: {
    title: (n) => `Kemper Profiler Settings for ${n} Song Tones`,
    description: (n) =>
      `Settings for ${n} famous guitar tones on the Kemper Profiler. Each recipe says which profile to find and sets the effects around it. Free to read.`,
    h1: "Kemper Profiler tone settings",
    lead: (n) =>
      `${n} song tones for the Kemper Profiler, all free to read. Each recipe says which profile to find, then sets the stomps before it and the effects after it.`,
    faq: [
      {
        q: "Can I download Kemper rigs here?",
        a: "No. Kemper recipes are settings you enter by hand. Helix, Quad Cortex, and Katana recipes come with preset files.",
      },
      {
        q: "Which profiles do the recipes use?",
        a: "Each recipe tells you what to search for on Rig Exchange, Kemper's free profile library, then sets the stomps before the profile and the effects after it.",
      },
    ],
  },
};
