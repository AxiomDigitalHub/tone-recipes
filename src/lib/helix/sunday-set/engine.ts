/**
 * Sunday set builder: one Helix preset plus a set list in, one Helix preset per
 * song out.
 *
 * It never invents a sound. It takes a preset that already has named snapshots
 * (the player's own, or the house rig in rig.ts) and, for each song, puts those
 * snapshots in the order the church plays the song, names them after the song's
 * parts, sets the tempo, and picks delay notes that fit the meter. Every block
 * and knob it doesn't mention leaves exactly as it came in.
 *
 * No imports on purpose: scripts/build-sunday-set-page.ts puts this file on a
 * page as it is.
 */

/* ---------------------------------- Types --------------------------------- */

export type SoundId = "pad" | "clean" | "lift" | "build" | "big" | "lead";
export const SOUND_IDS: SoundId[] = ["pad", "clean", "lift", "build", "big", "lead"];

export interface Part {
  /** What the chart calls it: "Verse 1", "Bridge". */
  label: string;
  /** Index into the base preset's sounds. */
  sound: number;
  /** Bars, for the track cue file. Leave out if unknown. */
  bars?: number;
}

export interface Song {
  title: string;
  key: string;
  bpm: number;
  /** "4/4", "6/8", "3/4", "12/8". */
  meter: string;
  parts: Part[];
}

export interface BaseSound {
  /** Snapshot slot in the base preset, 0 to 7. */
  slot: number;
  name: string;
}

export interface PlannedSnapshot {
  name: string;
  sound: number;
}

export interface SongPlan {
  snapshots: PlannedSnapshot[];
  /** For each part of the song, which snapshot it uses (0 is the first). */
  steps: number[];
}

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

const PATHS = ["dsp0", "dsp1"] as const;
const MAX_SNAPSHOTS = 8;
const MAX_NAME = 10;
const copy = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

/* ------------------------------- Base preset ------------------------------ */

/** Read a .hlx file, or say in plain words why it can't be used. */
export function readPreset(text: string): Json {
  let file: Json;
  try {
    file = JSON.parse(text);
  } catch {
    throw new Error("That isn't a Helix preset. Choose a file that ends in .hlx, exported from HX Edit.");
  }
  if (file?.schema !== "L6Preset" || !file.data?.tone?.dsp0) {
    throw new Error("That isn't a single Helix preset. Export one preset from HX Edit, not a whole set list.");
  }
  if (!Array.from({ length: MAX_SNAPSHOTS }, (_, i) => file.data.tone[`snapshot${i}`]).every(Boolean)) {
    throw new Error("This preset doesn't have eight snapshots, so it isn't from a Helix Floor, LT, or Rack.");
  }
  return file;
}

/** The sounds a preset already holds: its snapshots, minus unused copies. */
export function soundsIn(file: Json): BaseSound[] {
  const tone = file.data.tone;
  const all = Array.from({ length: MAX_SNAPSHOTS }, (_, slot) => ({ slot, snap: tone[`snapshot${slot}`] as Json }))
    .filter(({ snap }) => snap["@valid"] !== false && snap.blocks);
  const named = all.filter(({ snap }) => !/^snapshot \d$/i.test(String(snap["@name"])));
  const seen = new Set<string>();
  const kept = named.length > 0
    ? named
    : all.filter(({ snap }) => {
        const state = JSON.stringify([snap.blocks, snap.controllers ?? null]);
        return !seen.has(state) && Boolean(seen.add(state));
      });
  return kept.map(({ slot, snap }) => ({ slot, name: String(snap["@name"]) }));
}

/** Words players put in snapshot names, most telling first. */
const SOUND_WORDS: Record<SoundId, RegExp[]> = {
  pad: [/pad|swell|ambi|wash|shimmer/i, /verb|intro|soft/i],
  clean: [/^(clean|cln|clear)\b/i, /clean|cln|verse/i],
  lift: [/lift|^(drive|drv|crunch|rhythm)$/i, /drive|drv|crunch|rhythm|chorus/i],
  build: [/build|bridge/i],
  big: [/big|huge|drive ?(\+|2)|rock|heavy|full/i, /boost|fuzz/i],
  lead: [/lead|solo/i],
};
/** Where to look next when a preset has no such sound. */
const NEXT_BEST: Record<SoundId, SoundId[]> = {
  pad: ["clean", "lift"],
  clean: ["pad", "lift"],
  lift: ["big", "build", "lead", "clean"],
  build: ["lift", "big", "lead", "clean"],
  big: ["lift", "lead", "build", "clean"],
  lead: ["big", "lift", "build", "clean"],
};

