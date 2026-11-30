/**
 * HTML templates for social cards. Look: the Nov 2026 redesign (sister site to
 * Diagram Wiring). Geist + Geist Mono only. Full-colour slides with a quiet texture,
 * drawn gear (gear-art.ts), dials with an arc, the script logo in the footer.
 *
 * Readability rules (Daniel, 2026-11-23). Keep them when editing:
 *   1. Text never sits on a busy pattern. The texture is one low-opacity layer.
 *   2. Nothing under 28px on a carousel slide.
 *   3. The cover is ONE claim and stops. Numbers and the payoff start on slide 2,
 *      so the cover no longer prints the slide1 fact chips. (A pin is a single
 *      image, so a pin still prints them.)
 *   4. Gear next to its dials stays straight. Covers mix straight and tilted.
 *
 * Rule (Mara #4): templates contain NO numbers in visible copy. Every visible
 * string arrives through a SlideSpec TextItem, which the gate checks. The delay
 * pedal's readout only ever shows a number taken from one of the cover's fact lines.
 */
import type { ChainNode, KnobCell, SlideGroup, SlideSpec, TextItem } from "../types";
import { GEAR_ART, LOGO_PATHS } from "./gear-art";

export const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@500&display=block";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const tx = (i?: TextItem) => (i ? esc(i.text) : "");

const INK = "#131416";
const INVERSE = "#0c0d0e";
const ON_INVERSE = "#f4f4f2";

// ── Theme: colour, texture, gear and framing for one carousel ───────────────

type Pattern = "wave" | "ripple" | "path" | "dots" | "stripes" | "plain";
type Frame = "straight" | "tiltL" | "tiltR";

export interface Theme {
  pattern: Pattern;
  bg: string;
  fg: string;
  /** Gear kinds for the cover art, in signal order. */
  gear: string[];
  frame: Frame;
  /** Knob positions per entry of `gear`, read from the recipe (see knobsFor). */
  gearPos?: (number | undefined)[][];
  /** Face name per entry of `gear` (FLANGER, ROOM…). */
  gearFace?: (string | undefined)[];
  /** Delay readout, only ever copied from a cover fact line. */
  disp?: string;
  unit?: string;
}

const PAL: Record<string, [string, string]> = {
  amber: ["#F3C567", "#B9770F"],
  teal: ["#A9D9CC", "#2D5A50"],
  blue: ["#BCD3EA", "#3E6C9C"],
  pink: ["#F1C1BC", "#B4473A"],
  lilac: ["#D2C8EC", "#6A58A8"],
  sand: ["#D8CDB6", "#9C8F74"],
  green: ["#C5DDB0", "#4F7A36"],
};

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Block category / chain tile label → gear drawing. */
export function gearFor(label: string): string {
  const l = label.toLowerCase();
  if (/delay|echo/.test(l)) return "delay";
  if (/reverb|verb/.test(l)) return "reverb";
  if (/pre.?amp/.test(l)) return "preamp";
  if (/cab|mic|\bir\b/.test(l)) return "cab";
  if (/amp/.test(l)) return "head";
  if (/comp|dynamic|gate/.test(l)) return "comp";
  if (/fuzz/.test(l)) return "fuzz";
  if (/dist|drive|boost/.test(l)) return "drive";
  if (/mod|chorus|trem|phas|flang|pitch|synth/.test(l)) return "mod";
  if (/\beq\b|filter/.test(l)) return "eq";
  if (/vol|wah|pan/.test(l)) return "vol";
  return "drive2";
}

/** The name printed on a drawing's face, so a flanger never reads "Chorus" and a room never reads "Spring". */
const FACE_TEXT: Record<string, string> = { mod: "CHORUS", reverb: "SPRING", drive: "OVERDRIVE" };
const FACE_NAMES: Record<string, [RegExp, string][]> = {
  mod: [[/flang/, "FLANGER"], [/phas/, "PHASER"], [/trem/, "TREMOLO"], [/rotary|leslie/, "ROTARY"], [/vibrato|\bvibe\b|univibe/, "VIBE"], [/chorus/, "CHORUS"]],
  reverb: [[/shimmer/, "SHIMMER"], [/plate/, "PLATE"], [/hall/, "HALL"], [/room|chamber/, "ROOM"], [/spring/, "SPRING"], [/ambien|cloud|swell|bloom/, "AMBIENT"]],
  drive: [[/distortion|\brat\b|\bds-?1\b|\bdist\b/, "DISTORTION"], [/overdrive|screamer|808|klon|blues|drive/, "OVERDRIVE"]],
};
export function faceFor(kind: string, text: string | undefined): string | undefined {
  const names = FACE_NAMES[kind];
  if (!names || !text) return undefined;
  const t = text.toLowerCase();
  const hit = names.map(([re, n]) => ({ n, at: t.search(re) })).filter((x) => x.at >= 0).sort((a, b) => a.at - b.at)[0];
  return hit?.n ?? (kind === "reverb" ? "REVERB" : kind === "mod" ? "MODULATION" : undefined);
}

/**
 * Which recipe setting each knob on a drawing stands for, in the drawing's knob order
 * (gear-art.ts / src/lib/gear/draw.ts). A knob with no matching setting keeps its
 * neutral default, so a drawn dial never borrows an unrelated setting's position.
 */
