import type { PlatformBlock, PlatformTranslation, SongSnapshot } from "@/types/recipe";

/**
 * The rig the Sunday set builder uses when a player doesn't bring their own.
 *
 * It follows docs/HELIX_BUILD_DEFAULTS.md. The EQs, comp, boost, amp, cab, and
 * hall are the settings Daniel tuned by ear in tests/fixtures/streets-daniel.hlx.
 * Two things differ, both for slower songs:
 *
 * - His Elephant Man delay tops out at 500 ms, so it can't hold a dotted eighth
 *   under 90 BPM. An Adriatic (1.8 s) takes its place.
 * - A second drive (Teemah) sits after the boost for the loudest parts. Its
 *   settings come from scripts/reference-preset.hlx, a player's own export.
 *
 * The mixes in each sound are our picks. Nobody has heard them on a Helix yet.
 */

let position = 0;
const block = (
  block_category: string,
  block_name: string,
  settings: PlatformBlock["settings"],
  extra: Partial<PlatformBlock> = {},
): PlatformBlock => ({ position: position++, block_category, block_name, original_gear: "", settings, notes: "", ...extra });

const FLAT = { "80Hz": 0, "240Hz": 0, "750Hz": 0, "2200Hz": 0, "6600Hz": 0, Level: 0 };
const HALL_RAW = { RoomSize: 2, Diffusion: 0.7, Damping: 3720, BassFreq: 100, BassBoost: 0, Motion: 0.29 };

const BOOST = "Top Secret OD";
const DRIVE = "Teemah";
const AMP = "A30 Fawn Brt";
const ECHO = "Adriatic Delay";
const QUARTER = "Vintage Digital";
const HALL = "Dynamic Hall";

/** One sound: which pedals are on, and how wet it is (percent). */
const sound = (
  name: string,
  notes: string,
  s: { boost?: boolean; drive?: boolean; echo: number; quarter?: number; hall: number; chVol?: number },
): SongSnapshot => ({
  name,
  notes,
  changes: [
    { block: BOOST, enabled: s.boost ?? false },
    { block: DRIVE, enabled: s.drive ?? false },
    { block: AMP, settings: { "Ch Vol": s.chVol ?? 8 } },
    { block: ECHO, settings: { Mix: s.echo } },
    { block: QUARTER, enabled: s.quarter !== undefined, settings: { Mix: s.quarter ?? 20 } },
    { block: HALL, settings: { Mix: s.hall } },
  ],
});

export const houseRig: PlatformTranslation = {
  notes: "",
  tempo_bpm: 72,
  helix_layout: "amp-ends-path-1",
  chain_blocks: [
    block("Volume/Pan", "Volume Pedal", { Pedal: 1 }, { hlx: { params: { VolumeTaper: false }, expression: { Pedal: "EXP2" } } }),
    block("EQ", "Cali Q Graphic", FLAT, { enabled: false, hlx: { model: "HD2_CaliQ" } }),
    block("Compressor", "Deluxe Comp", { Threshold: -36, Ratio: 2, Knee: 6, Attack: 60, Release: 910, Mix: 74, Level: 0 }),
    block("Distortion", BOOST, { Gain: 0.7, Level: 8.3 }, { hlx: { params: { Gain: 0.07, Level: 0.83 } } }),
    block("Distortion", DRIVE, { Gain: 2.6, Bass: 2, Treble: 3.8, Level: 4.3 }, {
      enabled: false,
      hlx: { model: "HD2_DistTeemah", params: { Gain: 0.26, Bass: 0.2, Treble: 0.38, Level: 0.43, Clipping: 1 } },
    }),
    block("Amp", AMP, {
      Drive: 6.8, Bass: 4, Treble: 5.9, Cut: 6.6, Presence: 4.4, Master: 10, "Ch Vol": 8,
      Bias: 6.7, BiasX: 5, Sag: 5.5, Hum: 4.4, Ripple: 5,
    }),
    block("Cab", "2x12 Blue Bell", { Distance: 2.75, LowCut: 90, HighCut: 15000, Level: 0 }, {
      hlx: { model: "HD2_CabMicIr_2x12BlueBell", params: { Mic: 0, Position: 0.39, Angle: 0 } },
    }),
    block("Delay", ECHO, { Time: "1/8 Dotted", Feedback: 30, Mix: 18 }, {
      hlx: { stereo: true, params: { Depth: 0.3, Rate: 0.5, Spread: 1, Scale: 1, Noise: 0, Headroom: 0, Level: 0, "BBD Size": 2 } },
    }),
    block("Delay", QUARTER, { Time: "1/4", Feedback: 30, Mix: 20 }, {
      hlx: { params: { Depth: 0.2, Rate: 0.2, BitDepth: 4, SampleRate: 3, Headroom: 0, Scale: 1, Level: 0 } },
    }),
    block("Reverb", HALL, { Mix: 30, Decay: 3, Predelay: 50, LowCut: 125, HighCut: 6500, Level: 0 }, { hlx: { params: HALL_RAW } }),
    block("EQ", "Cali Q Graphic (last)", FLAT, { enabled: false, hlx: { model: "HD2_CaliQ" } }),
  ],
  snapshots: [
    sound("PAD", "Volume swells. The echoes and the hall are at their biggest.", { echo: 26, quarter: 26, hall: 45 }),
    sound("CLEAN", "Picked verses and quiet chords.", { echo: 18, hall: 30 }),
    sound("LIFT", "First choruses. The boost comes on.", { boost: true, echo: 16, hall: 26 }),
    sound("BUILD", "Bridges on the way up. Both echoes run.", { boost: true, echo: 24, quarter: 18, hall: 32 }),
    sound("BIG", "Last choruses. Boost and drive together, and a drier room.", { boost: true, drive: true, echo: 14, hall: 22 }),
    sound("LEAD", "Melody lines over the full band.", { boost: true, drive: true, echo: 26, quarter: 16, hall: 28, chVol: 8.6 }),
  ],
};
