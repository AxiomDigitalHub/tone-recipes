import { makeDspInfrastructure } from "./generate-hlx";

/**
 * Worship Set Pack Generator
 *
 * Generates a single Helix .hlx preset with 8 snapshots designed to cover
 * an entire worship setlist. Based on analysis of Worship Tutorials, Sunday
 * Shred, and GuitarforHISGLORY presets, plus the Set Patch Strategy research.
 *
 * Signal chain:
 *   Compressor → Klon (Minotaur) → Scream 808 → Essex A30 → 2x12 Blue Bell →
 *   70s Chorus → Transistor Tape (1/4) → Digital Delay (dotted 1/8) →
 *   Plate Reverb → Glitz Reverb
 *
 * A Helix path holds eight blocks, so the chain runs over both: everything
 * through the cab on path 1, everything after it on path 2.
 *
 * Snapshot format, from scripts/reference-preset.hlx (a real HX Edit export
 * that uses all eight): a block's on/off is a plain true or false. A knob
 * that moves is declared once in `controller` and then given a value in
 * every snapshot. Anything else is not the format Helix writes.
 *
 * Snapshot layout (names match the Helix snapshot LCD — 8 chars max):
 *   1. CLEAN    - Base clean, subtle reverb + quarter note delay
 *   2. DRIVE    - Light overdrive (Klon on), amp pushed slightly
 *   3. DRIVE+   - Medium drive (Klon + 808 stacked)
 *   4. LEAD     - Full drive, mid boost, solo delay
 *   5. CLN AMBI - Clean + big ambient reverb + dotted eighth delay
 *   6. AMB DRV  - Light drive + full ambient effects
 *   7. ROCK     - Heavier crunch for rock-influenced worship songs
 *   8. SWELLS   - Volume swells with max reverb + shimmer + delay
 */

/* ------------------------------------------------------------------ */
/*  Block definitions (the full signal chain)                          */
/* ------------------------------------------------------------------ */

interface BlockDef {
  key: string;           // our own id, used by SNAPSHOTS below
  model: string;         // Helix model ID
  type: number;          // 0=stomp, 1=amp, 2=cab, 7=time-based
  dsp: "dsp0" | "dsp1";  // Helix path 1 or path 2
  position: number;      // slot on that path, 0-7
  defaultParams: Record<string, number | boolean>;
}

