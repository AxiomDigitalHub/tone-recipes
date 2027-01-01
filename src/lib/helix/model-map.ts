import inventoryData from "../../../data/helix-inventory.json";

/**
 * Mapping from human-readable Helix block names (as used in recipe data
 * and the official Line 6 model list) to internal Helix model IDs
 * (HD2_<Category><ModelName> or VIC_* format) used in .hlx preset files.
 *
 * Single source of truth: data/helix-inventory.json — generated from
 * the Line 6 official model list + the 256-preset factory corpus by
 * scripts/build-helix-inventory.ts.
 *
 * To add a new block: capture a real factory preset that uses it,
 * re-run the harvest + inventory builder, and the new entry appears
 * here automatically. Do NOT add speculative IDs — HX Edit rejects
 * unknown IDs at load and the whole preset becomes unloadable.
 *
 * The LEGACY_ALIASES block below provides shorthand names for older
 * recipe data (e.g. "Brit J-800" → JCM 2204, "Plate" → legacy plate
 * reverb) that pre-date the inventory.
 */
type InventoryEntry = {
  helixName: string;
  category: string;
  modelId: string | null;
  realWorldGear: string;
  manufacturer: string;
  verified: boolean;
  corpusCount: number;
};

function buildInventoryMap(): Record<string, string> {
  const map: Record<string, string> = {};
  const data = inventoryData as { inventory: InventoryEntry[] };
  for (const entry of data.inventory) {
    if (!entry.modelId || !entry.helixName) continue;
    // Skip auto-generated "(corpus-only)" entries — those are corpus
    // models we couldn't match to an official Line 6 name. They're
    // verified IDs but don't have user-friendly names yet.
    if (entry.helixName.includes("(corpus-only)")) continue;
    // Don't clobber a previous mapping with a less-frequent one
    if (map[entry.helixName] && entry.corpusCount === 0) continue;
    map[entry.helixName] = entry.modelId;
  }
  return map;
}

const INVENTORY_MAP = buildInventoryMap();

/**
 * Legacy / shorthand aliases. These supplement the inventory for
 * recipe data that uses non-canonical names. Inventory entries take
 * precedence — these are only used when a name isn't in the inventory.
 */