/** Match each of our six jobs to one of the preset's own sounds, by name. */
export function matchSounds(sounds: BaseSound[]): Record<SoundId, number> {
  const byName = (id: SoundId) => {
    for (const words of SOUND_WORDS[id]) {
      const i = sounds.findIndex((s) => words.test(s.name));
      if (i !== -1) return i;
    }
    return -1;
  };
  const result = {} as Record<SoundId, number>;
  for (const id of SOUND_IDS) {
    const hit = [id, ...NEXT_BEST[id]].map(byName).find((i) => i !== -1);
    result[id] = hit ?? 0;
  }
  return result;
}

/* ------------------------------ Reading a song ----------------------------- */

const KINDS: [RegExp, string, string, string][] = [
  // what people type, full word, snapshot name, and initials for a second sound
  [/^(i|intro)$/, "Intro", "INTRO", "IN"],
  [/^(v|vs|verse)$/, "Verse", "VERSE", "V"],
  [/^(pc|pre|prechorus|pre-chorus|pre chorus)$/, "Pre-Chorus", "PRE", "PC"],
  [/^(c|ch|cho|chorus)$/, "Chorus", "CHORUS", "CH"],
  [/^(b|br|bridge)$/, "Bridge", "BRIDGE", "BR"],
  [/^(r|ref|refrain)$/, "Refrain", "REFRAIN", "RF"],
  [/^(t|tag)$/, "Tag", "TAG", "TAG"],
  [/^(ta|turn|turnaround)$/, "Turnaround", "TURN", "TA"],
  [/^(int|interlude)$/, "Interlude", "INTER", "INT"],
  [/^(inst|instrumental|solo)$/, "Instrumental", "INSTR", "INS"],
  [/^(vp|vamp)$/, "Vamp", "VAMP", "VP"],
  [/^(bd|down|breakdown)$/, "Breakdown", "DOWN", "BD"],
  [/^(o|out|outro)$/, "Outro", "OUTRO", "OUT"],
  [/^(e|end|ending)$/, "Ending", "ENDING", "END"],
];

interface Kind { word: string; short: string; initials: string; number: string }

function kindOf(label: string): Kind {
  const m = label.trim().match(/^(.*?)\s*(\d*)$/)!;
  const typed = m[1].toLowerCase();
  const known = KINDS.find(([re]) => re.test(typed));
  if (known) return { word: known[1], short: known[2], initials: known[3], number: m[2] };
  const word = m[1].trim() || label.trim();
  const short = word.toUpperCase().slice(0, 7).trim();
  return { word, short, initials: short.slice(0, 3), number: m[2] };
}

/** "I V1 C x2 B" or "Intro, Verse 1, Chorus x2, Bridge" -> labels and bars. */
export function readParts(text: string): { label: string; bars?: number }[] {
  const pieces = /[,;>|\n]/.test(text)
    ? text.split(/[,;>|\n]+/)
    : text.replace(/\s+(x\d+|\(\d+\))/gi, "$1").split(/\s+/);
  const out: { label: string; bars?: number }[] = [];
  for (const raw of pieces) {
    let piece = raw.trim();
    if (!piece) continue;
    const bars = piece.match(/\((\d+)(?:\s*bars?)?\)/i);
    piece = piece.replace(/\(\d+(?:\s*bars?)?\)/i, "").trim();
    const times = piece.match(/\s*x\s*(\d+)$/i);
    piece = piece.replace(/\s*x\s*\d+$/i, "").trim();
    if (!piece) continue;
    const { word, number } = kindOf(piece);
    const label = number ? `${word} ${number}` : word;
    const count = Math.min(times ? Number(times[1]) : 1, 16);
    for (let i = 0; i < count; i++) out.push(bars ? { label, bars: Number(bars[1]) } : { label });
  }
  return out.slice(0, 40);
}

/**
 * Our starting guess at a sound for each part: quiet at the ends, and each
 * return of a chorus or bridge a step bigger than the last.
 */