const KNOB_ROLES: Record<string, RegExp[]> = {
  head: [/^(drive|gain)$/, /^bass$/, /^mid(dle)?$/, /^treble$/, /^presence$/, /^(chvol|channelvolume|master|volume)$/],
  comp: [/^(sustain|sensitivity|compression|comp|peakreduction)$/, /^(level|output|outputlevel)$/],
  drive: [/^(drive|gain|distortion|dist|boost)$/, /^tone$/, /^(level|volume|output)$/],
  fuzz: [/^(fuzz|sustain|gain)$/, /^(volume|level)$/],
  mod: [/^(rate|speed)$/, /^(depth|width|intensity)$/],
  delay: [/^time$/, /^(feedback|repeats|regen)$/, /^mix$/],
  reverb: [/^mix$/, /^decay$/, /^predelay$/],
};
KNOB_ROLES.amp = KNOB_ROLES.preamp = KNOB_ROLES.head;
KNOB_ROLES.drive2 = KNOB_ROLES.drive;
KNOB_ROLES.delay2 = KNOB_ROLES.delay;

type KnobSource = Pick<KnobCell, "label" | "pos" | "fader">;
export function knobsFor(kind: string, cells: KnobSource[] | undefined): (number | undefined)[] {
  const roles = KNOB_ROLES[kind];
  if (!roles || !cells) return [];
  const norm = (l: string) => l.toLowerCase().replace(/[^a-z]/g, "");
  return roles.map((re) => cells.find((c) => !c.fader && c.pos !== undefined && re.test(norm(c.label)))?.pos);
}

/** The first block in the carousel drawn as `kind`: its knobs, from a chain node or a settings group. */
function blockForKind(specs: SlideSpec[], kind: string): { cells?: KnobSource[]; text?: string } {
  for (const s of specs) {
    const node = s.chain?.nodes.find((n) => !n.off && gearFor(n.kind.text) === kind);
    if (node) return { cells: node.knobs, text: [node.name.text, node.gear?.text, node.kind.text].join(" ") };
    const g = s.groups?.find((x) => gearFor(groupCategory(x)) === kind);
    if (g) return { cells: g.cells, text: groupText(g) };
  }
  // Knob-card tables ("Gain | 2", "Middle | 5"): plain 0–10 amp settings drive the dials too.
  for (const s of specs) {
    const rows = s.table?.rows.filter((r) => r.cells.length === 2) ?? [];
    const cells = rows
      .map((r) => ({ label: r.cells[0].text, v: Number(r.cells[1].text) }))
      .filter((c) => Number.isFinite(c.v) && c.v >= 0 && c.v <= 10)
      .map((c) => ({ label: c.label, pos: c.v / 10 }));
    if (cells.length >= 3 && knobsFor(kind, cells).some((p) => p !== undefined)) return { cells };
  }
  return {};
}
const groupText = (g: SlideGroup) => [g.title.text, g.subtitle?.text, g.tag?.text].filter(Boolean).join(" ");
const cellsForKind = (specs: SlideSpec[], kind: string) => blockForKind(specs, kind).cells;

const TOPICS: [RegExp, string, Pattern, string][] = [
  [/piezo|acoustic|quack|\beq\b|high.?pass|low.?cut|high.?cut/, "eq", "path", "blue"],
  [/delay|dotted|repeats|echo|tap tempo/, "delay", "ripple", "teal"],
  [/pre-?delay|reverb|shimmer|spring tank|plate|ambien/, "reverb", "ripple", "teal"],
  [/speaker|\bcabs?\b|cabinet|celestion|greenback|g12|\birs?\b|\bmics?\b|ribbon/, "cab", "stripes", "sand"],
  [/swell|volume pedal|expression/, "vol", "path", "blue"],
  [/compress|squeeze|sustain/, "comp", "dots", "pink"],
  [/fuzz/, "fuzz", "wave", "lilac"],
  [/overdrive|boost|klon|screamer|distortion|drive pedal/, "drive", "wave", "amber"],
  [/chorus|tremolo|flanger|phaser|modulation/, "mod", "dots", "lilac"],
  [/katana|combo/, "amp", "dots", "green"],
  [/pod go|hx stomp|helix|snapshot|preset|quad cortex|modeler|tonex|kemper/, "preamp", "dots", "green"],
  [/\bamps?\b|gain|\bmids?\b|scoop|treble|\bbass\b|presence|channel|headroom|tubes?/, "head", "wave", "amber"],
];
const BY_FORMAT: Record<string, [string, Pattern, string]> = {
  "sunday sound": ["delay", "ripple", "teal"],
  "worship rig": ["preamp", "dots", "green"],
  "knob card": ["head", "wave", "amber"],
  "fix-it": ["eq", "path", "blue"],
  "new tone": ["head", "wave", "amber"],
};

