/**
 * Generate AI hero images for blog posts using the moodboard system.
 *
 * Usage: npx tsx scripts/generate-blog-images.ts [--dry-run] [--slug=some-post] [--provider=replicate]
 *
 * How it works:
 * 1. Scans content/blog/*.mdx for posts missing a local hero image
 * 2. Reads `author_slug` from frontmatter → looks up the author's
 *    assigned moodboard in moodboards.json
 * 3. Fills the moodboard's prompt_template with a subject derived
 *    from the post title (or from SUBJECT_OVERRIDES if one exists)
 * 4. Calls Replicate to generate the image. Default model is OpenAI's
 *    gpt-image-1 hosted on Replicate (billed via Replicate credits, which
 *    sidesteps the OpenAI direct-API billing hard limit). Flux 2 Pro and
 *    Nano Banana Pro are still available via --model=. The legacy direct
 *    OpenAI API path is available via --provider=openai.
 * 5. Saves to public/images/blog/<slug>.jpg and updates frontmatter
 *
 * Cost (approx, varies with quality):
 *   Replicate openai/gpt-image-1 (default, medium quality): ~$0.04/image
 *   Replicate Flux 2 Pro (--model=black-forest-labs/flux-2-pro): ~$0.055/image
 *   OpenAI gpt-image-2 direct (--provider=openai): ~$0.04/image (needs OpenAI billing)
 *
 * Environment:
 *   REPLICATE_API_TOKEN — required (default provider)
 *   OPENAI_API_KEY      — required only for --provider=openai
 *   FK_MODEL            — optional Replicate model override (or use --model=)
 */

import fs from "fs";
import path from "path";
import matter from "gray-matter";