const LEGACY_ALIASES: Record<string, string> = {
  // ── Amps ──────────────────────────────────────────────────────────────
  "US Double Nrm": "HD2_AmpUSDoubleNrm",
  "US Deluxe Vib": "HD2_AmpUSDeluxeVib",
  "US Deluxe Nrm": "HD2_AmpUSDeluxeNrm",
  "US Small Tweed": "HD2_AmpTweedBluesBrt",
  "Brit Plexi Brt": "HD2_AmpBritPlexiBrt",
  "Brit Plexi Nrm": "HD2_AmpBritPlexiNrm",
  "Brit 2204": "HD2_AmpBrit2204",
  "Brit J45 Nrm": "HD2_AmpBritJ45Nrm",
  "Brit J-800": "HD2_AmpBrit2204",
  "Essex A30": "HD2_AmpEssexA30",
  "A30 Fawn Brt": "HD2_AmpA30FawnBrt",
  "A30 Fawn Nrm": "HD2_AmpA30FawnNrm",
  "Derailed Ingrid": "HD2_AmpDerailedIngrid",
  "Cali Rectifire": "HD2_AmpCaliRectifire",
  "Cali Texas Ch1": "HD2_AmpCaliTexasCh1",
  "PV Panama": "HD2_AmpPVPanama",
  "Mesa .22": "HD2_AmpCaliIVR1",
  "Vibro Verb": "HD2_AmpUSDeluxeVib", // Vibro Verb mapped to closest Fender model
  "Laney Supergroup": "HD2_AmpBritJ45Brt", // Laney Supergroup approximation

  // ── Legacy Cabs (kept for backward compatibility with unmapped names) ──
  "2x12 Mail C12Q": "HD2_Cab2x12MailC12Q",
  "2x12 US Deluxe": "HD2_Cab2x12DoubleC12N",
  "2x12 Two Rock": "HD2_Cab2x12SilverBell",
  "2x10 US Deluxe": "HD2_Cab1x12USDeluxe",
  "2x10 Fender": "HD2_Cab2x12DoubleC12N",
  "1x15 Ampeg": "HD2_Cab2x15Brute",
  "1x8 Small Tweed": "HD2_Cab1x10PrincessCopperhead",
  "1x8 Champ": "HD2_Cab1x10PrincessCopperhead",
  "4x10 Tweed": "HD2_Cab4x10TweedP10R",
  "4x10 Bassman": "HD2_Cab4x10TweedP10R",

  // ── Distortion / Drive ────────────────────────────────────────────────
  "Scream 808": "HD2_DistScream808",
  "Minotaur": "HD2_DistMinotaur",
  "Arbitrator Fuzz": "HD2_DistArbitratorFuzz",
  "Triangle Fuzz": "HD2_DistTriangleFuzz",
  "Deez One Vintage": "HD2_DistDeezOneVintage",
  "Muff Fuzz": "HD2_DistRamsHead",
  "Kinky Boost": "HD2_DistKinkyBoost",
  "Distortion+": "HD2_DistStuporOD",
  "Deluxe Comp": "HD2_CompressorDeluxeComp",
  // ── Verified from real HX Edit exports ───────────────────────────────
  // Captured from a user export 2026-04-26. Block-specific param shapes:
  // - Volume Pedal: { Pedal: 0-1, VolumeTaper: boolean }
  // - Heir Apparent: { Gain, Tone, Level, Presence, Clipping: int,
  //   GainMod: int, Voltage: boolean }
  "Volume Pedal": "HD2_VolPanVol",
  "Heir Apparent": "HD2_DistHeirApparent",

  // ── Modulation ────────────────────────────────────────────────────────
  "70s Chorus": "HD2_Chorus70sChorus",
  "Script Mod Phase": "HD2_PhaserScriptModPhase",
  "Elephant Man": "HD2_DelayElephantMan",
  "Optical Trem": "HD2_TremoloOpticalTrem",

  // ── Delay ─────────────────────────────────────────────────────────────
  "Simple Delay": "HD2_DelaySimpleDelay",
  "Transistor Tape": "HD2_DelayTransistorTape",
  "Digital Delay": "HD2_DelayVintageDigitalV2",

  // ── Reverb ────────────────────────────────────────────────────────────
  "Plate Reverb": "HD2_ReverbPlate",

  // ── Wah ───────────────────────────────────────────────────────────────
  "Chrome": "HD2_WahChrome",

  // ── Pitch ─────────────────────────────────────────────────────────────
  "Pitch Wham": "HD2_PitchPitchWham",

  // ── Additional Amps (used in recipe translations) ─────────────────────
  "Soup Pro": "HD2_AmpSoupPro",
  "WhoWatt 100": "HD2_AmpWhoWatt100",
  "Tweed Blues Nrm": "HD2_AmpTweedBluesNrm",
  "US DLX 64": "HD2_AmpUSDeluxeVib",
  "Essex A30 TB": "HD2_AmpA30FawnBrt",
  "Brit 2203": "HD2_AmpBrit2203",
  "Cali 2C+ Lead": "HD2_AmpCaliIVLead",
  "Cali IV Lead": "HD2_AmpCaliIVLead",
  "Cali Texas Ch2": "HD2_AmpCaliTexasCh1",
  "Das Benzin Lead": "HD2_AmpDasBenzinMega",
  "Ampeg SVT Nrm": "HD2_AmpSVBeastNrm",
  "Deranged Master": "HD2_DistDerangedMaster",
  "Cartographer": "HD2_AmpCartographer",

  // ── Cabs (Legacy format: HD2_Cab) ──────────────────────────────────────
  "1x6 Soup Pro": "HD2_Cab1x6x9SoupProEllipse",
  "1x12 Field Coil": "HD2_Cab1x12FieldCoil",
  "1x12 Blue Bell": "HD2_Cab1x12BlueBell",
  "1x12 US Deluxe": "HD2_Cab1x12USDeluxe",
  "1x12 Cali EXT": "HD2_Cab1x12Lead80",
  "1x12 Mesa": "HD2_Cab1x12Lead80",
  "1x15 Ampeg B-15": "HD2_Cab2x15Brute",
  "1x15 Vibroverb": "HD2_Cab2x12DoubleC12N",
  "2x12 Blue Bell": "HD2_Cab2x12BlueBell",
  "2x12 Double C12N": "HD2_Cab2x12DoubleC12N",
  "2x12 Twin": "HD2_Cab2x12DoubleC12N",
  "4x10 Tweed P10R": "HD2_Cab4x10TweedP10R",
  "4x12 Greenback 25": "HD2_Cab4x12Greenback25",
  "4x12 XXL V30": "HD2_Cab4x12UberV30",
  "4x12 Uber V30": "HD2_Cab4x12UberV30",
  "4x12 Uber": "HD2_Cab4x12UberV30",
  "4x12 Greenback25": "HD2_Cab4x12Greenback25",
  "4x12 Green 25": "HD2_Cab4x12Greenback25",
  "4x12 Green": "HD2_Cab4x12Greenback25",
  "4x12 Cali V30": "HD2_Cab4X12CaliV30",
  "4x12 V30": "HD2_Cab4X12CaliV30",
  "4x12 1960 T75": "HD2_Cab4x121960T75",
  "4x12 WhoWatt": "HD2_Cab4x12WhoWatt100",
  "8x10 SVT": "HD2_Cab8x10SVBeast",

  // ── Additional Drive/Comp ────────────────────────────────────────────
  "Compulsive Drv": "HD2_DistCompulsiveDrive",
  "Vermin Dist": "HD2_DistVerminDist",
  "LA Studio Comp": "HD2_CompressorLAStudioComp",

  // ── Additional Modulation ────────────────────────────────────────────
  "PlastiChorus": "HD2_ChorusPlastiChorus",
  "Chorus CE-1": "HD2_Chorus70sChorus",
  "Searchlights": "HD2_ReverbSearchlights",

  // ── Additional Delay ─────────────────────────────────────────────────
  "Cosmos Echo": "HD2_DelayCosmosEcho",

  // ── Additional Reverb ────────────────────────────────────────────────
  "Glitz": "HD2_ReverbGlitz",
  "Plate": "HD2_ReverbPlate",
  "Spring": "HD2_ReverbSpring",
  // VIC_ namespace = newer-firmware reverb models. DynPlate is the
  // current-gen Plate algorithm (verified from a 2026-04-26 export).
  // Param shape: BassFreq (Hz), PreDelay (s), LowCut (Hz), VarDelayAmpl
  // (0-1), Damping (Hz), MatrFreq (0-1), Mix (0-1), BassBoost (0-1),
  // Level (dB), Decay (seconds — NOT 0-1 like HD2_ReverbPlate),
  // HighCut (Hz).
  "DynPlate": "VIC_DynPlate",
  "Dynamic Plate": "VIC_DynPlate",

  // ── Additional Wah ───────────────────────────────────────────────────
  "Teardrop 310": "HD2_WahTeardrop310",

  // ── EQ ────────────────────────────────────────────────────────────────
  "Parametric": "HD2_EQParametric",
  "Parametric EQ": "HD2_EQParametric",
  "Graphic EQ": "HD2_EQGraphic10Band",

  // ── Non-Helix platform block names (from other platforms in the data)
  // These appear in quad_cortex / fractal / katana / kemper translations
  // but we map them here as best-effort for any cross-reference usage.

  // Quad Cortex / Fractal / Katana / Kemper amp names
  "1959 SLP": "HD2_AmpBritPlexiBrt",
  "JCM800": "HD2_AmpBrit2204",
  "JTM45": "HD2_AmpBritJ45Nrm",
  "Marshall Major": "HD2_AmpBritPlexiBrt",
  "Twin Reverb": "HD2_AmpUSDoubleNrm",
  "Bassman": "HD2_AmpUSDeluxeNrm",
  "AC30 TB": "HD2_AmpEssexA30",
  "Two Rock": "HD2_AmpDerailedIngrid",
  "Champ": "HD2_AmpTweedBluesBrt",
  "Silvertone": "HD2_AmpTweedBluesBrt",
  "Hiwatt DR103": "HD2_AmpBritPlexiBrt",
  "Mesa Mark IIC+": "HD2_AmpCaliRectifire",
  "Mesa Mark I": "HD2_AmpCaliTexasCh1",
  "Randall Century": "HD2_AmpPVPanama",

  // Quad Cortex / Fractal / Katana drive/effect names
  "TS808 OD": "HD2_DistScream808",
  "TS808": "HD2_DistScream808",
  "Blues Driver": "HD2_DistMinotaur",
  "DS-1": "HD2_DistDeezOneVintage",
  "Fuzz Face": "HD2_DistArbitratorFuzz",
  "Small Clone": "HD2_Chorus70sChorus",
  "Rangemaster": "HD2_DistKinkyBoost",
  "Treble Boost": "HD2_DistKinkyBoost",
  "Mid Boost": "HD2_DistKinkyBoost",

  // Quad Cortex / Fractal / Katana wah names
  "Wah": "HD2_WahChrome",
  "Pedal Wah": "HD2_WahChrome",

  // Quad Cortex / Fractal / Katana delay names
  "Tape Delay": "HD2_DelayTransistorTape",
  "Tape Echo": "HD2_DelayTransistorTape",
  "Analog Delay": "HD2_DelaySimpleDelay",

  // Quad Cortex / Fractal / Katana mod names
  "CE-1": "HD2_Chorus70sChorus",
  "CE-1 Chorus": "HD2_Chorus70sChorus",
  "Chorus (CE-1)": "HD2_Chorus70sChorus",
  "Phase 90": "HD2_PhaserScriptModPhase",
  "Phaser": "HD2_PhaserScriptModPhase",

  // Quad Cortex / Fractal / Katana tremolo names
  "Tremolo": "HD2_TremoloOpticalTrem",

  // Quad Cortex / Fractal / Katana reverb names
  "Spring Reverb": "HD2_ReverbSpring",

  // Quad Cortex / Fractal / Katana pitch names
  "Whammy": "HD2_PitchPitchWham",
  "Pitch Shifter": "HD2_PitchPitchWham",

};

