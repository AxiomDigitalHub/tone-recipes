/**
 * Katana effects and what Boss says each one is modeled on. Sources: the Tone
 * Studio manuals for MkII (Ver.2 to 4 software) and Gen 3. `basedOn` is empty
 * when Boss describes a sound and names no product. Don't fill those in.
 */
export type KatanaGen = "mk2" | "gen3";

export interface KatanaEffect {
  name: string;
  group: "Booster" | "Mod and FX" | "Delay" | "Reverb";
  basedOn?: string;
  /** Our words, for effects Boss doesn't tie to a product. */
  what?: string;
  gens: KatanaGen[];
}

const both: KatanaGen[] = ["mk2", "gen3"];
const e = (group: KatanaEffect["group"], name: string, basedOn?: string, what?: string, gens = both): KatanaEffect => ({ group, name, basedOn, what, gens });

export const KATANA_EFFECTS: KatanaEffect[] = [
  e("Booster", "Mid Boost", undefined, "A boost for the middle of your range, good for solos"),
  e("Booster", "Clean Boost", undefined, "A louder signal with little added color"),
  e("Booster", "Treble Boost", undefined, "A boost for the high end"),
  e("Booster", "Crunch OD", undefined, "A light, amp-like crunch"),
  e("Booster", "Natural OD", undefined, "A mild overdrive that stays close to your sound"),
  e("Booster", "Warm OD", undefined, "A smoother, rounder overdrive"),
  e("Booster", "Fat DS", undefined, "A thick distortion"),
  e("Booster", "Metal DS", undefined, "A distortion for heavy rhythm parts"),
  e("Booster", "Oct Fuzz", undefined, "A fuzz with extra harmonics on top"),
  e("Booster", "Distortion", undefined, "A basic distortion"),
  e("Booster", "Blues Drive", "Boss BD-2"),
  e("Booster", "Overdrive", "Boss OD-1"),
  e("Booster", "Turbo OD", "Boss OD-2"),
  e("Booster", "T-Scream", "Ibanez TS-808"),
  e("Booster", "Dist+", "MXR Distortion+"),
  e("Booster", "Guv DS", "Marshall Guv'nor"),
  e("Booster", "RAT", "Pro Co RAT"),
  e("Booster", "Metal Zone", "Boss MT-2"),
  e("Booster", "'60s Fuzz", "Fuzz Face"),
  e("Booster", "Muff Fuzz", "Electro-Harmonix Big Muff Pi"),
  e("Booster", "HM-2", "Boss HM-2", undefined, ["gen3"]),
  e("Booster", "Metal Core", "Boss ML-2", undefined, ["gen3"]),
  e("Booster", "Centa OD", "Klon Centaur", undefined, ["gen3"]),
  e("Mod and FX", "Uni-V", "Uni-Vibe"),
  e("Mod and FX", "Phaser 90E", "MXR EVH-90"),
  e("Mod and FX", "Flanger 117E", "MXR EVH-117"),
  e("Mod and FX", "DC-30", "Roland DC-30"),
  e("Mod and FX", "Wah 95E", "Dunlop EVH-95"),
  e("Mod and FX", "Pedal Wah: Cry Wah", "Cry Baby wah"),
  e("Mod and FX", "Pedal Wah: VO Wah", "Vox V846"),
  e("Mod and FX", "Comp: BOSS Comp", "Boss CS-3"),
  e("Mod and FX", "Comp: D-Comp", "MXR Dyna Comp"),
  e("Mod and FX", "Comp: Orange", "Dan Armstrong Orange Squeezer"),
  e("Mod and FX", "Limiter: Rack 160D", "dbx 160X"),
  e("Mod and FX", "Limiter: Vtg Rack U", "UREI 1178"),
  e("Mod and FX", "Graphic EQ", "Boss GE-10"),
  e("Mod and FX", "Chorus, Flanger, Phaser", undefined, "The three classic swirling effects"),
  e("Mod and FX", "Tremolo and Vibrato", undefined, "Tremolo pulses the volume, and vibrato bends the pitch"),
  e("Mod and FX", "Rotary", undefined, "A spinning organ speaker"),
  e("Mod and FX", "T.Wah and Auto Wah", undefined, "Wahs that move without a pedal"),
  e("Mod and FX", "Slow Gear", undefined, "Fades each note in, like a swell with your volume knob"),
  e("Mod and FX", "Slicer", undefined, "Chops a held chord into a rhythm"),
  e("Mod and FX", "Octave and Heavy Octave", undefined, "Adds lower notes under yours. Heavy Octave also works on chords"),
  e("Mod and FX", "Pitch Shifter and Harmonist", undefined, "Adds a second note, with Harmonist following the key you set"),
  e("Mod and FX", "Guitar Sim, AC Guitar Sim, and AC Processor", undefined, "Changes the character of the guitar you're playing"),
  e("Mod and FX", "Parametric EQ", undefined, "An EQ that can zero in on one range"),
  e("Mod and FX", "Ring Mod, Wave Synth, and Humanizer", undefined, "Metallic, synth, and talking sounds"),
  e("Mod and FX", "Pedal Bend", undefined, "Bends the pitch with an expression pedal"),
  e("Delay", "SDE-3000", "Roland SDE-3000"),
  e("Delay", "Digital, Pan, and Stereo", undefined, "Clear repeats. Pan and Stereo spread them left and right"),
  e("Delay", "Analog and Tape Echo", undefined, "Darker, warmer repeats that sit behind your playing"),
  e("Delay", "Reverse and Modulate", undefined, "Backward repeats, or repeats with a gentle wobble"),
  e("Reverb", "Plate", undefined, "A bright, dense reverb that flatters leads"),
  e("Reverb", "Room and Hall", undefined, "The sound of a small room or a large hall"),
  e("Reverb", "Spring", undefined, "The splashy reverb built into many vintage amps"),
  e("Reverb", "Modulate", undefined, "A hall-like reverb with movement in it"),
];
