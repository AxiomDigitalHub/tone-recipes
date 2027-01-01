import type { SoundId } from "./engine";

/**
 * Songs Fader & Knob already has a Helix guide for. Key, tempo, and the order
 * of the parts come from those guides, which cite the published song maps. No
 * lyrics and no chords.
 *
 * `sounds` follows the snapshot plan in each guide, matched to the house rig's
 * six sounds. Where it's missing, suggestSounds() makes the first guess. Either
 * way it's a starting point: a church changes both to match how it plays.
 */
export interface KnownSong {
  title: string;
  key: string;
  bpm: number;
  meter: string;
  parts: string;
  sounds?: SoundId[];
}

const SHORT: Record<string, SoundId> = { p: "pad", c: "clean", l: "lift", b: "build", g: "big", s: "lead" };
const sounds = (letters: string) => letters.split("").map((x) => SHORT[x]);

export const KNOWN_SONGS: KnownSong[] = [
  { title: "10,000 Reasons", key: "G", bpm: 72.5, meter: "4/4", parts: "I C V1 C V2 C INST BD V3 C C T T O T T T E", sounds: sounds("ppplclbpplgglccppp") },
  { title: "Battle Belongs", key: "Db", bpm: 81, meter: "4/4", parts: "I V1 V2 C VP V3 V4 C VP B B B VP C T O E", sounds: sounds("ccclccclcbblclgcp") },
  { title: "Build My Life", key: "Ab", bpm: 72, meter: "4/4", parts: "I V1 V2 C TA V2 C VP B B C E" },
  { title: "Firm Foundation", key: "Bb", bpm: 75, meter: "6/8", parts: "I C1 C2 TA C3 C4 R C1 C2 R VP INT B T C1 C2 R O E" },
  { title: "Goodness of God", key: "Ab", bpm: 63, meter: "4/4", parts: "I V1 C V2 C B B INT C VP C T E", sounds: sounds("ppcccbbslslpp") },
  { title: "Gratitude", key: "B", bpm: 78, meter: "6/8", parts: "I V1 V2 C C VP V3 C C INT B B B INT INT INT C C E", sounds: sounds("ppplllpllgggggggllp") },
  { title: "Graves Into Gardens", key: "B", bpm: 70, meter: "6/8", parts: "I V1 V2 C VP V3 V4 C B1 B2 VP C C B2 T T O E", sounds: sounds("pppllccllglglgpppp") },
  { title: "Great Are You Lord", key: "A", bpm: 72, meter: "6/8", parts: "I V1 PC C INT V2 PC C C BD B B B C C O O E", sounds: sounds("pccllccllppbgggppp") },
  { title: "Holy Forever", key: "Db", bpm: 72, meter: "4/4", parts: "I V1 PC1 PC2 C1 V2 T C1 C2 PC1 PC2 PC1 PC2 C1 C2 T E", sounds: sounds("pplllplllbbbbgggg") },
  { title: "King of Kings", key: "D", bpm: 68, meter: "4/4", parts: "I V1 TA C TA V2 TA C TA V3 V4 TA C T O E" },
  { title: "Living Hope", key: "Eb", bpm: 72, meter: "4/4", parts: "I V1 PC1 INT V2 PC2 C C BD V3 V3 T VP C C T T E", sounds: sounds("pccbccllpplblllbbp") },
  { title: "Trust in God", key: "C", bpm: 74, meter: "6/8", parts: "I V1 V2 C VP V3 V4 C INT B C B INST C E" },
  { title: "Way Maker", key: "E", bpm: 68, meter: "4/4", parts: "I V1 C V2 V3 C R C B C R C INST R E", sounds: sounds("ppcppcllblllblp") },
  { title: "What a Beautiful Name", key: "D", bpm: 68, meter: "4/4", parts: "V1 C V2 C T INST INST INST B B B B C B B C T T E" },
];