/**
 * The fully-merged map: inventory entries first, with legacy aliases
 * filling in any gaps. Legacy aliases yield to inventory entries on
 * key collision.
 */
export const HELIX_MODEL_MAP: Record<string, string> = {
  ...LEGACY_ALIASES,
  ...INVENTORY_MAP,
};

/**
 * Resolve a block name to its Helix model ID, or null if unverified.
 *
 * Rule: every model ID in HELIX_MODEL_MAP must come from a real Helix
 * preset file (HX Edit export). Speculating model IDs based on naming
 * patterns is not allowed — HX Edit rejects unknown IDs at load time
 * and the entire preset becomes unloadable. If a block isn't in the
 * map, the generator skips it (preserves loadability) rather than
 * falling back to a wrong-model ID.
 *
 * To add support for a new block: capture a real Helix preset that
 * uses it, copy the @model verbatim into HELIX_MODEL_MAP.
 */
export function resolveModelId(blockName: string): string | null {
  return HELIX_MODEL_MAP[blockName] ?? null;
}

/**
 * Find the WithPan variant of a legacy cab model ID, if one exists in
 * the corpus. Used by the generator's dual-mic emitter.
 *
 * Naming convention observed across the factory corpus:
 *   HD2_Cab<X>            (legacy, single-mic, @type: 2)
 *   HD2_CabMicIr_<X>WithPan  (current-gen, dual-mic-capable, @type: 4)
 *
 * E.g. HD2_Cab4x12Greenback25 → HD2_CabMicIr_4x12Greenback25WithPan
 *
 * Returns null if the input isn't a cab model ID or no WithPan variant
 * is present in the verified inventory. Verified IDs only — never
 * guesses.
 */