const BLOCKS: BlockDef[] = [
  {
    key: "block0",
    model: "HD2_CompressorDeluxeComp",
    type: 0,
    dsp: "dsp0",
    position: 0,
    defaultParams: {
      Threshold: -36, Ratio: 2, Knee: 6, Attack: 0.012,
      Release: 0.1, Mix: 0.74, Level: 0,
    },
  },
  {
    key: "block1",
    model: "HD2_DistMinotaur",
    type: 0,
    dsp: "dsp0",
    position: 1,
    defaultParams: {
      Gain: 0.3, Tone: 0.55, Level: 0.5,
    },
  },
  {
    key: "block2",
    model: "HD2_DistScream808",
    type: 0,
    dsp: "dsp0",
    position: 2,
    defaultParams: {
      Gain: 0.35, Tone: 0.5, Level: 0.5,
    },
  },
  {
    key: "block3",
    model: "HD2_AmpEssexA30",
    type: 1,
    dsp: "dsp0",
    position: 3,
    defaultParams: {
      // No Mid: the Top Boost AC30 doesn't have one, and neither does the model.
      Drive: 0.35, Bass: 0.5, Treble: 0.6,
      Presence: 0.5, ChVol: 0.6, Master: 1,
      Bias: 0.55, BiasX: 0.5, Sag: 0.5, Hum: 0.5, Ripple: 0.5,
    },
  },
  {
    key: "block4",
    model: "HD2_Cab2x12BlueBell",
    type: 2,
    dsp: "dsp0",
    position: 4,
    defaultParams: {
      // This cab really does spell it with a space (15 of 15 factory presets).
      Distance: 1, LowCut: 19.9, "High Cut": 16000,
    },
  },
  {
    key: "block5",
    model: "HD2_Chorus70sChorus",
    type: 0,
    dsp: "dsp1",
    position: 0,
    defaultParams: {
      // The CE-1 has one chorus knob. It has no speed or depth of its own.
      ChorusIntensity: 0.4, Mix: 0.35, Level: 0, TempoSync1: false,
    },
  },
  {
    key: "block6",
    model: "HD2_DelayTransistorTape",
    type: 7,
    dsp: "dsp1",
    position: 1,
    defaultParams: {
      // Follows the tap tempo on a 1/4. Time is only used with sync off.
      TempoSync1: true, SyncSelect1: 6, Time: 0.5,
      Feedback: 0.35, Mix: 0.25, Level: 0, Headroom: 0, WowFlutter: 0.15,
    },
  },
  {
    key: "block7",
    model: "HD2_DelayVintageDigitalV2",
    type: 7,
    dsp: "dsp1",
    position: 2,
    defaultParams: {
      // Follows the tap tempo on a dotted 1/8.
      TempoSync1: true, SyncSelect1: 8, Time: 0.375,
      Feedback: 0.4, Mix: 0.3, Level: 0, Depth: 0,
    },
  },
  {
    key: "block8",
    model: "HD2_ReverbPlate",
    type: 7,
    dsp: "dsp1",
    position: 3,
    defaultParams: {
      Decay: 0.43, Mix: 0.23, Predelay: 0.07,
      LowCut: 125, HighCut: 6500, Level: 0,
    },
  },
  {
    key: "block9",
    model: "HD2_ReverbGlitz",
    type: 7,
    dsp: "dsp1",
    position: 4,
    defaultParams: {
      Decay: 0.7, Mix: 0.4, Predelay: 0.05,
      LowCut: 200, HighCut: 5000, Level: 0,
    },
  },
];

/* ------------------------------------------------------------------ */
/*  Snapshot definitions                                               */
/* ------------------------------------------------------------------ */

interface SnapshotDef {
  name: string;
  ledColor: number;
  blockOverrides: Record<string, {
    enabled: boolean;
    params?: Record<string, number | boolean>;
  }>;
}

/**
 * Helix's color codes for the ring around a snapshot switch. We color by how
 * hot the sound is: blue and green for clean, up to red for the lead.
 */
const LED = {
  red: 2, darkOrange: 3, lightOrange: 4, yellow: 5, green: 6, turquoise: 7, blue: 8,
} as const;

