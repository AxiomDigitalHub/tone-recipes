import type { GuidePage } from "./types";

/**
 * The Helix user guide, one task per page, in our own words. Facts come from
 * the Helix and HX Stomp 3.80 Owner's Manuals and the Line 6 Knowledge Base. Button names
 * are for Helix Floor unless a page says otherwise.
 */

const FLOOR = "Buttons are for Helix Floor and LT. Playing an HX Stomp? The [HX Stomp page](/helix/guide/hx-stomp) gives you the matching ones.";

export const HELIX_GUIDE: GuidePage[] = [
  {
    slug: "first-setup",
    title: "Set up a Helix for the first time",
    seoTitle: "How to set up a Line 6 Helix for the first time",
    description:
      "Which Helix output to use for a mixer, a powered speaker, or a guitar amp, the one global setting to check first, and how to hear your first preset.",
    summary: "Pick the right output, match its level, and hear your first preset.",
    answer:
      "**Plug your guitar into Guitar In, connect the output that suits your speaker, and set that output's level to match.** The level setting matters most: a Helix set to the wrong one can sound harsh, weak, or noisy before you've touched a single knob.",
    covers: FLOOR,
    sections: [
      {
        title: "Choose your output",
        body: ["A Helix can feed a church mixer, a powered speaker, or a guitar amp. Each one expects a different strength of signal."],
        table: {
          head: ["You're plugging into", "Use this output", "Set it to"],
          rows: [
            ["A mixer or stage box, mic input", "XLR", "Mic"],
            ["A powered speaker or studio monitors", "XLR or 1/4\"", "Line"],
            ["The front input of a guitar amp", "1/4\"", "Instrument, with the preset's cab block turned off"],
            ["Headphones", "Phones", "Nothing to set"],
          ],
        },
        after: ["If you're running one speaker, connect only the jack marked Left/Mono. The Helix then combines both sides for you."],
      },
      {
        title: "Make your first sound",
        steps: [
          "Turn the big Volume knob all the way down, then turn the unit on.",
          "Press the menu button, press Knob 6 for Global Settings, and open Ins/Outs. Set the 1/4\" and XLR output levels from the table above.",
          "Turn the Presets knob to choose a preset.",
          "Play, and bring Volume up slowly.",
          "Try the footswitches. The small screens above them show what each one does in this preset.",
        ],
      },
      {
        title: "Going straight into a mixer?",
        body: [
          "Ask your sound tech to leave phantom power off for your channel. That's the 48 volts a mixer sends to studio microphones. Line 6 says it shouldn't go into the Helix XLR outputs, and that it can lower their level. If it can't be switched off, use the 1/4\" outputs into a direct box.",
        ],
      },
      {
        title: "If you hear nothing",
        bullets: [
          "Check that the preset doesn't have an FX Loop block turned on with nothing plugged into it. That block sends your signal out of the box and waits for it to come back.",
          "Check that the first block on the left is set to Multi or Guitar, and the last block on the right is set to Multi. On a preset that uses two paths, Path 1 may end by feeding Path 2A, and that's fine.",
          "Check that the expression pedal isn't rocked back. In many presets it controls volume.",
        ],
      },
    ],
    sources: ["l6Manuals", "l6Phantom"],
    related: ["complete-guide-line-6-helix-tone-2026", "worship-guitar-tone-helix"],
  },
  {
    slug: "blocks-and-paths",
    title: "Build a tone with blocks and paths",
    seoTitle: "Helix blocks and paths, explained simply",
    description:
      "How the Helix home screen works: add a block, move it, split the signal into two, and fix a preset that says it's out of room.",
    summary: "Add, move, and split blocks, and find more room when a preset is full.",
    answer:
      "**A block is one piece of gear, and a path is the cable run that connects them, left to right.** You build a sound by dropping blocks onto a path in the same order you'd set out real pedals: drive, amp, speaker cabinet, delay, and reverb.",
    covers: FLOOR,
    sections: [
      {
        title: "Add, change, and move a block",
        steps: [
          "Move the joystick to an empty spot and press it to open the model list.",
          "Pick a category, then a model, and press the joystick again. The six knobs under the screen now control that block.",
          "Turn the joystick to swap in the next model without opening the list.",
          "Press Action to pick a block up, move it with the joystick, and press Action again to drop it.",
        ],
      },
      {
        title: "Split the signal in two",
        body: ["Splitting is how you run two amps at once, or keep part of your sound dry."],
        steps: [
          "Press Action on a block and push the joystick down. A second row, called Path B, appears underneath.",
          "Move the split point and the merge point left or right to choose where the two rows separate and rejoin.",
          "Select the merge point to balance the two rows.",
        ],
      },
      {
        title: "When a block is grayed out",
        body: [
          "Every model uses some of the unit's processing power, called DSP. A grayed-out model needs more than that path has left. Helix Floor, LT, and Rack have two processors. The top half of the screen, Path 1, uses one, and the bottom half, Path 2, uses the other. The fix is usually to use both.",
        ],
        steps: [
          "Select the output block at the end of Path 1 and turn the joystick to Path 2A. Path 1 now feeds the start of Path 2.",
          "You can't drag a block from Path 1 to Path 2, but you can copy it. Select a delay or reverb, press Action, and copy it. Then paste it on Path 2 and clear the original.",
          "Still tight? Use mono versions of effects that sit before the amp, or a preamp block in place of a full amp.",
        ],
        after: ["An HX Stomp preset is one path with up to eight blocks, so there it comes down to choosing lighter models."],
      },
      {
        title: "Keep stereo effects after the amp",
        body: [
          "Amp models are mono. If you put a stereo delay in front of one, the two sides get folded into one. Put stereo delays and reverbs after the amp and cab, and keep everything after them stereo too.",
        ],
      },
    ],
    sources: ["l6Manuals", "l6Flow"],
    related: ["helix-legacy-blocks-mono-stereo-collapse", "how-to-dial-in-modeler-tone"],
  },
  {
    slug: "save-and-back-up",
    title: "Save presets and back up your Helix",
    seoTitle: "How to save and back up Line 6 Helix presets",
    description:
      "How to save a Helix preset, name it, move it to another slot, and make a full backup of presets, settings, and IRs with the free HX Edit app.",
    summary: "Save, name, and move a preset, then back up the whole unit.",
    answer:
      "**Press Save, give the preset a name, choose where it goes, and press Save again.** A Helix doesn't save as you work. If you change presets first, your edits are gone.",
    covers: FLOOR,
    sections: [
      {
        title: "Save a preset",
        steps: [
          "Look for the letter E on the home screen. It means the preset has changes you haven't saved.",
          "Press Save. Use the joystick to change the name if you want to.",
          "Turn Knob 4 to pick a setlist and Knob 5 to pick a slot. Leave them alone to save over the preset you're on.",
          "Press Save again to finish.",
        ],
        after: [
          "Each of the eight setlists holds 128 presets. A simple habit is to keep Sunday's songs together in one setlist, in the order you'll play them.",
        ],
      },
      {
        title: "Back up the whole unit",
        body: ["HX Edit is Line 6's free editor for Mac and Windows. It also makes a complete copy of your Helix."],
        steps: [
          "Connect the Helix by USB and open [HX Edit](https://line6.com/software/).",
          "Open the File menu and choose the option to create a backup.",
          "Include your presets, global settings, and IRs, then save the file somewhere other than your computer as well.",
        ],
        after: ["Do this before every update, before any reset, and the night before a big show."],
      },
      {
        title: "Use a preset on someone else's Helix",
        body: [
          "A preset remembers the number of an IR slot. It doesn't carry the IR file, which is the recording of a speaker cabinet that some presets rely on. If you share a preset that uses one, send the IR file and its slot number too.",
        ],
      },
    ],
    sources: ["l6Manuals", "l6Update", "l6Irs"],
    related: ["level-match-modeler-presets", "complete-guide-line-6-helix-tone-2026"],
  },
  {
    slug: "snapshots",
    title: "Set up snapshots for verse, chorus, and solo",
    seoTitle: "How to use Helix snapshots for a whole song",
    description:
      "Set up Helix snapshots so one press changes several effects and settings at once, with no gap in the sound. Includes Recall vs Discard.",
    summary: "Change your whole sound with one press, with no gap between parts.",
    answer:
      "**A snapshot is a saved version of the preset you're in: which blocks are on, and how chosen knobs are set.** A Helix preset holds eight, and an HX Stomp preset holds three. Give the verse, chorus, and solo one each, and you can move between them while your delays and reverbs keep ringing.",
    covers: FLOOR,
    sections: [
      {
        title: "Set up three snapshots",
        steps: [
          "Build the sound for your verse first. That's snapshot 1.",
          "Press both Bank switches together. The middle eight switches now show your snapshots. Step on snapshot 2.",
          "Turn on the blocks you want for the chorus. The snapshot remembers which are on and off.",
          "To change a knob between snapshots, push it in while you turn it. The value turns white with brackets around it, which means each snapshot now keeps its own setting.",
          "Press both Bank switches again, step on snapshot 3, and set up your solo the same way.",
          "Press Save twice to save the preset with all three.",
        ],
      },
      {
        title: "Name them and keep them on screen",
        bullets: [
          "Press the Presets knob, then Knob 6, to rename a snapshot. \"Chorus\" is easier to find in the dark than \"Snapshot 2.\"",
          "By default, the snapshot switches disappear once you pick one. To keep them there, open Global Settings, then Footswitches, and set Snapshot Mode Switches to Manual Return.",
          "To copy a snapshot, hold its switch lightly without pressing, and tap the one you want to overwrite.",
        ],
      },
      {
        title: "Decide what happens to live changes",
        body: [
          "Say you turn on a boost during the chorus, then go back to the verse. When you return to the chorus, should the boost still be on? Snapshot Edits, in Global Settings under Preferences, decides.",
        ],
        table: {
          head: ["Setting", "What happens when you come back"],
          rows: [
            ["Recall (the default)", "The snapshot is how you last left it"],
            ["Discard", "The snapshot is how you last saved it"],
          ],
        },
        after: ["Discard is the safer pick for a set you've rehearsed, because every chorus starts the same way. While you're still building, save before you change snapshots, because Discard drops unsaved edits."],
      },
      {
        title: "What a snapshot can't do",
        body: [
          "It can't swap one amp or effect for another, or move blocks around. If you want two amps, put both in the preset and let the snapshots turn them on and off.",
          "It also doesn't remember whether your expression pedal is in wah or volume mode. Line 6 describes a workaround in the source below.",
        ],
      },
    ],
    sources: ["l6Manuals", "l6SnapExp"],
    related: ["helix-worship-snapshots-sunday-morning", "helix-ext-amp-channel-switching-snapshots-command-center"],
  },
  {
    slug: "footswitches-and-expression",
    title: "Assign footswitches and the expression pedal",
    seoTitle: "Helix footswitch and expression pedal setup",
    description:
      "Assign a Helix block to a footswitch in seconds, make one switch do several jobs, and control any knob with the built-in or an external pedal.",
    summary: "Put any block on a switch and any knob under your foot.",
    answer:
      "**Select a block, rest your finger on a footswitch without pressing it, and the Helix offers to assign it.** The expression pedal works in a similar way: press and hold the knob you want to control until a new page opens, press Learn, and move the pedal.",
    covers: FLOOR,
    sections: [
      {
        title: "Put a block on a switch",
        steps: [
          "Select the block on the home screen.",
          "Press the Mode switch until you're in Stomp mode.",
          "Touch and hold the switch you want, without clicking it.",
          "Choose Merge to add the block to what's already on that switch, or Replace to clear it first.",
          "Choose Latching for a normal on and off switch, or Momentary to have the effect on only while you hold it. Press Knob 6 for OK.",
        ],
        after: [
          "A switch can hold up to eight assignments. If one block is on and another is off when you assign them both, that switch swaps between them.",
        ],
      },
      {
        title: "Control a knob with your foot",
        steps: [
          "Press and hold the knob for the setting you want to move. Let go when the Controller Assign page opens.",
          "Press Knob 6, Learn.",
          "Move the expression pedal, or step on a footswitch if you'd rather jump between two values.",
          "Set the lowest and highest values with Knobs 4 and 5. A narrow range is easier to control live.",
        ],
        after: [
          "Wah and whammy blocks attach themselves to EXP 1, and volume and pan blocks attach themselves to EXP 2. Push the toe of the built-in pedal down firmly to change between the two. It takes real weight, so do it standing up.",
        ],
      },
      {
        title: "Add a second pedal",
        body: [
          "Line 6 names its own EX-1 and the Mission EP1-L6 as pedals that suit the Helix. If yours works backward, open Global Settings, then the page for switches and pedals, and change that pedal's polarity.",
        ],
      },
      {
        title: "Edit with your feet",
        body: ["Hold the Mode switch for two seconds, and the footswitches turn into block and setting controls. It's handy when you need to fix one thing between songs and don't want to kneel down."],
      },
    ],
    sources: ["l6Manuals", "l6Exp"],
    related: ["helix-footswitch-min-max-two-parameters-one-switch", "helix-ext-amp-channel-switching-snapshots-command-center"],
  },
  {
    slug: "four-cable-method",
    title: "Connect a Helix to your amp with four cables",
    seoTitle: "Helix 4-cable method: how to connect your amp",
    description:
      "The 4-cable method on Helix and HX Stomp, step by step: which cable goes where, where the FX Loop block goes, and how to fix noise.",
    summary: "Put drives before your real amp's preamp and delays after it.",
    answer:
      "**The 4-cable method puts your real amp's preamp in the middle of the Helix.** Wah and drive blocks run before the amp, delay and reverb run after its distortion, and you can still switch to a Helix amp model whenever you want. Your amp needs an effects loop, which is the pair of jacks on the back marked Send and Return.",
    covers: "Works on Helix Floor, LT, Rack, and HX Stomp. On HX Stomp, the jacks are Send, Return L/Mono, and Output L/Mono.",
    sections: [
      {
        title: "Connect the cables",
        table: {
          head: ["Cable", "From", "To"],
          rows: [
            ["1", "Guitar", "Helix Guitar In"],
            ["2", "Helix Send 1", "Amp's front input"],
            ["3", "Amp's effects Send", "Helix Return 1"],
            ["4", "Helix 1/4\" Left/Mono", "Amp's effects Return"],
          ],
        },
      },
      {
        title: "Build the preset",
        steps: [
          "Put wah, compressor, and drive blocks first.",
          "Add an FX Loop block, set to loop 1. This is where your amp's preamp now sits.",
          "Put modulation, delay, and reverb after the loop block.",
          "Leave out Helix amp and cab blocks, because your real amp is doing both jobs.",
        ],
        after: [
          "To use a Helix amp model for one song, turn the loop block off and an amp block on. A [snapshot](/helix/guide/snapshots) can do both with one press. Your amp's power section and speaker still color the sound, so try a preamp block with no cab.",
        ],
      },
      {
        title: "Set the levels",
        steps: [
          "In Global Settings, under Ins/Outs, start with Send/Return 1 at Instrument and the 1/4\" output at Instrument.",
          "If the sound is weak or noisy, try Line for the return side. Some amps have a stronger effects loop than others.",
          "Turn the FX Loop block on and off. Adjust its Return level until the volume matches playing straight into the amp.",
        ],
      },
      {
        title: "If something's wrong",
        bullets: [
          "**No sound:** the loop block is on and a cable is missing. All four have to be connected.",
          "**A loud squeal:** the Helix also has separate Send and Return blocks. If you used those in place of one FX Loop block, a Send may be sitting after its own Return, which makes the signal chase itself. Line 6 warns about this one, so turn down before you go looking for it.",
          "**Extra hiss:** a high-gain amp turns up any noise that comes before it. Lower the gain first, then try a noise gate block after the loop.",
        ],
      },
    ],
    sources: ["l6Manuals", "l6StompFaq", "l6Loop", "l6Flow"],
    related: ["4-wire-method-explained", "katana-4-cable-method-helix-hx-stomp"],
  },
  {
    slug: "cabs-and-irs",
    title: "Use cabs, mics, and IRs",
    seoTitle: "Helix cabs and IRs: mic position and loading",
    description:
      "How to choose a Helix cab, move the mic, set the low and high cuts, and load your own IRs in HX Edit. Start here if your tone is fizzy.",
    summary: "Move the mic, set the cuts, and load your own speaker recordings.",
    answer:
      "**The cab block changes your sound more than most amp knobs do, and the mic position is its most useful control.** If a tone sounds fizzy through headphones or a PA, fix the cab before you touch the amp.",
    covers: "Applies to Helix and HX units on firmware 3.50 or later, when Line 6 added the current cabs.",
    sections: [
      {
        title: "Move the mic",
        body: ["A real speaker is brightest in the middle and darker toward the edge. The Helix cabs work the same way."],
        table: {
          head: ["Control", "What it does", "Try this when"],
          rows: [
            ["Position", "Slides the mic from the center to the edge", "The top end is sharp: move toward the edge"],
            ["Distance", "Backs the mic away from the speaker", "The low end is boomy: move it back"],
            ["Angle", "Turns the mic 45 degrees", "You want it slightly softer"],
            ["Low Cut", "Removes lows below the point you set", "You're fighting the bass player"],
            ["High Cut", "Removes highs above the point you set", "You hear fizz on driven sounds"],
          ],
        },
        after: [
          "In HX Edit you can drag the mic around a picture of the speaker, which makes this much faster to learn. A dual cab puts two mics on the sound at once.",
        ],
      },
      {
        title: "Load your own IR",
        body: [
          "An IR, or impulse response, is a recording of how a real speaker and mic respond. It takes the place of the cab block. A Helix holds 128 of them.",
        ],
        steps: [
          "Connect to HX Edit and open the Impulses tab.",
          "Drag the WAV files from your computer into empty slots. HX Edit converts them for you.",
          "In your preset, replace the cab block with an IR block and pick the slot.",
          "Use Low Cut and High Cut in the IR block, because many IRs are full range. Lower High Cut until the fizz goes, and stop before the tone turns dull.",
        ],
        after: ["Try not to rearrange your IR slots later. Presets point to a slot number, so a moved file changes every preset that used it."],
      },
      {
        title: "When to leave the cab out",
        body: [
          "If the Helix is feeding a real guitar cabinet through your amp, turn the cab block off. A cab model on top of a real cab sounds dull and boxed in. The cab belongs on when you go to a mixer, headphones, or a full-range speaker.",
        ],
      },
    ],
    sources: ["l6Manuals", "l6Irs"],
    related: ["helix-cab-models-decoded", "helix-ir-shootout", "helix-cab-ir-pairings"],
  },
  {
    slug: "tuner-looper-and-global-eq",
    title: "Use the tuner, looper, and global EQ",
    seoTitle: "Helix tuner, looper, and global EQ guide",
    description:
      "Open the Helix tuner silently, record a loop with one switch or six, and use the global EQ to fix a room without editing any presets.",
    summary: "Tune silently, record loops, and adjust every preset to the room.",
    answer:
      "**Hold Tap for the tuner, add a Looper block to record loops, and hold Bypass on the home screen to turn the global EQ on or off.** The global EQ is the one people miss: it lets you fix a boomy room without changing any of your presets.",
    covers: FLOOR,
    sections: [
      {
        title: "Tuner",
        bullets: [
          "Hold Tap to open it, and step on any switch to leave.",
          "Want silence while you tune? On the tuner screen, turn Knob 2, Tuner Out, to Mute.",
          "There are three displays: Fine, Coarse, and Strobe. Coarse is the plainest, because it leaves out the fine-tuning bar.",
        ],
      },
      {
        title: "Looper",
        body: ["Add a Looper block and assign it to a footswitch. You can use one looper in each preset."],
        table: {
          head: ["Looper", "Good for", "Longest loop at full speed"],
          rows: [
            ["1 Switch", "Quick loops with one foot", "60 seconds mono, 30 stereo"],
            ["6 Switch", "Undo, reverse, and half speed", "60 seconds mono, 30 stereo"],
            ["Shuffling", "Chopping a loop into random slices", "60 seconds mono, 30 stereo"],
          ],
        },
        after: [
          "On the 1 Switch Looper, press once to record, again to play, and again to add a part. Press twice quickly to stop. Put the block at the end of the chain to record your full sound, or before the amp to change amp settings while the loop plays.",
        ],
      },
      {
        title: "Global EQ",
        body: ["This is an EQ on the outputs. It affects every preset at once, which makes it right for a room and wrong for a single song."],
        steps: [
          "Press the menu button, then Knob 5 to open the Global EQ page.",
          "Press Bypass to turn it on.",
          "Choose whether it works on the 1/4\" outputs, the XLR outputs, or both.",
          "For a boomy room, turn the low band down a little. Then listen from where the audience stands if you can.",
          "At the next venue, press Bypass again to turn it off. To start fresh, press Action on this page, then Knob 1 to reset it.",
        ],
        after: ["It doesn't touch the Send jacks, the digital outputs, or USB, so your recordings stay the way you made them."],
      },
    ],
    sources: ["l6Manuals"],
    related: ["level-match-modeler-presets", "helix-midi-clock-playback-click-worship"],
  },
  {
    slug: "update",
    title: "Update Helix firmware safely",
    seoTitle: "How to update Helix firmware without losing presets",
    description:
      "Update a Helix or HX unit in the right order: HX Edit first, then a backup, then the firmware. Plus what to do if the update stops halfway.",
    summary: "Update in the right order, and recover if it stops halfway.",
    answer:
      "**Update the HX Edit app first, then let it back up your Helix and install the new firmware.** Firmware is the software inside the unit. Doing it in this order avoids most of the trouble people run into.",
    covers: "Applies to Helix Floor, LT, Rack, HX Effects, HX Stomp, and HX Stomp XL. Helix Stadium is a separate family with its own updates.",
    sections: [
      {
        title: "Before you start",
        bullets: [
          "Allow an hour, and don't do it on the day you play. The download is quick, but the backup and rebuild can be slow.",
          "Close your recording software and anything else that plays sound.",
          "Turn off sleep mode on your computer.",
          "Plug the USB cable straight into the computer, not a hub.",
        ],
      },
      {
        title: "Run the update",
        steps: [
          "Install the newest [HX Edit](https://line6.com/software/) and open it with the Helix connected.",
          "Choose Check for Updates, sign in, and choose Update Now.",
          "Say yes when it offers to create a backup.",
          "Wait. The unit restarts and may rebuild every preset, which can take a while. Leave the power on.",
          "When it finishes, open the File menu, choose Restore From Backup, and pick the backup you just made.",
          "Turn the Helix off and on once more.",
        ],
      },
      {
        title: "If it stops halfway",
        steps: [
          "Unplug the USB cable, turn the unit off and on, and reconnect it.",
          "Open Line 6 Central, another free Line 6 app, in place of HX Edit. Try the update again there.",
          "If the unit won't start, put it in update mode. On Helix Floor and LT, hold footswitches 6 and 12 while you turn it on. On Helix Rack, hold Knobs 1 and 6. On HX Stomp, hold the right Page button.",
          "Connect again and run the update. HX Stomp can show a blank screen in this mode, and it's still working.",
        ],
      },
    ],
    sources: ["l6Update", "l6Recovery", "l6Reset"],
    related: ["complete-guide-line-6-helix-tone-2026", "line-6-helix-family-compared"],
  },
  {
    slug: "reset",
    title: "Reset a Helix, from one setting to everything",
    seoTitle: "Helix factory reset: every button combination",
    description:
      "The button combinations to reset Helix Floor, LT, Rack, HX Effects, HX Stomp, and HX Stomp XL, and which one keeps your presets.",
    summary: "Find the smallest reset that fixes the problem.",
    answer:
      "**To reset a Helix Floor or LT, turn it off, hold two footswitches, and turn it on: 5 and 6 clear only the global settings, and 9 and 10 clear everything.** Start with the smallest reset, and [make a backup](/helix/guide/save-and-back-up) first.",
    covers: "Each table is for one unit. Hold the switches while you turn it on, and let go when a message appears.",
    sections: [
      {
        title: "Helix Floor and Helix LT",
        body: ["Footswitches count from the top left: 1 to 6 on the top row, and 7 to 12 on the bottom."],
        table: {
          head: ["Hold", "What it resets"],
          rows: [
            ["5 and 6", "Global settings only. Your presets stay."],
            ["7 and 8", "Presets and setlists, back to the factory ones"],
            ["8 and 9", "Presets, setlists, and IRs"],
            ["9 and 10", "Everything, back to factory"],
            ["10 and 11", "Nothing is lost. It rebuilds your presets, which means it converts them again for the current firmware."],
            ["11 and 12", "The preset you're on"],
            ["6 and 12", "Nothing. It starts update mode, for installing firmware."],
          ],
        },
      },
      {
        title: "HX Stomp and HX Stomp XL",
        table: {
          head: ["HX Stomp", "HX Stomp XL", "What it resets"],
          rows: [
            ["1 and 2", "Up arrow and C", "Presets and IRs, back to the factory ones"],
            ["2 and 3", "C and D", "Everything, back to factory"],
            ["1, 2, and 3", "Up arrow, C, and D", "Presets and IRs, leaving the slots empty"],
            ["Upper and lower knobs", "Upper and lower knobs", "Nothing is lost. It rebuilds your presets."],
            ["Right Page button", "Right Page button", "Nothing. It starts update mode."],
          ],
        },
      },
      {
        title: "Helix Rack and HX Effects",
        table: {
          head: ["Unit", "Hold", "What it resets"],
          rows: [
            ["Helix Rack", "Knobs 2 and 3", "Global settings only"],
            ["Helix Rack", "Knobs 5 and 6", "Everything, back to factory"],
            ["Helix Rack", "Knobs 1 and 3", "Nothing is lost. It rebuilds your presets."],
            ["HX Effects", "Footswitches 4 and 5", "Global settings only"],
            ["HX Effects", "Footswitches 5 and 6", "Presets"],
            ["HX Effects", "Footswitch 6 and Tap", "Everything, back to factory"],
          ],
        },
      },
      {
        title: "Which one do you need?",
        bullets: [
          "**Every preset sounds wrong:** reset the global settings. An output level or the global EQ is the usual cause. HX Stomp has no button combination for this, so open Global Settings, press Action, and reset them from there.",
          "**One preset acts strangely:** rebuild the presets, which keeps your work.",
          "**You're selling it:** use the full factory reset.",
        ],
      },
    ],
    sources: ["l6Reset"],
    related: ["complete-guide-line-6-helix-tone-2026", "hx-stomp-vs-helix-lt-worship"],
  },
  {
    slug: "hx-stomp",
    title: "Use this guide on an HX Stomp",
    seoTitle: "HX Stomp guide: the buttons for each Helix step",
    description:
      "How to save, set up snapshots, assign footswitches, and choose outputs on a Line 6 HX Stomp, matched to the same steps on a full-size Helix.",
    summary: "Find the HX Stomp button for each step in the guide.",
    answer:
      "**HX Stomp works like a small Helix, with fewer switches and no joystick.** The ideas in this guide all carry over. The table below gives you the matching buttons.",
    covers: "Written for HX Stomp. HX Stomp XL has more footswitches.",
    sections: [
      {
        title: "Find the matching button",
        table: {
          head: ["To do this", "On a Helix", "On an HX Stomp"],
          rows: [
            ["Pick a block", "Move the joystick", "Press View for Edit view, then turn the upper knob"],
            ["Change its model", "Turn the joystick", "Turn the lower knob, or press it for the full list"],
            ["Turn a block on or off", "Bypass button", "Press the upper knob"],
            ["Move or copy a block", "Action", "Action"],
            ["Save", "Save button", "Press View and Action together"],
            ["Open the menu", "Menu button", "Press both Page buttons together"],
            ["Open Global Settings", "Menu, then Knob 6", "Menu, then Knob 2"],
            ["Open the global EQ", "Menu, then Knob 5", "Menu, then Knob 3"],
            ["Open the tuner", "Hold Tap", "Hold footswitch 3"],
          ],
        },
      },
      {
        title: "Know what's smaller",
        table: {
          head: ["", "Helix Floor", "HX Stomp"],
          rows: [
            ["Snapshots in a preset", "8", "3"],
            ["Signal paths", "2, and each can split", "1, and it can split"],
            ["Blocks in a preset", "Up to 32", "Up to 8"],
            ["Main outputs", "XLR and 1/4\"", "1/4\""],
          ],
        },
        after: [
          "With only 1/4\" outputs, set the output level to Line for a mixer or a powered speaker, and Instrument for the front of a guitar amp.",
        ],
      },
      {
        title: "Set up three snapshots",
        steps: [
          "Press View until you're in Play view, then press a Page button until the switches read 1, 2, and 3.",
          "Step on 1 and build your verse sound. Step on 2 and turn on what the chorus needs.",
          "To give a knob a different value in each snapshot, push it in while you turn it.",
          "Do the same on 3 for your solo, then press View and Action together twice to save.",
        ],
        after: ["The [snapshots page](/helix/guide/snapshots) explains Recall and Discard, which work the same way here."],
      },
      {
        title: "Put a block on a footswitch",
        steps: [
          "In Edit view, turn the upper knob to select the block.",
          "In Stomp mode, touch footswitch 1 or 2 without pressing it, and wait for the message.",
          "Choose latching or momentary, then press Knob 3 for OK.",
        ],
        after: ["Footswitch 3 is Tap and Tuner until you change it. You can make it a third stomp switch in Global Settings, under Footswitches."],
      },
    ],
    sources: ["l6StompManual", "l6StompFaq", "l6Manuals"],
    related: ["hx-stomp-vs-helix-lt-worship", "hx-stomp-polarity-trick"],
  },
];
