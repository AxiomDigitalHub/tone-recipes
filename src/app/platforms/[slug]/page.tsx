import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getPlatformInfo,
  getAllPlatforms,
  getRecipesForPlatform,
  getBlogPostsForPlatform,
  platformModelName,
} from "@/lib/data/platforms";
import { getSongBySlug, getArtistBySlug } from "@/lib/data";
import type { Platform } from "@/types/recipe";
import { BLOG_CATEGORIES } from "@/lib/blog";
import { monogramFor } from "@/components/v3/LpArt";
import Thumb, { type ThumbProps } from "@/components/gear/Thumb";
import GuideIndex, { type GuideRow } from "@/components/blog/GuideIndex";
import { thumbFor, TOPICS } from "@/lib/gear/thumbs";
import { platformJsonLdSet } from "@/lib/seo/jsonld";
import { PLATFORM_PRESET_COPY } from "@/lib/data/platform-preset-copy";
import { isLibrary } from "@/lib/library";

export function generateStaticParams() {
  return getAllPlatforms().map((p) => ({ slug: p.id }));
}

// Unknown slugs 404 via notFound() below → the segment's not-found.tsx
// (helpful "request platform support" UI, real 404 status). No
// dynamicParams=false here: the routing-layer 404 it produces skips the
// segment boundary and lands on the root not-found page.

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getPlatformInfo(slug);
  if (!p) {
    return { title: "Preview | Fader & Knob", robots: { index: false, follow: false } };
  }
  const recipeCount = getRecipesForPlatform(slug as Platform).length;
  // Brand comes from the root layout's title template: don't repeat it.
  const copy = PLATFORM_PRESET_COPY[slug];
  const title = copy
    ? copy.title(recipeCount)
    : `${p.label}${p.manufacturer ? ` (${p.manufacturer})` : ""} Tone Recipes`;
  const description = copy
    ? copy.description(recipeCount)
    : `${recipeCount} tone recipes for the ${p.label}. Full signal chains and exact settings.`;
  return {
    title,
    description,
    alternates: { canonical: `/platforms/${slug}` },
    keywords: [p.label, p.manufacturer, `${p.label} presets`, `${p.label} patches`, "tone recipe", "guitar tone"].filter(
      Boolean,
    ) as string[],
    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}

/**
 * Per-platform editorial: the model lineup ("the family") plus the
 * Fader & Knob conventions that any patch on this platform follows.
 * Placeholder copy: Daniel will edit before launch. Each platform
 * gets its own photo URL (drop in when assets are ready).
 */
const PLATFORM_FAMILY: Record<
  string,
  {
    photoUrl?: string;
    photoCaption?: string;
    intro: string;
    models: { name: string; note: string }[];
    conventions: string[];
    /**
     * Numbered steps for getting a recipe preset onto the unit. Drafted
     * for Helix + Katana first; other platforms add as we ship preset
     * formats for them.
     */
    preset_load?: string[];
    /**
     * 2–3 paragraph editorial on how Fader & Knob builds patches for
     * this platform: era-correct gear, real ranges, hardware testing.
     */
    methodology?: string[];
    /**
     * Short gotchas / "things to watch for" bullets. Practical issues
     * that bite players who skip the recipe notes.
     */
    gotchas?: string[];
  }