const SNAPSHOTS: SnapshotDef[] = [
  {
    name: "CLEAN",
    ledColor: LED.green,
    blockOverrides: {
      block0: { enabled: true },
      block1: { enabled: false },   // Klon off
      block2: { enabled: false },   // 808 off
      block3: { enabled: true, params: { Drive: 0.30, ChVol: 0.6 } },
      block4: { enabled: true },
      block5: { enabled: false },   // Chorus off
      block6: { enabled: true, params: { Mix: 0.2 } },   // Quarter note delay subtle
      block7: { enabled: false },   // Dotted eighth off
      block8: { enabled: true, params: { Mix: 0.2 } },   // Plate subtle
      block9: { enabled: false },   // Glitz off
    },
  },
  {
    name: "DRIVE",
    ledColor: LED.yellow,
    blockOverrides: {
      block0: { enabled: true },
      block1: { enabled: true, params: { Gain: 0.3 } },   // Klon ON low gain
      block2: { enabled: false },
      block3: { enabled: true, params: { Drive: 0.40, ChVol: 0.62 } }, // Amp pushed slightly
      block4: { enabled: true },
      block5: { enabled: false },
      block6: { enabled: true, params: { Mix: 0.22 } },
      block7: { enabled: false },
      block8: { enabled: true, params: { Mix: 0.23 } },
      block9: { enabled: false },
    },
  },
  {
    name: "DRIVE+",
    ledColor: LED.lightOrange,
    blockOverrides: {
      block0: { enabled: true },
      block1: { enabled: true, params: { Gain: 0.35 } },  // Klon ON
      block2: { enabled: true, params: { Gain: 0.3 } },   // 808 stacked ON
      block3: { enabled: true, params: { Drive: 0.45, ChVol: 0.64 } },
      block4: { enabled: true },
      block5: { enabled: false },
      block6: { enabled: true, params: { Mix: 0.22 } },
      block7: { enabled: false },
      block8: { enabled: true, params: { Mix: 0.25 } },
      block9: { enabled: false },
    },
  },
  {
    name: "LEAD",
    ledColor: LED.red,
    blockOverrides: {
      block0: { enabled: true },
      block1: { enabled: true, params: { Gain: 0.4, Level: 0.6 } }, // Klon hotter + level boost
      block2: { enabled: true, params: { Gain: 0.35 } },
      block3: { enabled: true, params: { Drive: 0.50, ChVol: 0.68 } },
      block4: { enabled: true },
      block5: { enabled: false },
      block6: { enabled: true, params: { Mix: 0.25, Feedback: 0.4 } }, // More delay for lead
      block7: { enabled: true, params: { Mix: 0.2 } },  // Dotted eighth adds space
      block8: { enabled: true, params: { Mix: 0.28 } },
      block9: { enabled: false },
    },
  },
  {
    name: "CLN AMBI",
    ledColor: LED.turquoise,
    blockOverrides: {
      block0: { enabled: true },
      block1: { enabled: false },
      block2: { enabled: false },
      block3: { enabled: true, params: { Drive: 0.28, ChVol: 0.58 } }, // Extra clean
      block4: { enabled: true },
      block5: { enabled: true, params: { Mix: 0.3 } },   // Chorus ON
      block6: { enabled: true, params: { Mix: 0.2 } },
      block7: { enabled: true, params: { Mix: 0.35, Feedback: 0.45 } }, // Big dotted eighth
      block8: { enabled: true, params: { Mix: 0.3, Decay: 0.55 } },
      block9: { enabled: true, params: { Mix: 0.35, Decay: 0.7 } },    // Glitz ON
    },
  },
  {
    name: "AMB DRV",
    ledColor: LED.yellow,
    blockOverrides: {
      block0: { enabled: true },
      block1: { enabled: true, params: { Gain: 0.3 } },
      block2: { enabled: false },
      block3: { enabled: true, params: { Drive: 0.38, ChVol: 0.62 } },
      block4: { enabled: true },
      block5: { enabled: true, params: { Mix: 0.25 } },
      block6: { enabled: true, params: { Mix: 0.22 } },
      block7: { enabled: true, params: { Mix: 0.3, Feedback: 0.4 } },
      block8: { enabled: true, params: { Mix: 0.28, Decay: 0.5 } },
      block9: { enabled: true, params: { Mix: 0.3, Decay: 0.65 } },
    },
  },
  {
    name: "ROCK",
    ledColor: LED.darkOrange,
    blockOverrides: {
      block0: { enabled: true },
      block1: { enabled: true, params: { Gain: 0.45, Level: 0.55 } },
      block2: { enabled: true, params: { Gain: 0.4 } },
      block3: { enabled: true, params: { Drive: 0.55, ChVol: 0.65 } }, // Push the AC30 harder
      block4: { enabled: true },
      block5: { enabled: false },
      block6: { enabled: true, params: { Mix: 0.18 } },  // Subtle delay
      block7: { enabled: false },
      block8: { enabled: true, params: { Mix: 0.2 } },
      block9: { enabled: false },
    },
  },
  {
    name: "SWELLS",
    ledColor: LED.blue,
    blockOverrides: {
      block0: { enabled: true },
      block1: { enabled: false },
      block2: { enabled: false },
      block3: { enabled: true, params: { Drive: 0.25, ChVol: 0.55 } }, // Very clean
      block4: { enabled: true },
      block5: { enabled: true, params: { Mix: 0.4 } },   // Lush chorus
      block6: { enabled: true, params: { Mix: 0.3, Feedback: 0.5 } },  // Big delay
      block7: { enabled: true, params: { Mix: 0.4, Feedback: 0.5 } },  // Big dotted eighth
      block8: { enabled: true, params: { Mix: 0.4, Decay: 0.7 } },     // Max plate
      block9: { enabled: true, params: { Mix: 0.5, Decay: 0.85 } },    // Glitz full shimmer
    },
  },
];