/** One theme per carousel, derived from its first slide so every slide matches. */
export function themeFor(specs: SlideSpec[]): Theme {
  const first = specs[0];
  const h = hash(first.title.text + (first.lines[first.lines.length - 1]?.text ?? ""));
  // About half straight, a quarter each way. Stable per post, so a re-render never changes it.
  const frame: Frame = h % 4 < 2 ? "straight" : h % 4 === 2 ? "tiltL" : "tiltR";
  if (first.chain) {
    // New Tone: the rig itself is the picture. Up to four pieces, always the amp and cab.
    const kinds = first.chain.nodes.filter((n) => !n.off).map((n) => gearFor(n.kind.text));
    const uniq = kinds.filter((k, i) => kinds.indexOf(k) === i);
    const core = uniq.filter((k) => k === "head" || k === "cab");
    const pedals = uniq.filter((k) => k !== "head" && k !== "cab");
    // The pedal the hook names ("slow the flanger") always makes the picture; then the chain's ends.
    const hook = (first.lines[first.lines.length - 1]?.text ?? "").toLowerCase();
    const named = TOPICS.map((t) => ({ k: t[1], at: hook.search(t[0]) }))
      .filter((x) => x.at >= 0 && pedals.includes(x.k))
      .sort((a, b) => a.at - b.at)[0]?.k;
    const room = Math.max(1, 4 - core.length);
    const picked = [named, pedals[0], pedals[pedals.length - 1], ...pedals].filter((k, i, a): k is string => !!k && a.indexOf(k) === i).slice(0, room);
    const want = new Set([...picked, ...core]);
    const gear = uniq.filter((k) => want.has(k)).slice(0, 4);
    const pal = ["amber", "pink", "lilac", "green"][(h >>> 3) % 4];
    const kindsOut = gear.length ? gear : ["head"];
    return { pattern: "wave", bg: PAL[pal][0], fg: PAL[pal][1], gear: kindsOut, gearPos: kindsOut.map((k) => knobsFor(k, cellsForKind(specs, k))), gearFace: kindsOut.map((k) => faceFor(k, blockForKind(specs, k).text)), frame };
  }
  const text = [first.title.text, ...first.lines.map((l) => l.text)].join(" ").toLowerCase();
  // The topic named first in the headline wins ("heavy compression, not reverb" is a compressor post).
  const hit = TOPICS.map((t) => ({ t, at: text.search(t[0]) }))
    .filter((x) => x.at >= 0)
    .sort((a, b) => a.at - b.at)[0]?.t;
  const [gear, pattern, pal] = hit ? [hit[1], hit[2], hit[3]] : (BY_FORMAT[(first.kicker?.text ?? "").toLowerCase()] ?? ["head", "wave", "amber"]);
  const theme: Theme = { pattern, bg: PAL[pal][0], fg: PAL[pal][1], gear: [gear], gearPos: [knobsFor(gear, cellsForKind(specs, gear))], gearFace: [faceFor(gear, blockForKind(specs, gear).text ?? text)], frame };
  if (gear === "delay") {
    const ms = first.lines.map((l) => /(\d{2,4})\s*ms\b/.exec(l.text)).find(Boolean);
    if (ms) {
      theme.disp = ms[1];
      theme.unit = "ms";
    }
  }
  return theme;
}

function patternSvg(t: Theme): string {
  const fg = t.fg;
  let inner = "";
  if (t.pattern === "wave") {
    for (let r = 0; r < 10; r++) {
      const y0 = 30 + r * 48;
      const pts: string[] = [];
      for (let x = 0; x <= 400; x += 4) {
        const g = 0.5 + (2.2 * x) / 400;
        const v = Math.max(-1, Math.min(1, Math.sin(x / 9 + r) * g));
        pts.push(`${x},${(y0 - v * 15).toFixed(1)}`);
      }
      inner += `<polyline points="${pts.join(" ")}" fill="none" stroke="${fg}" stroke-width="2" stroke-linejoin="round" opacity=".55"/>`;
    }
  } else if (t.pattern === "ripple") {
    for (let i = 0; i < 16; i++) inner += `<circle cx="200" cy="250" r="${18 + i * 22}" fill="none" stroke="${fg}" stroke-width="2" opacity="${Math.max(0.12, 0.6 - i * 0.04).toFixed(2)}"/>`;
  } else if (t.pattern === "path") {
    for (let i = 0; i < 10; i++) for (let j = 0; j < 13; j++) inner += `<circle cx="${20 + i * 40}" cy="${20 + j * 40}" r="1.6" fill="${fg}" opacity=".45"/>`;
    inner += `<path d="M-10,400 C80,400 90,190 200,190 S320,400 410,400" fill="none" stroke="${fg}" stroke-width="3" opacity=".55"/><path d="M-10,425 C80,425 90,215 200,215 S320,425 410,425" fill="none" stroke="${fg}" stroke-width="1.5" opacity=".35"/>`;
  } else if (t.pattern === "dots") {
    for (let i = 0; i < 15; i++) for (let j = 0; j < 21; j++) inner += `<circle cx="${14 + i * 28 + (j % 2 ? 14 : 0)}" cy="${14 + j * 24}" r="4.5" fill="${fg}" opacity=".28"/>`;
  } else if (t.pattern === "stripes") {
    for (let i = 0; i < 30; i++) inner += `<line x1="${-500 + i * 36}" y1="520" x2="${20 + i * 36}" y2="-20" stroke="${fg}" stroke-width="12" opacity=".2"/>`;
  }
  return `<svg class="tex" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`;
}

// ── Gear, dial, logo ─────────────────────────────────────────────────────────

let uidN = 0;
const DEFAULT_POS = [0.42, 0.5, 0.68, 0.58, 0.5, 0.55];

