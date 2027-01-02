# How we build Helix presets

Daniel set these rules on December 31, 2026, from the "Where the Streets Have
No Name" preset he built by hand. Use them for every new Helix recipe. Older
recipes stay as they are until he says to move them.

His preset is `tests/fixtures/streets-daniel.hlx`. The recipe that follows
these rules is `edge-where-the-streets-have-no-name` in `src/lib/data/index.ts`.

## The layout

| Path | Blocks, in order |
|---|---|
| 1 | Volume pedal, wah if the song has one, first EQ, compressor, boost or drives, amp |
| 2A | Cab, delays, reverb, last EQ |

Path 1 ends at the amp. If the song swaps amps by snapshot, both amps stay on
path 1. Set `helix_layout: "amp-ends-path-1"` on the recipe's
`helix` translation. Each path holds eight blocks.

## The pedals

The volume pedal is always on EXP 2. Daniel, January 1, 2027: "add making sure
volume is always on the exp 2." A wah goes on EXP 1. A Helix does the same when
you add either block by hand (Helix LT owner's manual, page 6).

The generator puts every volume pedal on EXP 2 by itself. A wah needs
`hlx: { expression: { Pedal: "EXP1" } }`.

A part can still set its own volume. The snapshot loads that value, and the
pedal takes over once the player moves it (same manual, page 35).

In the file, EXP 1 is controller 1 and EXP 2 is controller 2. Both are in
Daniel's Sweet Child export, `tests/fixtures/sweet-child-daniel.hlx`.

### Volume and a wah in the same preset

Most players have one built-in pedal. Its light is red on EXP 1 and green on
EXP 2, and a hard push of the toe swaps them. Daniel, January 1, 2027: "when
it's on a way [wah] i use the red channel and the snapshot switches the exp
setting." So, as in his file:

- A part with the wah on loads with the pedal on EXP 1, the wah on, and the
  volume pedal off. Every other part loads on EXP 2, with volume on and wah off.
- The toe switch swaps the two blocks, so one push also works by hand.

The generator does all of this when a recipe has a volume pedal and a wah with
`expression: { Pedal: "EXP1" }`. Turn the wah on in a part's `changes` and the
rest follows. With no wah part, the preset loads on volume, and the toe switch
brings in the wah. If the wah is on in the chain itself, it loads on the wah.

With a wah and no volume pedal, the preset loads on EXP 1, so the wah answers
right away. The player turns the wah on and off with its own block.

Leave `expression` off a wah that's parked in one spot for the whole song, like
Crazy Train. It isn't a pedal there, and the volume pedal stays on. Give the spot
in `hlx: { params: { Pedal: 0.7 } }`, because Helix ignores `Position`.

In the file: `@pedalstate` is 1 for EXP 1 and 2 for EXP 2, in each snapshot and
in `global`. The toe switch is `@fs_index` 13.

## Snapshot colors

Color each part by how hot it sounds. Daniel, January 1, 2027: "solo 2 should
be red, 1 can be orange because they're differnet levels of hot. verse can be
green because it's a clean sound... etc." He named red, orange, and green. The
rest are our picks on the same scale.

| Sound | `color` |
|---|---|
| Quiet, held back | `"blue"` |
| Clean | `"green"` |
| Breakup, no boost | `"yellow"` |
| Boosted rhythm | `"light orange"` |
| Lead | `"dark orange"` |
| The hottest lead | `"red"` |

Parts with the same sound get the same color.

Set it on the snapshot: `{ name: "SOLO 2", color: "red", ... }`. Left out, Helix
picks. The numbers behind the names are in `src/lib/helix/snapshots.ts`. They
come from two open-source Helix projects that agree. No export of ours shows
them yet, so check the first one on a real Helix.

## The two EQs

Both are Cali Q Graphics, flat and off (`enabled: false`), in every snapshot.
They aren't part of the artist's sound. They let players fit the preset to
their own pickups and speakers, so the page has to say they're ours and that
they're off.

- **First EQ, after the volume pedal:** for the player's pickups. It sits
  before the boost and the amp, so a big lift also adds breakup.
- **Last EQ, after the reverb:** for the finished sound. It doesn't change how
  much the amp breaks up.

Each one needs a short primer in its `notes`. Say what it's for, that it's off,
which slider to reach for, and to start with 1 or 2 dB:

| Pickups sound | First move |
|---|---|
| Too dark | Raise 2200Hz |
| Too bright | Lower 6600Hz, then 2200Hz |
| Too thick | Lower 240Hz |

Copy the wording from the Streets recipe. Kess and Brennan read any new copy
before it goes live.

## The cab

Use the new cabs only. Their model IDs start with `HD2_CabMicIr_`. Give each
one a mic, a position, a distance, an angle, a low cut, and a high cut. Say in
the notes when the mic placement is our pick and not from a source.

The file stores the mic as a number, in the order Line 6 lists the 12 guitar cab
mics in its [3.50 release notes](https://kb.line6.com/helix-3-50-release-notes):

| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 57 Dynamic | 421 Dynamic | 7 Dynamic | 906 Dynamic | 30 Dynamic | 121 Ribbon | 160 Ribbon | 4038 Ribbon | 84 Ribbon | 414 Cond | 47 Cond FET | 67 Cond |

Matching the numbers to that order is our reading. The factory presets use 0 to
11, which fits. Bass cabs have a different list.

## The delays

Write `Time` as a note value (`"1/8 Dotted"`, `"1/4"`) and set `tempo_bpm`, so
the delays follow the tap tempo.

## HX Stomp and other units with one path

These units have no second path, so the two-path layout can't load there. An HX
Stomp holds eight blocks and three snapshots (see `HELIX_DSP_BUDGET.md`).

- Keep the same order on the one path: first EQ, compressor, boost, amp, cab,
  delays, reverb, last EQ.
- Over eight blocks, drop the volume pedal first, then the last EQ. Keep the
  first EQ, because fitting the preset to the player's pickups matters most.
- If it still doesn't fit, use one Amp+Cab block, then make the delays and the
  reverb mono.
- Pick the three snapshots that differ most.
- Check it with `fitsOnDevice(chain, "hx_stomp")`.

We don't make HX Stomp files yet. The generator always writes a Helix LT preset.

## What the generator can't do by itself yet

| Rule | Today | What to write in the recipe |
|---|---|---|
| Two-path layout | Off unless asked. Left out, a long chain splits after the cab. | `helix_layout: "amp-ends-path-1"` |
| New cabs | Most cab names still load the old cab. | `hlx: { model: "HD2_CabMicIr_..." }` |
| Mic, position, and angle | Dropped on every single-mic cab, the new ones included. | `hlx: { params: { Mic: 0, Position: 0.39, Angle: 0 } }` |
| The EQs | "Cali Q Graphic" has no model ID on file, so the block is left out of the download. They aren't added for you either. | `hlx: { model: "HD2_CaliQ" }` |
| Boost and drive pedals | `Gain` and `Level` go out on a 0 to 10 scale, and real presets use 0 to 1. | `hlx: { params: { Gain: 0.07, Level: 0.83 } }` |
| Wah | Loads stuck in one spot, because no pedal moves it. | `hlx: { expression: { Pedal: "EXP1" } }` |
| Chorus, phaser, flanger, tremolo, and rotary | Written as block type 7. Every real preset we have uses 0. We don't know what a Helix does with the wrong one. | `hlx: { type: 0 }` |
| Stereo blocks | Everything goes out mono. | `hlx: { stereo: true }` |
| Block spacing | Blocks fill each path from the left, with no gaps. | Nothing. It doesn't change the sound. |

`hlx` holds what goes in the file when `settings` can't say it. Keep `settings`
as what a player reads off the unit.