> = {
  helix: {
    photoCaption: "Line 6 Helix family: Floor, LT, HX Stomp, HX Effects, HX One, POD Go, Helix Stadium",
    intro:
      "The Helix family runs the same HX modeling engine across every form factor. A patch built on a Floor loads on an LT and a Stomp without conversion. Recipes here download as .hlx files; import once and they live in your unit forever.",
    models: [
      { name: "Helix Floor / LT", note: "Full-fat unit, 2 paths, 32 blocks, all the I/O" },
      { name: "Helix Stadium", note: "Next-gen Agoura engine, more headroom for cabs" },
      { name: "HX Stomp / Stomp XL", note: "Pedalboard-friendly, 6 / 8 blocks" },
      { name: "HX Effects", note: "Effects-only, runs the FX from any patch" },
      { name: "HX One", note: "Single-block stompbox, snapshots included" },
      { name: "POD Go", note: "Fixed signal flow, runs the same models" },
    ],
    conventions: [
      "Every patch ends in a Tilt EQ: global brightness adjustment without reaching for an amp's tone stack",
      "Volume Pedal as block 1 so you can ride dynamics from the expression pedal",
      "Multi-drive recipes ship with the alternate drive blocks bypassed; stomp them in for variants",
      "Cab + Mic always uses WithPan when the dual-mic blend is part of the original tone",
    ],
    preset_load: [
      "Download the .hlx file from the recipe's platform switcher (the one labelled Helix).",
      "Connect your Helix to the computer via USB. The unit doesn't need to be in any special mode.",
      "Open HX Edit (free from Line 6). Your unit shows up in the device picker at the top of the window.",
      "File → Open Preset (or ⌘O / Ctrl+O) and pick the .hlx file. The preset loads into the current edit buffer.",
      "Drag the preset from the edit buffer to a setlist slot (for example, Setlist 1 → 01A). That's the permanent home.",
      "HX Edit auto-syncs the slot to the unit. Confirm by stepping to the slot on the Helix itself; the title should match the recipe.",
    ],
    methodology: [
      "Era-correct models. Every Helix recipe targets the actual amp, cab, and pedals on the original session, mapped to the closest HX models. We don't substitute models that just sound similar. If the song was a Tweed Bassman, we use Tweed Blues / Tweed Brt, not a generic clean.",
      "Real ranges. Amp gain sits in dB-equivalent territory, not on an abstract 0–10 scale. Delay times are real ms values. EQ frequency points are real Hz. Where the model exposes a Bias knob, we set it the way a tech would, not the way a knob graphic suggests.",
      "Built against ground truth. Presets are generated against a structured dataset harvested from 250+ real HX Edit preset files. Every model ID and parameter structure is checked against that corpus so patches load clean. Dual-mic cab balances are documented in the recipe (e.g. 57 + 121 on a 4x12 G12M, 70/30 toward the 57). When a patch loads wrong or reads wrong, the fix ships as a public commit.",
    ],
    gotchas: [
      ".hlx vs. .hlb: recipes ship .hlx (single preset) so importing won't overwrite your other patches. .hlb files are full setlist backups; we never publish those.",
      "Helix Stadium parity. Stadium runs the new Agoura engine; legacy patches load fine but cabs read slightly different. Recipes built for Stadium are flagged in the recipe note.",
      "Snapshot recall mode. If a recipe uses snapshots for clean → drive → solo, set the unit's snapshot recall to Discrete (Global Settings → Footswitches). Recall mode set to Recall will smooth the parameter changes and you'll lose the envelope step between snapshots.",
    ],
  },
  quad_cortex: {
    photoCaption: "Neural DSP Quad Cortex: capture, model, route",
    intro:
      "Quad Cortex blends Neural Capture (deep-learning amp profiles) with traditional modeling and a flexible four-grid routing canvas. Recipes here use the modeling library by default; capture-based variants are flagged where the original tone is best matched by a community capture.",
    models: [
      { name: "Quad Cortex", note: "The full unit, 8 blocks per grid, 4 grids" },
      { name: "Nano Cortex", note: "Capture-focused stompbox, smaller grid" },
    ],
    conventions: [
      "Recipes download as a .json preset file that you import with the Cortex desktop app",
      "Captures referenced by a public Cortex Cloud handle when relevant",
      "Stereo grids used wherever the original tone is wet/dry/wet, labelled in the recipe notes",
    ],
  },
  tonex: {
    photoCaption: "IK Multimedia TONEX: pedal, software, mobile",
    intro:
      "TONEX is built around AI Tone Models: neural captures of real amps and pedals. Recipes here pair an inventory model with a small modeling chain (compressor, EQ, delay, reverb) so the captured amp does the heavy lifting.",
    models: [
      { name: "TONEX Pedal", note: "Hardware unit, 150 model slots" },
      { name: "TONEX ONE", note: "Single-Tone Model stompbox" },
      { name: "TONEX SE", note: "Software-only, runs as plugin or standalone" },
    ],
    conventions: [
      "Recipes tell you what to search for on ToneNET to find the right Tone Model",
      "Compressor + Tilt EQ wrapped around the Tone Model on every patch",
      "Reverb / delay run post in the modeling chain, not baked into the capture",
    ],
  },
  fractal: {
    photoCaption: "Fractal Audio Axe-Fx III + FM family",
    intro:
      "Fractal recipes use Fractal's own amp, cab, and effect models. You build each one by hand from the block settings in the recipe.",
    models: [
      { name: "Axe-Fx III", note: "Studio-grade, the reference Fractal" },
      { name: "FM3 / FM9", note: "Floor units, scaled-down DSP" },
    ],
    conventions: [
      "Blocks are listed in signal order, so you can build the grid left to right",
      "Cab IRs sourced from the Factory 1 / Factory 2 banks for portability",
    ],
  },
  kemper: {
    photoCaption: "Kemper Profiler: Stage, PowerHead, Rack",
    intro:
      "The Kemper recipe is a Profile + the post stack: stomps in front, the Profile, post EQ and effects. Recipes tell you what to search for on Rig Exchange, and the post chain runs as Kemper FX blocks.",
    models: [
      { name: "Profiler Stage", note: "Floor unit, full I/O" },
      { name: "Profiler PowerHead / Rack", note: "Original head, optional power amp" },
    ],
    conventions: [
      "Recipes name the amp to search for on Rig Exchange",
      "Stomps before the Profile use the A / B / C / D slots; effects after use X / MOD / DLY / REV",
      "Cab usually monitored on, IR-driven via the Profile",
    ],
  },
  katana: {
    photoCaption: "Boss Katana family: MkII and Gen 3",
    intro:
      "Katana patches are designed for the unit's eight effect slots and four amp characters. Recipes here translate the original tone into Katana variations and ship as TSL files for Boss Tone Studio.",
    models: [
      { name: "Katana 50 / 100 / 100 212", note: "Combo amps in three sizes" },
      { name: "Katana Head", note: "Head-only for separate cab" },
      { name: "Katana Air / Mini", note: "Practice variants, recipes adapt where models map" },
    ],
    conventions: [
      "Recipes target the closest of Acoustic, Clean, Crunch, Lead, Brown",
      "TSL preset can be loaded slot-by-slot or via Boss Tone Studio",
      "Effect chain uses BOOSTER → MOD → FX → DLY → REV per Boss convention",
    ],
    preset_load: [
      "Download the .tsl file from the recipe's platform switcher (look for KATANA).",
      "Connect the Katana to the computer via USB and turn the amp on.",
      "Open Boss Tone Studio (free from BOSS). The editor connects to the Katana automatically once the unit is detected.",
      "Click the LIBRARIAN tab. Hit the menu (•••) and pick Import, then choose the .tsl file you just downloaded.",
      "Drag the imported patch from the librarian panel onto a CH (channel) memory slot: CH1 / CH2 / CH3 / CH4 (and the variations on Gen 3 / MkII).",
      "Press WRITE on the amp itself, or Send to Pedal in BTS. The unit stores the patch in that slot.",
    ],
    methodology: [
      "Amp character mapped by gain structure. Each Katana recipe picks the closest of Acoustic, Clean, Crunch, Lead, or Brown: the one that matches the gain shape of the original, not just the genre. AC30-style breakup → Crunch; JCM800 saturation → Brown. The recipe note explains the call so you can change it if your guitar's pickups push the picture differently.",
      "Effects budget aware. Katana gives you eight effect slots across BOOSTER, MOD/FX, and DLY/REV. Recipes are designed to fit. When the original tone really needs a ninth thing, the gotcha note tells you what to swap (typically the BOOSTER, since most recipes don't lean on it heavily).",
      "Translated, then corrected in public. Katana recipes are AI-translated from the recipe's reference chain into the eight-slot format, and fixes ship as public commits when a reader flags one. Worth knowing: Boss applies a different speaker-emulation EQ to the headphone path than the speaker output, so a tone that sits right through a 12\" can read very different on cans, so re-check level and treble when you switch.",
    ],
    gotchas: [
      "Channel slots vs. variations. MkII has four memory channels; Gen 3 has two variations per channel for eight patches total. Recipes ship one .tsl per channel, and moving a Gen 3 .tsl onto MkII drops the second variation.",
      "Booster placement. The BOOSTER slot sits before the amp by default. Recipes that need a clean boost after the amp sim use the FX slot (FX2 → Treble Booster). The recipe note flags this when it matters.",
      "Cabinet resonance. The global Cab Resonance setting changes how the reverb decay reads. Recipes assume Vintage. If the tone reads dryer or thinner than it should, check GLOBAL → Cab Resonance and reset to Vintage.",
    ],
  },
};