/** A gear drawing at a pixel height. Knob positions are 0..1; the readout is optional. */
export function gearSvg(kind: string, heightPx: number, opts: { pos?: (number | undefined)[]; disp?: string; unit?: string; face?: string } = {}): string {
  const art = GEAR_ART[kind] ?? GEAR_ART.drive2;
  let body = art.body.replace(/\{\{U\}\}/g, `fk${uidN++}`);
  for (let i = 0; i < art.k; i++) {
    const p = Math.max(0, Math.min(1, opts.pos?.[i] ?? DEFAULT_POS[i % DEFAULT_POS.length]));
    body = body.replace(new RegExp(`\\{\\{K${i}\\}\\}`, "g"), (-135 + p * 270).toFixed(1));
  }
  if (opts.face && FACE_TEXT[kind] && GEAR_ART[kind]) {
    body = body.replace(`>${FACE_TEXT[kind]}<`, `>${esc(opts.face)}<`);
    if (kind === "mod") body = body.replace(">VIBE / CHORUS<", ">MODULATION<");
  }
  body = body.replace(/\{\{DISP\}\}/g, esc(opts.disp ?? "")).replace(/\{\{UNIT\}\}/g, esc(opts.disp ? (opts.unit ?? "") : ""));
  const w = (heightPx * art.vw) / art.vh;
  return `<svg class="gear" viewBox="0 0 ${art.vw} ${art.vh}" width="${w.toFixed(1)}" height="${heightPx.toFixed(1)}" aria-hidden="true">${body}</svg>`;
}
const gearRatio = (kind: string) => (GEAR_ART[kind] ?? GEAR_ART.drive2).vw / (GEAR_ART[kind] ?? GEAR_ART.drive2).vh;

/** The dial: black arc to the setting on a white track, knob pointer at the same angle. */
function dialSvg(pos: number, neutralPos: number | undefined, size: number, onDark = false): string {
  const id = `fd${uidN++}`;
  const R = 27;
  const pt = (deg: number, r = R) => {
    const a = (deg * Math.PI) / 180;
    return `${(32 + r * Math.sin(a)).toFixed(2)},${(32 - r * Math.cos(a)).toFixed(2)}`;
  };
  const p = Math.max(0, Math.min(1, pos));
  const a1 = -135 + 270 * p;
  const arc = p > 0.004 ? `<path d="M${pt(-135)} A${R},${R} 0 ${a1 + 135 > 180 ? 1 : 0} 1 ${pt(a1)}" fill="none" stroke="${onDark ? ON_INVERSE : INK}" stroke-width="3.2" stroke-linecap="round"/>` : "";
  const notch = neutralPos === undefined ? "" : `<circle cx="${pt(-135 + 270 * neutralPos, 31.2).split(",")[0]}" cy="${pt(-135 + 270 * neutralPos, 31.2).split(",")[1]}" r="1.3" fill="${INK}"/>`;
  return `<svg class="dial" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true"><defs>
<linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f3c3a"/><stop offset="1" stop-color="#0d0c0c"/></linearGradient>
<radialGradient id="${id}c" cx=".5" cy=".3" r=".75"><stop offset="0" stop-color="#55514D"/><stop offset="1" stop-color="#1C1A18"/></radialGradient></defs>
<path d="M${pt(-135)} A${R},${R} 0 1 1 ${pt(135)}" fill="none" stroke="#ffffff" stroke-opacity="${onDark ? 0.25 : 0.9}" stroke-width="3.2" stroke-linecap="round"/>${arc}${notch}
<ellipse cx="32" cy="38" rx="19.5" ry="18" fill="#000" opacity=".22"/>
<circle cx="32" cy="32" r="19" fill="url(#${id}s)" stroke="#1A1512" stroke-width="1"/>
<circle cx="32" cy="32" r="17.5" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="2.2" stroke-dasharray="1.1 1.7"/>
<circle cx="32" cy="32" r="13.7" fill="url(#${id}c)" stroke="#000" stroke-opacity=".55" stroke-width=".8"/>
<line x1="32" y1="28.6" x2="32" y2="14.3" stroke="#F4F1EA" stroke-width="2.9" stroke-linecap="round" transform="rotate(${a1.toFixed(1)} 32 32)"/></svg>`;
}

function logoSvg(heightPx: number, fill: string): string {
  const w = (heightPx * 1067.79) / 406.77;
  return `<svg viewBox="0 0 1067.79 406.77" width="${w.toFixed(1)}" height="${heightPx}" role="img" aria-label="Fader &amp; Knob">${LOGO_PATHS.map((d) => `<path d="${d}" fill="${fill}"/>`).join("")}</svg>`;
}