export function suggestSounds(labels: string[]): SoundId[] {
  const words = labels.map((l) => kindOf(l).word);
  const total = (w: string) => words.filter((x) => x === w).length;
  const seen: Record<string, number> = {};
  const firstBridge = words.indexOf("Bridge");
  return words.map((w, i) => {
    const pass = (seen[w] = (seen[w] ?? 0) + 1);
    const last = pass === total(w);
    const late = firstBridge !== -1 && i > firstBridge;
    switch (w) {
      case "Intro": case "Breakdown": case "Outro": case "Ending": return "pad";
      case "Verse": case "Pre-Chorus": return pass === 1 && w === "Verse" && words[0] === "Verse" ? "pad" : "clean";
      case "Chorus": case "Refrain": return late || (last && pass > 2) ? "big" : "lift";
      case "Bridge": return last && pass > 1 ? "big" : "build";
      case "Instrumental": case "Interlude": return late ? "lead" : "build";
      case "Vamp": return "build";
      case "Turnaround": return "clean";
      case "Tag": return "pad";
      default: return "clean";
    }
  });
}

/* ------------------------------ Planning a song ---------------------------- */

const fit = (name: string) => name.slice(0, MAX_NAME).trim();

/**
 * Turn the song's parts into at most eight snapshots. Parts that share a word
 * and a sound share a snapshot, so a repeated chorus is always the same switch.
 */
export function planSong(song: Song, soundNames: string[]): SongPlan {
  const kinds = song.parts.map((p) => kindOf(p.label));
  // How many different sounds each word needs, to know when a name needs more.
  const perWord = new Map<string, number[]>();
  song.parts.forEach((p, i) => {
    const list = perWord.get(kinds[i].short) ?? [];
    if (!list.includes(p.sound)) list.push(p.sound);
    perWord.set(kinds[i].short, list);
  });

  const snapshots: (PlannedSnapshot & { key: string })[] = [];
  const steps = song.parts.map((p, i) => {
    const { short, initials } = kinds[i];
    const key = `${short}|${p.sound}`;
    let at = snapshots.findIndex((s) => s.key === key);
    if (at === -1) {
      // A chorus's first sound is CHORUS. Its second is CH BIG, or CHORUS 2
      // when the player's own snapshot is already named after a part.
      const first = perWord.get(short)![0] === p.sound;
      const tail = (soundNames[p.sound] ?? "").toUpperCase();
      const named = KINDS.some(([, , s]) => tail.startsWith(s));
      const name = first || named ? short : `${initials} ${tail}`;
      at = snapshots.push({ key, name: fit(name), sound: p.sound }) - 1;
    }
    return at;
  });

  // Too many for the Helix: join the ones that sound the same, latest first.
  const join = (from: number, into: number) => {
    snapshots.splice(from, 1);
    for (let i = 0; i < steps.length; i++) {
      if (steps[i] === from) steps[i] = into;
      else if (steps[i] > from) steps[i]--;
    }
  };
  while (snapshots.length > MAX_SNAPSHOTS) {
    let from = -1;
    let into = -1;
    for (let i = snapshots.length - 1; i > 0 && from === -1; i--) {
      const twin = snapshots.findIndex((s, j) => j < i && s.sound === snapshots[i].sound);
      if (twin !== -1) { from = i; into = twin; }
    }
    if (from === -1) throw new Error("A Helix holds eight snapshots, and this song asks for more than eight sounds.");
    join(from, into);
  }

  // Two snapshots can't share a name, or the player can't tell them apart.
  const used = new Map<string, number>();
  for (const s of snapshots) {
    const n = (used.get(s.name) ?? 0) + 1;
    used.set(s.name, n);
    if (n > 1) s.name = `${s.name.slice(0, MAX_NAME - 2).trim()} ${n}`;
  }
  return { snapshots: snapshots.map(({ name, sound }) => ({ name, sound })), steps };
}

/* ---------------------------------- Delays --------------------------------- */

