import type { Tip } from "./types";

/** Best-practice tips for Helix. Each one names the source that backs it. */
export const HELIX_TIPS: Tip[] = [
  {
    id: "master-up",
    title: "Leave Master high, and set loudness with Channel Volume",
    body: [
      "On a Helix amp model, Master isn't the volume knob. It sets how much the power amp distorts, and that's where a lot of an amp's feel comes from. Line 6 adds that the lower you set it, the less the other power amp controls do.",
      "So start high, get the feel you want, and use Channel Volume to match your other presets.",
    ],
    source: "l6Manuals",
    more: { label: "See it on the Brit Plexi", href: "/helix/models/brit-plexi" },
  },
  {
    id: "output-level",
    title: "Check the output level before you blame the preset",
    body: [
      "Set the 1/4\" output to Instrument for a guitar amp and Line for a powered speaker. Set the XLR output to Mic for a mixer's mic input. A mismatch can make a good preset sound weak or harsh, and it's one setting to fix.",
    ],
    source: "l6Manuals",
    more: { label: "Set up a Helix for the first time", href: "/helix/guide/first-setup" },
  },
  {
    id: "mic-first",
    title: "Fix a harsh tone at the cab first",
    body: [
      "Slide the mic from the center of the speaker toward the edge, then bring High Cut down until the fizz goes. Turning down Treble dulls the whole amp, while moving the mic takes away the sharp part you were hearing.",
    ],
    source: "l6Manuals",
    more: { label: "Use cabs, mics, and IRs", href: "/helix/guide/cabs-and-irs" },
  },
  {
    id: "first-block",
    title: "Put a fuzz first in the chain",
    body: [
      "With its input on Auto, a Helix changes how it loads your pickups to suit the first block, even when that block is off. A vintage fuzz is sensitive to that. If yours sounds thin, move it to the front.",
    ],
    source: "l6Flow",
    more: { label: "How the Arbitrator Fuzz behaves", href: "/helix/models/arbitrator-fuzz" },
  },
  {
    id: "stereo-after-amp",
    title: "Keep stereo effects after the amp",
    body: [
      "Amp blocks are mono. A stereo delay in front of one gets folded down to a single channel, and so does anything that passes through a mono block later on. Put your wide delays and reverbs at the end.",
    ],
    source: "l6Flow",
    more: { label: "Why mono blocks narrow your sound", href: "/blog/helix-legacy-blocks-mono-stereo-collapse" },
  },
  {
    id: "second-path",
    title: "Out of room? Use Path 2",
    body: [
      "On Helix Floor, LT, and Rack, each path has its own processor. If a block is grayed out, send Path 1 into Path 2A and move your delays and reverbs down there.",
    ],
    source: "l6Manuals",
    more: { label: "Build a tone with blocks and paths", href: "/helix/guide/blocks-and-paths" },
  },
  {
    id: "output-block",
    title: "Match your presets at the output block",
    body: [
      "Every path ends in an output block with its own level. Use it to bring a loud preset in line with the rest. Your amp and drive settings stay put, so the tone doesn't shift while you're only trying to change the volume.",
    ],
    source: "l6Manuals",
    more: { label: "Level-match your presets", href: "/blog/level-match-modeler-presets" },
  },
  {
    id: "global-eq-room",
    title: "Use the global EQ for the room, and nothing else",
    body: [
      "A boomy room makes every preset boomy. Fix it once with the global EQ, which works on the 1/4\" outputs, the XLR outputs, or both. Turn it off when you leave, or your next venue starts with the wrong fix.",
    ],
    source: "l6Manuals",
    more: { label: "Use the tuner, looper, and global EQ", href: "/helix/guide/tuner-looper-and-global-eq" },
  },
  {
    id: "discard",
    title: "Set snapshots to Discard once your set is rehearsed",
    body: [
      "By default, a snapshot remembers whatever you changed on the fly. If you turned the delay off by accident in the first chorus, it's still off in the second. Discard brings each snapshot back the way you saved it. It's one setting for every preset, so save your work before you switch it.",
    ],
    source: "l6Manuals",
    more: { label: "Set up snapshots", href: "/helix/guide/snapshots" },
  },
  {
    id: "dual-cab-auto",
    title: "Let a dual cab line up its own mics",
    body: [
      "Two mics at different distances hear the speaker at slightly different times, and blending them can hollow out the sound. On a dual cab, the Auto choice under Delay sets the timing from each mic's distance for you.",
    ],
    source: "l6Manuals",
    more: { label: "Helix cab models, decoded", href: "/blog/helix-cab-models-decoded" },
  },
  {
    id: "backup",
    title: "Back up before every update",
    body: [
      "Line 6's update steps include making a backup and restoring it afterward. Update the HX Edit app before the Helix itself, and turn off your computer's sleep mode first.",
    ],
    source: "l6Update",
    more: { label: "Update Helix firmware safely", href: "/helix/guide/update" },
  },
];