const CSS = `
:root{--ink:${INK};--sec:rgba(19,20,22,.76);--hair:rgba(19,20,22,.24);--card:rgba(255,255,255,.42)}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#fff}
.slide{width:var(--w);height:var(--h);background:var(--bg);color:var(--ink);position:relative;overflow:hidden;font-family:'Geist',system-ui,sans-serif;display:flex;flex-direction:column;-webkit-font-smoothing:antialiased}
.slide.dark{--ink:${ON_INVERSE};--sec:rgba(244,244,242,.74);--hair:rgba(244,244,242,.22);--card:rgba(255,255,255,.08)}
.tex{position:absolute;inset:0;width:100%;height:100%;opacity:.26}
.pad{position:relative;padding:72px 72px 0}
.col{display:flex;flex-direction:column;height:100%;padding-bottom:150px}
.kicker{font-size:36px;line-height:42px;color:var(--sec)}
.headline{font-weight:600;line-height:1.06;letter-spacing:-.03em;text-wrap:balance}
.stage{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}
.art{display:flex;align-items:center;justify-content:center}
.art.tiltL{transform:rotate(-11deg)}
.art.tiltR{transform:rotate(11deg)}
.art .gear+.gear{margin-left:-28px}
.gear{display:block;flex-shrink:0}
.sub{font-size:34px;line-height:42px;color:var(--sec);margin-top:24px}
.facts{display:flex;flex-wrap:wrap;gap:12px 40px;margin-top:36px}
.fact{font-family:'Geist Mono',monospace;font-weight:500;font-size:44px;line-height:52px}
.head{position:relative;padding:72px 72px 0;display:flex;align-items:flex-end;justify-content:space-between;gap:32px}
.head h2{font-weight:600;line-height:1.05;letter-spacing:-.03em;text-wrap:balance;margin-top:6px}
.head .gear{margin-bottom:-6px}
.body{position:relative;padding:40px 72px 0;flex:1;display:flex;flex-direction:column;gap:30px;min-height:0;overflow:hidden}
.group h3{font-weight:600;font-size:38px;line-height:44px;letter-spacing:-.01em;display:flex;align-items:baseline;gap:16px;flex-wrap:wrap}
.group h3 small{font-weight:400;font-size:28px;color:var(--sec);letter-spacing:0}
.group.off{opacity:.62}
.knobs{display:grid;grid-template-columns:repeat(4,1fr);gap:22px 14px;margin-top:20px}
.cell{display:flex;flex-direction:column;align-items:center;gap:2px;text-align:center}
.cell .lab{font-size:28px;line-height:34px;color:var(--sec)}
.cell .val{font-family:'Geist Mono',monospace;font-weight:500;font-size:34px;line-height:40px}
.dial{display:block;margin-bottom:4px}
.tile{min-width:112px;height:112px;padding:0 16px;border-radius:20px;background:var(--card);display:flex;align-items:center;justify-content:center;white-space:nowrap;margin-bottom:4px}
.tile .val{font-size:32px}
.hfaders{display:grid;grid-template-columns:1fr 1fr;gap:16px 44px;margin-top:20px}
.hfader{display:flex;flex-direction:column;gap:8px}
.hfader-top{display:flex;justify-content:space-between;align-items:baseline;gap:16px}
.hfader .lab{font-size:28px;line-height:34px;color:var(--sec)}
.hfader .val{font-family:'Geist Mono',monospace;font-weight:500;font-size:32px}
.hfader-track{position:relative;height:36px;display:flex;align-items:center}
.hfader-rail{width:100%;height:6px;border-radius:3px;background:#fff;opacity:.9}
.hfader-fill{position:absolute;left:0;top:50%;height:6px;border-radius:3px;transform:translateY(-50%);background:var(--ink)}
.hfader-cap{position:absolute;top:50%;transform:translate(-50%,-50%);width:22px;height:36px;border-radius:6px;background:linear-gradient(#55514D,#1C1A18);border:1.5px solid #1A1512;box-shadow:0 4px 8px rgba(0,0,0,.25)}
.chips{display:flex;flex-wrap:wrap;gap:10px 12px;margin-top:16px}
.chip{background:var(--card);border-radius:14px;padding:8px 16px;display:flex;gap:12px;align-items:baseline}
.chip b{font-weight:400;font-size:28px;color:var(--sec)}
.chip span{font-family:'Geist Mono',monospace;font-weight:500;font-size:30px}
.note{font-size:38px;line-height:48px}
table{width:100%;border-collapse:collapse}
th{font-weight:400;font-size:28px;line-height:34px;color:var(--sec);text-align:left;padding:0 16px 14px 0;border-bottom:2px solid var(--ink)}
td{font-size:32px;padding:20px 20px 20px 0;border-bottom:2px solid var(--hair);vertical-align:top;line-height:1.2;font-variant-numeric:tabular-nums}
td:first-child{font-weight:600}
td:not(:first-child){font-family:'Geist Mono',monospace;font-weight:500;font-size:30px}
table.big td{font-size:40px;padding:26px 20px 26px 0}table.big td:not(:first-child){font-size:36px}
.tnote{font-size:28px;line-height:36px;color:var(--sec)}
.rule{font-weight:600;line-height:1.12;letter-spacing:-.025em;margin-top:28px;text-wrap:pretty}
.close-cta{font-weight:600;font-size:100px;line-height:1.05;letter-spacing:-.03em;text-wrap:balance}
.close-lines{margin-top:44px;display:flex;flex-direction:column;gap:20px;font-size:38px;line-height:1.3}
.close-lines .disc{font-size:28px;line-height:38px;color:var(--sec)}
.footer{position:absolute;left:72px;right:72px;bottom:44px;display:flex;justify-content:space-between;align-items:flex-end;font-size:28px}
.footer .idx,.footer .url{font-family:'Geist Mono',monospace;font-weight:500;font-size:28px}
/* signal path (new_tone) */
.meta{font-size:30px;line-height:38px;color:var(--sec);margin-top:10px}
.gcard{display:flex;gap:24px;align-items:center;padding:22px 26px;border-radius:24px;background:var(--card);margin-top:28px}
.gcard .gi{width:96px;height:96px;flex-shrink:0;display:flex;align-items:center;justify-content:center;overflow:hidden}
.gcard .gi img{height:88px;transform:rotate(35deg)}
.gcard .gn{font-weight:600;font-size:36px;line-height:1.12;letter-spacing:-.01em}
.gcard .specs{display:flex;flex-wrap:wrap;gap:4px 28px;margin-top:8px;font-size:28px;color:var(--sec)}
.gcard .specs b{font-family:'Geist Mono',monospace;font-weight:500;color:var(--ink)}
.nodes{display:grid;grid-template-columns:repeat(4,1fr);gap:26px 12px;margin-top:32px}
.node{display:flex;flex-direction:column;align-items:center;text-align:center}
.node.off{opacity:.6}
.node .nm{font-weight:600;font-size:28px;line-height:1.15;margin-top:8px}
.node .og{font-size:28px;line-height:1.15;color:var(--sec);margin-top:4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.attr{font-size:28px;line-height:1.35;color:var(--sec);margin-top:28px}
.bcard{border-radius:28px;background:var(--card);padding:22px 26px 26px}
.bcard .bh{display:flex;align-items:center;gap:20px}
.bcard .bh h3{font-weight:600;font-size:38px;line-height:1.1;letter-spacing:-.01em}
.bcard .bh .og{font-size:28px;line-height:1.2;color:var(--sec);margin-top:4px}
.bcard .bh .tag{margin-left:auto;font-size:28px;color:var(--sec);white-space:nowrap;align-self:flex-start}
.bcard.off{opacity:.62}
.bcard .knobs{margin-top:18px}.bcard .chips{margin-top:16px}.bcard .hfaders{margin-top:16px}
.pin .body{padding-top:32px}
.pin td{font-size:30px;padding:14px 16px 14px 0}
`;