/** Helix's own numbers for delay notes, and how long each is in quarter notes. */
const NOTES: Record<number, { name: string; quarters: number }> = {
  1: { name: "whole note", quarters: 4 },
  2: { name: "dotted half", quarters: 3 },
  3: { name: "half note", quarters: 2 },
  4: { name: "half triplet", quarters: 4 / 3 },
  5: { name: "dotted quarter", quarters: 1.5 },
  6: { name: "quarter", quarters: 1 },
  7: { name: "quarter triplet", quarters: 2 / 3 },
  8: { name: "dotted eighth", quarters: 0.75 },
  9: { name: "eighth", quarters: 0.5 },
  10: { name: "eighth triplet", quarters: 1 / 3 },
  11: { name: "dotted sixteenth", quarters: 0.375 },
  12: { name: "sixteenth", quarters: 0.25 },
};

/**
 * In 6/8 a dotted eighth lands between the notes, and a plain quarter crosses
 * the beat. An eighth and a dotted quarter land on them. This holds when the
 * tempo counts quarter notes, which is how MultiTracks lists 6/8 songs.
 */
const IN_SIX: Record<number, number> = { 8: 9, 6: 5 };
const isSix = (meter: string) => /^(6|9|12)\/8$/.test(meter);

/**
 * Longest time each delay can hold, in ms. The Helix halves a note that
 * doesn't fit. From Line 6's DL4 MkII table, which uses the same model names;
 * see content/blog/delay-max-time-per-model-slow-tempo.mdx.
 */
const LONGEST: [RegExp, string, number][] = [
  [/^HD2_DelayBucketBrigade/, "Bucket Brigade", 300],
  [/^HD2_DelayElephantMan/, "Elephant Man", 500],
  [/^HD2_DelayAdriatic/, "Adriatic", 1800],
  [/^HD2_DelayTransistorTape/, "Transistor Tape", 2000],
  [/^HD2_DelayCosmosEcho/, "Cosmos Echo", 2000],
  [/^HD2_DelayVintageDigital/, "Vintage Digital", 4000],
];
const isDelay = (b: Json) => /^(HD2|VIC)_Delay/.test(String(b?.["@model"] ?? ""));
const delayName = (model: string) =>
  LONGEST.find(([re]) => re.test(model))?.[1] ??
  model.replace(/^(HD2|VIC)_Delay/, "").replace(/V\d$/, "").replace(/([a-z])([A-Z])/g, "$1 $2");

export interface DelayRow { name: string; note: string; ms: number | null; problem?: string }

/** Set every tap-tempo delay for this song, and say what it plays. */
function setDelays(tone: Json, song: Song): DelayRow[] {
  const rows: DelayRow[] = [];
  for (const path of PATHS) {
    const blocks = tone[path] as Json;
    for (const key of Object.keys(blocks ?? {}).filter((k) => /^block\d+$/.test(k))) {
      const b = blocks[key] as Json;
      if (!isDelay(b)) continue;
      const name = delayName(b["@model"]);
      const on = Array.from({ length: MAX_SNAPSHOTS }, (_, i) => tone[`snapshot${i}`])
        .some((s) => s["@valid"] !== false && s.blocks?.[path]?.[key] === true);
      if (b.TempoSync1 !== true || !NOTES[b.SyncSelect1]) {
        if (on) {
          rows.push({
            name, note: "set in milliseconds", ms: null,
            problem: `${name} is set in milliseconds, so it won't follow the song's tempo. Press its Time knob on the Helix to switch it to a note, then export the preset again.`,
          });
        }
        continue;
      }
      if (isSix(song.meter) && IN_SIX[b.SyncSelect1]) {
        b.SyncSelect1 = IN_SIX[b.SyncSelect1];
        // A second side at 75% would fall off the 6/8 grid again.
        if (typeof b.Scale === "number" && b.Scale > 0.7 && b.Scale < 0.8) b.Scale = 1;
      }
      const note = NOTES[b.SyncSelect1];
      const ms = Math.round((note.quarters * 60000) / song.bpm);
      // What the block falls back to if someone turns the sync off. Left alone
      // where it's longer than any factory preset goes (about 1 second).
      if (ms <= 1000) b.Time = ms / 1000;
      if (!on) continue;
      const longest = LONGEST.find(([re]) => re.test(b["@model"]))?.[2];
      rows.push({
        name, note: note.name, ms,
        ...(longest && ms > longest && {
          problem: `${name} can't hold ${/^[aeiou]/.test(note.name) ? "an" : "a"} ${note.name} at ${song.bpm} BPM. It stops at ${longest} ms, so the Helix will play half that note. Use an Adriatic or a Vintage Digital for slow songs.`,
        }),
      });
    }
  }
  return rows;
}

