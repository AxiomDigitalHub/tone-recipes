import type { GuidePage } from "./types";

/**
 * The Katana user guide, one task per page, in our own words. Facts come from
 * Boss's manuals and articles. Written for Gen 3, with MkII differences noted.
 */
const GEN = "Written for Katana Gen 3. The MkII works the same way unless a step says otherwise.";

export const KATANA_GUIDE: GuidePage[] = [
  {
    slug: "first-setup",
    title: "Set up a Boss Katana for the first time",
    seoTitle: "How to set up a Boss Katana for the first time",
    description:
      "Set up a Boss Katana in the order Boss recommends: what to turn down, where each knob starts, and how to get a good clean and driven sound.",
    summary: "Power it on in the right order and get your first two sounds.",
    answer:
      "**Turn Gain, Volume, and Master all the way down, switch the amp on in Standby, choose the 0.5 watt setting, and then bring Master up last.** That's the order Boss suggests. It keeps your first note from being a loud one.",
    covers: GEN,
    sections: [
      {
        title: "Get a clean sound",
        steps: [
          "Turn Gain, Volume, and Master fully down, and set Power Control to Standby.",
          "Plug your guitar into Input and switch the amp on.",
          "Turn the effects off, and set Bass, Middle, and Treble to the middle. If your Katana has a Presence knob, set that to the middle too. The Katana-50 doesn't have one.",
          "Choose the Clean amp type.",
          "Set Power Control to 0.5 W for a quiet room.",
          "Set Gain about a quarter of the way up and Volume at the middle.",
          "Raise Master slowly until it's as loud as you want.",
        ],
        after: ["Is Master still near the bottom? Lower Volume, then bring Master up. The amp sounds fuller that way, and it's no louder."],
      },
      {
        title: "Get a driven sound",
        steps: [
          "Switch to Crunch.",
          "Raise Gain past the middle and lower Volume a little. Gain and Volume work as a pair: more Gain with less Volume gives you grit, and the reverse gives you a clean sound.",
          "Add a touch of reverb by turning its knob up from zero. An effect is off when its knob is all the way down.",
        ],
      },
      {
        title: "Know the three knobs that sound alike",
        table: {
          head: ["Control", "What it does"],
          rows: [
            ["Gain", "How much the amp distorts"],
            ["Volume", "The level of this channel"],
            ["Master", "How hard the power amp is pushed, and how loud the speaker is"],
          ],
        },
        after: [
          "Master is the one worth learning properly. [Master and Power Control](/katana/guide/master-and-power-control) explains how to use it at home.",
        ],
      },
    ],
    sources: ["bossSetup", "bossGen3Ref"],
    related: ["best-katana-settings-tube-amp", "boss-katana-settings-guide-every-genre"],
  },
  {
    slug: "master-and-power-control",
    title: "Use Master and Power Control together",
    seoTitle: "Boss Katana Master vs Power Control, explained",
    description:
      "Why turning Master up on a Boss Katana can make it sound fuller, and how the Power Control switch lets you do it without the volume.",
    summary: "Get a pushed-amp sound at a volume you can live with.",
    answer:
      "**Turn Power Control down and Master up.** Master sets how hard the Katana's power amp is pushed, and Power Control sets how many watts come out. Used together, they give you the feel of an amp that's working hard, at a volume that suits the room.",
    covers: "Every Katana in the Gen 3 and MkII manuals has the Power Control switch, and so does the original.",
    sections: [
      {
        title: "Why it works",
        body: [
          "The power amp is the last stage before the speaker. On a tube amp, turning up until that stage works hard is part of what makes it sound big and feel alive under your fingers. The trouble is the noise.",
          "Boss built the Katana to act the same way without tubes. It says Master [controls how much you push the power amp](https://articles.boss.info/out-of-box-setup-tips-for-your-boss-katana/), and that Power Control changes the wattage without spoiling the tone and response. On the Katana-50 Gen 3 page, it says the sound gets [richer and more responsive](https://www.boss.info/us/products/katana-50_gen_3/) as you turn the amp up.",
          "So a high Master with a low wattage is a different sound from a low Master with a high wattage, even when they're equally loud.",
        ],
      },
      {
        title: "Try it",
        steps: [
          "Set Power Control to 0.5 W and turn Volume down.",
          "Turn Master up well past the middle.",
          "Bring Volume up until it's comfortable, and play for a minute.",
          "Now do the reverse at the same loudness: Master low and Volume high.",
          "Keep the one that feels better under your hands.",
        ],
        after: [
          "Loudness fools everyone, so match the two by ear before you choose. The Studio Rats have a [short video](https://www.youtube.com/watch?v=izexY1QjAQw) that compares them with a looped part.",
        ],
      },
      {
        title: "Does Master have to be all the way up?",
        body: [
          "No. Some players run it that way at 0.5 W, and it's a good experiment. Boss doesn't name one best position, though, and it also says you don't need to crank a Katana to find its sweet spot. Turn it up until the amp feels right, and stop there.",
        ],
      },
      {
        title: "Which wattage for which room",
        table: {
          head: ["Setting", "Good for"],
          rows: [
            ["0.5 W", "Home, late at night, and trying driven sounds quietly"],
            ["Half (25 W or 50 W on a MkII)", "Rehearsal and small rooms"],
            ["Full power", "Playing with a drummer, or keeping a clean sound clean when it's loud"],
            ["Standby", "Silence between songs, with your settings left alone"],
          ],
        },
        after: ["More watts also means more headroom, which is how loud the amp gets before it starts to distort. If your clean sound is breaking up on stage, go up a setting."],
      },
      {
        title: "What Master doesn't change",
        bullets: [
          "**Saved channels:** Master isn't stored, so all your channels share its position.",
          "**The Line Out jack:** you can turn Master down and still send a full signal to a mixer.",
        ],
      },
    ],
    sources: ["bossSetup", "bossKtn50", "bossBuyers", "bossPedals", "bossGen3Ref"],
    related: ["best-katana-settings-tube-amp", "boss-katana-hidden-settings"],
  },
  {
    slug: "save-and-recall",
    title: "Save and recall your sounds",
    seoTitle: "How to save sounds on a Boss Katana",
    description:
      "How to save a sound to a Boss Katana channel, switch between Bank A and Bank B, and what the Panel button does. For Gen 3 and MkII.",
    summary: "Store a sound on a channel, and find the hidden second bank.",
    answer:
      "**Set the knobs the way you like, then hold a channel button for one second.** The amp saves everything on the panel except Master. Press the same button to bring the sound back.",
    covers: "Works the same way on Gen 3 and MkII. The original Katana doesn't have a second bank.",
    sections: [
      {
        title: "Save a sound",
        steps: [
          "Press Panel, so the amp follows the knobs you can see.",
          "Set up your sound, including effects.",
          "Hold the channel button you want for one second.",
        ],
        after: [
          "This replaces what was there, including the factory sounds. After you recall a channel, the knobs may not match what you hear. The amp is using the saved settings until you move one.",
        ],
      },
      {
        title: "Use the second bank",
        body: ["Many owners never find Bank B, because there's no button labeled for it on most models."],
        steps: [
          "Press any channel button.",
          "Hold Panel for about one second.",
          "When Panel blinks slowly, you're in Bank B. Hold it again to go back.",
          "To save here, set up your sound and hold a channel button for one second, the same as in Bank A.",
        ],
        after: ["Katana Artist models have their own Bank button."],
      },
      {
        title: "How many sounds you get",
        table: {
          head: ["Model", "Channels", "With both banks"],
          rows: [
            ["Katana-50 and 50 EX", "2", "4"],
            ["Katana-100, 100/212, Head, and Artist", "4", "8"],
          ],
        },
        after: ["Need more? [Tone Studio](/katana/guide/effects-and-tone-studio) stores as many as you like on your computer."],
      },
      {
        title: "Balance your channels",
        body: ["Because Master is shared, use each channel's own Volume to match them. Set your loudest sound first, then bring the others up to meet it."],
      },
    ],
    sources: ["bossGen3Ref", "bossMk2"],
    related: ["worship-guitar-tone-boss-katana", "boss-katana-hidden-settings"],
  },
  {
    slug: "effects-and-tone-studio",
    title: "Change the effects with Tone Studio",
    seoTitle: "Boss Tone Studio for Katana: a simple guide",
    description:
      "Choose Katana effects from the panel, then use the free Boss Tone Studio app to swap in new ones, move them before or after the amp, and back up.",
    summary: "Pick effects on the amp, then unlock the rest from your computer.",
    answer:
      "**Press an effect's button to cycle through three choices, shown as green, red, and orange.** To put different effects in those three spots, connect the amp to Boss Tone Studio, a free app from the Boss website.",
    covers: "Panel steps apply to Gen 3 and MkII. Each generation has its own version of Tone Studio, so download the one named for your amp.",
    sections: [
      {
        title: "Choose effects on the amp",
        steps: [
          "Press the Booster, Mod, FX, Delay, or Reverb button until it shows the color you want.",
          "Turn the knob next to that button up from zero. Most of these knobs change more than one setting at once.",
          "For delay, press Tap in time with the song. Tap quickly for slapback, the short single echo of early rock and roll.",
        ],
        after: ["You can use five effects at once, one from each group."],
      },
      {
        title: "Connect Tone Studio",
        steps: [
          "Download the USB driver and Tone Studio from your amp's page on the Boss website.",
          "Install the driver before you plug the amp in.",
          "Connect a USB cable that carries data. Some cables only charge, and those won't work.",
          "Start the app and choose your Katana. If you have a Gen 3 amp, Boss says to update its system software to the latest version first.",
        ],
      },
      {
        title: "Put an effect in a new spot",
        body: ["Mod and FX share one list, so you can load a chorus in one and a tremolo in the other. Booster, Delay, and Reverb each keep to their own."],
        steps: [
          "Select the channel you want to change.",
          "Click a group, pick a color, and choose the effect for it.",
          "Click Write to save it to the amp.",
        ],
        after: ["See [every Katana effect and what it's based on](/katana/effects) before you choose."],
      },
      {
        title: "Decide what goes before the amp",
        body: [
          "Tone Studio lets you change the order. On Gen 3, open the Chain screen and drag an effect to one of the blue dots. Boss's rule of thumb is wah, compressor, and drive before the amp, and reverb after it. Modulation and delay can go on either side: before is more vintage and blurred, and after is clearer.",
          "The noise suppressor is in here too. It isn't on the front panel, and it's the first thing to try if a high-gain channel hisses. Use only as much as it takes to quiet the gaps between notes.",
        ],
      },
      {
        title: "Back up your amp",
        body: ["A liveset is Boss's name for a group of saved sounds. Make one of everything in your amp before an update or a reset. These steps are for Gen 3."],
        steps: [
          "In Tone Studio, click Librarian, then Import.",
          "Name the liveset and click OK. Tone Studio copies every sound out of the amp.",
          "Click Export to save the liveset as a file on your computer, or to put it back in the amp later.",
        ],
      },
    ],
    sources: ["bossGen3Bts", "bossMk2Bts", "bossHidden", "bossTsStart", "bossSetup"],
    related: ["boss-katana-hidden-settings", "boss-katana-settings-guide-every-genre"],
  },
  {
    slug: "footswitches-and-expression",
    title: "Add a footswitch or expression pedal",
    seoTitle: "Boss Katana footswitch options, explained",
    description:
      "Which footswitches work with a Boss Katana, how to set an FS-6 or FS-7, what the GA-FC adds, and how to control volume or wah with a pedal.",
    summary: "Choose the right switch for your model and set it up.",
    answer:
      "**The simplest choice is a two-button Boss FS-6 or FS-7. The most complete is the GA-FC EX, which switches channels and turns single effects on and off.** The GA-FC pedals don't fit every Katana, so check your back panel first.",
    covers: GEN,
    sections: [
      {
        title: "Which switch fits your amp",
        table: {
          head: ["Pedal", "What it does", "Works with"],
          rows: [
            ["FS-5L", "One button: changes channel", "Every Gen 3 and MkII"],
            ["FS-6 or FS-7", "Two buttons. Gen 3: channel, and solo boost. MkII: channel, and Bank A or B", "Every Gen 3, and the larger MkII amps"],
            ["GA-FC EX or GA-FC", "All channels, plus each effect", "Gen 3 50 EX, 100, 100/212, Head, and Artist. MkII 100, 100/212, and Head"],
          ],
        },
        after: ["The solo boost is a Gen 3 feature that makes one sound louder for a solo, so you don't need a second channel for it."],
      },
      {
        title: "Set up an FS-6 or FS-7",
        steps: [
          "Set both of its mode switches to FS-5L, also marked Latch. A momentary switch such as the FS-5U won't work in this jack.",
          "Connect it to the foot control jack with a stereo cable.",
          "Press each button to check it.",
        ],
      },
      {
        title: "Set up a GA-FC",
        steps: [
          "Connect it to the GA-FC jack with a stereo cable. A normal guitar cable won't do.",
          "Press a channel switch to change sounds.",
          "Press Effects to change mode. Now the same switches turn Booster, Mod, FX, Delay, and Reverb on and off, like a small pedalboard.",
          "On Gen 3, hold down the pedal's switch for the channel you're on to turn the solo boost on. This doesn't save over anything.",
        ],
      },
      {
        title: "Use an expression pedal",
        body: [
          "Boss lists the EV-30, FV-500L, FV-500H, and Roland EV-5. On Katana-50 Gen 3, the Exp Pedal jack controls volume. Tone Studio can give a pedal other jobs, such as wah.",
        ],
      },
    ],
    sources: ["bossGen3Ref", "bossMk2", "bossSixSteps"],
    related: ["boss-katana-hidden-settings", "worship-guitar-tone-boss-katana"],
  },
  {
    slug: "effects-loop-and-power-amp-in",
    title: "Use the effects loop and Power Amp In",
    seoTitle: "Boss Katana effects loop and Power Amp In guide",
    description:
      "Which Boss Katana models have an effects loop, how to run a Helix or other modeler into Power Amp In, and how to link two Katanas in stereo.",
    summary: "Connect pedals after the preamp, a modeler, or a second Katana.",
    answer:
      "**The effects loop puts your pedals after the Katana's preamp, the part that shapes and distorts your tone. Power Amp In skips the preamp completely.** Use the loop for your own delay and reverb pedals. Use Power Amp In when a modeler, such as a Helix, is already doing the amp sound.",
    covers: "Every Gen 3 and MkII Katana has Power Amp In. The loop is on the 100, 100/212, Head, and Artist, and not on any Katana-50.",
    sections: [
      {
        title: "Connect the effects loop",
        steps: [
          "Run a cable from Send to your pedal's input.",
          "Run a second cable from your pedal's output to Return.",
          "Keep drive and wah pedals in front, plugged into the amp's normal input.",
        ],
        after: ["The loop is mono. With both the loop and the front input, you can also put some of a multi-effects unit's pedals before the preamp and some after it. That's the [4-cable method](/blog/katana-4-cable-method-helix-hx-stomp)."],
      },
      {
        title: "Run a modeler into Power Amp In",
        steps: [
          "Unplug anything in the front Input jack. If both are connected, Input wins.",
          "Run your modeler's output into Power Amp In.",
          "Turn off cab models in the modeler, because the Katana's speaker is a real cab.",
          "Set loudness with Master and Power Control. The other knobs do nothing here.",
        ],
        after: ["Whether to leave the modeler's amp model on is a matter of taste. [This guide](/blog/modeler-into-katana-power-amp-in-amp-or-preamp-block) compares the options."],
      },
      {
        title: "Link two Katanas in stereo",
        steps: [
          "Connect Line Out on the first amp to Power Amp In on the second. The first can't be a plain Katana-50, which has no Line Out.",
          "Turn on the Stereo Expand switch on the back of both. On a Katana-50 EX there's no switch, so hold CH2 and Panel while you turn each amp on.",
          "Use the first amp for your sound. On the second, only Master and Power Control work.",
        ],
        after: ["Now a stereo chorus or a pan delay spreads across both amps."],
      },
    ],
    sources: ["bossGen3Ref", "bossPedals"],
    related: ["modeler-into-katana-power-amp-in-amp-or-preamp-block", "katana-4-cable-method-helix-hx-stomp"],
  },
  {
    slug: "record-and-headphones",
    title: "Record, use headphones, and go to a mixer",
    seoTitle: "How to record a Boss Katana and use headphones",
    description:
      "Record a Boss Katana over USB, practice through headphones, or send Line Out to a church mixer. Includes which models have which jacks.",
    summary: "Get your sound to a computer, headphones, or a PA.",
    answer:
      "**Connect a USB cable and the Katana shows up on your computer as a recording device, and the recording already sounds like a miked speaker.** You don't need a microphone or an audio interface. For quiet practice, plug in headphones and the speaker turns off by itself.",
    covers: GEN,
    sections: [
      {
        title: "Record over USB",
        steps: [
          "Install the USB driver from the Boss website, then connect the amp.",
          "In your recording software, choose the Katana as the input and output.",
          "Set the recording level so your loudest playing never reaches red.",
          "Record. You can turn the amp down and still get a driven tone.",
        ],
      },
      {
        title: "Use headphones",
        body: ["Plug into the Phones jack. The speaker cuts out, and Master sets the headphone volume. Start low, because the change from speaker to headphones can be a surprise."],
      },
      {
        title: "Send it to a mixer",
        steps: [
          "Connect Line Out to the mixer or a direct box.",
          "Set that level with Volume. Master doesn't affect Line Out.",
          "Turn Master up or down for what you hear on stage. You can turn it all the way down and run silent.",
        ],
        after: [
          "The Katana-50 Gen 3 doesn't have a Line Out, but the 50 EX does. On a MkII 50, the headphone jack is also marked Rec Out, and using it turns off the speaker.",
          "Katana Artist models add an XLR output and a switch with three mic sounds: Rec, Live, and Blend.",
        ],
      },
    ],
    sources: ["bossGen3Ref", "bossMk2", "bossRecord"],
    related: ["katana-mini-vs-vox-amplug-4-budget-headphone", "worship-guitar-tone-boss-katana"],
  },
  {
    slug: "update-and-reset",
    title: "Update or factory reset a Katana",
    seoTitle: "How to factory reset or update a Boss Katana",
    description:
      "Factory reset a Boss Katana by holding Panel while you turn it on. What it erases, how long it takes, and how to update the amp's software.",
    summary: "Go back to the factory sounds, or get the newest software.",
    answer:
      "**To reset a Katana, unplug everything except the power cable, then hold the Panel button while you turn it on.** The effects buttons blink in order, and it's done when they stop, in about 30 seconds. This puts the factory sounds back over yours.",
    covers: "The reset works the same way on Gen 3 and MkII.",
    sections: [
      {
        title: "Before you reset",
        bullets: [
          "Save your sounds to a liveset in [Tone Studio](/katana/guide/effects-and-tone-studio) if you want them back.",
          "Try the Panel button first. If a channel sounds wrong but Panel sounds right, only that saved sound is the problem, and you can save over it.",
          "Check Power Control. In Standby the amp is on but silent, and the channel buttons blink.",
        ],
      },
      {
        title: "Reset the amp",
        steps: [
          "Switch the amp off and unplug everything except the power cable.",
          "Hold Panel and switch it on.",
          "Let go when the effects buttons start to blink. Leave the power on until they stop.",
        ],
      },
      {
        title: "Update the software",
        body: ["Tone Studio for Gen 3 needs the amp's latest system software, so it's worth doing once when you first connect."],
        steps: [
          "If you already use Tone Studio with this amp, back up your sounds there. On a new amp there's nothing to lose yet.",
          "Go to your exact model's support page on the Boss website and download the update.",
          "Follow the instructions that come with it, because the steps differ from one model to another.",
        ],
      },
    ],
    sources: ["bossGen3Ref", "bossMk2", "bossGen3Bts"],
    related: ["boss-katana-hidden-settings", "best-katana-settings-tube-amp"],
  },
];