// ── Pieces ───────────────────────────────────────────────────────────────────

function knobCell(c: KnobCell, dark: boolean): string {
  if (c.pos === undefined) return `<div class="tile"><span class="val">${esc(c.value)}</span></div>`;
  return dialSvg(c.pos, c.neutralPos, 112, dark);
}

function hfaderHtml(c: KnobCell): string {
  const pct = ((c.pos ?? 0) * 100).toFixed(2);
  return `<div class="hfader"><div class="hfader-top"><span class="lab">${esc(c.label)}</span><span class="val">${esc(c.value)}</span></div><div class="hfader-track"><div class="hfader-rail"></div><div class="hfader-fill" style="width:${pct}%"></div><div class="hfader-cap" style="left:${pct}%"></div></div></div>`;
}

/** Category word for a group: the tag on new_tone cards, else the subtitle, else the title. */
const groupCategory = (g: SlideGroup) => g.tag?.text ?? (g.subtitle && !/^(off|←)/i.test(g.subtitle.text) ? g.subtitle.text : g.title.text);

function groupInner(g: SlideGroup, layout: "knobs" | "rows", dark: boolean): string {
  if (layout === "knobs") {
    const faders = g.cells.filter((c) => c.fader && c.pos !== undefined);
    const knobs = g.cells.filter((c) => !c.fader && c.pos !== undefined);
    // No trustworthy range (cab mic Distance/Position, EQ bands): a readout, never a guessed dial.
    const rest = g.cells.filter((c) => c.pos === undefined);
    const fadersHtml = faders.length ? `<div class="hfaders">${faders.map(hfaderHtml).join("")}</div>` : "";
    const cells = knobs.map((c) => `<div class="cell">${knobCell(c, dark)}<div class="lab">${esc(c.label)}</div><div class="val">${esc(c.value)}</div></div>`).join("");
    if (!faders.length && !knobs.length) {
      const tiles = rest.map((c) => `<div class="cell">${knobCell(c, dark)}<div class="lab">${esc(c.label)}</div></div>`).join("");
      return `<div class="knobs">${tiles}</div>`;
    }
    const chips = rest.map((c) => `<div class="chip"><b>${esc(c.label)}</b><span>${esc(c.value)}</span></div>`).join("");
    return `${fadersHtml}${cells ? `<div class="knobs">${cells}</div>` : ""}${chips ? `<div class="chips">${chips}</div>` : ""}`;
  }
  return `<div class="chips">${g.cells.map((c) => `<div class="chip"><b>${esc(c.label)}</b><span>${esc(c.value)}</span></div>`).join("")}</div>`;
}

function groupHtml(g: SlideGroup, layout: "knobs" | "rows", showHead = true, dark = false): string {
  if (g.iconSvg !== undefined) {
    // new_tone block card: the gear drawing stands where the line icon used to.
    const kind = gearFor(groupCategory(g));
    return `<section class="bcard${g.off ? " off" : ""}"><div class="bh">${gearSvg(kind, 118, { pos: knobsFor(kind, g.cells), face: faceFor(kind, groupText(g)) })}<div><h3>${tx(g.title)}</h3>${g.subtitle ? `<div class="og">${tx(g.subtitle)}</div>` : ""}</div>${g.tag ? `<span class="tag">${tx(g.tag)}</span>` : ""}</div>${groupInner(g, layout, dark)}</section>`;
  }
  const head = !showHead ? "" : `<h3>${tx(g.title)}${g.subtitle ? ` <small>${tx(g.subtitle)}</small>` : ""}</h3>`;
  return `<section class="group${g.off ? " off" : ""}">${head}${groupInner(g, layout, dark)}</section>`;
}