/* ------------------------------ Writing a preset --------------------------- */

export interface BuiltSong {
  file: string;
  hlx: Json;
  plan: SongPlan;
  delays: DelayRow[];
}

/** Base preset + one song -> that song's preset. The base is left as it was. */
export function buildSong(base: Json, song: Song, order: number, modified = Math.floor(Date.now() / 1000)): BuiltSong {
  if (!(song.bpm >= 30 && song.bpm <= 240)) throw new Error(`${song.title}: the tempo needs to be between 30 and 240.`);
  if (song.parts.length === 0) throw new Error(`${song.title}: add at least one part, such as Verse 1.`);
  const sounds = soundsIn(base);
  const plan = planSong(song, sounds.map((s) => s.name));
  const hlx = copy(base);
  const tone = hlx.data.tone as Json;
  const from = (index: number) => {
    const sound = sounds[index];
    if (!sound) throw new Error(`${song.title}: this preset has no sound number ${index + 1}.`);
    return base.data.tone[`snapshot${sound.slot}`] as Json;
  };

  for (let i = 0; i < MAX_SNAPSHOTS; i++) {
    const planned = plan.snapshots[i];
    const snap = copy(from((planned ?? plan.snapshots[0]).sound));
    snap["@name"] = planned?.name ?? `SNAPSHOT ${i + 1}`;
    snap["@custom_name"] = Boolean(planned);
    snap["@valid"] = Boolean(planned);
    snap["@tempo"] = song.bpm;
    tone[`snapshot${i}`] = snap;
  }

  // The preset opens on the first part. Helix stores that state twice, in the
  // snapshot and in the blocks, and the two have to agree.
  tone.global["@tempo"] = song.bpm;
  tone.global["@current_snapshot"] = 0;
  const opening = tone.snapshot0 as Json;
  for (const path of PATHS) {
    for (const [key, on] of Object.entries(opening.blocks?.[path] ?? {})) {
      if (tone[path]?.[key]) tone[path][key]["@enabled"] = on;
      const pedal = tone.footswitch?.[path]?.[key];
      if (pedal && "@fs_enabled" in pedal) pedal["@fs_enabled"] = on;
    }
    for (const [key, knobs] of Object.entries((opening.controllers?.[path] ?? {}) as Json)) {
      for (const [knob, v] of Object.entries(knobs as Json)) {
        if (tone[path]?.[key] && knob in tone[path][key]) tone[path][key][knob] = (v as Json)["@value"];
      }
    }
  }

  const delays = setDelays(tone, song);
  const title = song.title.replace(/[^\w &'+-]/g, "").trim() || "Song";
  hlx.data.meta.name = `${order} ${title}${song.key ? ` ${song.key}` : ""}`.slice(0, 32).trim();
  hlx.data.meta.modifieddate = modified;
  return { file: `${String(order).padStart(2, "0")} ${title}.hlx`, hlx, plan, delays };
}

/* -------------------------------- Track cues ------------------------------- */

/** Quarter notes in a bar, for tempos that count quarter notes. */
export function quartersPerBar(meter: string): number {
  const m = meter.match(/^(\d+)\/(\d+)$/);
  return m ? (Number(m[1]) * 4) / Number(m[2]) : 4;
}

const TICKS = 480;

/**
 * A MIDI file that changes the Helix's snapshot at the start of each part.
 * Helix takes control change 69 with values 0 to 7 for snapshots 1 to 8.
 * Returns null unless every part has a bar count.
 */
export function cueFile(song: Song, plan: SongPlan, channel = 1): Uint8Array | null {
  if (song.parts.length === 0 || song.parts.some((p) => !p.bars)) return null;
  const bytes: number[] = [];
  const text = (s: string) => Array.from(s.replace(/[^\x20-\x7e]/g, "")).map((c) => c.charCodeAt(0));
  const length = (n: number) => {
    const out = [n & 0x7f];
    while ((n >>= 7)) out.unshift((n & 0x7f) | 0x80);
    return out;
  };
  const meta = (wait: number, type: number, data: number[]) => bytes.push(...length(wait), 0xff, type, ...length(data.length), ...data);

  const perQuarter = Math.round(60000000 / song.bpm);
  const [top, bottom] = song.meter.split("/").map(Number);
  meta(0, 0x03, text(`${song.title} Helix cues`));
  meta(0, 0x51, [perQuarter >> 16, (perQuarter >> 8) & 0xff, perQuarter & 0xff]);
  meta(0, 0x58, [top || 4, Math.log2(bottom || 4), 24, 8]);

  let wait = 0;
  song.parts.forEach((part, i) => {
    meta(wait, 0x06, text(part.label));
    bytes.push(0, 0xb0 | ((channel - 1) & 0x0f), 69, plan.steps[i]);
    wait = Math.round(part.bars! * quartersPerBar(song.meter) * TICKS);
  });
  meta(wait, 0x2f, []);

  const u32 = (n: number) => [(n >>> 24) & 0xff, (n >>> 16) & 0xff, (n >>> 8) & 0xff, n & 0xff];
  return new Uint8Array([
    ...text("MThd"), ...u32(6), 0, 0, 0, 1, TICKS >> 8, TICKS & 0xff,
    ...text("MTrk"), ...u32(bytes.length), ...bytes,
  ]);
}

/* -------------------------------- Stage sheet ------------------------------ */

/** The order of the set in plain text: each part, and the switch to press. */
export function stageSheet(set: { song: Song; built: BuiltSong }[], soundNames: string[]): string {
  const lines = ["SUNDAY SET", ""];
  set.forEach(({ song, built }, i) => {
    lines.push(`${i + 1}. ${song.title}   ${[song.key, `${song.bpm} BPM`, song.meter].filter(Boolean).join("   ")}`);
    song.parts.forEach((part, j) => {
      const at = built.plan.steps[j];
      // Two parts with the same sound need no press between them.
      const stay = j > 0 && song.parts[j - 1].sound === part.sound;
      const bars = part.bars ? `${part.bars} bars` : "";
      lines.push(`   ${part.label.padEnd(15)}${(stay ? "stay" : `press ${at + 1}`).padEnd(10)}${(soundNames[part.sound] ?? "").padEnd(12)}${bars}`.trimEnd());
    });
    for (const d of built.delays) lines.push(`   Delay: ${d.name}, ${d.note}${d.ms ? `, ${d.ms} ms` : ""}`);
    for (const d of built.delays) if (d.problem) lines.push(`   CHECK: ${d.problem}`);
    lines.push("");
  });
  return lines.join("\n");
}

/* ------------------------------------ Zip ---------------------------------- */

/** A plain zip with no compression, so the whole set is one download. */
export function zip(files: { name: string; data: Uint8Array }[]): Uint8Array {
  const table = Array.from({ length: 256 }, (_, n) => {
    for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
    return n >>> 0;
  });
  const crc = (d: Uint8Array) => {
    let c = 0xffffffff;
    for (const b of d) c = table[(c ^ b) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  };
  const le = (n: number, size: number) => Array.from({ length: size }, (_, i) => (n >>> (8 * i)) & 0xff);
  const body: Uint8Array[] = [];
  const index: Uint8Array[] = [];
  let at = 0;
  for (const { name, data } of files) {
    const title = new TextEncoder().encode(name);
    // Version 2.0, UTF-8 names, stored, dated Jan 1, 1980.
    const shared = [...le(20, 2), ...le(0x0800, 2), ...le(0, 2), ...le(0, 2), ...le(33, 2), ...le(crc(data), 4), ...le(data.length, 4), ...le(data.length, 4), ...le(title.length, 2), ...le(0, 2)];
    const head = new Uint8Array([...le(0x04034b50, 4), ...shared, ...title]);
    body.push(head, data);
    index.push(new Uint8Array([...le(0x02014b50, 4), ...le(20, 2), ...shared, ...le(0, 2), ...le(0, 2), ...le(0, 2), ...le(0, 4), ...le(at, 4), ...title]));
    at += head.length + data.length;
  }
  const size = index.reduce((n, d) => n + d.length, 0);
  const end = new Uint8Array([...le(0x06054b50, 4), ...le(0, 4), ...le(files.length, 2), ...le(files.length, 2), ...le(size, 4), ...le(at, 4), ...le(0, 2)]);
  const out = new Uint8Array(at + size + end.length);
  let pos = 0;
  for (const part of [...body, ...index, end]) { out.set(part, pos); pos += part.length; }
  return out;
}
