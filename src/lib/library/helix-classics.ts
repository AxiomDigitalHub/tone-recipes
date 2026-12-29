import type { ClassicPage } from "./types";

/**
 * The Helix models with their own page. "Based on" names come from Line 6's
 * list; history comes from the sources on each entry. The knob table on the
 * page is worked out from our recipes, so don't type settings in here.
 */

const AMP_KNOBS = [
  { key: "Drive", label: "Drive" },
  { key: "Bass", label: "Bass" },
  { key: "Mid", label: "Mid" },
  { key: "Treble", label: "Treble" },
  { key: "Presence", label: "Presence" },
  { key: "Master", label: "Master" },
  { key: "ChVol", label: "Channel volume" },
];

export const HELIX_CLASSICS: ClassicPage[] = [
  {
    slug: "brit-plexi",
    name: "Brit Plexi",
    original: "Marshall Super Lead 100",
    seoTitle: "Helix Brit Plexi: the Marshall Super Lead",
    description:
      "What the Helix Brit Plexi models are based on, the short history of the Marshall Super Lead, Nrm vs Brt vs Jump, and where to start the knobs.",
    art: { kind: "head", vals: [6, 5, 6, 7, 6, 10] },
    answer:
      "**The Helix Brit Plexi is based on the Marshall Super Lead 100, the 1960s head behind much of classic rock.** Helix has it three ways: Nrm is the normal channel, Brt is the bright channel, and Jump is both channels linked with a patch cable.",
    about: [
      "The Super Lead, model number 1959, is Marshall's 100-watt head from the middle of the 1960s. It has two channels, one much brighter than the other, and no master volume. The only way to make it distort is to turn it up until the output tubes are working hard.",
      "\"Plexi\" was never a Marshall model name. It's the nickname for the Plexiglas control panels Marshall used in the 1960s, before the change to gold aluminum.",
    ],
    history: [
      { when: "Mid-1960s", what: "Marshall builds a 100-watt head after bands including the Who ask for more power. The first ones use KT66 tubes, and EL34 tubes soon replace them." },
      { when: "Late 1960s", what: "Jimi Hendrix, Jimmy Page, and Paul Kossoff all play Super Leads, often with a short cable linking the two channels." },
      { when: "Early 1970s", what: "The last leftover Plexiglas panels get used up, and aluminum takes over." },
      { when: "1973", what: "Printed circuit boards replace the hand-wired version." },
    ],
    does: [
      "It answers your hands. Because the breakup comes from the output tubes, you can go from nearly clean to snarling with your picking and your guitar's volume knob.",
      "Brt is the one to try first with humbuckers. Nrm is darker, which can help a thin single coil. Jump blends the two and has a little more gain than either one alone.",
    ],
    start: [
      "Our recipes usually leave Master all the way up on this model. The real amp has no master volume, so that setting is how the original always ran. From there, use Drive to choose how much it breaks up, and use Channel volume to set how loud it is.",
      "If the top end stings, Presence is a better first move than Treble, because it works on the very top without thinning the whole sound.",
    ],
    match: ["Brit Plexi Brt", "Brit Plexi Nrm", "Brit Plexi Jump"],
    knobs: AMP_KNOBS,
    sources: ["l6Models", "mrPlexi", "gwPlexi"],
    gear: "marshall-super-lead-1959",
    related: ["helix-amp-model-cheat-sheet", "complete-guide-line-6-helix-tone-2026"],
  },
  {
    slug: "brit-2204",
    name: "Brit 2204 and Brit 2203",
    original: "Marshall JCM800",
    seoTitle: "Helix Brit 2204 and 2203: the Marshall JCM800",
    description:
      "The Helix Brit 2204 and Brit 2203 are the 50-watt and 100-watt Marshall JCM800. Its history, how the two differ, and where to start the knobs.",
    art: { kind: "head", vals: [7, 5, 6, 7, 6, 8] },
    answer:
      "**The Helix Brit 2204 is based on the 50-watt Marshall JCM800, and the Brit 2203 is the 100-watt version.** This is the 1980s hard rock Marshall: one channel, plenty of midrange, and a master volume, so it can distort without being painfully loud.",
    about: [
      "The JCM800 fixed the Super Lead's big problem. It has one knob for how hard the preamp works and another for how loud the amp is, so players could get a driven sound at more practical volumes.",
      "The name came off a car. Jim Marshall used the letters from his own number plate, which were his initials, James Charles Marshall. The 800 didn't stand for anything.",
    ],
    history: [
      { when: "1975", what: "Marshall introduces the Master Volume heads, the 100-watt 2203 and 50-watt 2204." },
      { when: "1981", what: "The same circuit gets a new look and a new name: JCM800." },
      { when: "Mid-1980s", what: "It becomes the head of choice for hard rock and metal. Kerry King and Jeff Hanneman of Slayer and Zakk Wylde are the players most tied to it, and Jeff Beck, Andy Summers, and Buddy Guy used them too." },
      { when: "1990", what: "The JCM900 replaces it." },
      { when: "2002", what: "Marshall brings the 2203 back as a reissue." },
    ],
    does: [
      "It's a strong pick when a rhythm part has to stay clear with a full band around it, because so much of its sound is midrange.",
      "It also likes a push. Slayer's guitarists hit the input with a Boss 10-band EQ to add mids and gain, and an overdrive block with its gain low and its level high does a similar job on a Helix.",
    ],
    start: [
      "Start with Drive a bit past halfway and leave Mid above noon, since the midrange is why you picked this amp. If it feels too saturated, turn Drive down before you touch the tone knobs.",
      "Line 6 describes Master on its amp models as the amount of power amp distortion. When it's low, the other power amp controls have less effect, so keep it up and set your loudness with Channel volume.",
    ],
    match: ["Brit 2204", "Brit 2203"],
    knobs: AMP_KNOBS,
    sources: ["l6Models", "l6Manuals", "marshallJcm", "gwJcm"],
    gear: "marshall-jcm800",
    related: ["jcm800-settings-guide", "helix-amp-model-cheat-sheet"],
  },
  {
    slug: "essex-a30",
    name: "Essex A30",
    original: "Vox AC30 with Top Boost",
    seoTitle: "Helix Essex A30: the Vox AC30 Top Boost",
    description:
      "The Helix Essex A30 is based on a Vox AC30 with Top Boost. The amp's history, who played it, how A30 Fawn differs, and where to start the knobs.",
    art: { kind: "amp", vals: [4.5, 5, 5.5, 6, 5, 7] },
    answer:
      "**The Helix Essex A30 is based on the Vox AC30 with Top Boost, the bright, ringing amp behind a lot of modern worship guitar.** If you want delay repeats to sparkle and chords to stay clear, start here.",
    about: [
      "The AC30 is a British combo with two 12-inch speakers and about 30 watts. Top Boost is an extra tone circuit with its own treble and bass controls. Vox first offered it as an add-on, and it became the version most people mean when they say AC30.",
      "Players describe the sound as chime: a clear ring at the top of each note, like a small bell, over a tight low end.",
    ],
    history: [
      { when: "1959", what: "Vox introduces the AC30 for players who need more volume than the smaller AC15. The first version has one speaker." },
      { when: "1960", what: "The one-speaker model gives way to two 12-inch speakers and four EL84 output tubes." },
      { when: "1963", what: "The Beatles use it on stage and in the studio, mostly this year, before moving to bigger Vox amps." },
      { when: "Since then", what: "Rory Gallagher, Brian May, the Edge, Tom Petty, Johnny Marr, and Radiohead have all used one." },
    ],
    does: [
      "It sits in the space between clean and driven, where a soft pick stroke rings and a harder one growls. That makes it a natural match for a dotted eighth delay, the galloping repeat you hear in so many worship songs.",
      "Helix also has A30 Fawn Nrm and Brt, based on the normal and bright channels of a fawn-colored AC30, and Essex A15, based on the smaller AC15.",
    ],
    start: [
      "Start with Drive around the middle and let your picking decide when it breaks up. Add an overdrive block for the big chorus instead of turning the amp up.",
      "Cut works backward from a normal tone knob: turning it up takes treble away. If your in-ears still sound sharp after you've set the cab, raise Cut a little before you lower Treble.",
    ],
    match: ["Essex A30"],
    knobs: [...AMP_KNOBS.slice(0, 5), { key: "Cut", label: "Cut" }, ...AMP_KNOBS.slice(5)],
    sources: ["l6Models", "gwAc30", "wikiAc30"],
    gear: "vox-ac30",
    related: ["vox-ac30-settings-guide", "worship-guitar-tone-helix"],
  },
  {
    slug: "us-double",
    name: "US Double",
    original: "Fender Twin Reverb",
    seoTitle: "Helix US Double: the Fender Twin Reverb",
    description:
      "The Helix US Double Nrm and Vib are the two channels of a Fender Twin Reverb. What the amp is, its history, and where to start the knobs.",
    art: { kind: "amp", cloth: "#c9ccd0", vals: [4, 4, 6, 6, 5.5, 10] },
    answer:
      "**The Helix US Double is based on the Fender Twin Reverb, the loud, clean combo that became a stage standard.** US Double Nrm is its normal channel, and US Double Vib is its vibrato channel. Choose it when you want a clean sound that stays clean.",
    about: [
      "A Twin Reverb is an 85-watt combo with two 12-inch speakers, built-in reverb, and tremolo. With that much power on hand, the amp stays clear at volumes where a smaller one would start to distort.",
      "That spare room before distortion is called headroom, and this amp is famous for it.",
    ],
    history: [
      { when: "1952", what: "Fender introduces the Twin with two 12-inch speakers and about 25 watts." },
      { when: "1963", what: "The Twin Reverb arrives with a black control panel, built-in spring reverb, and far more power." },
      { when: "1969", what: "The Beatles use Fender Twins at the rooftop concert and during the sessions around it." },
      { when: "Since then", what: "Players linked with the Twin include Mark Knopfler, David Gilmour, and James Burton." },
    ],
    does: [
      "It gives pedals a clean surface to work on. Put an overdrive or fuzz block in front, and most of the character you hear comes from that block.",
      "It's also a good home for tremolo, big reverbs, and funk or country parts where every string has to speak.",
    ],
    start: [
      "Set Drive for the cleanest sound that still feels lively, then stop. Bass can build up quickly once a bass player joins in, so our recipes tend to keep it below the middle.",
      "The classic Fender sound dips in the midrange. If your part disappears in the full mix, raise Mid before you raise your volume.",
    ],
    match: ["US Double Nrm", "US Double Vib"],
    knobs: AMP_KNOBS,
    sources: ["l6Models", "wikiTwin", "gcomTwin", "mrDeluxeHow"],
    gear: "fender-twin-reverb",
    related: ["helix-amp-model-cheat-sheet", "worship-guitar-tone-helix"],
  },
  {
    slug: "us-deluxe",
    name: "US Deluxe",
    original: "Fender Deluxe Reverb",
    seoTitle: "Helix US Deluxe: the Fender Deluxe Reverb",
    description:
      "The Helix US Deluxe Nrm and Vib are the two channels of a Fender Deluxe Reverb. Its history, how it differs from US Double, and starting knobs.",
    art: { kind: "amp", cloth: "#c9ccd0", vals: [5, 5, 5.5, 6, 5, 10] },
    answer:
      "**The Helix US Deluxe is based on the Fender Deluxe Reverb, a 22-watt combo that's clean when you play softly and breaks up sweetly when you dig in.** US Deluxe Nrm is the normal channel, and US Deluxe Vib is the vibrato channel.",
    about: [
      "The Deluxe Reverb shares much of its design with the Twin Reverb, but it has two smaller 6V6 output tubes and one speaker. It runs out of clean volume sooner, and plenty of players want exactly that.",
      "One old quirk: the channel Fender labeled \"vibrato\" is really tremolo. Tremolo changes the volume up and down, and vibrato changes the pitch.",
    ],
    history: [
      { when: "1963", what: "Fender launches the Deluxe Reverb with a black panel, two channels, and a built-in spring reverb." },
      { when: "1968", what: "The look changes to a silver panel, and later versions are adjusted to stay cleaner." },
      { when: "1982", what: "The silver-panel run ends." },
      { when: "Today", what: "Fender sells a reissue of the 1965 version, and MusicRadar calls the original one of the most recorded amps in popular music." },
    ],
    does: [
      "This is where to go for a sound at the edge of breakup, where the amp is just starting to grit up. Blues, country, and soft verse parts all live there.",
      "Compared with US Double, it distorts earlier and feels softer under the pick. If you want pedals to do all the driving, US Double gives them more clean room.",
    ],
    start: [
      "Drive is the whole story on this one. Below the middle you get a clean amp with some warmth, and past the middle you get real grit.",
      "Leave Master high, as our recipes do. The real amp has no master volume, so the output tubes are part of its sound.",
    ],
    match: ["US Deluxe Nrm", "US Deluxe Vib"],
    knobs: AMP_KNOBS,
    sources: ["l6Models", "mrDeluxe", "mrDeluxeHow"],
    gear: "fender-deluxe-reverb",
    related: ["fender-deluxe-reverb-settings", "best-helix-amp-models-blues"],
  },
  {
    slug: "cali-rectifire",
    name: "Cali Rectifire",
    original: "Mesa/Boogie Dual Rectifier",
    seoTitle: "Helix Cali Rectifire: the Mesa Dual Rectifier",
    description:
      "The Helix Cali Rectifire is based on the Mesa/Boogie Dual Rectifier. The story of the 1990s high-gain amp and where to start the knobs.",
    art: { kind: "head", color: "#1b1d20", vals: [7.5, 6, 5, 6.5, 6, 8] },
    answer:
      "**The Helix Cali Rectifire is based on the Mesa/Boogie Dual Rectifier, the thick, heavy amp of 1990s and 2000s rock.** Reach for it when a part needs a huge low end and dense distortion.",
    about: [
      "The name comes from the power supply. A rectifier turns wall current into the kind an amp can use, and this amp let you choose between two types: tubes, which feel softer and give a little under a hard chord, and silicon diodes, which feel tighter and faster.",
      "Mesa founder Randall Smith has said it wasn't based on any earlier amp, which is rare in a business full of updated Fenders and Marshalls.",
    ],
    history: [
      { when: "1989", what: "Mesa starts work on a high-gain head aimed at late-1980s metal players." },
      { when: "February 1992", what: "It finally goes on sale, just as grunge arrives. Mesa worries that it's too late." },
      { when: "1993 to 2004", what: "Rectifiers make up more than half of the company's business. Soundgarden, Foo Fighters, Tool, Korn, and Linkin Park are all tied to the sound." },
      { when: "2000", what: "A three-channel version replaces the two-channel original." },
    ],
    does: [
      "It fills space. Lowered tunings, palm mutes, and big sustained chords are what it's known for.",
      "All that low end can get in the bass player's way, so it takes more care in a band than it does on your own.",
    ],
    start: [
      "If palm mutes sound loose, turn Drive down before you add more. A layered recording sounds heavier than any one guitar in it, and backing off Drive keeps your muted notes clear.",
      "An overdrive block in front, with its gain near zero and its level up, trims the loose lows before they reach the amp. A low cut on the cab block helps too.",
    ],
    match: ["Cali Rectifire"],
    knobs: AMP_KNOBS,
    sources: ["l6Models", "gwRecto", "wikiRecto"],
    related: ["helix-amp-model-cheat-sheet", "10-helix-amp-models-underrated"],
  },
  {
    slug: "whowatt-100",
    name: "WhoWatt 100",
    original: "Hiwatt DR103",
    seoTitle: "Helix WhoWatt 100: the Hiwatt DR103",
    description:
      "The Helix WhoWatt 100 is based on the brilliant channel of a Hiwatt DR103, the amp of Pete Townshend and David Gilmour. History and starting knobs.",
    art: { kind: "head", vals: [4.5, 5, 6, 6, 6, 8.5] },
    answer:
      "**The Helix WhoWatt 100 is based on the brilliant channel of a Hiwatt DR103, the loud, clear British head used by Pete Townshend and David Gilmour.** It keeps notes separate and strong, even with a fuzz in front of it.",
    about: [
      "A DR103 looks like a Marshall Super Lead: 100 watts, EL34 tubes, and four inputs. It behaves differently, though. It's louder, and it stays clean much longer.",
      "Hiwatt was known for its build quality. Premier Guitar puts that down to military-spec chassis, careful wiring, and very sturdy cabinets, and adds that Townshend needed amps that could survive him.",
    ],
    history: [
      { when: "Mid-1960s", what: "British engineer Dave Reeves starts the company. He funds it by building Sound City amps for Ivor Arbiter, the man behind the Fuzz Face." },
      { when: "Late 1960s", what: "Hiwatt-branded heads go on sale. The Who, Pink Floyd, and the Moody Blues use them." },
      { when: "1981", what: "Reeves dies, and the company changes hands. The earlier amps are the ones collectors look for." },
    ],
    does: [
      "Put a fuzz or a big overdrive in front of it. The amp stays out of the way, so long notes sing without turning to mush. That pairing is how our David Gilmour recipes are built.",
      "On its own, it gives you a firm clean sound with more body in the mids than the Fender models.",
    ],
    start: [
      "Leave Drive below halfway if a pedal block is doing the distorting. Push it past halfway for loud, ringing power chords.",
      "This is already the bright channel, so if it sounds sharp, bring Treble and Presence back toward the middle.",
    ],
    match: ["WhoWatt 100"],
    knobs: AMP_KNOBS,
    sources: ["l6Models", "legHiwatt", "pgHiwatt"],
    gear: "hiwatt-dr103",
    related: ["helix-amp-model-cheat-sheet", "10-helix-amp-models-underrated"],
  },
  {
    slug: "scream-808",
    name: "Scream 808",
    original: "Ibanez TS808 Tube Screamer",
    seoTitle: "Helix Scream 808: the Ibanez TS808",
    description:
      "The Helix Scream 808 is based on the Ibanez TS808 Tube Screamer. The pedal's history, why players keep its gain low, and where to start the knobs.",
    art: { kind: "drive", color: "#5f9e62", vals: [2, 5.5, 7] },
    answer:
      "**The Helix Scream 808 is based on the Ibanez TS808 Tube Screamer, the green overdrive that pushes an amp and lifts the midrange.** Most players run it with the gain low and the level high, so the amp does most of the distorting.",
    about: [
      "A Tube Screamer doesn't replace your amp's sound. It adds sustain and edge, trims some bass, and raises the mids, which helps a guitar cut through a band.",
      "Ibanez didn't build it. A Japanese company called Nisshin made it for Ibanez and sold the same circuits under its own name, Maxon.",
    ],
    history: [
      { when: "Late 1970s", what: "S. Tamura designs the circuit. The TS808 goes on sale in 1979." },
      { when: "1982", what: "The slightly brighter TS9 replaces it." },
      { when: "1982 to 1988", what: "Stevie Ray Vaughan makes the Tube Screamer famous. Guitar World's research says his main pedal was the TS9, and that no TS808 appears on his official records." },
      { when: "Since then", what: "Eric Johnson, Trey Anastasio, and Brad Paisley have all used Tube Screamers." },
    ],
    does: [
      "In front of a clean or lightly driven amp, it turns a rhythm sound into a lead sound without a big change in character.",
      "In front of a high-gain amp, it tightens things up, because less bass reaches the preamp.",
    ],
    start: [
      "Keep Gain near the bottom, set Tone around the middle, and turn Level up until the amp reacts. If the sound gets thin, lower Tone first.",
      "Playing it into a very clean amp? You'll want more Gain there, because the amp won't be adding any of its own.",
    ],
    match: ["Scream 808"],
    knobs: [
      { key: "Gain|Drive", label: "Gain" },
      { key: "Tone", label: "Tone" },
      { key: "Level", label: "Level" },
    ],
    sources: ["l6Models", "pgTs", "gwSrvTs", "wikiTs"],
    gear: "ibanez-tube-screamer-ts808",
    related: ["tube-screamer-settings-guide", "srv-tone-on-helix"],
  },
  {
    slug: "minotaur",
    name: "Minotaur",
    original: "Klon Centaur",
    seoTitle: "Helix Minotaur: the Klon Centaur",
    description:
      "The Helix Minotaur is based on the Klon Centaur. Who made the pedal, why originals cost so much, what it does, and where to start the knobs.",
    art: { kind: "drive", color: "#c9a24a", vals: [2.5, 5.5, 7] },
    answer:
      "**The Helix Minotaur is based on the Klon Centaur, a gold overdrive made mostly by one person and now worth thousands of dollars.** It's at its best pushing an amp that's already working, so the whole sound gets bigger and a little thicker.",
    about: [
      "Bill Finnegan played a Telecaster through a Twin Reverb and couldn't turn it up enough in small rooms. He wanted a pedal that gave him that loud-amp feeling at a lower volume.",
      "People call the Klon transparent, meaning it adds push without changing your sound much. Guitar World hears it differently: it says the pedal brings out certain mids and thickens the tone.",
    ],
    history: [
      { when: "1994", what: "After about four and a half years of prototypes, Finnegan ships the first Centaurs, building and testing them by hand." },
      { when: "1994 to 2008", what: "He makes around 8,000. Jeff Beck, John Mayer, Joe Perry, Nels Cline, and Ed O'Brien all use one." },
      { when: "2014", what: "The smaller Klon KTR arrives, built by an outside factory. Its case carries a joke about the \"ridiculous hype.\"" },
      { when: "2024", what: "Used originals have sold for as much as $20,000." },
    ],
    does: [
      "It's a boost first and an overdrive second. With low gain and high level, it wakes up an amp that's already close to breaking up.",
      "It also stacks well. Try it before a second drive block, and turn that second block on for the chorus or the solo.",
    ],
    start: [
      "Set Level above the middle and keep Gain low. Turn the block on and off as you play, and stop when you miss it more than you notice it.",
      "Compared with Scream 808, it has less of a midrange hump. If your lead gets lost, the 808 will usually push through more.",
    ],
    match: ["Minotaur"],
    knobs: [
      { key: "Gain|Drive", label: "Gain" },
      { key: "Tone", label: "Tone" },
      { key: "Level", label: "Level" },
    ],
    sources: ["l6Models", "gwKlon", "wikiKlon"],
    related: ["klon-centaur-settings-guide", "tube-screamer-settings-guide"],
  },
  {
    slug: "triangle-fuzz",
    name: "Triangle Fuzz",
    original: "Electro-Harmonix Big Muff Pi",
    seoTitle: "Helix Triangle Fuzz: the first Big Muff",
    description:
      "The Helix Triangle Fuzz is based on the Electro-Harmonix Big Muff Pi. Where the pedal came from, how it differs from Bighorn Fuzz, and settings.",
    art: { kind: "fuzz", color: "#b9bdc2", vals: [6, 5.5, 6] },
    answer:
      "**The Helix Triangle Fuzz is based on the Electro-Harmonix Big Muff Pi, and the name points to the first version, whose three knobs sit in a triangle.** It gives you long, smooth, singing sustain.",
    about: [
      "Mike Matthews of Electro-Harmonix wanted a distortion with a lot of sustain. Bob Myer, an inventor from Bell Labs, designed the circuit. It rounds off the harsh top end, so it sounds smoother than most fuzzes from the 1960s.",
      "The pedal has been revised many times, and Helix models more than one. Bighorn Fuzz is the 1973 version known as the Ram's Head, and Dark Dove Fuzz is the Russian-made one.",
    ],
    history: [
      { when: "About 1969", what: "The first Big Muff Pi goes on sale. Jimi Hendrix buys one of the early units." },
      { when: "1970s", what: "Carlos Santana and David Gilmour become closely tied to its long, violin-like sustain." },
      { when: "1984", what: "Electro-Harmonix goes bankrupt, and production stops." },
      { when: "1990s", what: "Alternative rock bands bring the sound back, and Matthews starts making it again in Russia." },
    ],
    does: [
      "It's made for solos with long notes and for thick, wall-to-wall chords.",
      "It scoops out midrange, so it can vanish when the whole band comes in. An EQ block after it with the mids raised, or a mid-heavy amp, solves most of that.",
    ],
    start: [
      "Try Sustain a little past halfway. Past that point you add more noise than length. Then set Level so the fuzz is a touch louder than your bypassed sound.",
      "A clean amp with plenty of headroom, such as [WhoWatt 100](/helix/models/whowatt-100), keeps the notes clear.",
    ],
    match: ["Triangle Fuzz"],
    knobs: [
      { key: "Sustain", label: "Sustain" },
      { key: "Tone", label: "Tone" },
      { key: "Level", label: "Level" },
    ],
    sources: ["l6Models", "kitraeMuff", "ehxTriangle"],
    gear: "electro-harmonix-big-muff-pi",
    related: ["big-muff-settings-guide", "big-muff-vs-fuzz-face"],
  },
  {
    slug: "arbitrator-fuzz",
    name: "Arbitrator Fuzz",
    original: "Arbiter Fuzz Face",
    seoTitle: "Helix Arbitrator Fuzz: the Fuzz Face",
    description:
      "The Helix Arbitrator Fuzz is based on the Arbiter Fuzz Face, the round pedal Jimi Hendrix used. Its history, how it behaves, and where to start.",
    art: { kind: "fuzz", color: "#c4553f", vals: [7, 5, 6] },
    answer:
      "**The Helix Arbitrator Fuzz is based on the Arbiter Fuzz Face, the round 1966 pedal Jimi Hendrix made famous.** It's raw and lively, and it cleans up when you turn down your guitar's volume knob.",
    about: [
      "The Fuzz Face is one of the simplest pedals ever sold: two transistors and a handful of parts. Ivor Arbiter got the round shape from the base of a microphone stand, and the two knobs and curved logo make it look like a smiling face.",
      "The early ones used germanium transistors, which sound warmer but change with the temperature. The later ones used silicon, which is brighter, sharper, and more consistent. Line 6's list doesn't say which kind this model is based on.",
    ],
    history: [
      { when: "1966", what: "Arbiter Electronics introduces it in London, and Hendrix starts using one." },
      { when: "1968", what: "Silicon transistors begin to replace germanium." },
      { when: "1975", what: "The original production run ends." },
      { when: "1993", what: "Dunlop buys the rights and has made Fuzz Faces ever since." },
    ],
    does: [
      "The trick to this one is your guitar's volume knob. Set the fuzz high, then roll the guitar back to go from full fuzz to a bright, gritty clean.",
      "It wants to feel your pickups directly. On a Helix, that means making it the first block, because the guitar input matches the first block in the chain when Guitar In-Z, a setting on the input block, is on Auto.",
    ],
    start: [
      "Turn the fuzz up well past the middle and control the amount from your guitar. Set Level so the amp behind it gets a push.",
      "If it sounds thin or splatty, check what comes before it. A wah or compressor ahead of the fuzz changes how it reacts.",
    ],
    match: ["Arbitrator Fuzz"],
    knobs: [
      { key: "Fuzz|Drive", label: "Fuzz" },
      { key: "Level", label: "Level" },
    ],
    sources: ["l6Models", "l6Manuals", "mrFuzzFace", "gwFuzzFace", "wikiFuzzFace"],
    gear: "dallas-arbiter-fuzz-face",
    related: ["big-muff-vs-fuzz-face", "10-helix-amp-models-underrated"],
  },
  {
    slug: "transistor-tape",
    name: "Transistor Tape",
    original: "Maestro Echoplex EP-3",
    seoTitle: "Helix Transistor Tape: the Echoplex EP-3",
    description:
      "The Helix Transistor Tape delay is based on the Maestro Echoplex EP-3. How the tape echo works, who used it, and where to start the settings.",
    art: { kind: "delay", vals: [3, 2, 2] },
    answer:
      "**The Helix Transistor Tape is based on the Maestro Echoplex EP-3, a tape echo from 1970 with solid-state electronics.** Its repeats are warm and a little unsteady, so they sit behind your playing better than a clean digital delay does.",
    about: [
      "A tape echo records you onto a loop of tape and plays it back a moment later. On an Echoplex, you slide the playback head along the tape to change the delay time.",
      "The EP-3 has a second claim to fame. Its built-in preamp boosts the signal slightly, sweetens the treble, and fills out the mids, so many players ran through one with the echo turned off.",
    ],
    history: [
      { when: "1959", what: "Engineer Mike Battle's first Echoplex goes on sale. The early models use tubes." },
      { when: "1970", what: "The EP-3 swaps the tubes for transistors, which gives the repeats more clarity." },
      { when: "1970s", what: "Jimmy Page thickens leads with a short slapback, and Eddie Van Halen uses a single repeat on \"Ain't Talkin' 'Bout Love.\"" },
    ],
    does: [
      "Use a single short repeat to make a lead sound thicker, or soft repeats to fill space under a clean part.",
      "For fast, rhythmic worship delays where every repeat has to be heard, a cleaner digital model will be easier to follow.",
    ],
    start: [
      "Tap in the tempo, or set a short time for thickening. Then bring Mix up until you hear it, and back it off slightly.",
      "Wow and flutter is the wobble of worn tape. A little sounds real, and a lot sounds seasick, so keep it low until the rest is set.",
    ],
    match: ["Transistor Tape"],
    knobs: [
      { key: "Time", label: "Time", unit: "ms" },
      { key: "Feedback", label: "Feedback", unit: "%" },
      { key: "Mix", label: "Mix", unit: "%" },
    ],
    sources: ["l6Models", "gwEp3", "pgEp3"],
    related: ["worship-guitar-tone-helix", "helix-tap-tempo-pitch-accurate-vs-transparent"],
  },
];