// Load .env.local so the script works without pre-exporting vars in the shell
const envPath = path.join(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf-8").split("\n")) {
    const match = line.match(/^([^#=\s][^=]*)=(.*)$/);
    if (match) {
      const [, key, value] = match;
      if (!process.env[key]) process.env[key] = value.replace(/^["']|["']$/g, "");
    }
  }
}

/* -------------------------------------------------------------------------- */
/*  Config                                                                     */
/* -------------------------------------------------------------------------- */

const API_TOKEN = process.env.REPLICATE_API_TOKEN;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const DEFAULT_MODEL = process.env.FK_MODEL ?? "openai/gpt-image-1";
const OPENAI_IMAGE_MODEL = "gpt-image-2";
const OPENAI_IMAGE_SIZE = "1536x1024"; // 16:9 landscape

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const IMAGE_DIR = path.join(process.cwd(), "public", "images", "blog");
const MOODBOARDS_PATH = path.join(process.cwd(), "scripts", "moodboards.json");

// Provider is validated at runtime in main() once we know which flag was passed

/* -------------------------------------------------------------------------- */
/*  Load moodboards + build author→mood map                                    */
/* -------------------------------------------------------------------------- */

interface Moodboard {
  prompt_template: string;
  authors: string[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

const moodboards: Record<string, Moodboard> = JSON.parse(
  fs.readFileSync(MOODBOARDS_PATH, "utf-8")
);

/**
 * Reverse map: author_slug → EVERY moodboard that lists them.
 *
 * This used to keep only the first match, which had two costs. Four of the
 * nine boards — cathedral_ambient, editorial_white, tech_bench, brand_pop —
 * listed only authors already claimed by an earlier board, so they never
 * generated a single image. And each author got one look for all 40 of
 * their posts, which is why the library reads as five variations on "dark
 * room, warm rim light, haze".
 *
 * Every board that lists an author is now a candidate, and the choice is
 * made per post below.
 */
const AUTHOR_TO_MOODS: Record<string, string[]> = {};
for (const [moodKey, mood] of Object.entries(moodboards)) {
  if (moodKey.startsWith("_") || !mood.authors) continue;
  for (const author of mood.authors) {
    (AUTHOR_TO_MOODS[author] ??= []).push(moodKey);
  }
}

/**
 * Pick one of an author's moodboards from the post slug.
 *
 * Deterministic on purpose: regenerating a post must land on the same board
 * it had before, or every re-run silently restyles the archive. Sorting the
 * candidates first keeps the choice stable against key order in
 * moodboards.json.
 */
function moodForPost(authorSlug: string, slug: string): string | undefined {
  const moods = AUTHOR_TO_MOODS[authorSlug];
  if (!moods?.length) return undefined;
  const sorted = [...moods].sort();
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return sorted[h % sorted.length];
}

/* -------------------------------------------------------------------------- */
/*  Subject overrides — short noun phrases for posts where the auto-derived    */
/*  subject from the title wouldn't produce a good image.                      */
/* -------------------------------------------------------------------------- */

const SUBJECT_OVERRIDES: Record<string, string> = {
  "boss-katana-line-out-air-feel-rec-live-blend":
    "close-up of a small plain black combo guitar amplifier seen from behind on a small club stage, one plain black cable running from a jack on its blank rear metal panel across the floor to a plain black metal stage box, soft colored stage light haze behind, no other amplifiers, no road cases, no signs, smooth unmarked surfaces, no guitar, no logos, no badges, no text, no numbers, no lettering",
  "see-a-victory-elevation-worship-guitar-tone-helix":
    "a plain matte black floor multi-effects unit with blank footswitches on the edge of a wooden stage in an empty church, one plain cable curling away from it, rows of out-of-focus empty wooden chairs and morning window light behind, no amplifiers, no road cases, no people, smooth unmarked surfaces, no guitar, no logos, no badges, no text, no numbers, no lettering",
  "best-katana-settings-tube-amp":
    "tight close-up of three softly glowing orange vacuum tubes standing in the open back of an old tweed-covered guitar amplifier, warm light on worn fabric and bare metal, no front panel, no second amplifier, no toys, no figurines, smooth unmarked surfaces, no guitar, no logos, no badges, no labels, no text, no numbers, no lettering",
  "same-god-elevation-worship-guitar-tone-helix":
    "tight close-up of the lower body of a plain solid dark walnut electric guitar with two plain metal pickups lying on an empty wooden church platform beside a plain matte black floor multi-effects unit with four blank footswitches, background only soft out-of-focus amber haze and empty wooden pews, no amplifiers, no speaker cabinets, no road cases, headstock out of frame, smooth unmarked surfaces, no logos, no badges, no text, no numbers, no lettering",
  "o-come-to-the-altar-elevation-worship-guitar-tone-helix":
    "tight close-up of the lower body of a plain sunburst hollowbody electric guitar with f-holes lying flat on a wooden altar step in an empty small church, a plain matte black floor multi-effects unit with four blank footswitches beside it, only the guitar body in frame, neck and headstock cropped out of frame, background only soft out-of-focus wooden pews and window light, no amplifiers, no road cases, no people, smooth unmarked surfaces, no logos, no badges, no text, no numbers, no lettering",
  "boss-katana-settings-guide-every-genre":
    "tight close-up of the row of plain unlabeled black knobs along the top of a small plain black combo guitar amplifier on a dark club stage, blank black speaker grille below, hands out of frame, background only soft out-of-focus stage light haze, no guitar, no other amplifiers, no road cases, no signs, smooth unmarked surfaces, no logos, no badges, no text, no numbers, no lettering",
  "boss-katana-usb-reamp-dry-track":
    "close-up of the front corner of a small plain black combo guitar amplifier with a blank black speaker grille and a row of plain unlabeled knobs, plain matte over-ear headphones resting on top, one plain cable running from behind the amplifier to a plain closed grey laptop seen from the side, no guitar, no screen, smooth unmarked surfaces, no logos, no badges, no text, no numbers, no lettering",
  "modeler-into-katana-power-amp-in-amp-or-preamp-block":
    "close-up of the open back of a small plain black combo guitar amplifier in a bedroom, one plain black cable plugged into a single jack on its blank rear metal panel, the round magnet of the speaker visible inside, the cable leading to a plain matte black floor multi-effects unit with blank footswitches on the wooden floor, smooth unmarked surfaces, no knobs on the rear panel, no screen, no logos, no badges, no text, no numbers, no lettering",
  "modeler-input-impedance-setting-what-to-set-it-to": "a guitar multi-effects floor processor on a studio desk, the input jack and a plugged-in cable in sharp focus, unbranded",
  "reverb-diffusion-what-it-does-to-a-guitar-part": "a single reverb pedal on a bedroom desk beside an audio interface and over-ear headphones, unbranded, monitor glow",
  "tuning-two-guitars-to-each-other-not-the-tuner": "two electric guitars on stands side by side in a rehearsal room, a clip-on tuner on one headstock and a tuner pedal on the floor, unbranded",
  "tube-screamer-settings-guide": "a small green overdrive pedal, unbranded, knobs and footswitch visible",
  "big-muff-settings-guide": "a large rectangular fuzz pedal enclosure, unbranded, three knobs",
  "boss-ds1-settings-guide": "a small orange distortion pedal on a pedalboard with patch cables, unbranded",
  "klon-centaur-settings-guide": "a gold-enclosure overdrive pedal in pristine condition, unbranded",
  "rat-pedal-settings-guide": "a ProCo RAT distortion pedal with gritty texture",
  "jcm800-settings-guide": "an unbranded plexi-style amplifier head, front panel controls in focus, no lettering",
  "helix-vs-quad-cortex-vs-kemper": "three guitar modeler units arranged on a dark surface",
  "helix-vs-quad-cortex": "two guitar multi-effects processors side by side on a pedalboard",
  "david-gilmour-pink-floyd-tone": "a black double-cutaway electric guitar with three single-coil pickups, beside a large fuzz pedal and a delay pedal, all unbranded",
  "hendrix-fuzz-tone-recipe": "a double-cutaway electric guitar with a round fuzz pedal and a treadle wah on a dark stage, unbranded",
  "john-mayer-clean-tone-settings": "a double-cutaway electric guitar with three single-coil pickups and a blackface-style combo amplifier in a warm studio, unbranded",
  "metallica-rhythm-tone-settings": "a dark ESP guitar and high-gain amplifier stack with aggressive lighting",
  "srv-tone-on-helix": "a well-worn double-cutaway electric guitar with heavy strings and a small green overdrive pedal, unbranded",
  "the-edge-delay-settings": "a guitar pedalboard with multiple delay pedals in ethereal blue lighting",
  "worship-guitar-tone-helix": "a worship guitarist's pedalboard with ambient effects on a church stage",
  "acdc-rhythm-tone-recipe": "a double-cutaway solidbody electric guitar with two humbuckers leaning against a full amplifier stack, unbranded",
  "shoegaze-wall-of-sound-recipe": "a massive pedalboard covered in reverb and fuzz pedals with haze",
  "signal-chain-order-guide": "guitar effects pedals arranged in a signal chain on a pedalboard",
  "overdrive-vs-distortion-vs-fuzz": "three guitar drive pedals side by side showing different gain types",
  "complete-guide-guitar-amp-types": "four different guitar amplifier types arranged together in a studio",
  "solid-state-amps-2026": "two solid-state combo amplifiers side by side on a clean white surface, unbranded, control panels facing the camera",
  "what-a-beautiful-name-guitar-tone-helix": "a hollowbody electric guitar running into an unbranded floor multi-effects unit on a church stage, warm amber light and ambient haze",
  "september-volunteer-worship-guitarist-starter": "a butterscotch slab-body electric guitar leaning against a small combo amp on a quiet church stage, one cable, soft morning light through a window, unbranded",
  "alnico-blue-vs-greenback-ac30-worship": "two Celestion guitar speakers inside an open Vox AC30 cabinet, one blue alnico speaker and one green-magnet Greenback, warm workshop light",
  // Auto-derived subjects for these fall back to a generic pedalboard, which
  // has nothing to do with either topic. Describe the actual scene.
  "pickup-dc-resistance-what-it-actually-measures":
    "a digital multimeter with its test probes resting on the output jack of an electric guitar lying on a workbench, an unmounted humbucker pickup and a spool of fine copper wire beside it, unbranded",
  "capo-split-two-guitarists-same-song":
    "two acoustic guitars leaning against folding chairs in an empty rehearsal room, one with a capo clamped partway up the neck and the other without, unbranded",
  // Tag fallback gives both a miked cab on a bench; describe the real subject.
  "recone-vs-replace-vintage-guitar-speaker":
    "a bare vintage guitar speaker frame and magnet with its cone removed, lying on a repair workbench beside a new paper cone, a spider and a voice coil, plain metal with no logo, label or lettering",
  "fender-twin-jbl-d120f-option-what-it-changed":
    "a large silver-panel two-speaker combo amplifier on a small honky-tonk stage beside a pedal steel guitar, plain grille cloth with no logo, badge or lettering",
  "alnico-speaker-magnet-recharge-does-it-weaken":
    "a vintage alnico guitar speaker with its cone removed, the round magnet and bare frame on a repair bench beside a handheld gauss meter with a thin probe, plain metal with no logo, label or lettering",
  "pedal-steel-amp-headroom-how-much-clean-power":
    "a pedal steel guitar standing on its own four legs on a wooden floor, its foot pedals and knee levers visible, a plain black-tolex combo amplifier behind it with plain black grille cloth and no logo, badge or lettering, a volume pedal on the floor",
  "volume-pedal-tuner-out-tone-loss-does-it-load":
    "a plain passive guitar volume pedal on a pedalboard with a very short patch cable running from its side jack to a small plain unpainted metal tuner pedal whose display is switched off and solid black, a coiled plain black instrument cable beside the board, no knobs on the tuner, no logo, label, numbers, printing or lettering anywhere",
  "expression-pedal-pot-value-10k-25k-50k-modeler":
    "two plain matte black expression pedals with smooth unmarked treadles side by side on a bare white desk, one rocked forward and one rocked back, a coiled plain black cable with no printing between them, nothing else in frame, no logo, label, numbers, printing or lettering anywhere",
  "trust-in-god-elevation-worship-guitar-tone-helix":
    "a sunburst electric guitar with a capo high on the neck lying across a plain black floor multi-effects unit with blank footswitches, on a wooden church stage at dusk, a single warm amber light from the side and soft haze, plain unbranded gear with no logo, headstock logo, screen text or lettering",
  "helix-midi-clock-playback-click-worship":
    "a plain matte black floor multi-effects unit with six blank square footswitches lying on a dark wooden stage floor, one plain black cable running from it toward a closed silver laptop on a small stand in soft focus behind, dim blue and amber stage light in light haze, smooth unmarked surfaces with no knobs, labels, logo, screen, numbers, printing or lettering anywhere",
  "helix-tap-tempo-pitch-accurate-vs-transparent":
    "close-up of a plain matte black floor multi-effects unit's row of blank round footswitches on a dark wooden floor, one footswitch ring glowing soft blue, a plain black cable curling away into shadow, shallow depth of field, smooth unmarked surfaces with no screen, knobs, labels, logo, numbers, printing or lettering anywhere",
  "delay-drifts-from-tap-light-long-repeats":
    "a plain black floor footswitch unit with blank faceplate, one footswitch ring glowing red, low close angle on a dark wooden desk beside a laptop showing an audio waveform grid, no text, no logos",
  "delay-max-time-per-model-slow-tempo":
    "a plain small metal delay pedal with three blank knobs beside a plain matte black floor multi-effects unit with blank footswitches on a dark stage floor, one footswitch ring glowing red, low angle, light haze, smooth unmarked surfaces with no labels, logo, screen text, numbers, printing or lettering anywhere",
  "speaker-level-di-cab-ir-capture-factor-out-power-amp":
    "a plain unbranded tube guitar combo amp on a studio floor, a dynamic microphone on a short stand close to the speaker grille, a small plain metal box with two jacks wired between the amp and the cabinet by speaker cables, warm practical lamp light, smooth unmarked surfaces, no logos, no text, no numbers, no lettering",
  "double-time-bpm-68-vs-136-worship-tempo-sync":
    "a plain matte black floor multi-effects unit with blank footswitches on a church stage floor beside an open laptop whose screen shows only abstract colored grid lines and blocks, a pair of drumsticks resting nearby, soft stage light, smooth unmarked surfaces, no logos, no text, no numbers, no lettering",
  "king-of-kings-hillsong-guitar-tone-helix":
    "the body of a plain electric guitar leaning against a plain matte black floor multi-effects unit with blank footswitches on a dim church stage floor, a blank sheet of paper taped to the floor beside it, soft blue stage light, headstock out of frame, smooth unmarked surfaces, no logos, no text, no numbers, no lettering",
  "reference-ir-cab-lab-power-amp-correction-after-capture":
    "a plain unbranded guitar speaker cabinet with a dynamic microphone on a short stand in front of the grille, a small plain metal box with two jacks cabled to it, and a laptop on a desk whose screen shows only an abstract smooth curve on a dark grid, desk lamp light, smooth unmarked surfaces, no logos, no text, no numbers, no lettering",
  "helix-ext-amp-channel-switching-snapshots-command-center":
    "a plain matte black floor multi-effects unit with blank footswitches connected by a single black cable to a plain unbranded black tube amplifier head with blank knobs sitting on a plain speaker cabinet, dim stage lighting, smooth unmarked surfaces, no logos, no text, no numbers, no lettering",
  "battle-belongs-phil-wickham-guitar-tone-helix":
    "the body of a plain sunburst electric guitar on a stand, headstock out of frame, beside a plain black floor multi-effects unit with four blank footswitches on a wooden church stage, colored stage lights and empty dark stage behind, smooth unmarked surfaces, no logos, no text, no numbers, no lettering",
  "latching-vs-momentary-amp-footswitch-jack-modeler":
    "close-up of the back panel of a plain black combo guitar amplifier with a single empty quarter-inch jack, a plain two-button floor footswitch on the stage floor below it with a coiled black cable not yet plugged in, dim club stage light, smooth unmarked surfaces, no logos, no text, no numbers, no lettering",
  "katana-4-cable-method-helix-hx-stomp":
    "extreme close-up of four plain black instrument cable plugs seated in a row of metal jacks on a smooth blank black amplifier back panel, cables curving down out of frame, shallow depth of field, completely unlabelled surfaces, no logos, no badges, no text, no numbers, no lettering",
  "jireh-elevation-maverick-city-guitar-tone-helix":
    "close-up of the body only of a plain natural-wood double-cutaway electric guitar lying flat on a worn rug beside an old brick wall, neck running out of frame, a small plain black floor multi-effects unit with blank footswitches on a worn rug beside it, one warm bare bulb overhead, smooth unmarked surfaces, no logos, no badges, no text, no numbers, no lettering",
  "graves-into-gardens-elevation-worship-guitar-tone-helix":
    "the body of a plain cream-colored electric guitar on a stand, headstock out of frame, beside a plain black floor multi-effects unit with blank footswitches on a large dark arena-style church stage, a wide wash of white and soft green light in haze behind, smooth unmarked surfaces, no logos, no text, no numbers, no lettering",
  "helix-footswitch-min-max-two-parameters-one-switch":
    "close-up of a plain matte black floor multi-effects unit with a row of blank round footswitches on a dark wooden desk, one footswitch ring glowing soft green, a plain black cable running out of frame, shallow depth of field, smooth unmarked surfaces, no screen, no logos, no text, no numbers, no lettering",
  "living-hope-phil-wickham-guitar-tone-helix":
    "the body of a plain natural-finish electric guitar with a plain capo near the nut leaning against a plain black floor multi-effects unit with blank footswitches on a wooden church stage, soft early morning window light, headstock out of frame, smooth unmarked surfaces, no logos, no text, no numbers, no lettering",
  "how-great-is-our-god-chris-tomlin-guitar-tone-helix":
    "the body of a plain electric guitar on a stand, headstock out of frame, beside a plain black floor multi-effects unit with five blank footswitches on a carpeted church stage, empty chairs blurred behind, soft morning window light, no logos, no text, no numbers, no lettering",
  "capture-cab-ir-room-mic-export-length":
    "a plain unbranded guitar speaker cabinet in a small bedroom studio at night with one microphone on a stand a few meters back from it, a laptop with a blank dark screen and a small audio interface on a desk, soft blue light, smooth unmarked surfaces, no logos, no screen text, no numbers, no lettering",
  "ten-thousand-reasons-matt-redman-guitar-tone-helix":
    "the body of an electric guitar leaning on a stand, headstock out of frame, beside a plain black floor multi-effects unit and a volume pedal on a small empty church stage, wooden floorboards, soft window light, no logos, no text, no lettering",
  "long-ir-500ms-room-mic-capture-what-it-adds":
    "a guitar speaker cabinet in a large empty studio live room, one microphone close to the grille and a second microphone on a tall stand several meters back, unbranded, no lettering",
  "blessed-be-your-name-matt-redman-guitar-tone-helix":
    "a plain sunburst electric guitar with a plain capo on the neck leaning against a pedalboard with a plain black floor multi-effects unit on a wooden worship stage, warm amber and blue stage lights blurred in soft haze behind, plain unbranded gear with no logo, headstock logo, screen text, numbers or lettering anywhere",
  "room-correction-ir-loader-vs-global-eq":
    "a dim home studio desk at night with a plain measurement microphone on a small stand pointing at a pair of plain unbranded studio monitors, a plain black floor multi-effects unit with blank footswitches on the floor beside the desk, soft blue and purple light, smooth unmarked surfaces with no logo, screen text, numbers, printing or lettering anywhere",
  "build-my-life-housefires-guitar-tone-helix":
    "a plain natural-wood electric guitar leaning against a pedalboard with a plain black floor multi-effects unit and a plain volume pedal on a wooden church stage, warm stage lights blurred in soft haze behind, plain unbranded gear with no logo, headstock logo, screen text, numbers or lettering anywhere",
  "great-are-you-lord-all-sons-daughters-guitar-tone-helix":
    "a sunburst electric guitar on a stand beside a plain floor multi-effects unit with lit footswitch rings, church stage in low blue light, a wooden cross softly out of focus behind, no text, no logos",
  "firm-foundation-cody-carnes-guitar-tone-helix":
    "a plain cream-colored electric guitar with a rosewood neck leaning against a plain black floor multi-effects unit with blank footswitches on a wooden church stage, warm amber light from behind through soft haze, plain unbranded gear with no logo, headstock logo, screen text, numbers or lettering anywhere",
  "delay-types-analog-digital-tape":
    "a vintage tape echo machine with a visible loop of brown tape beside a small plain dark green metal stompbox with three bare knobs and a plain black box with two bare knobs, on a dark wooden table, warm side light, smooth blank faceplates with no screen, no logo, label, numbers, printing or lettering anywhere",
  "delay-time-bpm-calculator":
    "a single plain black delay pedal with four unlabeled knobs and one footswitch on a dark wooden pedalboard, a small plain black metronome with a swinging pendulum beside it, warm amber light from the side, no logo, label, numbers, printing or lettering anywhere",
  "gratitude-brandon-lake-guitar-tone-helix":
    "an electric guitar with a capo clamped on the neck resting against a plain black floor multi-effects unit with blank footswitches on a dim church stage, soft amber light glowing behind in a light haze, plain unbranded gear with no logo, headstock logo, screen text or lettering",
  "praise-elevation-worship-guitar-tone-helix":
    "an electric guitar on a stand beside a plain black floor multi-effects unit with blank footswitches on a church stage, bright white and amber stage lights sweeping across a haze, drum kit blurred in the background, plain unbranded gear with no logo, screen text or lettering",
  "volume-pedal-treble-loss-halfway-why":
    "a plain passive guitar volume pedal on a pedalboard, its footplate half raised, a short patch cable running from it to a small plain buffer pedal and a long coiled instrument cable lying beside the board, plain metal enclosures with no logo, label or lettering",
  "solid-state-amp-into-vintage-speaker-safe-power":
    "the open back of a small vintage tweed-covered speaker cabinet showing one alnico speaker's magnet and frame, a plain modern black amplifier head sitting on a wooden floor beside it, a speaker cable between them, plain grille cloth and panels with no logo, badge or lettering",
  // Auto-derived subject from this title trips the provider's sensitivity
  // filter (the "Axl" token reads as a real person). Describe the scene instead.
  "ask-axl-ai-guitar-tone-assistant": "a laptop on a desk beside a floor modeler and an electric guitar, the screen showing a chat window with a signal chain diagram of amp and pedal blocks, warm desk lamp light",
};

/**
 * Derive a subject string from the post title when no override exists.
 * Strips common suffixes and prepends "a composition illustrating".
 */
/**
 * Concrete photographable subjects per tag, most specific first.
 *
 * The old derivation handed the model the headline verbatim —
 * `a composition illustrating "Best FRFR Speakers for Modelers"` — and let
 * it free-associate from marketing copy. That is why the FRFR roundup got a
 * tweed guitar cab as its hero, contradicting its own argument in the most
 * visible slot on the page, and why "Metallica Rhythm Tone Settings" got a
 * Telecaster into a tweed combo.
 *
 * A diffusion model renders nouns, not claims. Order matters: the first tag
 * a post carries that appears here wins, so put physical objects above
 * abstractions.
 *
 * NEVER NAME A REAL PRODUCT HERE. An earlier pass used "a Line 6 Helix floor
 * modeler" and "a Neural DSP Quad Cortex", which reads to the model as an
 * instruction to counterfeit hardware it has never seen: it invented a
 * plausible chassis and stamped a garbled logo on it. Our readers own these
 * units and spot the fake immediately — directly under copy claiming exact
 * block names and parameter values. Describe the FORM FACTOR instead. There
 * is then nothing to get wrong.
 */
const TAG_SUBJECTS: Array<[RegExp, string]> = [
  [/^frfr$/, "an unbranded black powered wedge monitor on a stage floor beside a floor multi-effects unit"],
  [/^hx-stomp$/, "a small unbranded multi-effects unit on a compact pedalboard, patch cables attached"],
  [/^helix$/, "an unbranded floor multi-effects unit, a row of footswitches and an expression pedal, small displays lit"],
  [/^quad-cortex$/, "an unbranded tabletop modeler with a lit touchscreen on a dark pedalboard"],
  [/^(tonex|kemper|fractal|axe-fx)$/, "an unbranded rackmount processor with a lit front-panel display"],
  [/^katana$/, "an unbranded solid-state combo amplifier, control panel facing the camera"],
  [/^(tube-amp|amp-settings|amps?)$/, "an unbranded tube amplifier head on a 4x12 cabinet, control panel lit, no lettering"],
  [/^(overdrive|drive|fuzz|distortion)$/, "a small unbranded overdrive pedal on a pedalboard, knobs and footswitch in focus"],
  [/^(delay|echo)$/, "a small unbranded delay pedal on a pedalboard with patch cables running out of frame"],
  [/^(reverb|ambient|shimmer)$/, "a small unbranded reverb pedal on a pedalboard, indicator LED lit"],
  [/^(compressor|comp)$/, "a small unbranded compressor pedal on a pedalboard beside a coiled guitar cable"],
  [/^(eq|equali[sz]er)$/, "an unbranded graphic EQ pedal, faders set in a curve"],
  [/^(cab|cabinet|speakers?|ir|impulse-response)$/, "a 4x12 guitar cabinet, unbranded grille cloth, a dynamic microphone on a stand in front of it"],
  [/^(mic|microphone|recording)$/, "a dynamic microphone on a boom stand aimed at a speaker cabinet grille"],
  [/^(pedalboard|board)$/, "a fully wired pedalboard photographed from above, unbranded enclosures"],
  [/^(strat|stratocaster)$/, "a double-cutaway electric guitar with three single-coil pickups, leaning against an amplifier"],
  [/^(les-paul|lp)$/, "a single-cutaway electric guitar with two humbuckers, leaning against an amplifier"],
  [/^(telecaster|tele)$/, "a slab-body electric guitar with a bridge plate and two single-coil pickups"],
  [/^(pickups?|humbucker|single-coil|p90)$/, "a close view of electric guitar pickups under the strings"],
  [/^(nut|tuners?|floyd-rose|tremolo|setup)$/, "a guitar headstock and nut on a workbench beside luthier tools"],
  [/^worship$/, "a guitar rig set up on a church stage before a service"],
  [/^(modeler|modelers|patch|preset)$/, "an unbranded floor multi-effects unit on a pedalboard, display lit"],
  [/^(signal-chain|routing|gain-staging)$/, "a pedalboard photographed from above, patch cables tracing the signal path"],
];

/** Fallback per category when no tag resolves — still a noun, never a claim. */
const CATEGORY_SUBJECTS: Record<string, string> = {
  "gear-lab": "a piece of guitar gear on a technician's workbench",
  "settings-guides": "an amplifier control panel photographed straight on, knobs in focus",
  "signal-chain": "a pedalboard photographed from above with patch cables tracing the signal path",
  "tone-recipes": "an electric guitar and amplifier set up in a recording room",
  "technique": "an electric guitar being played, hands in frame",
  "recording": "a guitar cabinet with a microphone in front of it in a treated room",
};

/**
 * Build a photographable subject from the post's own structured data.
 *
 * Priority: hand-written override → tag match → category → a neutral
 * gear still life. The title is deliberately never used.
 */
function subjectForPost(
  slug: string,
  tags: string[],
  category: string,
): string {
  if (SUBJECT_OVERRIDES[slug]) return SUBJECT_OVERRIDES[slug];
  for (const tag of tags) {
    const norm = tag.toLowerCase().trim();
    for (const [re, subject] of TAG_SUBJECTS) {
      if (re.test(norm)) return subject;
    }
  }
  return (
    CATEGORY_SUBJECTS[category] ??
    "an electric guitar, amplifier and pedalboard arranged as a still life"
  );
}

/* -------------------------------------------------------------------------- */
/*  Replicate API helpers                                                      */
/* -------------------------------------------------------------------------- */

async function generateImage(
  prompt: string,
  model: string
): Promise<string> {
  // Build the payload — input schema differs per model family
  let input: Record<string, unknown>;
  if (model.includes("gpt-image")) {
    // OpenAI gpt-image-1 on Replicate: only 1:1 / 3:2 / 2:3 ratios.
    // 3:2 => 1536x1024, the closest landscape (matches the old direct-OpenAI size).
    input = {
      prompt,
      aspect_ratio: "3:2",
      quality: "medium",
      output_format: "jpeg",
      number_of_images: 1,
    };
  } else if (model.startsWith("black-forest-labs/flux")) {
    input = { prompt, aspect_ratio: "16:9", output_format: "jpg", safety_tolerance: 2 };
  } else {
    input = { prompt, aspect_ratio: "16:9", resolution: "2K", output_format: "jpg", allow_fallback_model: true };
  }

  // Start prediction with retry-on-throttle
  let predictionId = "";
  for (let attempt = 0; attempt < 8; attempt++) {
    const res = await fetch(
      `https://api.replicate.com/v1/models/${model}/predictions`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${API_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ input }),
      }
    );

    const body = await res.json();

    if (body.id) {
      predictionId = body.id;
      break;
    }

    // Throttled — wait and retry
    const retryAfter = body.retry_after ?? 10;
    console.log(`  ...throttled, waiting ${retryAfter}s (attempt ${attempt + 1}/8)`);
    await new Promise((r) => setTimeout(r, retryAfter * 1000));
  }

  if (!predictionId) {
    throw new Error("Failed to start prediction after 8 attempts");
  }

  console.log(`  Prediction ${predictionId} started`);

  // Poll for completion
  for (let i = 0; i < 60; i++) {
    await new Promise((r) => setTimeout(r, 3000));
    const check = await fetch(
      `https://api.replicate.com/v1/predictions/${predictionId}`,
      { headers: { Authorization: `Bearer ${API_TOKEN}` } }
    );
    const status = await check.json();

    if (status.status === "succeeded") {
      const output = status.output;
      if (Array.isArray(output)) return output[0];
      if (typeof output === "string") return output;
      throw new Error("Unexpected output format");
    }
    if (status.status === "failed") {
      throw new Error(`Prediction failed: ${status.error}`);
    }
  }
  throw new Error("Prediction timed out after 3 minutes");
}

async function downloadImage(url: string, filepath: string): Promise<void> {
  const res = await fetch(url);
  const buffer = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(filepath, buffer);
}

/* -------------------------------------------------------------------------- */
/*  OpenAI gpt-image-2 generator                                              */
/* -------------------------------------------------------------------------- */

interface OpenAIImageUsage {
  input_tokens: number;
  output_tokens: number;
  total_tokens: number;
}

async function generateImageOpenAI(
  prompt: string,
  filepath: string
): Promise<{ usage: OpenAIImageUsage }> {
  const res = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: OPENAI_IMAGE_MODEL,
      prompt,
      size: OPENAI_IMAGE_SIZE,
      quality: "medium",
      output_format: "jpeg",
      n: 1,
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(`OpenAI API error ${res.status}: ${JSON.stringify(err)}`);
  }

  const body = await res.json();
  const b64 = body.data?.[0]?.b64_json;
  if (!b64) throw new Error("No b64_json in OpenAI response");

  fs.writeFileSync(filepath, Buffer.from(b64, "base64"));

  const usage: OpenAIImageUsage = body.usage ?? {
    input_tokens: 0,
    output_tokens: 0,
    total_tokens: 0,
  };
  return { usage };
}

function openAICost(usage: OpenAIImageUsage): number {
  // $5/M text input tokens + $30/M image output tokens
  return (usage.input_tokens * 5 + usage.output_tokens * 30) / 1_000_000;
}

/* -------------------------------------------------------------------------- */
/*  Main                                                                       */
/* -------------------------------------------------------------------------- */

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const singleSlug = args.find((a) => a.startsWith("--slug="))?.split("=")[1];
  const provider = (args.find((a) => a.startsWith("--provider="))?.split("=")[1] ?? "replicate") as "replicate" | "openai";
  const moodOverride = args.find((a) => a.startsWith("--mood="))?.split("=")[1];
  const modelOverride = args.find((a) => a.startsWith("--model="))?.split("=")[1];

  // Validate credentials for chosen provider
  if (provider === "openai") {
    if (!OPENAI_API_KEY) {
      console.error("❌ OPENAI_API_KEY not set. Add it to .env.local");
      process.exit(1);
    }
    console.log(`Provider: OpenAI ${OPENAI_IMAGE_MODEL} (${OPENAI_IMAGE_SIZE}, medium quality)`);
  } else {
    if (!API_TOKEN) {
      console.error("❌ REPLICATE_API_TOKEN not set. Add it to .env.local");
      process.exit(1);
    }
    console.log(`Provider: Replicate (${modelOverride ?? DEFAULT_MODEL})`);
  }

  // Ensure output directory exists
  if (!fs.existsSync(IMAGE_DIR)) {
    fs.mkdirSync(IMAGE_DIR, { recursive: true });
  }

  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".mdx"));
  console.log(`Found ${files.length} blog posts`);

  let generated = 0;
  let skipped = 0;
  let errors = 0;
  let totalOpenAICost = 0;

  for (const file of files) {
    const slug = file.replace(/\.mdx$/, "");

    // Single-slug mode
    if (singleSlug && slug !== singleSlug) continue;

    // Skip if .jpg already exists
    const imagePath = path.join(IMAGE_DIR, `${slug}.jpg`);
    if (fs.existsSync(imagePath) && !singleSlug) {
      skipped++;
      continue;
    }

    // Read frontmatter
    const mdxPath = path.join(BLOG_DIR, file);
    const raw = fs.readFileSync(mdxPath, "utf-8");
    const { data, content } = matter(raw);

    // Look up moodboard from author_slug (--mood flag overrides)
    const authorSlug: string = data.author_slug ?? "";
    const moodKey =
      moodOverride ?? moodForPost(authorSlug, slug) ?? "nocturnal_studio";
    const mood = moodboards[moodKey];

    if (!mood?.prompt_template) {
      console.warn(`  ⚠ No prompt_template for mood "${moodKey}" — skipping ${slug}`);
      errors++;
      continue;
    }

    // Build the subject
    const subject = subjectForPost(
      slug,
      Array.isArray(data.tags) ? (data.tags as string[]) : [],
      String(data.category ?? ""),
    );

    // Fill the template
    // Global anti-counterfeit clause. Garbled lettering on a faked chassis
    // is the single clearest "this is AI" tell, and the one our readers are
    // best equipped to spot. Nothing in frame should claim to be a product.
    const NO_BRANDING =
      " All equipment is generic and unbranded: no logos, no brand marks, no " +
      "model names, and no readable text of any kind on any device, panel or " +
      "enclosure.";
    const prompt =
      mood.prompt_template.replace(/SUBJECT_PLACEHOLDER/g, subject) +
      NO_BRANDING;

    // Pick the Replicate model (only used when provider=replicate)
    const model = modelOverride ?? DEFAULT_MODEL;

    console.log(`[gen] ${slug}`);
    console.log(`  Author: ${authorSlug || "(none)"} → mood: ${moodKey}${moodOverride ? " (override)" : ""}`);
    if (provider === "replicate") console.log(`  Model: ${model}`);
    console.log(`  Subject: ${subject.substring(0, 60)}...`);

    if (dryRun) {
      console.log(`  [dry-run] Would generate image`);
      generated++;
      continue;
    }

    try {
      if (provider === "openai") {
        const { usage } = await generateImageOpenAI(prompt, imagePath);
        const size = (fs.statSync(imagePath).size / 1024).toFixed(0);
        const cost = openAICost(usage);
        console.log(`  ✓ Saved: ${imagePath} (${size}KB)`);
        console.log(`  Usage: ${usage.input_tokens} in / ${usage.output_tokens} out — $${cost.toFixed(4)}`);
        totalOpenAICost += cost;
      } else {
        const imageUrl = await generateImage(prompt, model);
        await downloadImage(imageUrl, imagePath);
        const size = (fs.statSync(imagePath).size / 1024).toFixed(0);
        console.log(`  ✓ Saved: ${imagePath} (${size}KB)`);
      }

      // Update frontmatter to point to local image. Never clobber a
      // hand-written image_alt — only fill it when missing/too short, since
      // the auto value (a truncated subject fragment) is worse than a real
      // descriptive alt and would regress accessibility + OpenGraph.
      data.image = `/images/blog/${slug}.jpg`;
      if (!data.image_alt || String(data.image_alt).trim().length < 20) {
        data.image_alt = subject.split(",")[0];
      }
      const updated = matter.stringify(content, data);
      fs.writeFileSync(mdxPath, updated);

      generated++;
    } catch (err) {
      console.error(`  ✗ ERROR: ${err}`);
      errors++;
    }
  }

  console.log(`\n${"=".repeat(50)}`);
  console.log(`Done! Generated: ${generated}, Skipped: ${skipped}, Errors: ${errors}`);
  if (provider === "openai") {
    console.log(`Actual cost (OpenAI): $${totalOpenAICost.toFixed(4)}`);
  } else {
    const activeModel = modelOverride ?? DEFAULT_MODEL;
    const perImage = activeModel.includes("gpt-image") ? 0.04 : 0.055;
    console.log(`Estimated cost (Replicate ${activeModel}): ~$${(generated * perImage).toFixed(2)}`);
  }
}

main().catch(console.error);
