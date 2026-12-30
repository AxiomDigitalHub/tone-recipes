import type { Tip } from "./types";

/**
 * Best-practice tips for Katana. Each one names the source that backs it. The
 * Master tip stays first. Boss never says "all the way up," so don't write
 * that it does.
 */
export const KATANA_TIPS: Tip[] = [
  {
    id: "master-high",
    title: "Turn Master up and Power Control down",
    body: [
      "This one is easy to miss. Master looks like an ordinary volume knob, but Boss says it controls how much you push the power amp, the last stage before the speaker. Pushing that stage is part of what makes an amp sound full and feel responsive.",
      "Power Control is what makes it practical. Drop it to 0.5 W and you can turn Master well up in a small room. Boss designed the switch to lower the wattage without spoiling the tone.",
    ],
    source: "bossSetup",
    more: { label: "How Master and Power Control work together", href: "/katana/guide/master-and-power-control" },
  },
  {
    id: "gain-volume",
    title: "Think of Gain and Volume as one control",
    body: [
      "High Gain with low Volume gives you a driven sound. Low Gain with high Volume gives you a clean one at the same loudness. When you change one, move the other the opposite way.",
    ],
    source: "bossSetup",
    more: { label: "Set up a Katana for the first time", href: "/katana/guide/first-setup" },
  },
  {
    id: "bank-b",
    title: "Use the second bank of channels",
    body: [
      "On most models, there's no label for Bank B. Pick a channel, hold Panel for a second, and your channels double. When Panel blinks slowly, you're there.",
    ],
    source: "bossGen3Ref",
    more: { label: "Save and recall your sounds", href: "/katana/guide/save-and-recall" },
  },
  {
    id: "clean-for-pedals",
    title: "Put pedals into Clean, and light drives into Crunch",
    body: [
      "Boss calls Clean the pedal platform, which means a neutral sound that lets the pedal be the star. It's the safe choice for fuzz and heavy distortion. Crunch has more character of its own, so it suits an overdrive that only needs to give the amp a nudge.",
    ],
    source: "bossAdvanced",
    more: { label: "How the Clean amp type behaves", href: "/katana/amps/clean" },
  },
  {
    id: "solo-boost",
    title: "Make a solo boost out of a second channel",
    body: [
      "Save the same sound to two channels, then add a clean boost to one of them. A one-button footswitch now takes you from rhythm to lead with the same basic sound, only bigger. On Gen 3, the built-in solo boost does this without using up a channel.",
    ],
    source: "bossSixSteps",
    more: { label: "Add a footswitch", href: "/katana/guide/footswitches-and-expression" },
  },
  {
    id: "noise",
    title: "Find the noise suppressor in Tone Studio",
    body: [
      "If a high-gain channel hisses between notes, the fix isn't on the panel. The Katana has a noise suppressor that you can set only from Tone Studio, and each channel can have its own setting.",
    ],
    source: "bossHidden",
    more: { label: "Change the effects with Tone Studio", href: "/katana/guide/effects-and-tone-studio" },
  },
  {
    id: "same-effect-twice",
    title: "Load the same kind of effect in Mod and FX",
    body: [
      "Those two groups draw from one shared list. You can stack a chorus with a tremolo, or put a compressor in one so it's always ready, without giving up your delay or reverb.",
    ],
    source: "bossHidden",
    more: { label: "Katana effects and what they're based on", href: "/katana/effects" },
  },
  {
    id: "silent-stage",
    title: "Run silent on stage with Master down",
    body: [
      "Line Out ignores Master. Set your mixer level with Volume, then turn Master all the way down if the room needs a quiet stage. The Katana-50 Gen 3 doesn't have this jack, but the 50 EX and the larger models do.",
    ],
    source: "bossGen3Ref",
    more: { label: "Record, use headphones, and go to a mixer", href: "/katana/guide/record-and-headphones" },
  },
  {
    id: "off-the-floor",
    title: "Lift the amp off the floor",
    body: [
      "Boss suggests raising and tilting the amp toward your ears on stage. You'll hear yourself better at a lower volume. When you're recording with a mic, a stand also takes away some of the low end the floor adds.",
    ],
    source: "bossGig",
    more: { label: "Dial in a worship tone on a Katana", href: "/blog/worship-guitar-tone-boss-katana" },
  },
];
