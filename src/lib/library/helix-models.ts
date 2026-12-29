import raw from "./helix-models.json";
import { HELIX_CLASSICS } from "./helix-classics";
import { blockMatches } from "./recipe-settings";

/** Line 6's model list for Helix 3.80. Rows: [group, name, based on, type, first version]. */
export type HelixGroup =
  | "amp" | "cab" | "drive" | "dynamics" | "eq" | "modulation" | "delay" | "reverb" | "pitch" | "filter" | "wah" | "volume" | "looper";

export interface HelixModel {
  group: HelixGroup;
  name: string;
  basedOn: string;
  type: string;
  version: string;
  /** /helix/models/<slug> when the model has its own page. */
  slug?: string;
}

export const HELIX_GROUPS: { id: HelixGroup; title: string; note: string }[] = [
  { id: "amp", title: "Amps and preamps", note: "Nrm, Brt, and Jump are the normal channel, the bright channel, and the two linked together. A preamp is the front half of an amp, used on its own." },
  { id: "cab", title: "Cabs", note: "The numbers are how many speakers and their size, so 4x12 is four 12-inch speakers. Legacy cabs are the older versions from before firmware 3.50." },
  { id: "drive", title: "Drives and distortion", note: "Overdrives, distortions, fuzzes, and boosts." },
  { id: "dynamics", title: "Compressors and gates", note: "A compressor evens out loud and soft notes. A gate cuts noise when you stop playing." },
  { id: "eq", title: "EQ", note: "Tone shaping outside the amp." },
  { id: "modulation", title: "Modulation", note: "Chorus, phaser, flanger, tremolo, vibrato, and rotary speaker." },
  { id: "delay", title: "Delay", note: "Echoes, from tape machines to digital racks." },
  { id: "reverb", title: "Reverb", note: "Springs, plates, rooms, and long ambient spaces." },
  { id: "pitch", title: "Pitch and synth", note: "Whammy effects, octaves, harmonies, and synth sounds." },
  { id: "filter", title: "Filters", note: "Envelope filters and other sweeping effects." },
  { id: "wah", title: "Wah", note: "Controlled with your expression pedal." },
  { id: "volume", title: "Volume and pan", note: "Utility blocks." },
  { id: "looper", title: "Loopers", note: "Record a part and play over it." },
];

export const HELIX_MODELS: HelixModel[] = (raw as string[][]).map(([group, name, basedOn, type, version]) => ({
  group: group as HelixGroup,
  name,
  basedOn,
  type,
  version,
  slug: group === "cab" ? undefined : HELIX_CLASSICS.find((c) => blockMatches(name, c.match))?.slug,
}));

export const helixModelsIn = (group: HelixGroup) => HELIX_MODELS.filter((m) => m.group === group);
