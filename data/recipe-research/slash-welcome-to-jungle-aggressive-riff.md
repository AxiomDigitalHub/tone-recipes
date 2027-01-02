# Slash, "Welcome to the Jungle": how the guitars were recorded, part by part

**Recipe slug:** `slash-welcome-to-jungle-aggressive-riff`
**Last researched:** 2026-12-31 (replaces the 2026-05-01 version)
**Source confidence:** Good on the delay, the amp, and the dry main sound. Weak on where the wah is.

The May version said the intro was a rhythmic wah part, the only delay was a
120 ms slapback, the amp was a stock JCM800 2203 with G12-65s, and there were no
clean sections. Published sources contradict all four. Don't copy from it.

"Says" below means a source says it. "Our pick" means we chose it. Nobody here
measured the record: this was done from published sources, with no audio.

---

## Part by part

The order is from a fan tab [1]. It fits an older one [2], which doesn't mark the wah.

| Part | What the sources say | In our preset |
|---|---|---|
| Opening notes, before the riff | Slash wrote the part with the effect in mind, and hit the first note several times to stay in time with the delay. [3] An SRV-2000 owner who matched the record by ear puts this delay at 425 ms. [4] | OPENING: dotted eighth, plate on. |
| Intro riff, slow | Guitar World: SRV-2000 in delay mode, 318 ms, feedback 30, output 50. [5] The SRV-2000 owner: 320 ms. [4] | INTRO: eighth note. |
| Main riff and verses, fast | "Bone dry." [5] Slash and Izzy double the riff. [6] | VERSE: no delay, no reverb. |
| Choruses | No source gives a different sound. | CHORUS: the same as VERSE. |
| Solo 1, after chorus 2 | Dry. [5] | SOLO: dry. A bit louder is our pick. |
| Start of verse 3 | The fan tab marks the lead guitar "wah on" for two short passages, then "wah off." [1] | V3 WAH: wah on. |
| Clean middle section | "Slash simply rolled down the guitar's volume control." [5] The tab has both guitars clean. [1] | CLEAN: a Gain block takes 10.5 dB off ahead of the amp, boost off. The amount is our pick. |
| Build into solo 2 | "Light distortion." [1] | Use VERSE with the guitar's volume part way down. |
| Solo 2 | Dry. [5] | SOLO. |
| Breakdown | Slide guitar with distortion and delay. [1] Guitar World: 425 ms plus a second SRV-2000 on "plate A" for the stabs and slide part, without saying where in the song they are. [5] Another writer hears delay, pick slides, and harmonics here. [7] | BREAKDOWN: dotted eighth, plate on. |
| Last chorus and ending | No source gives a different sound. | CHORUS. |

**Who plays what:** this preset is Slash's side. Slash said Izzy Stradlin is on
the left, and he's on the right, and "in stereo with the echo and slide stuff." [8]
Izzy played a Mesa/Boogie head, an open-back Carvin 4x12, and a Gibson ES-175. [9]

## Milliseconds to note values

The delays follow tap tempo, so the milliseconds are only evidence.

- **Intro tempo:** 98 in a Total Guitar lesson [10], about 101 on a game's recorded cover [11],
  104 in an older tab [2] and from a player on a forum [12]. We load 101, the middle.
- **Main tempo:** 122 to 124. [2] [6] [13]

| On the record | Eighth at 101 | Dotted eighth at 101 | Quarter triplet at 101 |
|---|---|---|---|
| 318 ms | **297** | 446 | 396 |
| 425 ms | 297 | **446** | 396 |

- 318 ms is closest to an eighth at any of the three published tempos. It's an
  exact eighth at 94 BPM, so our repeats run about 7% quick.
- 425 ms is closest to a dotted eighth at 101 and 104. It's exact at 106.
- **The disagreement:** Guitar World's budget rig and the Total Guitar lesson both
  say a dotted eighth for the intro. That doesn't fit Guitar World's own 318 ms.
  It does fit 425 ms, the figure the SRV-2000 owner gives for the opening notes.
  So both are in the preset, and Daniel picks by ear.
- **Forum views differ too:** one player hears no delay repeats in the riff, only in
  the opening notes [14], and another uses a dotted eighth at 104. [12]
- At the main riff's 123 BPM, a dotted eighth is 366 ms. Left at the intro's
  tempo it stays close to 425, so there's no need to tap again for the breakdown.

## The wah

- **On the album:** Slash says a stock Cry Baby. [15]
- **On this song:** one fan tab, in one place. [1] No interview, score, or
  article we could open names a wah on this song.
- **The "wah intro"** on several tone sites has no source behind it, and Slash's own
  account of the intro is about a delay. [3]
- **Where it goes in the chain:** first. Line 6's diagram of Slash's tour rig runs Cry
  Baby, EQ, chorus, delay, amp. [16]
- Daniel hears wah on the record too. If he can place it, move the switch there.

## The rig

- **Guitar:** 1959 Les Paul copy by Kris Derrig, Seymour Duncan Alnico II Pros, bridge
  pickup, .010 to .046, tuned down a half step. [5]
