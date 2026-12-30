import type { ClassicPage } from "./types";

/**
 * The Katana amp characters. Boss says "All provided amp types are original,"
 * so `original` holds Boss's own description, never a guess at a real amp.
 */
const KNOBS = [
  { key: "Gain", label: "Gain" },
  { key: "Volume", label: "Volume" },
  { key: "Bass", label: "Bass" },
  { key: "Middle|Mid", label: "Middle" },
  { key: "Treble", label: "Treble" },
  { key: "Presence", label: "Presence" },
];

const LINEAGE = "Boss says every Katana amp type is an original design, so there's no official real amp behind this one.";

export const KATANA_AMPS: ClassicPage[] = [
  {
    slug: "clean",
    name: "Clean",
    original: "A clean, natural sound",
    seoTitle: "Boss Katana Clean amp type: sound and settings",
    description:
      "What the Boss Katana Clean amp type sounds like, why it's the best one for pedals, and where to start the knobs for a warm or bright clean tone.",
    art: { kind: "amp", color: "#24262a", vals: [4, 6, 5, 5, 5, 5] },
    answer:
      "**Clean is the Katana's flattest, most open amp type, and the best place to plug in pedals.** It stays clear at low gain, so the character comes from your guitar and whatever you put in front of it.",
    about: [
      "Boss compares its flat voice to the Jazz Chorus, Roland's famously clean amp. " + LINEAGE,
      "Because it adds so little of its own, it handles fuzz, heavy distortion, and long reverbs without turning to mud.",
    ],
    history: [
      { when: "2016", what: "Clean is one of the five amp types on the first Katana." },
      { when: "2019", what: "The MkII adds a Variation button, which gives each amp type a second version." },
      { when: "2024", what: "Gen 3 keeps Clean and its variation." },
    ],
    does: [
      "Use it for clear verse parts, dotted delay lines, and any sound you want to build from pedals.",
      "Turn on a Booster effect and it can also cover solos. The Gen 3 manual suggests that pairing.",
    ],
    start: [
      "For a clean sound with a little sparkle, Boss suggests Gain near the middle, less Bass, and more Middle and Treble. Our recipes keep Gain lower than that, because most of them need a sound that stays clean.",
      "Hearing grit you don't want? Lower Gain, then raise Volume until you're as loud as before.",
    ],
    match: ["Clean"],
    knobs: KNOBS,
    sources: ["bossGen3Ref", "bossSetup", "bossAdvanced", "bossMk1", "bossMk2"],
    related: ["worship-guitar-tone-boss-katana", "best-katana-settings-tube-amp"],
  },
  {
    slug: "crunch",
    name: "Crunch",
    original: "A fat crunch that follows your picking",
    seoTitle: "Boss Katana Crunch amp type: sound and settings",
    description:
      "What the Boss Katana Crunch amp type does, how it covers both edge-of-breakup and classic rock, and where to start the knobs.",
    art: { kind: "amp", color: "#24262a", vals: [5, 5, 5, 6, 5, 5] },
    answer:
      "**Crunch is the Katana's driven tube-amp sound, and the most flexible type on the dial.** With Gain low it sits right where clean starts to break up, and with Gain high it covers classic rock.",
    about: [
      "Boss describes a fat crunch that stays true to how you pick. Play softly and it backs off. Dig in and it growls. " + LINEAGE,
      "It has more push and character than Clean, but it keeps enough room to take pedals well.",
    ],
    history: [
      { when: "2016", what: "Crunch is one of the five amp types on the first Katana." },
      { when: "2019", what: "The MkII adds a Variation of it." },
      { when: "2024", what: "Gen 3 places it next to a new, milder type called Pushed." },
    ],
    does: [
      "It's a good first stop for rhythm parts in rock and blues, and for the big chorus of a worship song.",
      "It's also the type we reach for most in our Katana recipes, so there are plenty of songs to try it on.",
    ],
    start: [
      "Set Gain so a soft strum is almost clean and a hard one isn't. Then leave it, and use your guitar's volume knob for everything in between.",
      "If the band covers you up, add Middle before you add Gain. More gain makes a part fuller, but it also makes it harder to pick out.",
    ],
    match: ["Crunch"],
    knobs: KNOBS,
    sources: ["bossGen3Ref", "bossAdvanced", "bossMk1", "bossMk2"],
    related: ["boss-katana-settings-guide-every-genre", "best-katana-settings-tube-amp"],
  },
  {
    slug: "pushed",
    name: "Pushed",
    original: "A vintage tube amp in natural breakup",
    seoTitle: "Boss Katana Gen 3 Pushed amp type, explained",
    description:
      "Pushed is the new amp type on Boss Katana Gen 3. What it sounds like, how it differs from Crunch, and where Boss suggests you start.",
    art: { kind: "amp", color: "#24262a", vals: [5, 5, 5, 5, 6, 5] },
    answer:
      "**Pushed is the amp type Boss added for Katana Gen 3, and it aims for a vintage tube amp turned up until it just starts to break up.** If you have an original or MkII Katana, you won't find it on the dial.",
    about: [
      "Boss describes it as big and penetrating, with a strong response to your picking, and talks about the gritty sparkle of an old recording amp. " + LINEAGE,
    ],
    history: [{ when: "2024", what: "Pushed arrives with Gen 3 and takes the range from five amp types to six." }],
    does: [
      "It's made for the space between Clean and Crunch: chords that ring but have some dirt on them.",
      "Like Crunch, it takes pedals well. Boss recommends it with a Strat or a Tele.",
    ],
    start: [
      "Boss suggests adding a boost and spring reverb for a rich vintage sound. Begin with Gain around the middle and the EQ flat, then let your picking decide how dirty it gets.",
      "On an older Katana, try Crunch with Gain below the middle. It won't be the same sound, but it's the closest place to start.",
    ],
    match: ["Pushed"],
    knobs: KNOBS,
    sources: ["bossGen3Ref", "bossAdvanced", "bossPedals"],
    related: ["best-katana-settings-tube-amp", "worship-guitar-tone-boss-katana"],
  },
  {
    slug: "lead",
    name: "Lead",
    original: "From crunch to high gain",
    seoTitle: "Boss Katana Lead amp type: sound and settings",
    description:
      "What the Boss Katana Lead amp type is for, how it compares with Brown, and where to start the knobs for solos and heavier rhythm parts.",
    art: { kind: "amp", color: "#24262a", vals: [6.5, 5, 5, 6, 6, 5] },
    answer:
      "**Lead is the Katana's thick, saturated amp type for solos and heavier parts.** It covers everything from crunch to high gain, and Boss says it works best with the gain pushed fairly hard.",
    about: [
      "Saturated means the distortion is so dense that notes hold on and smooth out. That helps a melody line sing, and it's less helpful for busy chords. " + LINEAGE,
    ],
    history: [
      { when: "2016", what: "Lead is one of the five amp types on the first Katana." },
      { when: "2019", what: "The MkII adds a Variation of it." },
      { when: "2024", what: "Gen 3 keeps both versions." },
    ],
    does: [
      "Use it for solos and melody lines that need to sit on top of a band.",
      "Add a digital delay and a plate reverb and you're close to a big 1980s lead sound, which is the pairing Boss suggests.",
    ],
    start: [
      "For solos, set Gain well past the middle. For chords, turn it down until you can hear each note again.",
      "Adding Middle helps a solo stand out. If the amp sounds smooth on its own but gets lost with the band, that's the knob to turn.",
    ],
    match: ["Lead"],
    knobs: KNOBS,
    sources: ["bossGen3Ref", "bossAdvanced", "bossMk1", "bossMk2"],
    related: ["boss-katana-settings-guide-every-genre", "boss-katana-hidden-settings"],
  },
  {
    slug: "brown",
    name: "Brown",
    original: "The Boss Waza \"brown sound\"",
    seoTitle: "Boss Katana Brown amp type: sound and settings",
    description:
      "The Boss Katana Brown amp type comes from the Boss Waza amp and takes its inspiration from Eddie Van Halen. What it does and where to start.",
    art: { kind: "amp", color: "#24262a", vals: [6.5, 5, 5, 6, 6, 5] },
    answer:
      "**Brown is the Katana's highest-gain amp type, and Boss says it was inspired by Eddie Van Halen's modded tube amp played at full volume.** It's thick, it sustains for a long time, and it still follows your picking.",
    about: [
      "\"Brown sound\" is the nickname for Van Halen's warm, dense guitar tone. Boss first built its version for the Waza amp, and the Katana manual says this type carries that sound over.",
      "This is the one Katana type where Boss names an inspiration. Even so, the manual calls every Katana amp type an original, so it isn't sold as a copy of one amp.",
    ],
    history: [
      { when: "Before 2016", what: "Boss develops its brown sound for the Waza amp head." },
      { when: "September 2016", what: "The first Katana launches, with Brown at the end of the dial." },
      { when: "2019", what: "The MkII adds a Variation of it." },
    ],
    does: [
      "It's made for hard rock and metal, in both rhythm and lead parts.",
      "There's a phaser and a flanger in the effects list that Boss modeled on MXR's Eddie Van Halen pedals, if you want to go all the way.",
    ],
    start: [
      "Start with Gain a little past the middle. The type is already thick, so turn it down if chords blur together, and up only if a solo dies out too soon.",
      "If palm mutes sound loose, turn Bass down first. For background noise, open Tone Studio and set the noise suppressor, which isn't on the front panel.",
    ],
    match: ["Brown"],
    knobs: KNOBS,
    sources: ["bossGen3Ref", "bossAdvanced", "bossSetup", "bossStory", "bossHidden"],
    related: ["boss-katana-settings-guide-every-genre", "boss-katana-hidden-settings"],
  },
  {
    slug: "acoustic",
    name: "Acoustic",
    original: "A dedicated acoustic guitar amp",
    seoTitle: "Boss Katana Acoustic amp type: what it's for",
    description:
      "The Boss Katana Acoustic amp type is a neutral voice for plugging in an acoustic guitar. What it does and where to start the knobs.",
    art: { kind: "amp", color: "#24262a", vals: [3, 6, 5, 5, 5, 5] },
    answer:
      "**Acoustic turns the Katana into an amp for an acoustic guitar with a pickup.** It's very clean and very neutral, so your guitar sounds like itself, only louder.",
    about: [
      "A normal guitar amp colors the sound a lot, which is good for an electric and rarely kind to an acoustic. This type removes most of that color.",
      LINEAGE,
    ],
    history: [
      { when: "2016", what: "Acoustic is one of the five amp types on the first Katana." },
      { when: "2024", what: "It's still on the dial in Gen 3." },
    ],
    does: [
      "It lets one amp cover a set where you switch between electric and acoustic. Save an Acoustic channel next to your electric ones.",
      "It isn't meant to make an electric guitar sound acoustic. The effects list has an acoustic guitar simulator for that.",
    ],
    start: [
      "Keep Gain low and set your level with Volume. Start with the EQ flat, because Boss says the three tone knobs are especially responsive on this type.",
      "Booming low notes usually mean too much Bass. Turn that down before anything else.",
    ],
    match: ["Acoustic"],
    knobs: KNOBS,
    sources: ["bossGen3Ref", "bossAdvanced", "bossMk1"],
    related: ["worship-guitar-tone-boss-katana", "boss-katana-settings-guide-every-genre"],
  },
];