export function withPanVariant(legacyModelId: string): string | null {
  if (!legacyModelId.startsWith("HD2_Cab") || legacyModelId.includes("CabMicIr_")) {
    return null;
  }
  const suffix = legacyModelId.slice("HD2_Cab".length);
  const candidate = `HD2_CabMicIr_${suffix}WithPan`;
  // Only return if the candidate is in the inventory (verified loadable)
  const data = inventoryData as { inventory: InventoryEntry[] };
  const exists = data.inventory.some((e) => e.modelId === candidate);
  return exists ? candidate : null;
}

/**
 * Determine a Helix block category prefix from a block_category string.
 * Used when constructing a best-guess model ID for unmapped blocks.
 */
export function categoryToPrefix(category: string): string {
  const lower = category.toLowerCase();
  if (lower.includes("amp")) return "Amp";
  if (lower.includes("cab")) return "Cab";
  if (lower.includes("dist") || lower.includes("drive") || lower.includes("boost") || lower.includes("stomp")) return "Dist";
  if (lower.includes("delay")) return "Delay";
  if (lower.includes("reverb")) return "Reverb";
  if (lower.includes("mod") || lower.includes("chorus") || lower.includes("flang") || lower.includes("phas")) return "Mod";
  if (lower.includes("wah")) return "Wah";
  if (lower.includes("pitch")) return "Pitch";
  if (lower.includes("eq")) return "EQ";
  if (lower.includes("comp") || lower.includes("dyn")) return "Comp";
  if (lower.includes("trem")) return "Trem";
  return "Dist";
}