function nodesHtml(nodes: ChainNode[]): string {
  const h = nodes.length > 8 ? 108 : 132;
  return `<div class="nodes">${nodes
    .map(
      (n) => `<div class="node${n.off ? " off" : ""}">${gearSvg(gearFor(n.kind.text), h, { pos: knobsFor(gearFor(n.kind.text), n.knobs), face: faceFor(gearFor(n.kind.text), [n.name.text, n.gear?.text, n.kind.text].join(" ")) })}
<div class="nm">${tx(n.name)}</div>${n.gear ? `<div class="og">${tx(n.gear)}</div>` : ""}${n.off ? `<div class="og">Off by default</div>` : ""}</div>`,
    )
    .join("")}</div>`;
}

function footer(s: SlideSpec, dark = false): string {
  const [, idx] = s.footer;
  return `<div class="footer">${logoSvg(60, dark ? ON_INVERSE : INK)}${idx ? `<span class="${idx.structural ? "idx" : "url"}">${tx(idx)}</span>` : ""}</div>`;
}

function page(inner: string, w: number, h: number, theme: Theme | null, extraClass = ""): string {
  const bg = theme ? theme.bg : INVERSE;
  return `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${FONT_HREF}"><style>${CSS}</style></head>
<body><div class="slide ${theme ? "" : "dark "}${extraClass}" style="--w:${w}px;--h:${h}px;--bg:${bg}">${theme ? patternSvg(theme) : ""}${inner}</div></body></html>`;
}

/** Headline size by length, so a 12-word claim and a 5-word claim both fill the cover. */
const headSize = (text: string, big = 108) => (text.length <= 34 ? big : text.length <= 52 ? big - 14 : text.length <= 72 ? big - 26 : big - 38);

/** Cover art: the gear, sized to what is left under the headline, framed per the theme. */
function coverArt(theme: Theme, headline: string, size: number, w: number, h: number, reserve: number): string {
  const perLine = Math.max(8, Math.floor((w - 144) / (size * 0.5)));
  const lines = Math.ceil(headline.length / perLine);
  const avail = h - 72 - lines * size * 1.06 - reserve - 150;
  const multi = theme.gear.length > 1;
  const tilt = theme.frame !== "straight" && !multi;
  let gh = Math.max(180, Math.min(640, avail - 40) * (tilt ? 0.84 : 1));
  const sum = theme.gear.reduce((n, k) => n + gearRatio(k), 0);
  gh = Math.min(gh, ((w - 144 + 28 * (theme.gear.length - 1)) / sum) * (multi ? 0.96 : tilt ? 0.8 : 1));
  const pieces = theme.gear.map((k, i) => {
    const svg = gearSvg(k, gh, { pos: theme.gearPos?.[i], face: theme.gearFace?.[i], disp: theme.disp, unit: theme.unit });
    // A rig mixes it: amps and cabs sit straight, the pieces at each end lean out.
    if (!multi || k === "head" || k === "cab" || k === "amp" || k === "preamp") return svg;
    const deg = i === 0 ? -9 : i === theme.gear.length - 1 ? 8 : 0;
    return deg ? svg.replace('class="gear"', `class="gear" style="transform:rotate(${deg}deg)"`) : svg;
  });
  return `<div class="stage"><div class="art${tilt ? ` ${theme.frame}` : ""}">${pieces.join("")}</div></div>`;
}

const isName = (l: TextItem) => !!l.factId && l.factId.startsWith("d");
const isChip = (l: TextItem) => !!l.factId && !l.factId.startsWith("d");