/* ------------------------------------------------------------------ */
/*  DT / Powercab (same as generate-hlx.ts)                             */
/* ------------------------------------------------------------------ */

const DT_SECTION = {
  "@dt_topology": 0, "@dt_tubeconfig": 0, "@model": "@dt",
  "@dt_channel": 0, "@dt_reverb": true, "@dt_poweramp": 1,
  "@dt_12ax7boost": 0, "@dt_bplusvoltage": 0, "@dt_feedbackcap": 0, "@dt_revmix": 0.25,
};

const POWERCAB_SECTION = {
  "@model": "@powercab", "@powercab_color": 0, "@powercab_mic": 0,
  "@powercab_flatlevel": 0, "@powercab_irlevel": -18, "@powercab_hicut": 20100,
  "@powercab_lowcut": 19.9, "@powercab_distance": 3, "@powercab_speakerlevel": -15,
  "@powercab_userir": 0, "@powercab_speaker": 0,
};

/* ------------------------------------------------------------------ */
/*  Generator                                                          */
/* ------------------------------------------------------------------ */

/** Helix Floor and LT's number for "this knob follows the snapshots". */
const SNAPSHOT_CONTROLLER = 19;

/** Block keys in the file count from block0 on each path. */
const fileKey = (block: BlockDef) => `block${block.position}`;

/** Every knob that at least one snapshot moves, per block. */
const movingParams = (block: BlockDef) => [
  ...new Set(SNAPSHOTS.flatMap((s) => Object.keys(s.blockOverrides[block.key].params ?? {}))),
];

/** A block's knobs in one snapshot: its base settings plus that snapshot's changes. */
const paramsIn = (block: BlockDef, snap: SnapshotDef) => ({
  ...block.defaultParams,
  ...snap.blockOverrides[block.key].params,
});