/**
 * Parameters whose values are stored in real units (Hz, dB, seconds,
 * integer indices, ratio numbers) in the .hlx format and pass through
 * VERBATIM. Lookup is case-insensitive on the trimmed input name.
 *
 * Verified against scripts/reference-preset-with-blocks.hlx, where
 * e.g. `Threshold: -37.099`, `Knee: 6`, `Ratio: 3`, `LowCut: 19.899`,
 * `HighCut: 16000`, `Mic: 2`, `Distance: 1`, `SyncSelect1: 6`.
 */
const RAW_UNIT_PARAMS = new Set([
  // Frequency cuts and center frequencies (Hz)
  "lowcut", "highcut", "bassfreq", "damping", "centerfreq",
  // Compressor real-unit params
  "ratio", "knee",
  // Discrete mic indices (single-mic format only — MicA/MicB are deprecated)
  "mic",
  // Cab placement
  "distance", "delay",
  // Discrete model selectors
  "headcaseselect", "syncselect", "syncselect1", "syncselect2",
  "mode", "speaker", "type", "clipping", "gainmod",
  // Reverb decay — context-dependent: HD2_ReverbPlate uses 0-1, the
  // newer VIC_DynPlate uses seconds (e.g. 2.0). Pass-through handles
  // both because 0-1 floats survive the pass-through unchanged.
  "decay",
  // Tempo / BPM
  "tempo", "bpm",
]);

/**
 * Params that can be negative (signed dB). Pass through as-is.
 */
const SIGNED_DB_PARAMS = new Set([
  "threshold", "level", "gain",
]);

