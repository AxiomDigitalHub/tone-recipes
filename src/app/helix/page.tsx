import HubView, { type HubContent } from "@/components/library/HubView";
import { LIBRARIES } from "@/lib/library";
import { libraryMetadata } from "@/lib/library/metadata";

const HUB: HubContent = {
  title: "Line 6 Helix library",
  description:
    "A Line 6 Helix reference in plain English: the user guide by task, what every amp and effect model is based on, tips, tutorials, and song settings.",
  answer:
    "**This is a reference for Line 6 Helix and HX Stomp: how to use it, what each model is based on, and how to make it sound right.** Look up one thing, or start at the top and work down.",
  art: {
    pattern: "path",
    frame: "front",
    gear: [{ kind: "drive", color: "#5f9e62", vals: [2, 5.5, 7] }, { kind: "head", vals: [6, 5, 6, 7, 6, 10] }, { kind: "delay", vals: [3, 2, 2] }],
  },
  lead: {
    title: "If your Helix sounds harsh, check three things",
    body: [
      "It's rarely the amp model. Look at the output level first, because a setting meant for a guitar amp sounds wrong through a mixer. Then look at the cab, where moving the mic toward the edge of the speaker takes off the sharp top end. Then look at Master, which sets how much the power amp distorts. For a cleaner sound, turn Drive down before you touch it.",
    ],
    label: "Read the tips, with sources",
    href: "/helix/tips",
  },
  start: [
    { href: "/helix/guide/first-setup", title: "Set up a Helix for the first time", note: "Which output to use, and the one setting to check." },
    { href: "/helix/guide/blocks-and-paths", title: "Build a tone with blocks and paths", note: "How a preset is put together." },
    { href: "/helix/guide/snapshots", title: "Set up snapshots", note: "Verse, chorus, and solo on one preset." },
  ],
  models: {
    title: "What the models are based on",
    intro: "You won't see Marshall or Fender on a Helix screen. You'll see names like Brit Plexi and US Double. Here's the real gear behind the ones people ask about most.",
    rows: LIBRARIES.helix.classics.map((c) => ({ href: `/helix/models/${c.slug}`, title: c.name, note: c.original })),
    label: "Search every model",
    href: "/helix/models",
  },
  songs: {
    title: "Helix settings for songs",
    body: "Each recipe gives you the blocks, the order, and every knob for one song. Copy it into your Helix, then adjust it to your guitar.",
    slugs: ["hendroff-what-a-beautiful-name", "hislop-goodness-of-god", "moore-way-maker", "edge-where-the-streets-have-no-name"],
  },
  posts: ["complete-guide-line-6-helix-tone-2026", "helix-worship-snapshots-sunday-morning", "line-6-helix-family-compared"],
};

export const metadata = libraryMetadata("Line 6 Helix library: guide, models, and tips", HUB.description, "/helix");

export default function HelixLibraryPage() {
  return <HubView library="helix" hub={HUB} />;
}