export function generateWorshipSetPack(presetName: string = "FK Worship"): string {
  const dsps: Record<BlockDef["dsp"], Record<string, unknown>> = {
    dsp0: makeDspInfrastructure(true),
    dsp1: makeDspInfrastructure(false),
  };
  // Path 1 feeds path 2, and path 2 goes to the outputs.
  (dsps.dsp0.outputA as Record<string, unknown>)["@output"] = 2;

  const controller: Record<BlockDef["dsp"], Record<string, Record<string, unknown>>> = {
    dsp0: {},
    dsp1: {},
  };

  for (const block of BLOCKS) {
    // The preset loads on snapshot 1, so the blocks are written in its
    // state. Helix stores the active snapshot in both places.
    const entry: Record<string, unknown> = {
      "@model": block.model,
      "@position": block.position,
      "@enabled": SNAPSHOTS[0].blockOverrides[block.key].enabled,
      "@path": 0,
      "@type": block.type,
      "@no_snapshot_bypass": false,
    };

    if (block.type === 0 || block.type === 7) entry["@stereo"] = false;
    if (block.type === 1) entry["@bypassvolume"] = 1;
    if (block.type === 7) entry["@trails"] = true;

    dsps[block.dsp][fileKey(block)] = { ...entry, ...paramsIn(block, SNAPSHOTS[0]) };

    const moving = movingParams(block);
    if (moving.length > 0) {
      controller[block.dsp][fileKey(block)] = Object.fromEntries(
        moving.map((param) => [
          param,
          // Every knob we move runs 0 to 1.
          { "@min": 0, "@max": 1, "@controller": SNAPSHOT_CONTROLLER, "@snapshot_disable": false },
        ]),
      );
    }
  }

  function makeSnapshot(snapDef: SnapshotDef) {
    const blocks: Record<string, Record<string, boolean>> = { dsp0: {}, dsp1: {} };
    const controllers: Record<string, Record<string, unknown>> = { dsp0: {}, dsp1: {} };

    for (const block of BLOCKS) {
      blocks[block.dsp][fileKey(block)] = snapDef.blockOverrides[block.key].enabled;

      const values: Record<string, number | boolean> = paramsIn(block, snapDef);
      const moving = movingParams(block);
      if (moving.length > 0) {
        controllers[block.dsp][fileKey(block)] = Object.fromEntries(
          moving.map((param) => [param, { "@fs_enabled": false, "@value": values[param] }]),
        );
      }
    }

    return {
      "@name": snapDef.name,
      "@tempo": 120,
      "@valid": true,  // ALL snapshots are valid in a set pack
      "@pedalstate": 2,
      "@ledcolor": snapDef.ledColor,
      "@custom_name": true,
      blocks,
      controllers,
    };
  }

  const hlx = {
    data: {
      meta: {
        name: presetName.slice(0, 32),
        application: "HX Edit",
        // Same pair as generate-hlx.ts, which notes that HX Edit refused
        // files carrying older values.
        build_sha: "7d01f5e",
        modifieddate: Math.floor(Date.now() / 1000),
        appversion: 58851328,
      },
      device: 2162692,
      tone: {
        variax: {
          "@model": "@variax", "@variax_model": 0, "@variax_magmode": true,
          "@variax_customtuning": false, "@variax_lockctrls": 0,
          "@variax_str1tuning": 0, "@variax_str2tuning": 0,
          "@variax_str3tuning": 0, "@variax_str4tuning": 0,
          "@variax_str5tuning": 0, "@variax_str6tuning": 0,
          "@variax_str1level": 1, "@variax_str2level": 1,
          "@variax_str3level": 1, "@variax_str4level": 1,
          "@variax_str5level": 1, "@variax_str6level": 1,
          "@variax_toneknob": -0.1, "@variax_volumeknob": -0.1,
        },
        dtdual: { ...DT_SECTION },
        dt0: { ...DT_SECTION },
        dt1: { ...DT_SECTION },
        powercabdual: { ...POWERCAB_SECTION },
        powercab0: { ...POWERCAB_SECTION },
        powercab1: { ...POWERCAB_SECTION },
        global: {
          "@model": "@global_params",
          "@topology0": "A", "@topology1": "A",
          "@cursor_dsp": 0, "@cursor_path": 0,
          "@cursor_position": 0, "@cursor_group": "block0",
          "@current_snapshot": 0, "@tempo": 120,
          "@pedalstate": 2, "@guitarpad": 0, "@guitarinputZ": 0,
          "@DtSelect": 2, "@PowercabMode": 0,
          "@PowercabSelect": 2, "@PowercabVoicing": 0,
        },
        snapshot0: makeSnapshot(SNAPSHOTS[0]),
        snapshot1: makeSnapshot(SNAPSHOTS[1]),
        snapshot2: makeSnapshot(SNAPSHOTS[2]),
        snapshot3: makeSnapshot(SNAPSHOTS[3]),
        snapshot4: makeSnapshot(SNAPSHOTS[4]),
        snapshot5: makeSnapshot(SNAPSHOTS[5]),
        snapshot6: makeSnapshot(SNAPSHOTS[6]),
        snapshot7: makeSnapshot(SNAPSHOTS[7]),
        controller,
        footswitch: {},
        dsp0: dsps.dsp0,
        dsp1: dsps.dsp1,
      },
    },
    meta: { original: 0, pbn: 0, premium: 0 },
    schema: "L6Preset" as const,
    version: 6,
  };

  return JSON.stringify(hlx, null, 2);
}

/** Snapshot names for the Setlist Mapper */
export const WORSHIP_SNAPSHOTS = SNAPSHOTS.map((s) => s.name);

/** Block names for documentation */
export const WORSHIP_CHAIN = [
  "Deluxe Comp", "Minotaur (Klon)", "Scream 808",
  "Essex A30 (AC30)", "2x12 Blue Bell", "70s Chorus",
  "Transistor Tape Delay (1/4)", "Vintage Digital Delay (dotted 1/8)",
  "Plate Reverb", "Glitz Reverb (Shimmer)",
];