- **Amp:** a Marshall 1959 Super Lead rented from S.I.R. and modified by Frank Levi. [5] [17]
  Presence 8, Bass 5, Middle 8.5, Treble 7, Volume 1 at 10, top input of channel 1. [5]
- **Cab:** Marshall 1960 4x12 with Vintage 30s. [5] The Sweet Child recipe uses a
  Greenback as a pick, because its sources don't name a speaker. This one has a source.
- **Mics:** two SM57s, a Pultec EQ, dbx 160 compressors. [9]
- **Reverb:** Mike Clink used SRV-2000s for space on the album's guitars. [9] Guitar World
  calls most of this song dry, so the plate is only on for OPENING and BREAKDOWN.
- **The delay unit:** Slash wrote the part on a cheap Boss board. [3] The record used
  the SRV-2000. [5]

## Slots in Daniel's layout the record doesn't support

- **Compressor:** Clink's was after the mics. One in front of the amp would fight the
  clean section. Off throughout.
- **Boost:** Slash told Guitar World in 1989 that he doesn't like to use effects, "not
  even a boost." [18] Here it stands in for the amp's modification.
- **Both EQs:** ours, flat and off.
- **Volume pedal and the Gain block:** ours. The volume pedal is always on EXP 2 (Daniel, January 1, 2027), so
  CLEAN can't also move it. The Gain block stands in for the guitar's volume knob there.

## Helix models

| Real gear | Helix | Basis |
|---|---|---|
| Cry Baby | Fassel, `HD2_WahFassel` | Cry Baby Super. Same as Sweet Child. |
| Modified Super Lead | Top Secret OD into Brit Plexi Brt | Super Lead 100, bright. Stock, so the boost adds the gain. |
| Marshall 1960 with V30s | 4x12 Brit V30, `HD2_CabMicIr_4x12BritV30` | Line 6 lists it as the Marshall 1960AV V30. The ID is from public preset files; the factory presets we hold don't use it. |
| SRV-2000 delays | Vintage Digital (1/8), Simple Delay (1/8 Dotted) | Two blocks, because a snapshot can't change a note value in our generator. |
| SRV-2000 plate | Dynamic Plate, `VIC_DynPlate` | |

## Sources

1. Cifra Club tab: https://www.cifraclub.com/guns-n-roses/welcome-to-the-jungle/jhpww.html
2. Snakepit tab: https://ftp.snakepit.org/wttjtabs3.html
3. Slash in Guitar World, July 2007, and in his 2007 book, quoted in this archive: https://a-4-d.com/t72-welcome-to-the-jungle
4. SRV-2000 owner, Fractal Audio forum, January 2024: https://forum.fractalaudio.com/threads/slash-appetite-for-destruction.201030/
5. Guitar World on the Jungle tone: https://www.guitarworld.com/artists/tone-secrets-behind-welcome-jungle-guns-roses-slash-gnr-appetite-destruction
6. Guitar World lesson: https://www.guitarworld.com/lessons/how-to-play-welcome-to-the-jungle-on-guitar
7. Shmoop: https://www.shmoop.com/study-guides/welcome-to-the-jungle/music.html
8. Slash in Guitar for the Practicing Musician, September 1988, quoted in this archive: https://www.a-4-d.com/t4947-07-1987-appetite-for-destruction
9. Mike Clink in Guitar One, June 2002: https://www.a-4-d.com/t1793-2002-06-dd-guitar-one-rock-of-ages-slash-mike-clink
10. Total Guitar, "Appetite for Instruction": https://magzter.com/nb/stories/Entertainment/Total-Guitar/Appetite-for-Instruction
11. RemyWiki, tempo from 101 to 123: https://remywiki.com/WELCOME_TO_THE_JUNGLE
12. Fractal Audio forum: https://forum.fractalaudio.com/threads/welcome-to-the-jungle-delay-axe-fx.103776/
13. Measured at 123.4: https://cs.uwaterloo.ca/~dtompkin/music/track/GUNSROSE_A4D/GUNSROSE_A4D-01.html
14. Fractal Audio forum: https://forum.fractalaudio.com/threads/my-afd-slash-preset.88635/
15. Guitar World, "Dear Guitar Hero": https://www.guitarworld.com/artists/dear-guitar-hero-slash-interview
16. Line 6, tour rig diagram: https://line6.com/tone-templates-diagrams/slash--appetite-for-destruction-tour.html
17. Guitar.com on Slash gear myths: https://guitar.com/features/opinion-analysis/slash-guitar-gear-myths/
18. Slash and Izzy in Guitar World, March 1989: https://www.guitarworld.com/gw-archive/slash-and-izzy-stradlin-discuss-life-guns-n-roses-1989-guitar-world-interview

## Looked for, not found

- The published full-band score for this song, which would settle the wah, the tempo, and the delay marks.
- Mike Clink on this song's wah or delay by itself.
- Any source for the old file's Alesis Midiverb, 120 ms slapback, or G12-65 claims.