export function slideHtml(s: SlideSpec, w: number, h: number, themeIn?: Theme): string {
  const theme = themeIn ?? themeFor([s]);
  switch (s.kind) {
    case "cover": {
      // One claim, then stop. The fact chips stay in the spec (alt text, gate) and off the cover.
      const names = s.lines.filter(isName).map(tx).join(", ");
      const size = headSize(s.title.text);
      return page(
        `<div class="pad col"><h1 class="headline" style="font-size:${size}px" data-fit>${tx(s.title)}</h1>${coverArt(theme, s.title.text, size, w, h, names ? 70 : 0)}${names ? `<p class="sub">${names}</p>` : ""}</div>${footer(s)}`,
        w,
        h,
        theme,
      );
    }
    case "song": {
      const hook = s.lines.find((l) => !l.factId);
      const head = hook ?? s.title;
      const band = s.lines.find(isName);
      const sub = [hook ? tx(s.title) : "", band ? tx(band) : ""].filter(Boolean).join(", ");
      const size = headSize(head.text);
      return page(
        `<div class="pad col"><h1 class="headline" style="font-size:${size}px" data-fit>${tx(head)}</h1>${coverArt(theme, head.text, size, w, h, sub ? 70 : 0)}${sub ? `<p class="sub">${sub}</p>` : ""}</div>${footer(s)}`,
        w,
        h,
        theme,
        "song",
      );
    }
    case "block": {
      const groups = s.groups ?? [];
      const cards = groups.some((g) => g.iconSvg !== undefined);
      const size = s.title.text.length <= 16 ? 96 : s.title.text.length <= 28 ? 76 : 60;
      const first = groups[0];
      const delayTime = first?.cells.find((c) => /^time$/i.test(c.label) && /^\d{2,4}\s*ms$/.test(c.value));
      const artKind = first ? gearFor(s.kicker?.text && !/swell|per-block/i.test(s.kicker.text) ? s.kicker.text.split("+")[0] : groupCategory(first)) : "";
      const art = cards || !first ? "" : gearSvg(artKind, 190, { pos: knobsFor(artKind, first.cells), face: faceFor(artKind, `${s.kicker?.text ?? ""} ${groupText(first)}`), disp: delayTime?.value.replace(/\s*ms$/, ""), unit: "ms" });
      return page(
        `<div class="head"><div><p class="kicker">${tx(s.kicker)}</p><h2 style="font-size:${size}px">${tx(s.title)}</h2></div>${art}</div>
<div class="body" data-fit>${groups.map((g, _i, all) => groupHtml(g, s.layout ?? "knobs", !(all.length === 1 && g.title.text === s.title.text))).join("")}${s.lines.map((l) => `<p class="note">${tx(l)}</p>`).join("")}</div>${footer(s)}`,
        w,
        h,
        theme,
      );
    }
    case "table": {
      const t = s.table!;
      const size = s.title.text.length <= 20 ? 84 : s.title.text.length <= 40 ? 64 : 52;
      return page(
        `<div class="head"><div><p class="kicker">${tx(s.kicker)}</p><h2 style="font-size:${size}px">${tx(s.title)}</h2></div></div>
<div class="body" data-fit><table class="${t.rows.length <= 6 && t.header.length <= 3 ? "big" : ""}"><thead><tr>${t.header.map((x) => `<th>${tx(x)}</th>`).join("")}</tr></thead><tbody>${t.rows
          .map((r) => `<tr>${r.cells.map((c) => `<td>${tx(c)}</td>`).join("")}</tr>`)
          .join("")}</tbody></table>${t.notes.map((n) => `<p class="tnote">${tx(n)}</p>`).join("")}</div>${footer(s)}`,
        w,
        h,
        theme,
      );
    }
    case "chain": {
      const c = s.chain!;
      const g = c.guitar;
      const guitar = g
        ? `<div class="gcard"><div class="gi">${g.iconSvg}</div><div><div class="gn">${tx(g.name)}</div><div class="specs">${g.specs.map((x) => `<span>${tx(x.label)} <b>${tx(x.value)}</b></span>`).join("")}</div></div></div>`
        : "";
      return page(
        `<div class="pad"><h2 class="headline" style="font-size:84px">${tx(s.kicker)}</h2><p class="meta">${c.meta.map(tx).join(" · ")}</p>
<div data-fit>${guitar}${nodesHtml(c.nodes)}${s.lines.map((l) => `<p class="attr">${tx(l)}</p>`).join("")}</div></div>${footer(s)}`,
        w,
        h,
        theme,
      );
    }
    case "rule": {
      const n = s.title.text.length;
      const size = n <= 80 ? 76 : n <= 130 ? 64 : n <= 190 ? 54 : 46;
      return page(`<div class="pad"><p class="kicker">${tx(s.kicker)}</p><p class="rule" style="font-size:${size}px" data-fit>${tx(s.title)}</p></div>${footer(s)}`, w, h, theme);
    }
    case "close": {
      const lines = s.lines.map((l) => (l.text.startsWith("Settings researched") ? `<p class="disc">${tx(l)}</p>` : `<p>${tx(l)}</p>`)).join("");
      return page(`<div class="pad"><h1 class="close-cta">${tx(s.title)}</h1><div class="close-lines" data-fit>${lines}</div></div>${footer(s, true)}`, w, h, null);
    }
    case "pin": {
      // A pin is one image, so it carries the claim AND its numbers.
      const chips = s.lines.filter(isChip).map((l) => `<span class="fact">${tx(l)}</span>`).join("");
      if (s.chain) {
        const hook = s.lines.find((l) => !l.factId);
        const head = hook ?? s.title;
        const band = s.lines.find(isName);
        const sub = [hook ? tx(s.title) : "", band ? tx(band) : ""].filter(Boolean).join(", ");
        return page(
          `<div class="pad"><h1 class="headline" style="font-size:${headSize(head.text, 92)}px" data-fit>${tx(head)}</h1>${sub ? `<p class="sub">${sub}</p>` : ""}<div class="facts">${chips}</div>${nodesHtml(s.chain.nodes)}</div>${footer(s)}`,
          w,
          h,
          theme,
          "pin",
        );
      }
      const names = s.lines.filter(isName).map(tx).join(", ");
      const body = s.groups
        ? s.groups.map((g) => groupHtml(g, "rows")).join("")
        : s.table
          ? `<table><thead><tr>${s.table.header.map((x) => `<th>${tx(x)}</th>`).join("")}</tr></thead><tbody>${s.table.rows
              .map((r) => `<tr>${r.cells.map((c) => `<td>${tx(c)}</td>`).join("")}</tr>`)
              .join("")}</tbody></table>`
          : "";
      return page(
        `<div class="head"><div><h1 class="headline" style="font-size:${headSize(s.title.text, 84)}px" data-fit>${tx(s.title)}</h1><div class="facts">${chips}</div>${names ? `<p class="sub">${names}</p>` : ""}</div>${gearSvg(theme.gear[0], 230, { pos: theme.gearPos?.[0], face: theme.gearFace?.[0], disp: theme.disp, unit: theme.unit })}</div>
<div class="body" data-fit>${body}</div>${footer(s)}`,
        w,
        h,
        theme,
        "pin",
      );
    }
  }
}
