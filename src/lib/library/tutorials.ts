import type { LibraryId, TutorialGroup } from "./types";

/**
 * Tutorials worth someone's time. Every video was checked on YouTube on
 * 2026-12-29: title, channel, length, and description. Don't add one without
 * opening it, and don't add view counts.
 */
const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;

const HELIX: TutorialGroup[] = [
  {
    title: "Start here",
    blurb: "Short videos from Line 6 that cover the controls.",
    items: [
      { title: "HX Stomp: Out of the Box", by: "Line 6 Support", url: yt("KcpWAz0ixho"), kind: "video", length: "5 min", year: "2018", learn: "What each knob and jack does, and how to get a first sound.", suits: "new HX Stomp owners" },
      { title: "Line 6 Helix: Footswitch Modes", by: "Line 6 Support", url: yt("AcXdFd7oTa8"), kind: "video", length: "1 min", year: "2015", learn: "How the footswitches change between presets and pedals.", suits: "new Helix owners" },
      { title: "Line 6 Helix: Shortcuts", by: "Line 6 Support", url: yt("pmSQ7XKIh1k"), kind: "video", length: "2 min", year: "2015", learn: "Faster ways to get around the front panel.", suits: "anyone editing without a computer" },
      { title: "HX Stomp: Controllers and Snapshots", by: "Line 6 Support", url: yt("130uGzpawQw"), kind: "video", length: "3 min", year: "2018", learn: "How to put a knob under your foot and store variations of one preset.", suits: "HX Stomp players building a live preset" },
      { title: "Updating HX Stomp", by: "Line 6 Support", url: yt("ef8_oEQG54A"), kind: "video", length: "1 min", year: "2018", learn: "What a firmware update looks like from start to finish.", suits: "first-time updaters" },
    ],
  },
  {
    title: "Learn to build your own tones",
    blurb: "Jason Sadites' long series is the closest thing to a full Helix course. These are the parts to watch first.",
    items: [
      { title: "How to Create a Great Tone, Part 1", by: "Jason Sadites", url: yt("dan5B0Ydfqk"), kind: "video", length: "27 min", year: "2017", learn: "How to build a tone from an empty preset.", suits: "players tired of editing factory presets" },
      { title: "Part 4: Sag, Hum, Ripple, and Bias", by: "Jason Sadites", url: yt("1hhl9ZAQwak"), kind: "video", length: "31 min", learn: "What the deeper amp settings do to the feel under your fingers.", suits: "players whose amp blocks feel stiff" },
      { title: "Part 6: EQ", by: "Jason Sadites", url: yt("ROT-mWdFlOU"), kind: "video", length: "53 min", learn: "How to shape a tone with the EQ blocks.", suits: "anyone getting lost in the mix" },
      { title: "Part 19: Effects Placement", by: "Jason Sadites", url: yt("uS4nkP7zwGo"), kind: "video", length: "33 min", learn: "How the order of effects changes the result.", suits: "players unsure what goes before the amp" },
      { title: "Part 25: Overdrives", by: "Jason Sadites", url: yt("un3SM8Uyfdo"), kind: "video", length: "21 min", learn: "How to use overdrive blocks with an amp model.", suits: "players setting up a lead boost" },
      { title: "Part 28: High and Low Cut", by: "Jason Sadites", url: yt("3qoQ1JnGxJ0"), kind: "video", length: "25 min", learn: "How to use the high and low cuts to clean up a tone.", suits: "anyone hearing fizz or boom" },
      { title: "Part 31: Level Matching", by: "Jason Sadites", url: yt("Zeje2AR54Sw"), kind: "video", length: "29 min", learn: "How to get your presets to the same volume.", suits: "players who switch presets during a set" },
      { title: "Part 32: High Cut in the Mix and in the Room", by: "Jason Sadites", url: yt("JlDgaQuRGy8"), kind: "video", length: "37 min", learn: "Why a tone that sounds right alone can sound wrong with a band.", suits: "players who build tones at home for the stage" },
    ],
  },
  {
    title: "Snapshots",
    blurb: "One preset, a whole song.",
    items: [
      { title: "Helix Minute: Snapshots", by: "Line 6 Support", url: yt("-bv3TCe-LkM"), kind: "video", length: "2 min", year: "2022", learn: "What snapshots do, in two minutes.", suits: "anyone who hasn't tried them" },
      { title: "Part 9: Snapshots", by: "Jason Sadites", url: yt("nSJefCG70Kk"), kind: "video", length: "42 min", year: "2018", learn: "Snapshots in depth, inside a working preset.", suits: "players building song presets" },
      { title: "Snapshots Mode Tutorial", by: "Larry the Music Guy", url: yt("t-Ni08GDbTQ"), kind: "video", length: "20 min", year: "2021", learn: "A slower walk through setting up snapshot mode.", suits: "players who want each step explained" },
      { title: "Snapshots on HX Effects and Helix", by: "The Hont", url: yt("6y0JbXC7RnU"), kind: "video", length: "7 min", year: "2020", learn: "How snapshots work on HX Effects as well as Helix.", suits: "HX Effects owners" },
    ],
  },
  {
    title: "Connect it to your rig",
    blurb: "Four cables, extra pedals, and the global EQ.",
    items: [
      { title: "Line 6 Helix: The Four Cable Method", by: "Line 6 Support", url: yt("Wvz3L8bJb1w"), kind: "video", length: "5 min", year: "2015", learn: "Which cable goes where, from the company that makes it.", suits: "players keeping their own amp" },
      { title: "4 Cable Method, Step by Step", by: "Aaron Matthies", url: yt("Yy9M4dP86i0"), kind: "video", length: "9 min", year: "2018", learn: "The same hookup at a slower pace.", suits: "first-timers with an effects loop" },
      { title: "Part 30: External Pedals", by: "Jason Sadites", url: yt("dk7GTX-mvrA"), kind: "video", length: "16 min", learn: "How to add your own pedals to a Helix preset.", suits: "players with one pedal they won't give up" },
      { title: "Part 29: Global EQ", by: "Jason Sadites", url: yt("HXRc16e7oak"), kind: "video", length: "12 min", learn: "How to adjust every preset to a room at once.", suits: "players who play in different rooms" },
    ],
  },
  {
    title: "Worship songs on Helix",
    blurb: "Joey Cobra builds presets around specific songs.",
    items: [
      { title: "Praise", by: "Joey Cobra", url: yt("06b_HMzMWUc"), kind: "video", length: "2 min", year: "2023", learn: "How a Helix preset for \"Praise\" sounds in context.", suits: "worship guitarists with this one on Sunday" },
      { title: "What a Beautiful Name", by: "Joey Cobra", url: yt("QCTUa6EH69U"), kind: "video", length: "5 min", year: "2024", learn: "How a Helix preset for this song is put together.", suits: "worship guitarists who play big swells and delays" },
    ],
  },
];