const shortDate = (iso: string) =>
  iso ? new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" }) : "";
const minutes = (readingTime: string) => readingTime.replace(/\s*read$/i, "");
/** "Signal Chain" → "Signal chain". */
const sentence = (label: string) => label.charAt(0) + label.slice(1).toLowerCase();

/** How many tones show on the page before "See all". */
const TONES_SHOWN = 8;

/**
 * A platform hub, laid out like the Learn page (/blog): subject tiles up
 * top, a "start at the beginning" block, a wash band, every guide with
 * filters, then the list rows. Shared by all six platforms; a section
 * with no content for a platform is left out.
 */
export default async function PreviewPlatformDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const platform = getPlatformInfo(slug);
  if (!platform) notFound(); // dynamicParams=false makes this unreachable; belt-and-suspenders

  const recipes = getRecipesForPlatform(slug);
  const family = PLATFORM_FAMILY[slug];
  const others = getAllPlatforms().filter((p) => p.id !== slug);
  const { breadcrumb: platformBreadcrumb } = platformJsonLdSet(platform);
  const copy = PLATFORM_PRESET_COPY[slug];
  const faqJsonLd =
    copy && copy.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: copy.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  // Every guide that names this platform in its title or tags.
  const posts = getBlogPostsForPlatform(slug);
  const rows: GuideRow[] = posts.map((p) => ({
    slug: p.slug,
    title: p.headline,
    date: shortDate(p.date),
    read: minutes(p.readingTime),
    category: p.category,
    topic: thumbFor(p).topic,
  }));
  const topicCounts = new Map<string, number>();
  const categoryCounts = new Map<string, number>();
  for (const r of rows) {
    topicCounts.set(r.topic, (topicCounts.get(r.topic) ?? 0) + 1);
    categoryCounts.set(r.category, (categoryCounts.get(r.category) ?? 0) + 1);
  }
  const topicOptions = TOPICS.map((t) => ({ id: t.id, label: t.title, count: topicCounts.get(t.id) ?? 0 })).filter(
    (t) => t.count > 0,
  );
  const categoryOptions = Object.entries(BLOG_CATEGORIES)
    .map(([id, label]) => ({ id, label: sentence(label), count: categoryCounts.get(id) ?? 0 }))
    .filter((c) => c.count > 0)
    .sort((a, b) => b.count - a.count);

  const steps = family?.preset_load ?? [];
  const conventions = family?.conventions ?? [];
  const gotchas = family?.gotchas ?? [];
  const methodology = family?.methodology ?? [];

  // The tiles at the top jump to the sections below.
  const tiles: { href: string; title: string; blurb: string; art: ThumbProps }[] = [];
  if (recipes.length > 0) {
    tiles.push({
      href: "#tones",
      title: `${platform.label} tones`,
      blurb: `${recipes.length} recipes with every block and setting.`,
      art: {
        pattern: "wave",
        color: "amber",
        layout: "scatter",
        gearHeight: 150,
        gear: [{ kind: "drive", vals: [7, 4, 6] }, { kind: "delay", vals: [6, 4, 3] }, { kind: "reverb" }],
      },
    });
  }
  if (rows.length > 0) {
    tiles.push({
      href: "#guides",
      title: `${platform.label} guides`,
      blurb: `${rows.length} guides that cover the ${platform.label}.`,
      art: {
        pattern: "path",
        color: "blue",
        layout: "stagger",
        gearHeight: 96,
        gear: [{ kind: "vol" }, { kind: "comp" }, { kind: "drive" }, { kind: "amp" }, { kind: "delay" }],
      },
    });
  }
  if (steps.length > 0) {
    tiles.push({
      href: "#start",
      title: "Load a recipe",
      blurb: `Get a preset onto your ${platform.label} in ${steps.length} steps.`,
      art: { pattern: "ripple", color: "teal", frame: "close", gearHeight: 150, gear: [{ kind: "preamp" }] },
    });
  }
  if (family) {
    tiles.push({
      href: "#family",
      title: `The ${platform.label} family`,
      blurb: `The ${family.models.length} units these recipes are built for.`,
      art: { pattern: "tolex", gearHeight: 150, gear: [{ kind: "head" }, { kind: "cab" }] },
    });
  }

  // "Start at the beginning": one column per kind of note this platform has.
  const columns: { title: string; items: string[]; numbered?: boolean }[] = [];
  if (steps.length > 0) columns.push({ title: "Load a recipe", items: steps, numbered: true });
  if (conventions.length > 0) columns.push({ title: "How every patch is set up", items: conventions });
  if (gotchas.length > 0) columns.push({ title: "Things to watch for", items: gotchas });

  return (
    <div className="fk-learn fkp-hub">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(platformBreadcrumb) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <section className="fk-wrap fk-learn-top">
        <div className="fk-learn-head">
          <nav aria-label="Breadcrumb" className="fk-crumbs fk-caption">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/platforms">Platforms</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{platform.label}</span>
          </nav>
          <h1 className="fk-display">{copy?.h1 ?? platform.label}</h1>
          <p className="fk-lead">{copy ? copy.lead(recipes.length) : platform.tagline}</p>
        </div>
        {tiles.length > 0 && (
          <div
            className={
              tiles.length === 4 ? "fk-learn-topics fkp-hub-topics-4" : "fk-learn-topics"
            }
          >
            {tiles.map((t) => (
              <a key={t.href} href={t.href} className="fk-card">
                <Thumb {...t.art} />
                <div className="fk-card-body">
                  <div className="fk-card-head">
                    <h2 className="fk-t3">{t.title}</h2>
                    <ChevronRight size={20} strokeWidth={1.75} aria-hidden />
                  </div>
                  <p className="fk-body-sm">{t.blurb}</p>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>

      {columns.length > 0 && (
        <section className="fk-wrap fk-learn-start" id="start">
          <div className="fk-learn-rule">
            <h2 className="fk-t2">Start at the beginning</h2>
            <div className="fk-learn-paths">
              {columns.map((col) => {
                const List = col.numbered ? "ol" : "ul";
                return (
                  <div key={col.title} className="fk-learn-path">
                    <h3 className="fk-rowcard-title">{col.title}</h3>
                    <List className="fkp-hub-list">
                      {col.items.map((item, i) => (
                        <li key={item}>
                          {col.numbered ? (
                            <span className="fk-step-num" aria-hidden="true">
                              {i + 1}
                            </span>
                          ) : (
                            <span className="fkp-hub-dot" aria-hidden="true" />
                          )}
                          <span>{item}</span>
                        </li>
                      ))}
                    </List>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {family && (
        <section className="fk-learn-platforms" id="family">
          <div className="fk-learn-wash">
            <div className="fk-wrap fk-learn-stack">
              <div className="fk-learn-intro">
                <h2 className="fk-t2">The {platform.label} family</h2>
                <p className="fk-body fkp-hub-measure">{family.intro}</p>
              </div>
              <ul className="fk-learn-platgrid fkp-hub-models">
                {family.models.map((m) => (
                  <li key={m.name} className="fk-learn-plat r-lg">
                    <h3 className="fk-t3">{m.name}</h3>
                    <p className="fk-body-sm">{m.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {recipes.length > 0 && (
        <section className="fk-wrap fk-learn-new fkp-hub-tones" id="tones">
          <h2 className="fk-t2">{platform.label} tones</h2>
          <ul className="fk-guiderows">
            {recipes.slice(0, TONES_SHOWN).map((r) => {
              const song = getSongBySlug(r.song_slug);
              const artist = song ? getArtistBySlug(song.artist_slug) : undefined;
              return (
                <li key={r.slug}>
                  <Link href={`/recipe/${r.slug}#platform=${slug}`} className="has-thumb">
                    <span className="fk-thumb r-md fkp-hub-cover" aria-hidden="true">
                      {song?.album_art_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={song.album_art_url} alt="" loading="lazy" decoding="async" />
                      ) : (
                        <span className="fk-label">{monogramFor(artist?.name)}</span>
                      )}
                    </span>
                    <span className="fk-guiderow-title">{song?.title ?? r.title}</span>
                    <span className="fk-data fk-guiderow-meta">
                      {[artist?.name, song?.year].filter(Boolean).join(" · ")}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          {recipes.length > TONES_SHOWN && (
            <div>
              <Link href={`/browse?platform=${slug}`} className="fk-btn fk-btn-secondary">
                See all {recipes.length} {platform.label} tones
              </Link>
            </div>
          )}
        </section>
      )}

      {rows.length > 0 && (
        <section className="fk-wrap fk-learn-every" id="guides">
          <h2 className="fk-t2">Every {platform.label} guide</h2>
          <GuideIndex rows={rows} topics={topicOptions} categories={categoryOptions} />
        </section>
      )}

      {methodology.length > 0 && (
        <section className="fk-wrap fk-learn-every" id="how">
          <div className="fkp-prose">
            <h2 className="fk-t2">How we build {platform.label} patches</h2>
            {methodology.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </section>
      )}

      {/* The reference library: this page is for settings, that one is for how
          the unit works. See docs/HELIX_KATANA_LIBRARY.md. */}
      {isLibrary(slug) && (
        <section className="fk-wrap fk-pillar-cta">
          <div className="fk-tile fk-pillar-ctatile">
            <div>
              <h2 className="fk-t3">Want to know how it works?</h2>
              <p className="fk-body fk-muted">
                The {platform.label} library has the user guide by task, what the models are based on,
                tips, and the best tutorials.
              </p>
            </div>
            <Link href={`/${slug}`} className="fk-btn fk-btn-secondary">
              Open the {platform.label} library
            </Link>
          </div>
        </section>
      )}

      {/* Set Pack cross-link. Helix only: the pack is a Helix preset, and
          a player looking for one is likely already on this page. */}
      {slug === "helix" && (
        <section className="fk-wrap fk-pillar-cta">
          <div className="fk-tile fk-pillar-ctatile">
            <div>
              <h2 className="fk-t3">Playing a whole set?</h2>
              <p className="fk-body fk-muted">
                The Worship Set Pack is one Helix preset with eight snapshots, so you don&apos;t swap
                patches between songs. It&apos;s built around an AC30 with a Klon and two delays, and it
                runs on HX Stomp too.
              </p>
            </div>
            <Link href="/set-packs/worship" className="fk-btn fk-btn-secondary">
              See the Worship Set Pack
            </Link>
          </div>
        </section>
      )}

      {copy && copy.faq.length > 0 && (
        <section className="fk-wrap fk-learn-every" id="faq" aria-labelledby="faq-head">
          <div className="fkp-prose">
            <h2 id="faq-head" className="fk-t2">
              {platform.label} questions
            </h2>
            {copy.faq.map((f) => (
              <div key={f.q}>
                <h3 className="fk-t3">{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="fk-wrap fk-learn-new" aria-labelledby="others-head">
        <h2 id="others-head" className="fk-t2">Other modelers</h2>
        <div className="fk-learn-logos fkp-platform-tiles fkp-hub-others">
          {others.map((p) => {
            const model = platformModelName(p);
            return (
              <Link
                key={p.id}
                href={`/platforms/${p.id}`}
                className="fk-learn-logo r-lg fkp-platform-tile"
                aria-label={`${p.manufacturer} ${model}`}
              >
                <span className="fkp-platform-brand" aria-hidden="true">{p.manufacturer}</span>
                <span className="fk-learn-wordmark" aria-hidden="true">{model}</span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