/**
 * Compressor envelope times. The corpus stores these in **milliseconds** (the
 * form a player reads off the unit); the .hlx wants **seconds as a float**.
 *
 * Verified against `data/helix-corpus/models.json`, built from 256 real
 * presets: `HD2_CompressorDeluxeComp` shows `Attack 0.0001..0.072` and
 * `Release 0.064..2.009`.
 *
 * These used to have no rule at all, so they fell through to the closing
 * `Math.min(1, num)` clamp and every millisecond value — `Attack: 60`,
 * `Release: 910` — was emitted as **1.0**. Maximum attack, maximum release,
 * on every compressor in every generated preset. See
 * `docs/COMP_TIME_UNIT_MIGRATION.md`.
 */
const MS_TO_SECONDS_PARAMS = new Set([
  "attack", "release",
]);

/** Ceiling for a converted envelope time, in seconds. Real presets reach ~2s. */
const MAX_ENVELOPE_SECONDS = 4;

/**
 * Params that older recipes encode on a 0-100 percent scale (Feedback: 35
 * meaning 35%, Mix: 30 meaning 30%, etc.). Pro-template recipes use 0-1
 * floats here. The scaler below handles both: 0-1 inputs pass through,
 * (1, 100] inputs are divided by 100, > 100 clamps.
 *
 * The previous implementation did the opposite of correct — it divided
 * Mix by 100 even when the value was already 0.74, giving 0.0074. This
 * set fires only when the input is clearly > 1.
 */
const PERCENT_SCALE_PARAMS = new Set([
  "mix", "feedback", "wet", "wetdry", "wet/dry",
]);

/**
 * Scale a parameter value to the format Helix expects in .hlx files.
 *
 * Rules, in order:
 * 1. Real-unit params (Hz, ratios, integer indices) → pass through.
 * 2. Signed-dB params → pass through (preserves negatives).
 * 3. Booleans-as-strings → 0/1.
 * 4. Percentage strings ("50%") → divided by 100.
 * 5. Numbers already in [0, 1] → pass through.
 * 6. Numbers in (1, 10] → assumed legacy 0–10 knob, divided by 10.
 * 7. Anything else → clamped to [0, 1] (last-resort safety).
 *
 * The previous implementation aggressively divided every >1 value by
 * 10 and matched any param containing "mix" against a /100 rule. Both
 * destroyed pro-template recipes that already encode values correctly
 * (Threshold=-36 dB became 0; LowCut=19.9 Hz became 1; Mix=0.74 became
 * 0.0074). Both heuristics are removed.
 */