const KATANA: TutorialGroup[] = [
  {
    title: "Start here",
    blurb: "Get to know the amp before you plug it into a computer.",
    items: [
      { title: "Out-of-box setup tips for your Boss Katana", by: "Boss Articles", url: "https://articles.boss.info/out-of-box-setup-tips-for-your-boss-katana/", kind: "article", learn: "Where Boss suggests every knob should start, and what Gain, Volume, and Master each do.", suits: "new Katana owners" },
      { title: "Boss Katana: Everything You Need to Know", by: "Marty Music", url: yt("XG8pbLudqoU"), kind: "video", length: "23 min", year: "2020", learn: "A relaxed tour of the amp's sounds and controls.", suits: "beginners who want to hear it as they learn" },
      { title: "Katana 100 Gen 3 deep dive", by: "guitarguitar", url: yt("CW3-ZaBmBQE"), kind: "video", length: "60 min", year: "2024", learn: "The Gen 3 amp in detail, feature by feature.", suits: "Gen 3 owners and anyone choosing a model" },
      { title: "5 Katana tutorials, Gen 1 to Gen 3", by: "Guitar Daily", url: yt("TBf-V3mL4LM"), kind: "video", length: "5 min", year: "2025", learn: "Five quick lessons that apply across the generations.", suits: "players short on time" },
    ],
  },
  {
    title: "Master, Volume, and Power Control",
    blurb: "The three controls that most change how a Katana feels.",
    items: [
      { title: "Volume vs Master: What Is Best?", by: "The Studio Rats", url: yt("izexY1QjAQw"), kind: "video", length: "6 min", year: "2020", learn: "What changes when you raise Master and lower Volume, or the reverse, using a looped part so only the knobs change.", suits: "anyone who wants to hear the Master tip for themselves" },
      { title: "Katana Artist, Part 3: Presence, Master, Power Control, and Cabinet Resonance", by: "Product Support", url: yt("qv8E7FCjVZI"), kind: "video", length: "4 min", year: "2018", learn: "What the power amp controls do on the Artist model.", suits: "Katana Artist owners" },
      { title: "Advanced tips and tricks for the Boss Katana", by: "Boss Articles", url: "https://articles.boss.info/advanced-tips-and-tricks-for-the-boss-katana/", kind: "article", learn: "What each amp type is for, with starting points.", suits: "players who know the basics" },
    ],
  },
  {
    title: "Tone Studio",
    blurb: "The free editor that opens up the rest of the effects.",
    items: [
      { title: "Getting started with Boss Tone Studio and Katana", by: "Boss Articles", url: "https://articles.boss.info/getting-started-boss-tone-studio-and-katana/", kind: "article", learn: "How to install it, connect the amp, and load your first tone.", suits: "anyone who hasn't connected a Katana yet" },
      { title: "How to connect a Katana to your computer", by: "Nick Iden", url: yt("QnV0fAOPhvA"), kind: "video", length: "6 min", year: "2023", learn: "The cable, the driver, and the first connection.", suits: "players stuck at the connection step" },
      { title: "Tone Studio: Get Connected (MkII)", by: "Paul Douglas", url: yt("yMF_KH0B0ls"), kind: "video", length: "6 min", year: "2020", learn: "The same job on a MkII amp.", suits: "MkII owners" },
      { title: "How to Use the Boss Katana MkII and Tone Studio", by: "Scott Wharton's Guitarnivore", url: yt("cThJ9cwZdwo"), kind: "video", length: "188 min", year: "2022", learn: "A full course on the amp and the software. Treat it like a class and take it in parts.", suits: "MkII owners who want all of it" },
    ],
  },
  {
    title: "Tones and pedals",
    blurb: "Put the amp types to work.",
    items: [
      { title: "Katana Gen 3 Pushed tone", by: "The Studio Rats", url: yt("vtX9CGF-SEE"), kind: "video", length: "10 min", year: "2024", learn: "How the Pushed amp type sounds and responds.", suits: "Gen 3 owners who like light breakup" },
      { title: "Using pedals with Boss Katana amplifiers", by: "Boss Articles", url: "https://articles.boss.info/unlocking-your-tone-using-pedals-with-boss-katana-amplifiers/", kind: "article", learn: "Which amp type suits which pedal, and where to plug it in.", suits: "players with a pedalboard" },
      { title: "How to record using the Boss Katana", by: "Boss Articles", url: "https://articles.boss.info/how-to-record-using-the-boss-katana/", kind: "article", learn: "How to record over USB, from the line output, or with a mic.", suits: "home recorders" },
    ],
  },
];

export const TUTORIALS: Record<LibraryId, TutorialGroup[]> = { helix: HELIX, katana: KATANA };
