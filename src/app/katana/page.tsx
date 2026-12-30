import HubView, { type HubContent } from "@/components/library/HubView";
import { LIBRARIES } from "@/lib/library";
import { libraryMetadata } from "@/lib/library/metadata";

const HUB: HubContent = {
  title: "Boss Katana library",
  description:
    "A Boss Katana reference in plain English: how Master and Power Control work, the user guide by task, amp types, effects, tutorials, and song settings.",
  answer:
    "**This is a reference for the Boss Katana: how to use it, what each amp type and effect does, and how to get the best sound from it.** It covers Gen 3 and MkII, with notes for the original.",
  art: {
    pattern: "wave",
    frame: "front",
    gear: [{ kind: "amp", color: "#24262a", vals: [5, 5, 5, 6, 5, 8] }],
  },
  lead: {
    title: "Turn Master up, and Power Control down",
    body: [
      "Many Katana owners treat Master as a volume knob and leave it low. Boss says it does more than that: it controls [how much you push the power amp](https://articles.boss.info/out-of-box-setup-tips-for-your-boss-katana/), the last stage before the speaker. That push is a big part of why an amp sounds full.",
      "Set Power Control to 0.5 W, and you can turn Master well up without shaking the house. Boss built that switch to lower the wattage and leave the tone alone.",
    ],
    label: "How to set Master and Power Control",
    href: "/katana/guide/master-and-power-control",
  },
  start: [
    { href: "/katana/guide/first-setup", title: "Set up a Katana for the first time", note: "The order to turn things on, and where each knob starts." },
    { href: "/katana/guide/save-and-recall", title: "Save and recall your sounds", note: "Including the second bank that's easy to miss." },
    { href: "/katana/effects", title: "See what the effects are based on", note: "The famous pedals inside your amp." },
  ],
  models: {
    title: "The amp types",
    intro: "Each position on the amp type knob is a different voice. Pick the one closest to your sound first, and the other knobs get a lot easier.",
    rows: LIBRARIES.katana.classics.map((c) => ({ href: `/katana/amps/${c.slug}`, title: c.name, note: c.original })),
    label: "Compare the amp types",
    href: "/katana/amps",
  },
  songs: {
    title: "Katana settings for songs",
    body: "Each recipe gives you the amp type, the effects, and every knob for one song. Set it up on your amp, then adjust it to your guitar and your room.",
    slugs: ["slash-sweet-child-o-mine-lead", "angus-young-back-in-black-rhythm", "srv-pride-and-joy-rhythm", "hislop-goodness-of-god"],
  },
  posts: ["best-katana-settings-tube-amp", "worship-guitar-tone-boss-katana", "boss-katana-hidden-settings"],
};

export const metadata = libraryMetadata("Boss Katana library: guide, amp types, and tips", HUB.description, "/katana");

export default function KatanaLibraryPage() {
  return <HubView library="katana" hub={HUB} />;
}