export function scaleParamValue(paramName: string, value: string | number): number {
  const lower = paramName.toLowerCase().trim();

  // Parse string inputs first
  let num: number;
  if (typeof value === "string") {
    const v = value.trim();
    if (v.endsWith("%")) {
      const n = parseFloat(v) / 100;
      return Math.max(0, Math.min(1, n));
    }
    const lv = v.toLowerCase();
    if (lv === "on" || lv === "true") return 1;
    if (lv === "off" || lv === "false") return 0;
    // Strip trailing unit suffix (ms, hz, db, s) for parsing
    const stripped = v.replace(/\s*(ms|hz|db|s)$/i, "");
    num = parseFloat(stripped);
    if (isNaN(num)) return 0.5;
  } else {
    num = value;
  }

  // Real-unit and signed-dB params: pass through verbatim
  if (RAW_UNIT_PARAMS.has(lower)) return num;
  if (SIGNED_DB_PARAMS.has(lower)) return num;

  // Compressor envelope times: corpus is in ms, the .hlx wants seconds.
  // Checked BEFORE the 0–1 pass-through so a legacy sub-second value
  // (Attack: 0.04, meaning 40 ms) still lands on 0.04 s rather than being
  // read as 0.04 ms. Deliberately not clamped to 1 — real presets run
  // releases past 2 seconds.
  if (MS_TO_SECONDS_PARAMS.has(lower)) {
    const seconds = num > 1 ? num / 1000 : num;
    return Math.max(0, Math.min(MAX_ENVELOPE_SECONDS, parseFloat(seconds.toFixed(6))));
  }

  // Already in 0–1 range — pro template values land here
  if (num >= 0 && num <= 1) return num;

  // Time params encoded as raw ms (e.g. 440 meaning 440ms): legacy
  // recipes used this format. Convert to the 0-1 normalized scale
  // Helix uses internally (rough heuristic: 1.0 ≈ 1 second).
  if (lower === "time" || lower === "delaytime" || lower === "predelay") {
    if (num > 1 && num <= 4000) return Math.max(0, Math.min(1, num / 1000));
    return Math.max(0, Math.min(1, num));
  }

  // Percent-scale params (Mix, Feedback) on legacy recipes
  if (PERCENT_SCALE_PARAMS.has(lower)) {
    if (num > 1 && num <= 100) return num / 100;
    return Math.max(0, Math.min(1, num));
  }

  // Legacy 0–10 knob value (Drive: 7, Bass: 5, etc.)
  if (num > 1 && num <= 10) {
    return Math.max(0, Math.min(1, num / 10));
  }

  // Out of any recognized range — clamp as last resort
  return Math.max(0, Math.min(1, num));
}

/**
 * Helix's own numbers for the note values a synced delay can follow
 * (`SyncSelect1` in the .hlx). The list runs from long to short.
 *
 * 1/1 = 1, 1/4 = 6, 1/8 = 9, and 1/16 Dotted = 11 were read off Line 6
 * factory presets next to the note names
 * (github.com/john-baxter-dev/fretwire/issues/24). 1/8 Dotted = 8 is from
 * github.com/Lboyd09/StompLab/pull/9. The others fill the gaps between
 * those five in the same order.
 */
const SYNC_NOTES: Record<string, { code: number; beats: number }> = {
  "1/1": { code: 1, beats: 4 },
  "1/2 dotted": { code: 2, beats: 3 },
  "1/2": { code: 3, beats: 2 },
  "1/2 triplet": { code: 4, beats: 4 / 3 },
  "1/4 dotted": { code: 5, beats: 1.5 },
  "1/4": { code: 6, beats: 1 },
  "1/4 triplet": { code: 7, beats: 2 / 3 },
  "1/8 dotted": { code: 8, beats: 0.75 },
  "1/8": { code: 9, beats: 0.5 },
  "1/8 triplet": { code: 10, beats: 1 / 3 },
  "1/16 dotted": { code: 11, beats: 0.375 },
  "1/16": { code: 12, beats: 0.25 },
};

/**
 * Read a delay time written as a note value ("1/4", "dotted 1/8",
 * "1/8 Dotted"). Returns null for anything else, such as 350 or "350ms".
 */
export function parseNoteValue(value: unknown): { code: number; beats: number } | null {
  if (typeof value !== "string" || !value.includes("/")) return null;
  const v = value.trim().toLowerCase().replace(/^(dotted|triplet)\s+(\S+)$/, "$2 $1");
  const note = SYNC_NOTES[v];
  if (!note) throw new Error(`Unknown note value for a delay: "${value}"`);
  return note;
}

/**
 * Normalize a parameter name from our human-readable format to a
 * Helix-style snake_case key (e.g. "Drive" -> "Drive", "Bass" -> "Bass").
 *
 * Helix uses PascalCase param names in the HLX JSON.
 */
/**
 * Reverb/delay models whose pre-delay param uses the capital-D key
 * `PreDelay` in the .hlx JSON. This is the MINORITY casing — verified
 * against data/helix-corpus/models.json, only the three VIC "Dyn"
 * reverbs use it. Every other model that has a pre-delay param (all
 * HD2_Reverb*, HD2_Chorus, AND VIC_ReverbRotating) uses lowercase-d
 * `Predelay`. HX Edit SILENTLY DROPS a param whose key casing doesn't
 * match the model's expected shape, so emitting `PreDelay` on an
 * HD2_ReverbSpring (which expects `Predelay`) discards the pre-delay
 * and the reverb runs at its default — the bug this map fixes.
 */
const PREDELAY_CAPITAL_D_MODELS = new Set<string>([
  "VIC_DynPlate",
  "VIC_ReverbDynAmbience",
  "VIC_ReverbDynRoom",
]);

/**
 * Resolve the correct pre-delay param key for a specific model.
 * Default is lowercase-d `Predelay` (the corpus majority, ~18:3);
 * the three VIC "Dyn" reverbs are the capital-D exception.
 */
export function resolvePredelayKey(modelId?: string): string {
  return modelId && PREDELAY_CAPITAL_D_MODELS.has(modelId)
    ? "PreDelay"
    : "Predelay";
}

/**
 * Known Helix param names that need exact casing.
 *
 * NOTE: `predelay` is intentionally NOT in this map — its casing is
 * model-dependent (see PREDELAY_CAPITAL_D_MODELS / resolvePredelayKey)
 * and is resolved inside normalizeParamName using the model context.
 */
const PARAM_NAME_MAP: Record<string, string> = {
  "biasx": "BiasX",
  "chvol": "ChVol",
  "ch vol": "ChVol",
  "lowcut": "LowCut",
  "low cut": "LowCut",
  "highcut": "HighCut",
  "high cut": "HighCut",
  "temposync1": "TempoSync1",
  "temposync2": "TempoSync2",
  "syncselect1": "SyncSelect1",
  "syncselect2": "SyncSelect2",
  "headcaseselect": "HeadcaseSelect",
  "earlyreflections": "EarlyReflections",
  "pedalposition": "PedalPosition",
  "pedal position": "PedalPosition",
  "roomsize": "RoomSize",
  "bassfreq": "BassFreq",
  // Volume Pedal + Heir Apparent params (verified 2026-04-26)
  "pedal": "Pedal",
  "volumetaper": "VolumeTaper",
  "voltage": "Voltage",
  "gainmod": "GainMod",
  "clipping": "Clipping",
  "presence": "Presence",
};

/**
 * Normalize a parameter name for the .hlx output.
 *
 * Strategy:
 * 0. Pre-delay is model-dependent: resolve `Predelay` vs `PreDelay`
 *    from the model context (see resolvePredelayKey). Emitting the
 *    wrong casing makes HX Edit silently drop the param.
 * 1. Explicit alias map (case-insensitive lookup) wins.
 * 2. If the input already has any uppercase letter past position 0,
 *    trust the author's casing — strip non-alphanumerics and pass
 *    through. This preserves PascalCase keys like `MicA`, `Position`,
 *    `EarlyReflections` that the previous implementation flattened.
 * 3. Otherwise (lowercase or space-separated), title-case each word.
 *
 * @param modelId  The resolved Helix model ID this param is being
 *                 emitted onto. Only consulted for pre-delay casing;
 *                 optional so callers with no model context still work.
 */
export function normalizeParamName(name: string, modelId?: string): string {
  const trimmed = name.trim();
  const lower = trimmed.toLowerCase();
  if (lower === "predelay" || lower === "pre delay") {
    return resolvePredelayKey(modelId);
  }
  if (PARAM_NAME_MAP[lower]) return PARAM_NAME_MAP[lower];

  // Author already supplied PascalCase / camelCase — preserve it.
  if (/[A-Z]/.test(trimmed.slice(1))) {
    return trimmed.replace(/[^a-zA-Z0-9]/g, "");
  }

  // Lowercase or space-separated — title-case each word.
  return trimmed
    .replace(/[^a-zA-Z0-9\s]/g, "")
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join("");
}
