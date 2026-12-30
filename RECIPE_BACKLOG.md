# Recipe Backlog

> The prioritized queue for the **daily-recipe-production** scheduled task.
> Each run picks the next 5 unproduced entries (status `queued`), researches
> them, writes the full recipe (Helix + QC + Katana + Kemper + Fractal + TONEX
> translations), runs the audit until clean, commits, and pushes. Then marks
> them `done` here and adds 5 new candidates at the bottom of the queue.

**Last revised:** 2026-10-10

## How to use this file

- Pick the next 5 entries with `status: queued` (top of the list = highest
  priority).
- After producing each recipe, change its `status` to `done` and append the
  recipe slug.
- **The queue is sorted by `Vol/mo` descending** (2026-10-10). That column is
  US search volume for `"<song> tab"` — the best available proxy for "an
  average guitar player wants to play this." Before this sort the queue was in
  the order candidates happened to be added, in themed batches, which buried
  `come as you are` (2,900/mo) at position 90 and `all the small things`
  (590/mo) at position 682 behind prog deep cuts pulling 20/mo.
- New entries get a `Vol/mo` looked up the same way and are inserted at their
  rank, not appended at the bottom.
- Re-sorting the whole queue is a deliberate, infrequent operation — do it when
  volumes are refreshed, not ad hoc. Within a run, don't reorder: that breaks
  reproducibility.
- A `Vol/mo` is for the song, not the recipe. Check it is not a title collision
  before trusting a high number: `this love` is Maroon 5's, not Pantera's, and
  `while my guitar gently weeps` is the Beatles', not Jeff Healey's. Where a
  bare title collides, the artist-qualified volume is the honest figure.

## Quality bar (non-negotiable)

A recipe is "done" only if:
1. It passes the audit (`npx tsx scripts/audit-recipes.ts`) with **zero
   errors and zero warns**.
2. It has at least 2 source URLs from credible rig-rundown sources
   (Premier Guitar, Equipboard, official artist site, Sound on Sound,
   Gilmourish, etc.).
3. The signal_chain reflects what's documented for the actual recording —
   not an "approximation" guessed from listening.
4. All 6 platform translations exist and have ≥3 blocks (TONEX exempt
   per the Bible — single ToneNET search-query block is correct).
5. The album_art_url is verified by `npx tsx scripts/audit-album-art.ts`
   (re-run with the new song's title to confirm a match).

If a song's gear is poorly documented, **skip it** and pick the next
queued entry. A made-up recipe is worse than a missing one — it makes the
catalog less trustworthy, which is the only moat we have.

---

## Queue

Format: `# · Vol/mo · Song · Band · Guitarist · Album (Year) · Gear sketch · Status`

`Vol/mo` is US Google search volume for `"<song> tab"` (Semrush, Oct 2026). It is
the demand proxy the queue is sorted by — highest first. `#` is the original
backlog id and is referenced by the Done table; it is an identity, not a rank.

| # | Vol/mo | Song | Band | Guitarist | Album (Year) | Gear sketch | Status |
|--:|-------:|------|------|-----------|--------------|-------------|--------|
| 1001 | — | What A Beautiful Name | Hillsong Worship | Nigel Hendroff | Let There Be Light (2016) | SHIPPED as hendroff-what-a-beautiful-name. CORRECTION: the always-on pedal is the Jackson Audio Prism boost, NOT a Klon KTR (Klon premise was inaccurate). Main guitar is his Gretsch NH Signature Penguin (Broad'Tron BT-65), not a Duesenberg. Amp Vox AC30 Top Boost / Matchless. 136 BPM, key D. | done |
| 1002 | — | Goodness of God | Bethel Music | David Hislop | Victory (Live) (2019) | SHIPPED as hislop-goodness-of-god. CORRECTION: best-documented guitarist is David Hislop, NOT Strand/Pope; amp is a UK Vox AC30/6 TB with Greenbacks, NOT a Matchless (that's Pope/Holt). Gretsch Filter'Tron, JHS Superbolt/Kilt drives (no Klon), Walrus Deep Six, Strymon Timeline/BigSky/El Cap. 82 BPM, key Ab. | done |
| 1003 | — | Graves Into Gardens | Elevation Worship | Elevation band (verify guitarist) | Graves Into Gardens (Live) (2020) | SKIPPED 2026-06-12. Could not confirm a single electric guitarist for the recording (credited team: David Liotta / Joey Signa / Kevin Smith / E Edwards; Furtick also played electric on the bridge). The one documented Elevation board (E Edwards) is a Quad Cortex/HX Stomp MODELER rig, not the AC30/Klon/Timeline analog premise above. Drop "Jonsal/Davide" — Jonsal Barrientes is a vocalist. | needs-research |
| 1004 | — | Living Hope | Phil Wickham | Casey Moore (session) | Living Hope (2018) | SHIPPED as moore-living-hope. CORRECTION: the title track (track 2) was played by session guitarist Casey Moore, produced by Ed Cash — NOT touring guitarist Taylor Johnson (who plays other album tracks). Clean Vox/Bad Cat, EHX Micro POG, dotted-eighth, big plate. ~72 BPM half-time, key Eb. | done |
| 1005 | — | Build My Life | Housefires / Pat Barrett | Housefires band (verify) | Housefires III (Live) (2016) | SKIPPED 2026-06-12. No documented electric guitarist for the III recording and zero primary-source rig documentation (AllMusic/Discogs credits 403-blocked; no rig rundown / Equipboard profile exists). Only tutorial-maker patches exist, which are not the band's gear. Song facts: key G, 70 BPM, 4/4. Needs liner-note credits before shipping. | needs-research |
| 1006 | — | King of Kings | Hillsong Worship | Nigel Hendroff (unconfirmed) | Awake (2019) | SKIPPED 2026-06-12. Could NOT confirm Hendroff played electric on the Awake master (album led by Brooke Ligertwood w/ Michael Guy Chislett; no per-musician credits published). Song facts are well-documented (68 BPM, key D, always-on OD on edge of breakup, dotted-SIXTEENTH delay at 68 BPM, big lead build) — needs a guitarist-attribution source before shipping. | needs-research |
| 1007 | — | Way Maker | Leeland (popular version) | Casey Moore | Better Word (Live) (2019) | SHIPPED as moore-way-maker. Casey Moore VERIFIED as Leeland's lead guitarist (Wikipedia + Equipboard). Strat → EB VP JR volume pedal → Klon-style drive → Strymon Timeline (dotted-eighth) → Boss RV-6 → Vox AC30. 68 BPM, key E. | done |
| 1008 | — | Battle Belongs | Phil Wickham | session/touring guitarist (verify) | Hymn of Heaven (2021) | SKIPPED 2026-06-12. No published per-track electric-guitar credit for the studio recording (only songwriter/producer credits exist); tutorial sites describe the host's gear, not the studio rig. Song facts: key Db, ~72 BPM half-time, 4/4. Needs Hymn of Heaven liner-note instrument credits. | needs-research |
| 1009 | — | Great Are You Lord | All Sons & Daughters | Stu Garrard (Stu G) | Live (2013) | SHIPPED as garrard-great-are-you-lord. Stu Garrard VERIFIED as the credited electric guitarist (Discogs "Live" credits). Blue Mexican Tele → Vox AC30 (+ Park combo), Jackson Audio Prism always-on boost, restrained ambient delay/reverb. ~72 BPM 6/8, key A. | done |
| 1010 | — | House of the Lord | Phil Wickham | session/touring guitarist (verify) | Hymn of Heaven (2021) | SKIPPED 2026-06-12. Same disqualifier as #1008 — no published per-track electric-guitar credit for the studio recording. Song facts: key Bb, 86 BPM, 4/4. Needs Hymn of Heaven liner-note instrument credits before shipping. | needs-research |
| 1 | — | Hotel California (final solo) | Eagles | Don Felder + Joe Walsh | Hotel California (1976) | Felder: 1959 LP through Fender Tweed Twin. Walsh: LP through Music Man HD-130. Echoplex on Walsh, MXR Phase 90 considered but not used on the track. | done |
| 2 | — | Free Bird (outro solo) | Lynyrd Skynyrd | Allen Collins + Gary Rossington | (Pronounced 'Lĕh-'nérd 'Skin-'nérd) (1973) | Collins: '57 Strat through Peavey Mace. Rossington: '59 LP through Marshall Super Lead. No effects on the original track. | done |
| 3 | — | Smoke on the Water (riff) | Deep Purple | Ritchie Blackmore | Machine Head (1972) | White '74 Strat (scalloped, post-recording) into Marshall Major 200W via AIWA reel-to-reel as preamp. The riff used parallel fourths/fifths, not power chords. | done |
| 4 | — | Sunshine of Your Love (riff) | Cream | Eric Clapton | Disraeli Gears (1967) | "Fool" SG painted by The Fool. Marshall JTM45 head + 4x12. Wah pedal not used on this track. The "woman tone" — guitar tone rolled off, neck pickup. | done |
| 5 | — | Money for Nothing (riff) | Dire Straits | Mark Knopfler | Brothers in Arms (1985) | Mid-position Strat (NS-style) into Laney Klipp through Sennheiser MD441 condensed and SM57. Wah pedal half-cocked. Knopfler used his fingers (no pick) — that's half the tone. | done |
| 6 | — | Sweet Home Alabama (intro) | Lynyrd Skynyrd | Ed King (not Rossington) | Second Helping (1974) | Intro lick + count-off is Ed King on a '72 Strat (weak single-coils), cranked amp (Marshall per King / Twin per engineer), single padded U87, no pedals. Attribution corrected from Rossington per Sound on Sound + King interviews. | done |
| 7 | — | Black Dog (riff) | Led Zeppelin | Jimmy Page | Led Zeppelin IV (1971) | LP into Marshall direct-injected via mic preamp on the console (Andy Johns trick). The recorded signal is line-level not amp'd; the amp tone heard is preamp distortion. | done |
| 8 | — | Money (solo) | Pink Floyd | David Gilmour | The Dark Side of the Moon (1973) | Black Strat → Big Muff Pi (Triangle) → Hiwatt DR103 → WEM 4x12. Binson Echorec on the dotted-eighth. | done |
| 9 | — | Don't Stop Believin' (solo) | Journey | Neal Schon | Escape (1981) | LP Custom or '59 LP into Mesa/Boogie Mark IIB. Schon used flanger and chorus on the lead. | needs-research |
| 10 | — | More Than a Feeling (riff) | Boston | Tom Scholz | Boston (1976) | Scholz custom-built rig (the Rockman precursor). LP into a 100W power amp + Scholz's homemade preamp. Highly compressed, multi-tracked. | done |
| 11 | — | Carry On Wayward Son (intro vocals + riff) | Kansas | Kerry Livgren | Leftoverture (1976) | LP through Marshall + Mesa/Boogie Mark I (blended). The riff is the iconic vocal harmony first, then guitar. | done |
| 12 | — | Black (build to outro) | Pearl Jam | Mike McCready | Ten (1991) | CORRECTED: not Mesa Studio .22 (that was Cobain's). McCready: black '62 Japanese-reissue Strat → Fender Bassman (clean verses) + Marshall JCM800 4x12 25W Greenbacks (solo), TS-9, Cry Baby. He confirmed "you can hear that [Bassman] on Black." | done |
| 13 | — | Even Flow (intro riff) | Pearl Jam | Mike McCready | Ten (1991) | Same Ten rig as Black, more midrange grit + Cry Baby wah on the solo. JCM800-driven, bridge pickup. | done |
| 14 | — | The Pretender (riff) | Foo Fighters | Dave Grohl + Chris Shiflett | Echoes, Silence, Patience & Grace (2007) | Built on the documented core: Grohl's Gibson Trini Lopez → Mesa Dual Rectifier (Modern) → V30 4x12, NS-2 gate. Shiflett's Tele Deluxe is the documented second guitar; his exact ESPG amp isn't pinned to the track, so the recipe centers on Grohl's rig. | done |
| 15 | — | Snow (Hey Oh) (intro arpeggio) | Red Hot Chili Peppers | John Frusciante | Stadium Arcadium (2006) | '62 Strat clean → Marshall Major (200W) + Boss CE-1 chorus. POG noted for the outro octave swell. | done |
| 16 | — | Dani California (verse + solo) | Red Hot Chili Peppers | John Frusciante | Stadium Arcadium (2006) | '62 Strat → Big Muff Pi (verses) + Octave Fuzz (solo) → Marshall Major. The solo was inspired by Hendrix and tracks accordingly. | needs-research |
| 17 | — | This Charming Man (jangle) | The Smiths | Johnny Marr | The Smiths (1984) | Rickenbacker 330 double-tracked with producer John Porter's '54 Tele → Roland JC-120 + Fender Twin Reverb blend, JC onboard chorus. ~15 layers. Capo 2nd fret. | done |
| 18 | — | There Is a Light That Never Goes Out (verse) | The Smiths | Johnny Marr | The Queen Is Dead (1986) | Same Rickenbacker + JC-120 + chorus rig as This Charming Man. Different chord voicings (E-major-friendly position). | done |
| 19 | — | One (intro clean → outro thrash) | Metallica | James Hetfield + Kirk Hammett | …And Justice for All (1988) | Hetfield: ESP Explorer with EMG 81/60 → Mesa Mark IIC+. Hammett: ESP KH → Mesa Mark IIC+ with wah on the solo. Distinct from Master of Puppets — first track with the EMG/ESP combo. | done |
| 20 | — | Battery (intro classical → thrash) | Metallica | James Hetfield + Kirk Hammett | Master of Puppets (1986) | Hetfield: ESP Explorer or Jackson King V → Mesa Mark IIC+ → Marshall power amp. Same era and rig as Master of Puppets — different riff voicing. The classical intro uses an acoustic. | done |
| 21 | — | The Boys Are Back in Town (twin lead) | Thin Lizzy | Scott Gorham + Brian Robertson | Jailbreak (1976) | Gorham: '59 LP into Marshall Super Lead. Robertson: '74 LP into Marshall. Twin harmonized lead in thirds — both guitars are essential. | done |
| 22 | — | Run to the Hills (galloping verse) | Iron Maiden | Dave Murray + Adrian Smith | The Number of the Beast (1982) | Both: Strats with hot-rodded pickups → Marshall JCM800. Galloping triplet rhythm requires precise alternate picking. | done |
| 23 | — | Painkiller (riff) | Judas Priest | Glenn Tipton + K.K. Downing | Painkiller (1990) | Tipton: Hamer Phantom GT into Marshall JMP-1 + Marshall power amp. Downing: same era. Drop-D not used; standard tuning, blistering tempo. | done |
| 24 | — | Holy Diver (intro riff + solo) | Dio | Vivian Campbell | Holy Diver (1983) | Campbell: Strat (later Charvel) into Marshall JCM800. The intro has subtle wah engaged at a fixed position. | done |
| 25 | — | Cemetery Gates (clean intro → solo) | Pantera | Dimebag Darrell | Cowboys From Hell (1990) | Dean ML "Dean From Hell" → Randall RG100ES (solid-state, no tubes). MXR 6-band EQ in front. Different from Walk — earlier album, more clean dynamics. | done |
| 26 | — | Crossroads (live solo) | Cream | Eric Clapton | Wheels of Fire (1968) | "Fool" SG into Marshall 100W stack. Live recording, Winterland '68. The solo is improvised but follows blues-form chord changes. | done |
| 27 | — | The Sky Is Crying (slow blues) | Stevie Ray Vaughan | Stevie Ray Vaughan | The Sky Is Crying (1991, posthumous) | Number One Strat → TS808 → Vibroverb. Slower and more emotive than Pride and Joy or Texas Flood — closer to BB King territory. | done |
| 28 | — | Born Under a Bad Sign (lead) | Albert King | Albert King | Born Under a Bad Sign (1967) | Flying V (left-handed but strung right-handed and flipped — strings reversed) → Acoustic 270. King's bending technique was inverted from most players. | needs-research |
| 29 | — | Crazy (intro slide) | Aerosmith | Joe Perry | Get a Grip (1993) | LP into Marshall JCM800 + Bogner Fish preamp. The intro slide guitar uses bottleneck on a Strat. | needs-research |
| 30 | — | Walk This Way (riff) | Aerosmith | Joe Perry | Toys in the Attic (1975) | LP into Marshall Super Lead. Talkbox not on this track (that's "Sweet Emotion"). The riff is straight-ahead funk-rock through a cranked amp. | done |
| 31 | — | Sweet Emotion (intro) | Aerosmith | Joe Perry | Toys in the Attic (1975) | LP through Marshall Super Lead with Heil Talk Box on the intro vocal-tone effect. The "talking" effect is a tube into a vocoder-like resonance through the talkbox. | done |
| 32 | — | November Rain (solo) | Guns N' Roses | Slash | Use Your Illusion I (1991) | '59 LP replica → Marshall JCM800 + studio MXR M-117 Flanger. The famous outdoor solo is double-tracked with a Crybaby wah on subtle filter sweeps. | done |
| 33 | — | Mr. Brightside (riff) | The Killers | Dave Keuning | Hot Fuss (2004) | Tele into Vox AC30 with Boss DD-3 delay set to dotted eighth. Similar to The Edge's approach but tighter rhythmic gating. | done |
| 34 | — | Black Hole Sun (verse) | Soundgarden | Kim Thayil | Superunknown (1994) | Strat-style guitar into Mesa Boogie + Leslie rotary speaker simulation (or actual Leslie). Drop-D tuning, capo position varies. | done |
| 35 | — | Alive (verse riff + solo) | Pearl Jam | Mike McCready | Ten (1991) | Strat → Mesa/Boogie Studio .22. The famous solo is a Free Bird-influenced extended outro that McCready improvised in the studio. | done |
| 36 | — | Yellow Ledbetter (intro) | Pearl Jam | Mike McCready | (B-side, 1992) | Strat through clean Marshall + light overdrive. Hendrix-influenced phrasing, "Little Wing"-adjacent voicings. | done |
| 37 | — | Cherub Rock (riff) | Smashing Pumpkins | Billy Corgan | Siamese Dream (1993) | "Big Muff Pi" through Marshall stack — the canonical "Siamese Dream" tone, multi-tracked 6+ rhythm tracks per song. | done |
| 38 | — | 1979 (chiming arpeggio) | Smashing Pumpkins | Billy Corgan | Mellon Collie and the Infinite Sadness (1995) | Yamaha SG into clean amp with chorus and delay. Sampled rhythm loop underneath — guitar is overlay, not driver. | needs-research |
| 39 | — | Bullet With Butterfly Wings (verse) | Smashing Pumpkins | Billy Corgan | Mellon Collie (1995) | Same Big Muff + Marshall stack rig as Cherub Rock, with cleaner verse passages and fuzz-bombs on the chorus. | done |
| 40 | — | Sex on Fire (verse arpeggio) | Kings of Leon | Caleb Followill | Only by the Night (2008) | Tele into Vox AC30. The arpeggio uses delay set to dotted eighth, simpler than U2 but in the same lineage. | needs-research |
| 41 | — | Use Somebody (verse riff) | Kings of Leon | Caleb Followill | Only by the Night (2008) | Same Tele + AC30 + delay rig. Cleaner than Sex on Fire, with reverb pushed for atmosphere. | done |
| 42 | — | Take It Easy (intro) | Eagles | Glenn Frey + Bernie Leadon | Eagles (1972) | Acoustic-driven track. Frey: Martin D-28. Leadon: '59 Tele on the lead lines through clean amp. | done |
| 43 | — | Life in the Fast Lane (riff) | Eagles | Joe Walsh | Hotel California (1976) | Walsh's LP through Music Man HD-130 + Maestro Echoplex. The riff is hammer-on/pull-off pattern across the second and third strings. | done |
| 44 | — | Reptilia (riff) | The Strokes | Nick Valensi + Albert Hammond Jr | Room on Fire (2003) | Two Strats panned hard L/R into clean amps with edge-of-breakup. The riff reads as one guitar but is two interlocking parts. | done |
| 45 | — | Last Nite (riff) | The Strokes | Nick Valensi + Albert Hammond Jr | Is This It (2001) | Same two-Strat / two-amp setup. The opening riff is hammered out on a Strat through a Crate VC30 (the cheap amp that defined their sound). | done |
| 46 | — | Folsom Prison Blues (boom-chicka) | Johnny Cash's band | Luther Perkins | (1956 single) | Tele through Fender Twin or Princeton, played in the "boom-chicka" pattern with the bass strings palm-muted. Capo position varies. | done |
| 47 | — | The Devil Went Down to Georgia (guitar break) | Charlie Daniels Band | Charlie Daniels (fiddle lead) + Tom Crain (guitar) | Million Mile Reflections (1979) | Crain: Strat through Music Man amp. The fiddle is the lead but the guitar break in the middle is iconic. | needs-research |
| 48 | — | Sharp Dressed Man (riff) | ZZ Top | Billy Gibbons | Eliminator (1983) | Pearly Gates LP through cranked Marshall, with Eliminator-era processing (synth pads underneath). Different from La Grange — late-'80s "MTV ZZ Top." | done |
| 49 | — | Cult of Personality (riff) | Living Colour | Vernon Reid | Vivid (1988) | LP-style guitar (eventually a Hamer signature) through Marshall + ADA MP-1 preamp. The riff is fast pull-offs across the high strings. | done |
| 50 | — | Toxicity (riff) | System of a Down | Daron Malakian | Toxicity (2001) | Ibanez Iceman → Mesa/Boogie Dual Rectifier. Drop-C tuning. The riff is alternating muted and open chord stabs. | done |
| 51 | — | Chop Suey (intro arpeggio + chorus) | System of a Down | Daron Malakian | Toxicity (2001) | Same Iceman + Recto rig. The intro arpeggio is clean; the chorus drops to drop-C with full distortion. | done |
| 52 | — | Plush (riff) | Stone Temple Pilots | Dean DeLeo | Core (1992) | LP into Mesa/Boogie Mark IIB. The riff uses dropped-D tuning and is built on parallel fifths. | done |
| 53 | — | Interstate Love Song (intro) | Stone Temple Pilots | Dean DeLeo | Purple (1994) | Telecaster (neck) into clean Vox AC30 with an S.I.B. VariDrive on the intro; '57 LP TV Special for the chorus. Southern Tracks, Brendan O'Brien. Eb tuning. | done |
| 54 | — | Don't Fear the Reaper (riff) | Blue Öyster Cult | Donald "Buck Dharma" Roeser | Agents of Fortune (1976) | CORRECTED: riff cut on co-producer's Gibson ES-175 hollowbody (not the SG) into a clean Music Man 410-65. Shimmer is EMT plate + 15ips tape delay, NOT a chorus. SG only for the solo. Record Plant NYC. | done |
| 55 | — | Highway to Hell (riff) | AC/DC | Angus Young | Highway to Hell (1979) | 1968 SG → cranked Marshall 1959 Super Lead Plexi, G12-65 cab. Schaffer-Vega wireless preamp boost. Roundhouse, Mutt Lange polish. No pedals. | done |
| 56 | — | Whole Lotta Rosie (riff) | AC/DC | Angus Young | Let There Be Rock (1977) | Late-'60s SG → cranked Marshall JMP Super Lead, G12M Greenbacks. Rawer/midrange-forward, Plexi Normal channel. Albert Studios Sydney, Vanda & Young, near-live. | done |
| 57 | — | The Number of the Beast (chorus riff) | Iron Maiden | Dave Murray + Adrian Smith | The Number of the Beast (1982) | Murray's Strat (DiMarzio Super Distortion) + Smith's Ibanez Destroyer → cranked Marshall (model disputed: Super Lead vs early JCM800), MXR Distortion+ boost, Greenbacks. Martin Birch, Battery Studios. | done |
| 58 | — | Aces High (intro riff) | Iron Maiden | Dave Murray + Adrian Smith | Powerslave (1984) | Same twin-Strat / twin-Marshall rig. Faster tempo than Run to the Hills, harmonized fifths underneath. | done |
| 59 | — | Pretty Woman (riff) | Roy Orbison | Roy Orbison + Billy Sanford | (1964 single) | SKIPPED — riff guitar + amp undocumented. The in-room witness (Wayne Moss, MusicRadar) says he doesn't remember Sanford's guitar; the only named amp in the session was a Gibson, not the backlog's guessed "Tele through a Fender Twin." The riff was a layered stack of 3 electrics. Studio/reverb (RCA Studio B, EMT plate, Bill Porter) is documented but the signal chain is not. Fails the quality gate. | needs-research |
| 60 | — | Johnny B. Goode (riff) | Chuck Berry | Chuck Berry | After School Session (1958) | ES-350T (later ES-355) through Fender Twin. The double-stop intro is the foundation of all rock guitar lead phrasing. | done |
| 61 | — | My Own Summer (riff) | Deftones | Stephen Carpenter | Around the Fur (1997) | Carpenter's ESP 7-string → Marshall, drop tuning, dark/heavy | done |
| 62 | — | Falling Away From Me (intro/verse) | Korn | Munky & Head | Issues (1999) | Ibanez 7-string (Apex/K7) → Mesa Triple Rectifier Solo, A-standard 7-string (drop-tuned 2 steps), clean DiMarzio neck into crushing chug | done |
| 63 | — | Freak on a Leash (riff) | Korn | Munky & Head | Follow the Leader (1998) | SHIPPED as korn-freak-on-a-leash. CORRECTION: amp is Mesa DUAL Rectifier, not Triple (3-channel Triple shipped late 1999, post-album); exact studio head is forum-sourced, hedged in notes. Guitar = Ibanez Universe UV7 (K7 = 2001), DiMarzio Blaze, A-standard A-D-G-C-F-A-D, scooped Recto. | done |
| 64 | — | Blind (intro) | Korn | Munky & Head | Korn (1994) | SHIPPED as korn-blind-intro. Ibanez Universe UV7, A-standard. Amp hedged: Mesa Dual Rectifier is era live amp / documented Korn voice, exact 1994 tracking head unpublished (forum-sourced). Distinctive: Ross Robinson's modded-fuzz, very-dry Indigo Ranch production, default-ON fuzz. | done |
| 65 | — | Got the Life (riff) | Korn | Munky & Head | Follow the Leader (1998) | SHIPPED as korn-got-the-life. Same rig as #63 (Universe UV7 → Mesa Dual Rectifier, A-standard). Tuned for staccato funk-chug: slightly lower gain, tight fast gate + low Sag for articulation. (Dropped "Fusion Edge pickup" — anachronistic.) | done |
| 66 | — | Be Quiet and Drive (Far Away) (main riff) | Deftones | Stephen Carpenter | Around the Fur (1997) | SHIPPED as carpenter-be-quiet-and-drive. CORRECTION: Around the Fur is a 6-STRING DROP C# record (C#-G#-C#-F#-A#-D#), NOT 7-string — Seymour Duncan JB (not EMG), per Carpenter interviews. ESP Horizon Custom → ADA MP-1 → Marshall 9200, FZ-2 Hyper Fuzz, chorus clean verse. | done |
| 67 | — | Change (In the House of Flies) (verse) | Deftones | Stephen Carpenter | White Pony (2000) | SHIPPED as carpenter-change-in-the-house-of-flies. CORRECTION: 6-STRING DROP C (C-G-C-F-A-D), NOT 7-string/EMG — White Pony was "mostly six-string-led" with Seymour Duncan (Carpenter); EMG/7-string era came after. ESP Horizon → ADA MP-1/JMP-1 → Marshall 9200 + POD, atmospheric build. | done |
| 68 | — | Hexagram (riff) | Deftones | Stephen Carpenter | Deftones (2003) | ESP 7-string, EMG 81-7 → Marshall JMP-1 + 9200, 7-string drop tuning, frantic tremolo chug | done |
| 69 | — | Sugar (verse) | System of a Down | Daron Malakian | System of a Down (1998) | Ibanez Iceman → Marshall JCM800, drop C (C-G-C-F-A-D), spastic stop-start riffing | done |
| 70 | — | Spiders (clean/verse) | System of a Down | Daron Malakian | System of a Down (1998) | Ibanez Iceman → Marshall (Super Lead/JCM800), drop C, clean arpeggio into heavy | done |
| 71 | — | Aerials (intro) | System of a Down | Daron Malakian | Toxicity (2001) | Ibanez Iceman → Marshall, drop C, chiming clean-octave figure, MXR Phase 90 | done |
| 72 | — | B.Y.O.B. (chorus riff) | System of a Down | Daron Malakian | Mezmerize (2005) | Ibanez Iceman → Marshall, drop C, breakneck verse into anthemic chorus | done |
| 73 | — | Bulls on Parade (main riff/solo) | Rage Against the Machine | Tom Morello | Evil Empire (1996) | "Arm the Homeless" (EMG 81/85, Kramer neck, Floyd) → Marshall JCM800 2205 50W + Peavey 4x12, E♭ standard (NOT drop D — Morello tuned a half step down), wah toggle-scratch solo | done |
| 74 | — | Guerrilla Radio (verse) | Rage Against the Machine | Tom Morello | The Battle of Los Angeles (1999) | "Arm the Homeless" → Marshall JCM800 2205 + Peavey 4x12, drop D, percussive wah "wacka-wacka," DigiTech Whammy 2-oct siren solo (corrected: Arm the Homeless, not Telecaster) | done |
| 75 | — | Sleep Now in the Fire (riff) | Rage Against the Machine | Tom Morello | The Battle of Los Angeles (1999) | "Arm the Homeless" → Marshall JCM800 2205 + Peavey 4x12, STANDARD tuning (corrected from drop D), bluesy A-minor riff, Whammy harmony-mode verse hum | done |
| 76 | — | People of the Sun (riff) | Rage Against the Machine | Tom Morello | Evil Empire (1996) | "Arm the Homeless" → Marshall JCM800 2205, drop D, signature is the hex/Allen-key string scrape between pickups (corrected: scrape is the main riff, Whammy is chorus squeals) | done |
| 77 | — | Stinkfist (main riff) | Tool | Adam Jones | Ænima (1996) | Gibson Les Paul Custom Silverburst (Duncan JB bridge) → Diezel VH4 + Marshall Super Bass, drop D, Boss BF-2 flanger swirl | done |
| 78 | — | Sober (riff) | Tool | Adam Jones | Undertow (1993) | Les Paul Silverburst → modified Marshall Super Bass 100 (jumpered), drop D, dynamic quiet-to-crush (corrected: Undertow is single Super Bass; Diezel rig came later, from Ænima on) | done |
| 79 | — | The Pot (riff) | Tool | Adam Jones | 10,000 Days (2006) | Les Paul Silverburst → Diezel VH4 + Marshall Super Bass + Mesa 4x12. CORRECTION: tuning is **Drop C** (Adam Jones, per Guitar World — tuned down for Maynard), NOT drop D. MXR Micro Amp clean boost on board. | done |
| 80 | — | Jambi (riff/solo) | Tool | Adam Jones | 10,000 Days (2006) | Les Paul Silverburst → 3-head blend (Marshall Super Bass + Diezel VH4 + Rivera Knucklehead), **Drop D (D A D G B E)**. Heil Talk Box on the solo (verified, MusicRadar/Guitar World). Bone-dry rhythm. | done |
| 81 | — | Crawling (verse/chorus) | Linkin Park | Brad Delson | Hybrid Theory (2000) | PRS CE 24 → Mesa Dual Rectifier. CORRECTION: tuning is **Eb standard** (half-step down, standard shapes), NOT drop D. Amp rig is documented-consensus (no primary session breakdown); noted honestly in recipe. | done |
| 82 | — | One Step Closer (riff) | Linkin Park | Brad Delson | Hybrid Theory (2000) | PRS CE 24 → Mesa Dual Rectifier, **Drop D (half-step down)**. Delson's favorite riff. Amp rig is documented-consensus; mic/pedal specifics are reconstructions, noted honestly in recipe. | done |
| 83 | — | Faint (octave riff) | Linkin Park | Brad Delson | Meteora (2003) | PRS Custom 24 → Mesa Dual Rectifier + Marshall 1959 layered, **Drop D (half-step down)**, bright cutting octave hook over strings. Amp rig is documented-consensus, noted honestly in recipe. | done |
| 84 | — | Papercut (riff) | Linkin Park | Brad Delson | Hybrid Theory (2000) | PRS CE 24 → Mesa Dual Rectifier (+Marshall 1959SLP layer), drop C# (½-step + drop D), NS-2 gate; NRG/Don Gilmore | done |
| 85 | — | Duality (main riff) | Slipknot | Mick Thomson & Jim Root | Vol. 3: The Subliminal Verses (2004) | CORRECTED rig: VHT Pitbull (Thomson) + modded Bogner Uberschall/Mesa Mark IIC (Root), drop B; Rubin/Sound City. NOT the later Rivera/Orange/MTM touring gear | done |
| 86 | — | Before I Forget (riff) | Slipknot | Mick Thomson & Jim Root | Vol. 3 (2004) | Same Vol.3 rig: modded Bogner Uberschall (Root, ~70%) + VHT Pitbull (Thomson), drop B; Rubin/Sound City | done |
| 87 | — | Wait and Bleed (riff) | Slipknot | Mick Thomson & Jim Root | Slipknot (1999) | SKIPPED — Jim Root did NOT play this track (Josh Brainard + Mick Thomson tracked it, 1998); Brainard's debut rig is undocumented and no published settings exist. Re-scope to Thomson-only or drop. | needs-research |
| 88 | — | Psychosocial (main riff) | Slipknot | Mick Thomson & Jim Root | All Hope Is Gone (2008) | Ibanez MTM1/Blackouts → JCM800 2203 + Maxon (Thomson); Jim Root Tele/EMG → Orange Rockerverb + Diezel (Root), drop A; Fortman/Sound Farm | done |
| 89 | — | Down with the Sickness (riff) | Disturbed | Dan Donegan | The Sickness (2000) | Gibson-era guitar (pre-Maya) → Mesa Triple Rectifier, drop C#, DigiTech Whammy intro siren, GHS .012-.054; Johnny K/Groovemaster | done |
| 90 | — | Stricken (riff) | Disturbed | Dan Donegan | Ten Thousand Fists (2005) | SHIPPED as donegan-stricken-riff. CORRECTION: Washburn Maya signature launched 2005 (the album year) with Seymour Duncan HBs; the RM4 1086 module was built IN-STUDIO during these sessions (Donegan: "a combination between a Mesa/Boogie and a Bogner Ecstasy") → RT2/50 → R412XLT V30. Drop C, Johnny K @ Groovemaster. | done |
| 91 | — | Stupify (riff) | Disturbed | Dan Donegan | The Sickness (2000) | SHIPPED as donegan-stupify-riff. CORRECTION: recorded on a GIBSON LES PAUL STANDARD (PRS was live-only) — pre-Washburn era. Mesa Triple Rectifier (Modern), Recto 4x12 V30, drop C# (C#-G#-C#-F#-A#-D#), Johnny K @ Groovemaster. | done |
| 92 | — | Whatever (riff) | Godsmack | Tony Rombola | Godsmack (1998) | SHIPPED as rombola-whatever-riff. CORRECTIONS: borrowed GIBSON LES PAUL STUDIO (not Custom — Rombola: "the one that worked best with my Mesas"); amp is his "Mesas" (Rectifier-family; exact debut model NOT pinned, Dual Rectos came post-Universal); NO Splawn confirmed for debut; tuning is DROP C (C-G-C-F-A-D), not drop D. New Alliance Studios, Sully Erna + Mudrock. | done |
| 93 | — | I Stand Alone (riff) | Godsmack | Tony Rombola | Faceless / soundtrack (2002) | needs-research — SKIPPED 2026-06-18. Guitar (Les Paul Standard, from video) and tuning (drop C) are confirmable, but the amp is NOT documented for this specific 2002 single (only his general Mesa Dual Rectifier rig by inference) and the producer/studio could not be verified to 2+ sources. Don't guess the rig per the quality gate; revisit if a track-specific interview surfaces. | needs-research |
| 94 | — | Awake (riff) | Godsmack | Tony Rombola | Awake (2000) | SHIPPED as rombola-awake-riff. CORRECTIONS: Mesa/Boogie (Mix Online primary: "Rombola's Mesa/Boogie amps were miked"; Dual Rectifier strong inference) captured with SM57 + Sennheiser MD 421 → John Hardy M1 preamps → Manley Massive Passive EQ; tuning is DROP C, not drop D. Gibson Les Paul. Sully Erna + Mudrock. | done |
| 95 | — | Dig (main riff) | Mudvayne | Greg Tribbett | L.D. 50 (2000) | SKIPPED 2026-06-19. Gear undocumented for the 2000 sessions: no primary source names the tracking guitar, pickups, or amp. The Ibanez RG7620 7-string premise is WRONG — "Dig" is 6-string DROP B (B-F#-B-E-G#-C#), not a 7-string; Tribbett's Ibanez/EMG endorsements are 2004+ and his Mesa/Randall amps are his later live rig. Only tuning + studio (Warehouse, Vancouver / Garth Richardson) are verifiable. Needs a tracking-amp source. | needs-research |
| 96 | — | Last Resort (riff) | Papa Roach | Jerry Horton | Infest (2000) | SHIPPED as horton-last-resort-riff (2026-06-19). CORRECTIONS: amp is documented MARSHALL (JMP-1 preamp/EL34 + JCM900), NOT a Mesa Dual Rectifier; tuning is DROP D, not drop C; BOSS describes a tight mid-forward 'bark,' not a scooped Recto. Specific Infest guitar undocumented (pre-Infest Carvin; Schecter came later). NRG Studios / Jay Baumgardner. | done |
| 97 | — | Getting Away with Murder (riff) | Papa Roach | Jerry Horton | Getting Away with Murder (2004) | SKIPPED 2026-06-19. Tuning genuinely contested across whole families (standard / drop D / drop C# / drop C) and the 2004 amp + guitar are undocumented (Mesa/Bogner unsupported; Schecter sig didn't exist in 2004). Only production (Howard Benson / Bay 7 + Sparky Dark / CLA mix) is documented. Needs a primary Horton interview on the GAWM sessions. | needs-research |
| 98 | — | Youth of the Nation (riff) | P.O.D. | Marcos Curiel | Satellite (2001) | SKIPPED 2026-06-19. Tuning unknown/conflicting (tabs split standard vs drop D) and no source ties a specific guitar/amp to the Satellite recording (Curiel's PRS + Mesa loyalty is career-general, not session-confirmed). Only production (Howard Benson / Bay 7 + Sparky Dark / CLA) is documented. Needs session-specific gear + tuning. | needs-research |
| 99 | — | Bodies (main riff) | Drowning Pool | C.J. Pierce | Sinner (2001) | SHIPPED as pierce-bodies-riff (2026-06-19). Drop C (C-G-C-F-A-D) and Mesa Dual Rectifier confirmed (amp widely reported). Studio Ocean / Jay Baumgardner / NRG mix documented. Specific 2001 guitar undocumented (B.C. Rich/Dean signatures are ~2010+); shipped with honest hedges. | done |
| 100 | — | Sinner (riff) | Drowning Pool | C.J. Pierce | Sinner (2001) | DEFERRED 2026-06-19 — buildable (same album/rig as Bodies: Drop C, Mesa Dual Rectifier, Ocean/Baumgardner), held back to avoid shipping two same-album Drowning Pool recipes in one batch. Promote next run. SHIPPED 2026-06-20 as pierce-sinner-riff (same documented Sinner-album rig as Bodies). | done |
| 333 | 2900 | Come as You Are (riff) | Nirvana | Kurt Cobain | Nevermind (1991) | SHIPPED as cobain-come-as-you-are-riff (2026-10-14). EHX Small Clone (deep) on the riff + double-tracking (Vig, SOS + Mojo); Nevermind amps Mesa/Bassman/AC30 documented, AC30 for the clean riff INFERRED; Bassman cranked for distorted sections (Vig, Mojo). CORRECTIONS: guitar is a left-handed Mosrite per Vig/Mojo (single source, Grade B), NOT the Mustang; Mesa Studio .22 is the touring rig; D standard is tab consensus, not interview-confirmed. | done |
| 102 | — | Enemy (riff) | Sevendust | Clint Lowery & John Connolly | Seasons (2003) | SHIPPED as lowery-enemy-riff (2026-06-19). Mesa/Boogie Mark IV (Lowery's documented career recording amp), PRS Custom 22, low-B Drop B family (B-F#-B-E-G#-C#; exact voicing within the family unverified). Butch Walker / Ruby Red, Baumgardner mix. CORRECTION: Diamond/EVH premise wrong (Diamond is his later LIVE rig); Connolly's rhythm amp undocumented. | done |
| 103 | — | Refugee (riff) | Tom Petty & the Heartbreakers | Mike Campbell | Damn the Torpedoes (1979) | SHIPPED as campbell-refugee-lead (2026-06-19). CORRECTION: the guitar is the modified '72 Tele 'RED DOG' (HH + Tele-bridge single, onboard Destruct boost), NOT a Broadcaster (that's his 'American Girl' guitar). Amp undocumented for the track — shipped as era-accurate cranked tweed/blackface Fender + lush LA plate. Sound City / Iovine / Yakus documented. | done |
| 104 | — | Blood and Thunder (riff) | Mastodon | Brent Hinds / Bill Kelliher | Leviathan (2004) | SHIPPED as kelliher-blood-and-thunder-riff (2026-06-19). Marshall JCM800 (6550-modded) + Hinds' JMP + BK Butler Tube Driver (always-on boost), Gibson LP Custom / Flying V, D STANDARD (D-G-C-F-A-D, not drop). CORRECTION: Diezel premise wrong; documented amps are Marshall. Matt Bayles / Robert Lang Studios. | done |
| 105 | — | (research links for a future Tremonti recipe — row was malformed by a prior run; links preserved in git history at 8f9568d^) | Alter Bridge | Mark Tremonti | — | Rich source set already gathered (Equipboard, 2x Premier Guitar rig rundowns, guitarguitar, Guitar Lobby, boogieforum). Blackbird solo already shipped — pick a NEW song (e.g. Metalingus riff or Isolation) before using. | reference |
| 106 | — | (research links for a future Baroness recipe — row was malformed by a prior run; links preserved in git history at 8f9568d^) | Baroness | John Baizley / Gina Gleason | STONE (2023) | Source set gathered (uberproaudio, Equipboard, 2x Premier Guitar rig rundowns incl. 2024, Guitar World STONE feature). No song pinned yet — pick one with documented per-track gear. | reference |
| 107 | — | Go with the Flow (riff) | Queens of the Stone Age | Josh Homme | Songs for the Deaf (2002) | SHIPPED 2026-06-20 as homme-go-with-the-flow-riff. CORRECTIONS: recording guitar = Ovation electric (Valentine's account), NOT the Maton BB1200 (that's the live/signature guitar); recording amp = blended Ampeg VT-40 + V-4B bass head + Peavey/Tube Works solid-state, NOT the VT-22 (live-era); tuning is C standard (C-F-Bb-Eb-G-C); dirt = Foxx octave fuzz + Z.Vex SHO; off-axis miking (U87/C37A) chasing ~600 Hz; Sound City/Conway, Eric Valentine. | done |
| 108 | — | First It Giveth (riff) | Queens of the Stone Age | Josh Homme | Songs for the Deaf (2002) | SHIPPED 2026-06-21 as homme-first-it-giveth-riff. CORRECTION: tracking guitar = Ovation Ultra GP / Maton MS-series per Eric Valentine, NOT the Maton BB1200 (that's post-2005). C standard. Dirt = Univox Super-Fuzz + Boss SD-1, Boss GE-7 ~400 Hz boost; Ampeg V-4B/VT-40 blend, off-axis Sony C-37A/MD441/RCA44. VT-22 is live-only. Per-song pedal use inferred from Valentine's documented album board. | done |
| 109 | — | 3's & 7's (riff) | Queens of the Stone Age | Josh Homme | Era Vulgaris (2007) | SHIPPED 2026-06-21 as homme-3s-and-7s-riff. Maton BB1200 (his main by this era; TVL Jaguar also on album), Ampeg, Fulltone Ultimate Octave fuzz (inferred). CORRECTION: producers = Homme + Chris Goss (The Fififf Teeners), eng. Alain Johannes at Cherokee/Steakhouse/Sound City — Joe Barresi only mixed "Make It wit Chu," NOT this track. Tuning C standard per band convention (widely transcribed in E; flagged). | done |
| 110 | — | My God Is the Sun (riff) | Queens of the Stone Age | Josh Homme | ...Like Clockwork (2013) | needs-research — DEFERRED 2026-06-21. GEAR is well documented (Maton BB1200 JH/Lollar, vintage Ampeg + GreedTone JHI-100, Homme/QOTSA prod., Mark Rankin recording at Pink Duck). BLOCKER: ...Like Clockwork is NOT on the iTunes/Apple Music store in any country (US/GB/DE/CA/AU checked), so album_art_url can't be verified per our rule. Needs a verified album-art source, then ship. | needs-research |
| 111 | — | Green Machine (riff) | Kyuss | Josh Homme | Blues for the Red Sun (1992) | SHIPPED 2026-06-21 as homme-green-machine-riff. CORRECTION: guitar = 1984 Ovation Ultra GP (DiMarzio DP-104 Super 2), NOT an SG/acoustic. Amp = Marshall JCM900 4100 (NOT the later MosValve, ~1995) → Ampeg 8x10 BASS cab. Dirt is amp gain + wah, NOT a "desert fuzz" pedal (myth corrected). C standard (Homme: "B and C"). Chris Goss / Sound City / eng. Joe Barresi 1992. | done |
| 112 | — | Thumb (riff) | Kyuss | Josh Homme | Blues for the Red Sun (1992) | SHIPPED 2026-06-21 as homme-thumb-riff. Same album rig as Green Machine (Ovation Ultra GP → JCM900 4100 → Ampeg 8x10 bass cab, Chris Goss/Sound City). Differentiated by neck-pickup, darker JCM900 normal-channel voicing for the album's heaviest low end; wah textural (default-off). Dirt = amp gain, no fuzz. C standard. | done |
| 113 | — | Like a Stone (solo) | Audioslave | Tom Morello | Audioslave (2002) | SHIPPED 2026-06-20 as morello-like-a-stone-solo. CORRECTION: guitar = Fender "Soul Power" Strat (Hot Rails bridge + 2 Noiseless), NOT "Arm the Homeless" — that custom was retired in 2002 as Audioslave formed. Standard E (the Drop-D claims trace to the bass part). Marshall JCM800 2205 lead channel (cleans via rolled-back volume) → Peavey 4x12 G12K-85; WH-1 octave-up on the solo, Boss DD-3 delay, TR-2 trem on the riff. Rick Rubin / Cello Studios. | done |
| 114 | — | Cochise (riff) | Audioslave | Tom Morello | Audioslave (2002) | SHIPPED 2026-06-21 as morello-cochise-riff (pulled forward as the 5th in place of art-blocked #110). CORRECTION: guitar = Fender "Soul Power" Strat (Hot Rails bridge + 2 Noiseless, kill-switch toggle), NOT "Arm the Homeless" (that's the RATM guitar w/ EMGs). Standard E (Drop-D is a myth). JCM800 2205 lead → Peavey 4x12 G12K-85. The "helicopter" intro = kill-switch toggle stutter + fast high-feedback Boss DD delay + DigiTech Whammy. DOD FX40B is a board boost (Cochise use inferred); tremolo belongs to "Like a Stone." Rick Rubin / Cello Studios. | done |
| 115 | — | Show Me How to Live (riff) | Audioslave | Tom Morello | Audioslave (2002) | SHIPPED 2026-06-22 as morello-show-me-how-to-live-riff. CORRECTIONS: tuning is DROP D (D-A-D-G-B-E), not standard E; guitar is the 'Soul Power' Strat (Hot Rails bridge), NOT 'Arm the Homeless' (that's the RATM EMG guitar); the signature warble is in the SOLO (tremolo-picked high E through a Cry Baby wah feeding a RING MODULATOR), NOT a Whammy on the riff. Riff = JCM800 2205 lead straight into Peavey 4x12 (G12K-85). Rubin / Cello Studios. | done |
| 116 | — | Slither (riff) | Velvet Revolver | Slash | Contraband (2004) | SHIPPED 2026-06-20 as slash-slither-riff. Drop D (D-A-D-G-B-E) CONFIRMED via Slash quote (not Eb). Distortion = Frank-Levi-modded Marshall JCM800 2203 + JCM 2555SL Slash Signature (Vox AC30 cleans); 1960BV V30 cab; Tube Screamer documented out front. CAUTION baked into recipe: the Vintage Modern 2466 is Libertad-era, NOT Contraband. Josh Abraham / Ryan Williams / Andy Wallace, NRG + Pulse, SM57. | done |
| 117 | — | Fall to Pieces (solo) | Velvet Revolver | Slash | Contraband (2004) | SHIPPED 2026-06-22 as slash-fall-to-pieces-solo. CORRECTIONS: tuning is Eb STANDARD (half-step down), not standard E; rhythm guitar is a '56 Les Paul Goldtop (slashparadise, track-specific), solo guitar likely the Derrig '59 replica (inferred); SD Alnico II Pro pickups; amp is the 2555SL Silver Jubilee → 1960BV (V30); MXR 10-band for the solo boost. DROPPED the Crybaby wah (unverified for this track), Vox AC30 cleans, and modded-2203 (unconfirmed). Abraham/Wallace, NRG+Pulse. | done |
| 118 | — | Dirty Little Thing (riff) | Velvet Revolver | Slash | Contraband (2004) | SHIPPED 2026-06-23 as slash-dirty-little-thing-riff. Slash quote nails it: "I think I'm playing straight into Marshalls" — Les Paul, NO pedals, into a Frank-Levi-modded JCM800 2203 (S.I.R. #34) / JCM 2555SL Silver Jubilee, 1960AV/BV V30 cab. CORRECTION vs. Slither: standard E (not Drop D), and no Tube Screamer documented on this track. Josh Abraham / NRG + Pulse, ~168 BPM key A. Cab/mic/exact-LP inferred from his Contraband rig. | done |
| 119 | — | Woman (riff) | Wolfmother | Andrew Stockdale | Wolfmother (2005) | SHIPPED 2026-06-20 as stockdale-woman-riff. CORRECTION: recording guitar = '73 Gibson SG (Stockdale's own words), NOT a Gibson ES-355 (unverified) — Flying V is later/live. Standard E. Amp = rotating vintage palette (Marshall Plexi/Super Lead, Orange, Laney, Hiwatt), Dave Sardy switching per section, Sound City LA. Fuzz: Green Russian Big Muff (documented studio) + Foxx Tone Machine octave fuzz (his live staple, for the lead bite). New artist entry added: andrew-stockdale. | done |
| 120 | — | Joker & the Thief (riff) | Wolfmother | Andrew Stockdale | Wolfmother (2005) | SHIPPED 2026-06-22 as stockdale-joker-and-the-thief-riff. CORRECTIONS: guitar is a '73 Gibson SG (not '74); the album amps are a rotating vintage palette and Stockdale (MusicRadar) names the HIWATT feedback for THIS song specifically — NOT the JMP/Vox AC30 (those are his LIVE rig). Studio fuzz = Green Russian Big Muff, phaser on intro. Dave Sardy / Sound City. Tuning (std E) and cab/mic are educated, not session-confirmed. | done |
| 121 | — | Dimension (riff) | Wolfmother | Andrew Stockdale | Wolfmother (2005) | SHIPPED 2026-06-23 as stockdale-dimension-riff. '73 Gibson SG (Stockdale's own, confirmed) → cranked ~50W Marshall Super Lead Plexi (his "pretty sure I used a Marshall 50-watt" quote), green-Russian Big Muff as the fuzz wall. CORRECTION: dropped the Roland AF-100 Bee Baa — it's only in his general-rig gear lists, NOT documented for the 2005 Sardy sessions; the documented studio fuzz is the green-Russian Muff. Dave Sardy / Sound City + Sunset Sound, std E ~142 BPM Bm. Cab/mic/per-section amp inferred. | done |
| 122 | — | Pleasure to Burn (riff) | Rival Sons | Scott Holiday | Pressure & Time (2011) | needs-research — SKIPPED 2026-06-22. No song-level gear documented: Holiday himself says he can't recall which gear goes with which tune, and no source names the amp, fuzz, or tuning for THIS track to 2 sources. Worse, the strongest "Gnarly Fuzz all over the record" + "little Supro" quotes are actually about the NEXT album (Head Down, 2012), so even the era attribution leans on the adjacent record — the amp is a pure guess. Documented at album level only: modded Firebird VII, Dave Cobb producing, recorded at The 1974 (LA, not Nashville). Fails the quality gate; revisit only if a track-specific Holiday interview surfaces. | needs-research |
| 123 | — | Keep On Swinging (riff) | Rival Sons | Scott Holiday | Head Down (2012) | needs-research — SKIPPED 2026-06-23. Same disqualifier as #122: Holiday's only song-named quote is hedged ("I'm terrible at recalling which gear goes with which tune") AND it contradicts the backlog sketch on every point — it's a '62 Fender Jazzmaster (Lollar P-90s), a "little Supro" combo (NOT Orange 4x12 via PowerStage), and a Basic Audio Gnarly Fuzz OR Vox Tone Bender (NOT a ZVEX Fuzz Probe, which is his live pedal). Tuning/BPM undocumented. Dave Cobb / Vance Powell, Nashville, Feb 2012. Revisit only if a firm track-level source surfaces; the Firebird/Orange/Fuzz-Probe premise is wrong. | needs-research |
| 124 | — | Open My Eyes (riff) | Rival Sons | Scott Holiday | Great Western Valkyrie (2014) | needs-research — SKIPPED 2026-06-23. ZERO song-level rig documentation, and the album-level fact contradicts the sketch: for GWV Holiday used a Kauer Banshee "Excalibur" (TV Jones Filtertrons) "on pretty much the entire record" (MusicRadar Aug 2014) — NOT a Firebird VII. "Way Huge Attack Vector" appears only in his general/later pedal lists, never tied to this song or album. Amp not song-documented (2014 live = 2× Orange OR50). Dave Cobb / Low Country Sound, Nashville. Fails the quality gate. | needs-research |
| 125 | — | Highway Tune (riff) | Greta Van Fleet | Jake Kiszka | From the Fires (2017) | SHIPPED 2026-06-22 as kiszka-highway-tune-riff (built with disclosure). CORRECTIONS: the drive is a Rangemaster-style germanium TREBLE BOOSTER (Jext Telez Range Lord), not an EHX Big Muff; the amp is a cranked Marshall SUPER LEAD PLEXI-style head (the Astoria combo + JCM800 are LATER/live, deliberately excluded). 1961 Gibson SG 'The Beloved' (humbuckers), standard E. Young/Sutton at Rustbelt Studios, Royal Oak MI. Hard-verified: producers/studio/guitar/tuning/booster identity; amp head + cab + mic inferred from his documented rig. New artist: jake-kiszka. | done |
| 126 | — | Black Smoke Rising (riff) | Greta Van Fleet | Jake Kiszka | From the Fires (2017) | SHIPPED 2026-06-23 as kiszka-black-smoke-rising-riff. Same documented #1 rig as Highway Tune (1961 SG 'The Beloved' → Jext Telez Range Lord treble booster → cranked Marshall SUPER LEAD PLEXI → 4x12 → Holy Grail) but voiced heavier/darker for the slower ~100 BPM (G major). CORRECTION: NOT a JCM800 (that's his later/live amp) — period-correct is the cranked Plexi. The verse's doubled/octave texture is most likely double-tracking; included a low-blend Micro POG as an optional/inferred emulation. Sutton/Young, Rustbelt. Std E. | done |
| 127 | — | When the Curtain Falls (riff) | Greta Van Fleet | Jake Kiszka | Anthem of the Peaceful Army (2018) | SHIPPED 2026-06-23 as kiszka-when-the-curtain-falls-riff. CORRECTION: the Selmer Zodiac Twin 30 / JCM800 pairing is his 2021 TOURING rig — anachronistic for 2018. The documented 2018 rig (Premier Guitar Rig Rundown) is a Marshall ASTORIA head → 1982A 4x12, pushed by an MXR Micro Amp clean boost with twin EHX Holy Grails (studio also blended an AC30 + Marshall, U67/U87 mics). 1961 SG, standard, ~96 BPM. Rust Brothers (Sutton/Young/Boone), Blackbird + Rustbelt. Cleaner/punchier than his Plexi songs — a deliberately distinct recipe. | done |
| 128 | — | Sacred the Thread (riff) | Greta Van Fleet | Jake Kiszka | Starcatcher (2023) | SHIPPED 2026-06-23 as kiszka-sacred-the-thread-riff. VERIFIED combos-only: Kiszka explicitly abandoned Marshall stacks ("it just moves so much air") and tracked on a blonde Fender Bassman, Vox AC30, silverface Princeton and Magnatone Twilighter, captured by a multi-distance mic blend (close/2ft/5ft/room). Reverb = the RCA Studio A room itself, NOT a pedal. Dave Cobb / RCA Studio A. 1961 SG, standard. Built on the AC30 as lead voice; Range Lord treble booster kept low + flagged inferred (no session pedalboard documented). BPM undocumented. | done |
| 129 | — | Electric Worry (riff) | Clutch | Tim Sult | From Beale Street to Oblivion (2007) | SHIPPED 2026-06-22 as sult-electric-worry-riff (built with disclosure). Gibson SG → cranked Marshall JMP (Super Lead) → 1960 cab (V30), mid-forward, open-string riff, NO fuzz. CORRECTION: the EHX Micro POG is a studio staple of his on OTHER tracks but is NOT documented on 'Electric Worry' — deliberately left out. Real McCoy wah as a textural accent (default-off). Hard-verified: standard E (Sult himself, Guitar World video), Joe Barresi at Sound City + Bay 7, song is a Muddy Waters 'Trouble No More' partial cover. Specific SG / amp settings / mic inferred. New artist: tim-sult. | done |
| 130 | — | Earth Rocker (riff) | Clutch | Tim Sult | Earth Rocker (2013) | SHIPPED as sult-earth-rocker-riff (2026-06-24). CORRECTION: the guitar was a Gibson Les Paul Junior (P-90) -- Sult told Guitar World it was the ONLY electric on the whole album, not an SG. Amps Marshall JCM900 (primary) + JTM45 (blend per producer Machine); Orange PPC212 2x12 (V30). Prod. Machine @ The Machine Shop, Belleville NJ. | done |
| 131 | — | A Quick Death in Texas (riff) | Clutch | Tim Sult | Psychic Warfare (2015) | needs-research -- SKIPPED 2026-06-24. The Psychic Warfare album rig IS documented (Marshall JCM800 + Fender Bassman + Orange OR100; occasional Big Muff / Creepy Fingers fuzz on 3-4 tracks), but the per-song guitar and amp for this funky, fingerpicked ZZ-Top-worship track are NOT isolated anywhere -- sources only say Sult used "a particular guitar for fingerpicking." Don't guess SG vs PRS vs the clean-Bassman setting. Needs a song-specific source. | needs-research |
| 132 | — | Second Chance (lead) | Shinedown | Zach Myers | The Sound of Madness (2008) | SHIPPED as myers-second-chance-lead (2026-06-24). CORRECTION: the "Second Chance" guitar is a PRS Santana converted to semi-hollow (Myers names it specifically for this song), not the SC-250. Diezel Herbert (his main Shinedown head ~a decade); clean-verse / singing-lead contrast via a transparent boost on/off. | done |
| 133 | — | Cut the Cord (riff) | Shinedown | Zach Myers | Threat to Survival (2015) | SHIPPED as myers-cut-the-cord-riff (2026-06-24). PRS SE custom in D standard (whole step down), .011-.052; Axe-Fx II patches off a Diezel Herbert + Fryette into a Diamond 4x12 (Crown power amp live). Gated, percussive high-gain chug. | done |
| 134 | — | I Miss the Misery (riff) | Halestorm | Joe Hottinger | The Strange Case Of... (2012) | SHIPPED as hottinger-i-miss-the-misery-riff (2026-06-24). 2003 Gibson SG Standard → cranked Marshall Super Lead plexis (red '71 / purple '73) → Bogner 4x12 (Beyma Liberty); Tru-Fi Octavia fuzz on the lead. Prod. Howard Benson. | done |
| 135 | — | Love Bites (So Do I) (solo) | Halestorm | Joe Hottinger | The Strange Case Of... (2012) | SHIPPED as hottinger-love-bites-solo (2026-06-24). Same rig as #134 (SG → cranked vintage Super Lead plexi → Bogner/Beyma 4x12); solo differentiated by the Bogner La Grange lead boost + Strymon TimeLine delay. (The SV20H in the old sketch is the modern reissue of these vintage Super Leads.) Grammy winner. | done |
| 136 | — | Open Casket (riff) | The Sword | J.D. Cronise | Age of Winters (2006) | SHIPPED as cronise-open-casket-riff (2026-06-25). CORRECTION: the Bogner Ecstasy Red is his LATER touring board and is anachronistic for 2006 (pedal ~2012). Per Kyle Shutt (Guitar World 2020) the Age of Winters guitars ran a Maxon DS-830 Distortion Master into a borrowed Laney AOR 100; an SG Faded also appeared. Cronise's defining/live voice is the 1979 Explorer E2 (DiMarzio Super Distortion) → cranked Orange OR100 → Orange 4x12 (V30). C standard, 2 steps down. Self-produced, Folkvang/Austin. New artist: jd-cronise. | done |
| 137 | — | Freya (riff) | The Sword | J.D. Cronise / Kyle Shutt | Age of Winters (2006) | SHIPPED as cronise-freya-riff (2026-06-25). CORRECTION: "Big Crunch One Knob" is Kyle Shutt's later touring AMP, not a pedal — dropped. Same Age of Winters chain as #136: Maxon DS-830 → borrowed Laney AOR (Shutt), with Cronise's Orange OR100 / 1979 Explorer as the live/defining voice. Double-tracked riff; song blew up via Guitar Hero II. C standard, 2 steps down. | done |
| 138 | — | Maiden, Mother & Crone (riff) | The Sword | J.D. Cronise / Kyle Shutt | Gods of the Earth (2008) | SHIPPED as cronise-maiden-mother-crone-riff (2026-06-25). By the second album the cranked Orange OR100 is the locked-in voice (Cronise = Orange since 1998); gain is all amp. The MXR Phase 90 (documented in his 2014 + 2021 PG rig rundowns) is the riff's swirling signature sweep. Carbon Copy delay left out to keep the riff dry/forward. ~105 BPM, key C, 2 steps down. Self-produced @ Folkvang/Premium, Austin, 2007. | done |
| 139 | — | Hung Out to Dry (riff) | Red Fang | Bryan Giles / David Sullivan | Red Fang (2009) | needs-research — SKIPPED 2026-06-25. WRONG BAND: "Hung Out to Dry" is a FU MANCHU song (2006 EP), NOT a Red Fang track and NOT on Red Fang's 2009 debut (10-track listing has no such song). The sketch is also broken on gear: Friedman BE-OD is anachronistic (pedal ~2015), the Electra Omega is David Sullivan's (Giles plays a 5-string Fender Mustang), and the Nik Huber Krautster is a later-era (2016+) guitar. RE-SCOPE to a real debut track (e.g. Prehistoric Dog / Reverse Thunder) before shipping — the 2009 rig is mostly inference anyway (gear journalism is 2016+; dirt = cranked Sunn Beta Lead, no pedal). | needs-research |
| 140 | — | Wires (riff) | Red Fang | Bryan Giles / David Sullivan | Murder the Mountains (2011) | SHIPPED as giles-wires-riff (2026-06-25). The beer-armor single. Production HARD-VERIFIED: produced by Chris Funk (The Decemberists) + Red Fang, recorded at Type Foundry (Portland), mixed by Vance Powell @ Blackbird (Nashville). Built on Red Fang's signature cranked Sunn Beta Lead (solid-state, all-amp dirt — no verified pedal); drop C. Electra Omega = Sullivan, Giles = 5-string Mustang. CAUTION baked in: nearly all RF gear journalism is 2016+, so the per-song chain is informed inference. New artist: bryan-giles. | done |
| 141 | — | Take My Bones Away (riff) | Baroness | John Baizley / Peter Adams | Yellow & Green (2012) | SHIPPED as baizley-take-my-bones-away-riff (2026-06-25). Lead single / first mainstream-rock chart hit. Produced by John Congleton (2nd album with him). CORRECTION: the Fender Deluxe Reverb is a LATER-era (2015+) Baroness amp — anachronistic; the 2012 platform is Bad Cat (Baizley) + Matamp "Green" (Adams) run CLEAN with pedal-driven dirt (Pro Co RAT ✓ + modded Big Muff + Crowther Hot Cake). Deliberate Gibson→Fender single-coil switch (Tele/Jazzmaster). Tuning UNCERTAIN — B-minor tonality; crowd tabs read drop B but unverified. New artist: john-baizley. | done |
| 142 | — | Shock Me (riff) | Baroness | John Baizley / Pete Adams | Purple (2015) | needs-research — SKIPPED 2026-06-26. Purple-session guitar/amp/pedal gear is undocumented — only career/touring rig exists (the Bad Cat/Phase 90/RAT sketch is touring gear; the Fender-combos description belongs to the LATER Gold & Grey). Lineup correction: Baizley + Pete Adams (Gina Gleason joined 2017, AFTER Purple). Verified only: producer Dave Fridmann, Tarbox Road Studios, key Gm ~125 BPM. Needs a session-specific source. | needs-research |
| 143 | — | Mr. Highway's Thinking About the End (riff) | All Them Witches | Ben McLeod | Lightning at the Door (2013) | needs-research — SKIPPED 2026-06-26. WRONG SONG: 'Mr. Highway's Thinking About the End' is an A DAY TO REMEMBER track (Homesick, 2009), NOT an All Them Witches song and not on Lightning at the Door. Backlog data error — re-scope to a real ATW track before queueing. | needs-research |
| 144 | — | When God Comes Back (riff) | All Them Witches | Ben McLeod | Lightning at the Door (2013) | needs-research — SKIPPED 2026-06-26. BACKLOG ALBUM WRONG: 'When God Comes Back' is on Lightning at the Door (2013), NOT Dying Surfer Meets His Maker (2015). A dedicated Premier Guitar Riff Rundown exists but documents the riff, not the original 2013 rig; 2013-session gear is undocumented (all ATW rundowns are 2017+) and the tuning needs video confirmation. The sketch (Hiwatt/Orange, Big Muff/TimeLine) is wrong. Revisit if a 2013-session source surfaces. | needs-research |
| 145 | — | Hisingen Blues (riff) | Graveyard | Joakim Nilsson | Hisingen Blues (2011) | SHIPPED as nilsson-hisingen-blues-riff (2026-06-26). CORRECTIONS: recording guitar = Hagström Viking (his older Hagström was stolen), NOT a P-90 Gibson (that's his later ES-330/SG); amp = Laney GH100TI with preamp tubes swapped for LESS gain (his main Laney broke mid-session), NOT a Marshall Bluesbreaker; dirt = ProCo RAT only ('mostly we just play with the amps') — NO Maestro FZ-1/Big Muff. 100% analog to tape, Don Alsterberg / Don Pierre Studios, Gothenburg. Std E (tabbed). New artist: joakim-nilsson. | done |
| 146 | — | The Siren (riff) | Graveyard | Joakim Nilsson / Jonatan Ramm | Hisingen Blues (2011) | needs-research — SKIPPED 2026-06-26. BACKLOG ALBUM WRONG: 'The Siren' is on Hisingen Blues (2011), NOT the 2008 self-titled debut. Gear is career-general only, never track-specific; also a same-album duplicate of #145 (shipped this run) — hold to avoid two same-album Graveyard recipes. Drop the unverified Tube Screamer (documented boost is an MXR Micro Amp). Re-file and revisit. | needs-research |
| 147 | — | Lydia (riff) | Highly Suspect | Johnny Stevens | Mister Asylum (2015) | needs-research — DEFERRED 2026-06-26. GEAR is buildable: hard-verified 'Battlefat' yellow MIM Strat, band's Supro Thunderbolt + Fender Hot Rod Deluxe dual-amp (label as signature setup, not session-isolated), Boss BD-2; producer Joel Hamilton / Studio G Brooklyn; F# minor ~128 BPM. (Keeley D&M Drive in the sketch is anachronistic — 2017.) BLOCKER: Mister Asylum is NOT on iTunes in any storefront (US/GB/DE/CA/AU/FR/NL checked), so album_art_url can't be verified per our rule. Needs a verified album-art source, then ship. | needs-research |
| 148 | — | My Name Is Human (riff) | Highly Suspect | Johnny Stevens | The Boy Who Died Wolf (2016) | needs-research — SKIPPED 2026-06-26. All documented gear is the 2019 LIVE rig (Premier Guitar rundown); the 2016 studio guitar is unknown (the Venice Guitars customs didn't exist yet). Verified only: producer Joel Hamilton, 140 BPM / D minor. No session signal chain to build from. Revisit if studio gear surfaces. | needs-research |
| 149 | — | The Wolf Is Loose (riff) | Mastodon | Brent Hinds / Bill Kelliher | Blood Mountain (2006) | SHIPPED as kelliher-wolf-is-loose-riff (2026-06-26). CORRECTION: the Diezel VH4 is anachronistic (Hinds' ~2011-2014 rig) — REMOVED. Documented Blood Mountain amps are a Laney VH100R (hard-verified) + 2-ch Marshall JCM800, boosted by a Chandler Tube Driver; Kelliher Silverburst LP Custom (Seymour Duncan SH-6), Hinds Silverburst Flying V; D standard (D-G-C-F-A-D). Matt Bayles / Robert Lang + Studio Litho, Seattle. ~173 BPM. | done |
| 150 | — | Colony of Birchmen (riff) | Mastodon | Brent Hinds / Bill Kelliher | Blood Mountain (2006) | Hinds V / Kelliher LP → Marshall JMP / Diezel VH4 into Orange 4x12 | done |
| 151 | — | Oblivion (riff) | Mastodon | Brent Hinds / Bill Kelliher | Crack the Skye (2009) | SHIPPED as kelliher-oblivion-riff (2026-06-26). CORRECTION: NO Diezel in 2009 (that's the later touring rig). Per the 2009 Premier Guitar interview the amps are vintage Marshall JCM800/JMP + Fender Twin Reverb (cleans); Kelliher's 1960B 4x12 with 20W Greenbacks; SH-6 Silverburst LP Custom, Hinds Silverburst V. Brendan O'Brien / Southern Tracks, Atlanta, tracked live. Tuning standard-to-drop-D (exact 'Oblivion' tuning not primary-confirmed). | done |
| 152 | — | My Own Prison (riff) | Creed | Mark Tremonti | My Own Prison (1997) | SHIPPED as tremonti-my-own-prison-riff (2026-06-26). CORRECTION: guitar = 1986 red Gibson Les Paul + stock Kahler (the 'My Own Prison' guitar, stolen '97 / recovered 2024), NOT a PRS (came 2001+). Drop D, ~140 BPM. Amp = Mesa Dual Rectifier (heavy) + Fender Twin (clean) — community-attributed, NOT session-confirmed (Tremonti: 'three different rigs,' never named). John Kurzweg, remixed by Ron Saint-Germain. New artist: mark-tremonti. | done |
| 153 | — | Higher (riff) | Creed | Mark Tremonti | Human Clay (1999) | SHIPPED as tremonti-higher-riff (2026-06-26). CORRECTIONS: tracked with Gibson Les Pauls (1986 red + goldtop), NOT PRS; amp = Tremonti's hedged recollection of a Hughes & Kettner Attax 100 (Rectifier use uncertain), NOT a confirmed Mesa; no TS808 documented. Cleans/modulation from a TC Electronic rack. Drop D droning open low D, ~156 BPM, D major. John Kurzweg, Tallahassee / SSL 9000 mix. | done |
| 154 | — | What If (riff) | Creed | Mark Tremonti | Human Clay (1999) | PRS → Mesa/Boogie Dual Rectifier, drop tuning, TS808 | done |
| 155 | — | Open Your Eyes (riff) | Alter Bridge | Mark Tremonti | One Day Remains (2004) | needs-research — SKIPPED 2026-06-26. The 2004 studio amp chain is poorly documented; the widely-cited Triple Rec / Cornford / Bogner Shiva rig is actually Tremonti's 2012 SOLO album All I Was (cross-contaminated by AI summarizers). Producer correction: Ben Grosse (NOT Baskette — he started with Blackbird 2007). Verified: PRS single-cut platform, D major ~162 BPM. Needs a 2004-session source. | needs-research |
| 156 | — | Metalingus (riff) | Alter Bridge | Mark Tremonti | One Day Remains (2004) | PRS Tremonti → Mesa Triple Rectifier / Bogner Überschall dual-amp, drop tuning | done |
| 157 | — | Blackbird (solo) | Alter Bridge | Mark Tremonti / Myles Kennedy | Blackbird (2007) | PRS Tremonti → Mesa Triple Rec + Bogner, TS808 + Mark Tremonti phaser | done |
| 158 | — | All My Life (riff) | Foo Fighters | Dave Grohl / Chris Shiflett | One by One (2002) | Trini Lopez Standard → Mesa Dual Rectifier / Vox AC30, drop-D drive | done |
| 159 | — | Times Like These (riff) | Foo Fighters | Dave Grohl / Chris Shiflett | One by One (2002) | SHIPPED as grohl-times-like-these-riff (2026-07-07). Released take VERIFIED: re-recorded May 2002 at Studio 606 (Alexandria basement) with Raskulinecz; Grohl rhythm (Trini Lopez), Shiflett lead. The riff sits in Grohl's documented AC30 clean/edge lane with Dual Recto crunch layered for full-band sections — Helix core is Essex A30 with a default-off Scream 808 chorus push. Intro alternates 8/4 and 7/4, D Mixolydian, 145 BPM, standard tuning. | done |
| 160 | — | The Sky Is a Neighborhood (riff) | Foo Fighters | Dave Grohl / Chris Shiflett / Pat Smear | Concrete and Gold (2017) | needs-research — SKIPPED 2026-07-22. The whole point of Concrete and Gold was that Greg Kurstin told the band to bring unfamiliar gear: 20+ amps rotated through EastWest, and NO reputable source pins a specific amp or guitar to THIS track. The only per-song-confirmed piece is a JHS Muffuletta fuzz (Shiflett). The sketch (Trini Lopez/ES-335 → Friedman BE-100 + Vox AC30 + Strymon TimeLine) is Grohl's live/touring rig, not the 2017 session — the documented "main" new amp was a Vox AC15 HW and the album's time-based fx were an EastWest echo chamber + Roland RE-201, not a Strymon. Fails the quality gate; revisit only if a per-song rig source surfaces. | needs-research |
| 161 | — | Devour (riff) | Shinedown | Zach Myers | The Sound of Madness (2008) | needs-research — SKIPPED 2026-07-22. Per the album credits most guitars were tracked by session players (Dave Bassett contributing most rhythm, Tim Pierce additional rhythm, Nick Perri lead) — no source ties a player or rig to THIS song. The sketch is Zach Myers's later touring rig and is anachronistic: the SE Zach Myers signature (2011) and his Axe-Fx (2013) didn't exist in 2008; any Diezel Myers used on the record was a VH4, not the Herbert. Only production (Rob Cavallo / CLA mix / Sterling master) is documented. Fails the quality gate; revisit only if session-specific gear surfaces. | needs-research |
| 162 | — | Monkey Wrench (riff) | Foo Fighters | Dave Grohl / Pat Smear | The Colour and the Shape (1997) | Gibson Trini Lopez Standard → Mesa/Boogie Dual Rectifier + Vox AC30 | done |
| 163 | — | - Fu Manchu: Scott Hill uses a Univox Super-Fuzz into a Marshall JCM800, Bob Balch a Marshall Super Bass/DSL100H with Creepy Fingers fuzz — documented, but I didn't have a clean song-to-album gear pin, so I left them out rather than guess. Easy add if you want: "Hung Up in Heaven | Fu Manchu | Scott Hill / Bob Balch | California Crossing (2001) | (research note row, not a recipe -- malformed by a prior run. Reclassified 2026-08-26 to stop it sitting at the top of the queue, same convention as #105/#106. Content preserved: Fu Manchu -- Scott Hill uses a Univox Super-Fuzz into a Marshall JCM800, Bob Balch a Marshall Super Bass/DSL100H with Creepy Fingers fuzz. Suggested real row if promoted: "Hung Up in Heaven | Fu Manchu | Scott Hill / Bob Balch | California Crossing (2001) | Ampeg Dan Armstrong -> Marshall JCM800, Univox Super-Fuzz.") | reference |
| 164 | — | Mr. Scary (instrumental) | Dokken | George Lynch | Back for the Attack (1987) | Lynch's ESP Kamikaze → modded Marshall, no-name 'Mr Scary' amp | done |
| 165 | — | Power-Up (verse) | Judas Priest | Glenn Tipton / K.K. Downing | Stained Class (1978) | SKIPPED 2026-07-29 — the song does not exist. Stained Class has no track called "Power-Up" (tracklist: Exciter / White Heat, Red Hot / Better by You, Better Than Me / Stained Class / Invader / Saints in Hell / Savage / Beyond the Realms of Death / Heroes End). The gear sketch (Tipton SG / Downing Flying V → non-master-volume Marshall stacks, Cornish board) is fine and reusable — re-queue against a REAL Stained Class track (Invader, Saints in Hell and Savage are all unbuilt; Exciter and Beyond the Realms of Death already shipped). | needs-research |
| 166 | — | Beyond the Realms of Death (clean intro/solo) | Judas Priest | Glenn Tipton | Stained Class (1978) | Gibson SG → Marshall Super Lead, clean-to-lead dynamics, Cry Baby | done |
| 167 | — | Victim of Changes (main riff) | Judas Priest | K.K. Downing / Glenn Tipton | Sad Wings of Destiny (1976) | SHIPPED as downing-victim-of-changes-riff (2026-07-22). Downing red Flying V + Tipton SG Special (PAF humbuckers) → cranked NON-master Marshall Super Lead 50/100W (EL34 power-tube dirt) with a Dallas Rangemaster treble booster on the front; MXR Phase 100 sparingly. Standard E, E minor, ~148 BPM (74 half-time doom intro/outro). STUDIO CORRECTION: Rockfield (Wales) + Morgan (London), NOT Island. Amp model/serial, mics, reverb are era-accurate reconstruction (undocumented). | done |
| 168 | — | Exciter (intro) | Judas Priest | Glenn Tipton | Stained Class (1978) | SHIPPED as tipton-exciter-riff (2026-07-22). Tipton Gibson SG + Downing Flying V → cranked NON-master Marshall Super Lead 50/100W with a Dallas/Arbiter Rangemaster treble booster (confirmed). Standard E, A minor, tracked ~130 BPM felt in double-time (~260) — early speed-metal blueprint; fast double-picked attack is the angle. STUDIO CORRECTION: Chipping Norton (Oxfordshire) tracking, mixed at Trident, prod. Dennis MacKay — NOT Utopia (that was only the Spooky Tooth cover). NOT the anachronistic JCM800. String gauge/mics undocumented. | done |
| 169 | — | Hell Bent for Leather (riff) | Judas Priest | K.K. Downing | Killing Machine/Hell Bent for Leather (1978) | Gibson Flying V → Marshall Super Lead, Cry Baby wah, Echoplex EP3 | done |
| 170 | — | Wrathchild (riff) | Iron Maiden | Steve Harris-era twin guitars (Murray) | Killers (1981) | Dave Murray '57/'63 Strat (DiMarzio Super Distortion) → 50W Marshall Super Lead, MXR Distortion+ | done |
| 171 | — | Phantom of the Opera (gallop) | Iron Maiden | Dave Murray | Iron Maiden (1980) | SHIPPED as murray-phantom-of-the-opera-riff (2026-07-22). Murray black "Kossoff" Strat (1963 body / 1957 neck), DiMarzio Super Distortion bridge + PAF neck → cranked NON-master 50W Marshall Super Lead; Cry Baby + Phase 90 as textures. CORRECTIONS: the "'57 Strat" and "black Strat" are the SAME guitar; MXR Distortion+ is best-documented from Number of the Beast (1982), so it's OFF here — the debut's dirt is the Super Distortion pickup into the Plexi. Only Maiden album with Dennis Stratton (LP, harmony); Adrian Smith not yet in the band. Raw/dry Kingsway production (Wil Malone disengaged, band self-produced). Std E, E minor, ~109 BPM. | done |
| 172 | — | 22 Acacia Avenue (twin lead) | Iron Maiden | Adrian Smith / Dave Murray | The Number of the Beast (1982) | SHIPPED as murray-22-acacia-avenue-riff (2026-07-22). Murray "Kossoff" Strat (Super Distortion bridge) plays solo 1; Smith Ibanez Destroyer DT-300 plays solo 2 — in 1982 with STOCK Ibanez humbuckers (its DiMarzio Super Distortions were a LATER mod, not '82). Both → cranked 50W Marshall Super Lead. Murray's chain = Cry Baby + MXR Distortion+ (enters ON at NOTB — the element that tightens the Plexi vs the raw debut) + Phase 90. Battery Studios, Martin Birch — tight, dry, hard-panned double-tracking. Std E, ~112-113 BPM. Cabs/mics/reverb are Birch-style reconstruction. | done |
| 173 | — | The Evil That Men Do (solo) | Iron Maiden | Adrian Smith / Dave Murray | Seventh Son of a Seventh Son (1988) | SHIPPED as smith-evil-that-men-do-solo. Smith plays this solo (Murray takes Prowler '88). Rig confirmed: Jackson custom superstrat w/ DiMarzio Super Distortion → Gallien-Krueger 250ML solid-state combo, overdrive channel + onboard echo. Recorded Feb–Mar 1988 at Musicland Studios, Munich; Martin Birch producing/engineering. "Strats" in the old sketch is wrong for Smith — he was on the Jackson by then. | done |
| 174 | — | Wasted Years (riff) | Iron Maiden | Adrian Smith | Somewhere in Time (1986) | SHIPPED as smith-wasted-years-riff (2026-07-22, new artist adrian-smith). Pulled forward ahead of #173 for tonal variety in an otherwise cranked-Marshall batch. Smith single-humbucker Charvel/Jackson San Dimas (DiMarzio Super Distortion bridge, Floyd Rose) → Gallien-Krueger 250-series SOLID-STATE combo — the one era Maiden set aside the Marshalls; bright/compressed/glassy. Boss CH-1 chorus = the chiming intro; GK onboard OD channel for the heavier sections. CONFIRMED: NO guitar synth on the track (a Roland synth only sparked the writing). Wisseloord (guitars)/Compass Point/Electric Lady mix, Martin Birch. Std E, E minor, ~154 BPM. GK model suffix (250ML vs 250RL) debated — same lineage. | done |
| 175 | — | Tears of the Dragon (intro) | Iron Maiden (Bruce Dickinson solo) | Roy Z (NOT Adrian Smith) | Balls to Picasso (1994) | SKIPPED 2026-07-29 — ATTRIBUTION WAS WRONG. Balls to Picasso is the Roy Z / Tribe of Gypsies album; Adrian Smith was not involved (he joins Dickinson on Accident of Birth, 1997, and The Chemical Wedding, 1998). Recorded at Metropolis/Townhouse 3/Westside, London; produced by "Shay Baby." Roy Z's specific 1994 guitar/amp/pedals for this track are not documented in any primary source. Needs a Roy Z rig interview covering the Balls to Picasso sessions. | needs-research |
| 176 | — | Sea of Madness | Iron Maiden | Dave Murray / Adrian Smith | Somewhere in Time (1986) | SHIPPED as smith-sea-of-madness-riff. Written by Adrian Smith. Jackson custom superstrat / Charvel San Dimas w/ DiMarzio Super Distortion → Gallien-Krueger 250ML (overdrive + onboard chorus/echo), Boss CE-3 chorus. Rhythm section cut at Compass Point (Nassau), guitars at Wisseloord (Netherlands); Martin Birch producing. Sibling of #174 smith-wasted-years-riff (same rig, driven instead of clean). | done |
| 177 | — | Sign of the Cross (intro) | Iron Maiden | Janick Gers / Dave Murray | The X Factor (1995) | SKIPPED 2026-07-29 — no per-session rig documentation exists for The X Factor. Recorded 1994–95 at Barnyard Studios, Essex; produced by Steve Harris, engineered by Nigel Green — but no source names the amps, guitars or pedals Gers and Murray used on these sessions. The generic "Strat → Marshall" sketch is an assumption, not a documented rig. Needs an X Factor-era rig rundown or interview. | needs-research |
| 178 | — | Stargazer (main riff/solo) | Rainbow | Ritchie Blackmore | Rising (1976) | SHIPPED as blackmore-stargazer-solo. CORRECTION: there is NO Hornby-Skewes on this record — Blackmore replaced it with the AIWA TP-1011 tape deck in November 1973 and kept the AIWA until 1992. Confirmed rig: 1974 Olympic-white Strat, scalloped ROSEWOOD board, overwound staggered singles (~6.6k), Schaller tuners → AIWA TP-1011 (preamp boost + third-head echo) → modified 200W Marshall Major. Recorded Feb 1976, Musicland Studios Munich, Martin Birch; 28-piece Munich Philharmonic on the finale. Two chords: Am and G. | done |
| 179 | — | Kill the King (riff) | Rainbow | Ritchie Blackmore | Long Live Rock 'n' Roll (1978) | SHIPPED as blackmore-kill-the-king-riff. 1974 SUNBURST Strat (scalloped rosewood, fat neck profile, overwound staggered singles ~6.6k) — Blackmore's favourite of this period → AIWA TP-1011 boost/echo → Marshall Major with tech-modified preamp; Schulte "Compact Phasing A" 8-stage phaser sat on the AIWA in this era (track use undocumented, shipped default-OFF). Recorded 1977 at Le Château d'Hérouville (Strawberry Studios), France; Martin Birch. | done |
| 180 | — | Gates of Babylon (solo) | Rainbow | Ritchie Blackmore | Long Live Rock 'n' Roll (1978) | Fender Strat → Marshall Major, AIWA tape echo, Middle-Eastern phrasing. (Note 2026-07-29: DEFERRED one run for tonal variety — #178 and #179 both shipped this run and #180 is the same album and the same rig as #179, so writing it in the same batch would have produced near-identical block notes. Gear is documented and ready; promote it next run. Use the #179 entry's corrected rig details.) | done |
| 181 | — | Stand Up and Shout (riff) | Dio | Vivian Campbell | Holy Diver (1983) | SHIPPED as campbell-stand-up-and-shout-riff. Les Paul Deluxe refinished matte black w/ DiMarzio X2N → Boss SD-1 (or GE-7) as a level boost → stock rented Marshall JCM800 2203, cranked. Sound City Studios, Van Nuys, early 1983; produced by Ronnie James Dio. Rig is documented at ALBUM level, not per track — sibling of campbell-holy-diver-les-paul-marshall, set drier/tighter for the opener's rhythm attack. | done |
| 182 | — | Don't Talk to Strangers (clean intro/solo) | Dio | Vivian Campbell | Holy Diver (1983) | Les Paul Deluxe (X2N) → JCM800, Boss OD for solo mid-boost, clean neck pickup intro | done |
| 183 | — | We Rock (riff) | Dio | Vivian Campbell | The Last in Line (1984) | Les Paul / Charvel → Marshall JCM800 + 4x12s, Boss overdrive (Note 2026-08-05: DEFERRED one run for tonal variety — #182 ships the same artist and the same rig from this cluster, so writing these in one batch would produce near-identical block notes. Gear sketch is unchanged and ready; promote on a later run.) | done |
| 184 | — | The Last in Line (solo) | Dio | Vivian Campbell | The Last in Line (1984) | GEAR SKETCH CORRECTED 2026-08-19 (was "Charvel super-strat (Floyd Rose)"): the Charvels are the LAST IN LINE TOUR guitars, not the studio ones. The 1984 studio guitar is the same 1977 Les Paul Deluxe as the rest of the Dio era — Belfast-bought, sanded/repainted matte black, jumbo frets, brass nut, DiMarzio X2N bridge. Rig is "a Les Paul through an overdrive pedal into a Marshall" (JCM800 2203) with a Boss SD-1 always-on as a level box; the solo-only addition is an Ibanez Tube Screamer ("a Tube Screamer on a couple of solos"). Caribou Ranch, spring 1984, RJD producing. TRAP: his ENGL Blackmore comments refer to re-recording with the band Last In Line decades later, not 1984. Original sketch: Charvel super-strat (Floyd Rose) → JCM800, Boss OD boost (Note 2026-08-05: DEFERRED one run for tonal variety — #182 ships the same artist and the same rig from this cluster, so writing these in one batch would produce near-identical block notes. Gear sketch is unchanged and ready; promote on a later run.) | done |
| 185 | — | Neon Knights (riff) | Black Sabbath | Tony Iommi | Heaven and Hell (1980) | Gibson SG (Iommi) → Laney Klipp / Marshall, Tycobrahe/Dallas Rangemaster-style treble boost | done |
| 186 | — | Children of the Sea (solo) | Black Sabbath | Tony Iommi | Heaven and Hell (1980) | GEAR SKETCH CORRECTED 2026-08-05 (was "Laney stack, treble booster"): Heaven and Hell was NOT the Laney/treble-booster rig. Iommi tracked it on 'Monkey' (left-handed cherry SG, John Birch neck pickup, Birch-rehoused Gibson P-90 in the bridge) plus 'Old Boy' (John Diggins, 1975) for overdubs, into a Marshall 1959 Super Lead rebuilt by John 'Dawk' Stillwell with an extra gain stage and master volume — Iommi: "He'd done away with the treble booster I had forever." Only effects on the album: chorus, delay, wah. Recorded Jan 1980, Studio Ferber, Paris; Martin Birch producing. Use these details, not the old sketch (Note 2026-08-05: DEFERRED one run for tonal variety — #185 ships the same artist and the same rig from this cluster, so writing these in one batch would produce near-identical block notes. Gear sketch is unchanged and ready; promote on a later run.) | done |
| 187 | — | The Mob Rules (riff) | Black Sabbath | Tony Iommi | Mob Rules (1981) | GEAR SKETCH CORRECTED 2026-08-19 (was "Gibson SG Special → Laney Klipp, treble boost"): by 1981 the Laney/treble-booster rig was long gone. Iommi ran the Dawk Stillwell-modified Marshall 1959 Super Lead (extra gain stage + master volume) he had used since 1979, and his documented main guitar through Mob Rules is the BLACK 24-fret John Birch SG Custom (c.1975, Birch Magnum pickups, stop tailpiece, Grovers) — not 'Monkey'. Jaydee 'Old Boy' for overdubs. .008-.032 strings. Recorded Record Plant LA, Martin Birch producing; the title track was ALSO cut separately at Tittenhurst Park for the Heavy Metal soundtrack — a different recording. Original sketch: Gibson SG Special → Laney Klipp, treble boost, light-gauge strings (Note 2026-08-05: DEFERRED one run for tonal variety — #185 ships the same artist and the same rig from this cluster, so writing these in one batch would produce near-identical block notes. Gear sketch is unchanged and ready; promote on a later run.) | done |
| 188 | — | Mr. Crowley (solo) | Ozzy Osbourne | Randy Rhoads | Blizzard of Ozz (1980) | Cream 1974 Gibson Les Paul Custom → white Marshall 1959 stacks, MXR Distortion+, MXR 10-band EQ, MXR stereo chorus | done |
| 189 | — | Diary of a Madman (clean/heavy) | Ozzy Osbourne | Randy Rhoads | Diary of a Madman (1981) | Karl Sandoval polka-dot Flying V & Les Paul Custom → white Marshall stacks, MXR Distortion+, 10-band EQ, MXR analog delay (Note 2026-08-05: DEFERRED one run for tonal variety — #188 ships the same artist and the same rig from this cluster, so writing these in one batch would produce near-identical block notes. Gear sketch is unchanged and ready; promote on a later run.) | done |
| 190 | — | Flying High Again (solo) | Ozzy Osbourne | Randy Rhoads | Diary of a Madman (1981) | GEAR SKETCH CORRECTED 2026-08-19: producer Max Norman says "Randy used a polka-dot Charvel on pretty much all the guitar tracks" — i.e. the 1979 KARL SANDOVAL polka-dot Flying V (mahogany body, Danelectro-derived maple neck w/ rosewood board + bow-tie inlays, DiMarzio PAF neck / DiMarzio Super Distortion bridge, harpoon headstock), NOT the Jackson Concorde or the Les Paul Custom. Album is tuned a HALF-STEP DOWN (Eb). Marshall 1959 Super Lead + MXR Distortion+ + MXR 10-band EQ (before the amp, as a 2nd boost stage). NO Variac claim for Diary — that is documented for the Blizzard sessions only. Ridge Farm, Rusper, early 1981, Max Norman producing+engineering. Original sketch: Jackson Concorde/Les Paul Custom → Marshall Super Lead, MXR Distortion+ and chorus (Note 2026-08-05: DEFERRED one run for tonal variety — #188 ships the same artist and the same rig from this cluster, so writing these in one batch would produce near-identical block notes. Gear sketch is unchanged and ready; promote on a later run.) | done |
| 191 | — | Bark at the Moon (riff) | Ozzy Osbourne | Jake E. Lee | Bark at the Moon (1983) | Charvel super-strat → Marshall, MXR Distortion+, fast legato leads | done |
| 192 | — | Killer of Giants (clean/solo) | Ozzy Osbourne | Jake E. Lee | The Ultimate Sin (1986) | Charvel → Marshall stack, clean arpeggio into gain, chorus/delay | done |
| 193 | — | Miracle Man (riff) | Ozzy Osbourne | Zakk Wylde | No Rest for the Wicked (1988) | Bullseye Gibson Les Paul Custom → Marshall JCM800, MXR Rotovibe, pinch-harmonic squeals | done |
| 194 | — | Fast as a Shark (riff) | Accept | Wolf Hoffmann | Restless and Wild (1982) | GEAR SKETCH CORRECTED 2026-08-19: the Strat is right (Hoffmann: "On Restless And Wild, Balls To The Wall, everything was recorded on a Strat" — HSS, humbucker bridge; he has NEVER recorded with a Flying V). The boost is NOT an MXR Distortion+ — it is an original Dallas Rangemaster germanium treble booster, which he documents as being in the studio chain on every 80s/90s Accept album. Amp: vintage Marshall Super Lead 100 (also a 1980 50W JMP MkII). Dierks Studios Cologne, Feb-Mar + June 1982, Michael Wagener engineering/mixing. Original sketch: Fender Stratocaster (studio) → Marshall stack, MXR Distortion+, bright single-coil attack | done |
| 195 | — | Restless and Wild (solo) | Accept | Wolf Hoffmann | Restless and Wild (1982) | SHIPPED 2026-08-26 as hoffmann-restless-and-wild-solo. Same documented rig as #194 (Strat with bridge humbucker, original Dallas Rangemaster, Marshall Super Lead 100W, Dierks/Stommeln, Wagener) but written as a LEAD patch -- the differentiator is that every setting inverts the riff patch: gate loose not tight, Sag 6 not 3, Mid 7 not 6, cab backed off not close, real delay and plate rather than a slap and a dry room. | done |
| 196 | — | Balls to the Wall (riff) | Accept | Wolf Hoffmann | Balls to the Wall (1983) | Fender Strat → Marshall stack, Dallas Rangemaster treble booster (CORRECTED 2026-08-19 -- NOT an MXR Distortion+; see #194), mid-heavy grind. Note 2026-08-26: still DEFERRED -- #194 and #195 have now both shipped from this Hoffmann/Rangemaster cluster, so a third same-rig recipe needs a genuinely different angle (Balls to the Wall is a slower, mid-heavy grind rather than a speed riff or a lead, which is a legitimate one). Gear sketch unchanged and ready. SHIPPED 2026-10-08 as hoffmann-balls-to-the-wall-riff -- the slow-grind angle this row was held for. Written as the deliberate inverse of hoffmann-fast-as-a-shark-riff: same documented chain (Strat with bridge humbucker, original Dallas Rangemaster, Marshall Super Lead 100W, Dierks/Stommeln), with every setting moved the other way -- Bass and Mid up to 7, Sag 6 not 3, cab HighCut 6400 not 5400, mic backed off to 2in, a 290ms doubling delay and a real 1.4s room instead of a near-dry slap. Production credits confirmed this run: recorded July-August 1983 at Dierks, produced by Accept, engineered by Louis Austin, mixed by Michael Wagener. | done |
| 197 | — | Am I Evil? (riff/solo) | Diamond Head | Brian Tatler | Lightning to the Nations (1980) | GEAR CONFIRMED + EXTENDED 2026-08-19 by Tatler first-person quote: "I used my Flying V on every song with a Marshall 2203 model 100 watt amp into a Laney 4x12 cab and a Morley power/wah/boost pedal for solos." Cab is a LANEY, not a Marshall. Key tone detail: "I played the whole of 'Am I Evil?' with the wah-wah on for a cutting nasal sound. It's double-tracked, so one side is with the wah on, the other side is without." V bought new 1979, stock. Worcester studio ("very dead"), engineer Paul Robbins, 7 days to record+mix. Original sketch: White Gibson Flying V → Marshall Master Volume JMP, Morley Power Wah Boost | done |
| 198 | — | The Lightning to the Nations (riff) | Diamond Head | Brian Tatler | Lightning to the Nations (1980) | SHIPPED 2026-08-26 as tatler-lightning-to-the-nations-riff. Tatler quote covers every song on the album: Flying V (1979, stock) → Marshall 2203 100W → LANEY 4x12, Morley Power Wah Boost. KEY DIFFERENTIATOR from #197: the Morley was "for solos" -- Am I Evil is the exception where he left it cocked for the whole take, so the title-track riff ships with the wah OFF and parked. Second correction carried forward: the 2203 is a MASTER-VOLUME amp with a preamp gain stage, not a non-master Plexi, which is why this record is tighter than its NWOBHM contemporaries. Old Smithy, Worcester; producer Reg Fellows. | done |
| 199 | — | Wheels of Steel (riff) | Saxon | Graham Oliver / Paul Quinn | Wheels of Steel (1980) | needs-research -- SKIPPED 2026-08-26. Studio and personnel are documented (Ramport, London, Feb 1980; Pete Hinton + Saxon producing, Will Reid-Dick engineering) but NO source ties a specific guitar or amp to these sessions. Paul Quinn's own 2016 Vintage Guitar interview covers the Wheels of Steel title track and names no gear at all -- and complicates the record further: he recalls the title track, "Suzie Hold On" and "747" being cut at a Welsh studio "run by hippies, up in the mountains," not at Ramport. The "Les Paul / SG → Marshall 100W stacks, Cry Baby" sketch is unsourced. Needs a session-specific gear source before this or #200 can ship. | needs-research |
| 200 | — | 747 (Strangers in the Night) (solo) | Saxon | Paul Quinn / Graham Oliver | Wheels of Steel (1980) | needs-research -- SKIPPED 2026-09-03, same blocker as #199 and confirmed by a second research pass. No source ties a guitar or amp to these February 1980 sessions. What surfaced this run is provenance for Graham Oliver's later touring gear (a white 1969 Gibson SG bought in 1974, a 1972 Marshall Super Lead 100 serial 6286D) but it comes from a dealer listing whose own provenance claim is about Randy Rhoads, not about Wheels of Steel -- so it cannot carry a session claim. Oliver's Get Ready to Rock interview names no gear beyond wanting an SG because of Iommi; Vintage Guitar 403s. Solo attribution between Quinn and Oliver is also undocumented, which matters more here than on #199 because this row is a SOLO recipe. Needs a session-specific gear source AND a solo attribution before it ships. | needs-research |
| 201 | — | I Will Survive (intro/solo) | Mercyful Fate | Hank Shermann / Michael Denner | Don't Break the Oath (1984) | needs-research -- SKIPPED 2026-08-26. No source ties any guitar or amp to the 1984 Don't Break the Oath sessions. What exists is either wrong-era or unverifiable: Shermann's documented early gear (Marshall 1959 Super Lead driven to Holland in a VW van, 1975 Strat with a DiMarzio FS-1, Tokai Silverstar, LPB-1) is EP/Melissa-era, and his Rig-Talk gear posts are about the 2024 album. Denner's "Marshall 100W/JCM800, TS-9, Crybaby" is career-general and only appears on Equipboard, which is now 403. The 30th-anniversary Blabbermouth interview says only that they "tuned and tweaked the guitars and amps as we did back in 1984" without naming one. NOTE: this blocker is album-wide, so #202 almost certainly shares it -- check before spending a slot on it. | needs-research |
| 202 | — | A Dangerous Meeting (riff) | Mercyful Fate | Hank Shermann / Michael Denner | Don't Break the Oath (1984) | SHIPPED 2026-09-03 as shermann-a-dangerous-meeting-riff. UNBLOCKS #201's album-wide blocker: a first-party source the 2026-08-26 pass missed is Shermann's own official Facebook photo caption, which names the rig directly -- "Mercyful Fate 1983! 100W Marshall 1959 & 2203 Amps. Self-painted Jap-Strat with a DiMarzio Super Distortion Pick-up! Loud Set-up." That is the 1983 rig and the album was cut in May 1984, so it is era-adjacent rather than session-specific, and the recipe says so. Denner side is corroborated separately (Marshall JMP Super Lead 100W from 1983 Dynamo footage, Gibson Flying V, Ibanez TS9, Dunlop Cry Baby). CORRECTION to the original sketch: the "Gibson Flying V/Les Paul" is Denner's half only -- Shermann is on a Strat-style guitar, and the Flying V for both is wrong. Shermann's documented pedal is a late-70s block-logo MXR Distortion+, not a Boss overdrive. Easy Sound Recording, Copenhagen, May 1984; rhythm section tracked live per Denner. #201 can now be re-queued on the same sourcing. | done |
| 203 | — | Tooth and Nail (riff) | Dokken | George Lynch | Tooth and Nail (1984) | SHIPPED 2026-08-26 as lynch-tooth-and-nail-riff. MAJOR CORRECTION: the amp is NOT a modded Marshall -- Lynch has said he used RANDALL RG100ES SOLID-STATE heads for the entire Tooth and Nail record and tour (corroborated by his sound tech for this album and by a later Lynch interview on the Randall solid-state reissue, where he calls those "the good ones"). The Metaltronix/Lee Jackson-modded plexis are real but belong to Back for the Attack. Guitar is a pre-ESP Charvel-type super-strat, maple body/neck, ebony board, Duncan Distortion bridge, Floyd Rose -- Kamikaze/ESP is anachronistic for 1984. Cherokee Studios Hollywood, Apr-Aug 1984, Tom Werman + Roy Thomas Baker. Accounts vary on the exact Randall designation (RG-80 also appears), noted honestly in the recipe. | done |
| 364 | 2900 | For Whom the Bell Tolls (main riff) | Metallica | James Hetfield | Ride the Lightning (1984) | SHIPPED as hetfield-for-whom-the-bell-tolls-riff (2026-10-14). Borrowed stock Marshall 2203 (Hetfield's modded head stolen in Boston, Jan 1984; Rasmussen auditioned ~9 Danish Marshalls) + Tube Screamer boost (gear press, contested) -> Marshall 4x12 (G12-65 reported); white 1984 Gibson Explorer w/ stock Dirty Fingers (Grade B). Rasmussen mic setup from Tape Op. Intro melody is Cliff Burton's bass. No Mesa on RTL. | done |
| 205 | — | Unchain the Night (riff) | Dokken | George Lynch | Under Lock and Key (1985) | SHIPPED 2026-09-03 as lynch-unchain-the-night-riff. SONG TITLE CORRECTED: this row said "Future Shock," which is not a Dokken song at all -- the Under Lock and Key tracklist is Unchain the Night / The Hunter / In My Dreams / Slippin' Away / Lightnin' Strikes Again / It's Not Love / Jaded Heart / Don't Lie to Me / Will the Sun Rise / Til the Livin' End (Future Shock is a 1981 Gillan album). Re-pointed to the album opener, which is the strongest riff candidate on the record. GEAR CORRECTION: the sketch's "Soldano-style high gain" is wrong -- producer Michael Wagener's account has two Lee Jackson-modified Marshalls and two Laneys split by frequency (Marshall high, Laney low), cabs across three rooms including one in a tiled bathroom and one in a dead room with a Boss chorus, 14 room mics plus 2 more into MCI 500 preamps bussed to one channel, a UREI 530 across that bus, and a Fostex 4-track run in total overdrive under a blanket as a saturation stage before the 3M 32-track. Rockman mixed in underneath. Guitar is the sunburst "Tiger" -- Lynch's own 1980 build, used on the 1985 tour and this recording; the ESP endorsement and the Kamikaze both start in 1986, so both are anachronistic here. Amigo Studios, North Hollywood; Neil Kernon + Michael Wagener. | done |
| 206 | — | Ace of Spades (riff) | Motörhead | "Fast" Eddie Clarke | Ace of Spades (1980) | SHIPPED 2026-08-26 as clarke-ace-of-spades-riff. MAJOR CORRECTION: NOT a Les Paul. Clarke had to sell his 1972 Les Paul Deluxe before joining Motorhead and only recovered it when he formed Fastway in 1982 -- every Motorhead album he plays on is a FENDER STRATOCASTER with DiMarzio pickups (X2N bridge, SDS-1 neck, stock middle; the X2N post-dates 1976 so the exact 1980 set is hedged in the recipe). His stated reason is mix survival, not tone: Lemmy ran "a Rickenbacker bass through a Marshall amp with all the treble at maximum and all the bass at minimum." Amp is Marshall Plexi/JMP family -- the JCM800 he later used did not exist in 1980. Jackson's Studios, Rickmansworth, 4 Aug-15 Sept 1980, producer Vic Maile. Boss OD-1 documented in his chain, hedged as era-consistent for the sessions. | done |
| 207 | — | Overkill (riff) | Motörhead | "Fast" Eddie Clarke | Overkill (1979) | SHIPPED 2026-09-03 as clarke-overkill-riff. GEAR CORRECTION carried from #206: the sketch's "Gibson Les Paul Deluxe" is wrong -- Clarke had pawned the Les Paul before Motorhead and did not recover it until Fastway in 1982, so this is the DiMarzio-loaded Stratocaster. Extra caveat specific to this row and stated in the recipe: the X2N bridge pickup was released in 1979 and these sessions ran December 1978 into January 1979, so the pickup set is hedged harder here than on #206. DIFFERENTIATOR from the Ace of Spades recipe, which shares the rig almost exactly: the producer. Jimmy Miller (Beggars Banquet, Let It Bleed, Sticky Fingers, Exile on Main St.) recorded this at Roundhouse and Sound Development over six weeks and left the room, the speaker breakup and the dynamics in -- so Overkill is furrier, wider and far less compressed than Vic Maile's Ace of Spades eighteen months later. The recipe is built around that difference: looser gate, gentler comp, more sag, distant ribbon in the cab blend, room instead of plate. | done |
| 208 | — | Speak of the Devil (solo) | Queensrÿche | Chris DeGarmo / Michael Wilton | Operation: Mindcrime (1988) | needs-research -- SKIPPED 2026-09-03. PHANTOM SONG: there is no Queensrÿche track called "Speak of the Devil." The Operation: Mindcrime tracklist is I Remember Now / Anarchy-X / Revolution Calling / Operation: Mindcrime / Speak / Spreading the Disease / The Mission / Suite Sister Mary / The Needle Lies / Electric Requiem / Breaking the Silence / I Don't Believe in Love / Waiting For 22 / My Empty Room / Eyes of a Stranger. The row was most likely meant to be "Speak" (track 5). Also correct the gear sketch before re-queuing: the Soldano preamp attributed to DeGarmo belongs to the Empire era (1990), when both players left the JCM800s for Bradshaw rigs -- on Mindcrime they shared identical Marshall JCM800 100W heads into V30 4x12s plus custom overdriven 1x12 "compression boxes." Re-queue as "Speak (riff)" if a distinct angle from #209 exists. | needs-research |
| 209 | — | Eyes of a Stranger (solo) | Queensrÿche | Chris DeGarmo / Michael Wilton | Operation: Mindcrime (1988) | SHIPPED 2026-09-03 as degarmo-eyes-of-a-stranger-solo. Solo attribution resolved: DeGarmo plays the main solo and the second half is harmonised with Wilton -- which is why the recipe is filed under DeGarmo rather than Wilton, reversing this row's ordering. GEAR CORRECTION: the sketch's "Roland JC-120 for clean lead" is not confirmed for this record and was dropped. Both guitarists ran identical rigs until Empire -- Marshall JCM800 100W heads into Marshall 4x12s with Celestion Vintage 30s -- plus the detail that carries the recipe: custom 1x12 "compression boxes" driven so far past their rating that three failed during the sessions, which is where the album's hard, vivid guitar edge comes from. Roland and Yamaha rack processors for chorus and delay, in the loop. DeGarmo was the warmer voice, Wilton the brighter. Kajem/Victory (Gladwyne PA) and Le Studio (Morin Heights QC), producer Peter Collins. | done |
| 311 | 1600 | Man in the Box (intro/hook) | Alice in Chains | Jerry Cantrell | Facelift (1990) | SHIPPED as cantrell-man-in-the-box-riff (2026-10-14). G&L Rampage (JB) -> Bogner-modified Marshall JCM800 (Cantrell: exclusive on Facelift; 4010 combo vs 2203 head contested) -> Greenback 4x12 in a stairwell, SM57 -> Neve 1073 -> LA-2A (Champagne). Talk box credited in liner notes, MAKE UNDOCUMENTED. CORRECTIONS: no Heil/Dunlop model and no Cry Baby documented; Jerden three-amp split is Dirt, not Facelift. | done |
| 211 | — | A Tale That Wasn't Right (clean/solo) | Helloween | Kai Hansen / Michael Weikath | Keeper of the Seven Keys Part I (1987) | Hansen Rockinger RR-style / Weikath ESP → modded Marshall 1987, clean-to-gain dynamics | done |
| 212 | — | I'm Alive (riff) | Helloween | Kai Hansen / Michael Weikath | Keeper of the Seven Keys Part I (1987) | Rockinger/ESP V-style → modded Marshall 1987 (boosted master/gain), harmonized leads | done |
| 213 | — | Eagle Fly Free (solo) | Helloween | Michael Weikath / Kai Hansen | Keeper of the Seven Keys Part II (1988) | ESP guitars → ENGL amps (from Keeper II sessions), fast melodic twin leads NEEDS-RESEARCH 2026-09-09 -- the queued premise 'ESP guitars -> ENGL amps (from Keeper II sessions)' does not survive checking. Kai Hansen's documented amp across this period is a Marshall 1987 50W modified for master volume, used since before Keeper Part I; no source found puts ENGL on the 1988 Keeper II sessions, and Helloween's ENGL association is a later (1990s) chapter. Also unresolved: who plays which of the twin leads on this track. What is documented is the studio (Horus Sound Studio, Hannover, May-June 1988, Tommy Newton and Tommy Hansen). Needs a primary source naming the Keeper II amps before it can ship. | needs-research |
| 214 | — | Pull Me Under (riff) | Dream Theater | John Petrucci | Images and Words (1992) | SHIPPED 2026-09-03 as petrucci-pull-me-under-riff. Promoted ahead of #200/#204/#208 this run because three top-of-queue rows were blocked (two phantom/under-sourced, one redundant) and this one is both well sourced and a different decade from the rest of the batch. GEAR CORRECTION to the sketch's "Mesa/Boogie Mark series": the Mark IIC+ association everyone assumes for this album belongs to Awake (1994) and later -- Images and Words was cut on Mesa RACK gear, a Quad Preamp and a Triaxis into a 2:90, with a Marshall JMP-1 used specifically on Metropolis Pt. 1 and a Roland JC-120 for the clean sections. Honest limit stated in the recipe: Petrucci has given inconsistent accounts across interviews and no definitive published timeline exists, so the Quad Preamp is the best-supported claim rather than settled fact; the Mark-lineage family and the post-preamp graphic EQ are not in dispute and are what actually determine the dial-in. Guitar is the first Ibanez JPM prototype -- DiMarzio Tone Zone bridge, Humbucker From Hell neck, proprietary 3-way 4PDT switch giving an inner-coil middle position. BearTracks Studios (Suffern NY) + The Hit Factory, Oct-Dec 1991, producer David Prater. | done |
| 216 | — | Roundabout (intro/solo) | Yes | Steve Howe | Fragile (1971) | Gibson ES-5 Switchmaster → Fender Dual Showman, bright hollowbody bite, harmonics intro CORRECTION on shipping 2026-09-09: the queued sketch credited the 'harmonics intro' to the electric. It is not -- the intro harmonic and the classical-style figure are a Martin 00-18 acoustic, Howe's first use of that guitar on a Yes record, and no amp patch reproduces it. The ES-5 Switchmaster / Dual Showman half of the sketch is correct and is what the shipped recipe covers; the recipe states the acoustic caveat up front. | done |
| 474 | 1600 | Santeria (lead) | Sublime | Bradley Nowell | Sublime (1996) | SKIPPED 2026-10-14. Session guitar and amp undocumented: Paul Leary / Pedernales (Stuart Sullivan engineering) confirmed, but no source ties any guitar (Dan MacDonald "Brown Guitar" likely, Strat unsupported) or amp (Mesa/JC-120/Marshall/GK all from unsourced rig lists; "Fender clean amp" has no source) to the 1996 sessions. DD-3 unsourced; tuning tab-only. Best lead: Rolling Stone "Breakdown: Santeria" (paywalled) or a Leary/Sullivan gear interview. | needs-research |
| 218 | — | Siberian Khatru (head) | Yes | Steve Howe | Close to the Edge (1972) | Gibson ES-345 stereo → two Dual Showmans, dual-amp stereo delay CORRECTION on shipping 2026-09-09: the queued sketch said 'Gibson ES-345 stereo -> two Dual Showmans'. Howe names the ES-175 for this track specifically, and the pair was ONE Dual Showman plus a second four-speaker Fender combo -- not two Showmans. He describes the split as back pickup to the Showman, front pickup to the other amp, recorded in stereo. He calls the second amp a 'Super Twin', but that model postdates the record by four years and is a 2x12, so the shipped recipe specifies the speaker count and tonal role rather than asserting a model number. ES-345 belongs to other Close to the Edge tracks, not this one. | done |
| 219 | — | Firth of Fifth (solo) | Genesis | Steve Hackett | Selling England by the Pound (1973) | SHIPPED 2026-08-26 as hackett-firth-of-fifth-solo. Guitar confirmed by Hackett first-person (MusicRadar): "I think I got my Les Paul in about 1972. It's the one I used on Selling England By The Pound - on Firth Of Fifth and Dancing With The Moonlit Knight." 1957 Goldtop, NECK pickup (the detail most covers get wrong). Effects are the Peter Cornish-built board: Schaller volume pedal, Marshall Supa Fuzz + Shaftesbury Duo-Fuzz (Tone Bender-lineage germanium), Colorsound Octivider. HONEST AMBIGUITY carried into the recipe: Hackett says of the Genesis years "I used to use Hiwatt amps and then a little Fender Champ or a Pignose and various small amps to record with," and an HH solid-state head is reported for this album -- recipe is built on the Hiwatt DR103 since the character (huge clean headroom under a germanium fuzz) holds either way. Island Studios London, Aug 1973, John Burns + Genesis. Also documented: the famous sustained note was technique, not a sustainer. | done |
| 220 | — | Dancing with the Moonlit Knight (tapping) | Genesis | Steve Hackett | Selling England by the Pound (1973) | Les Paul Goldtop → Hiwatt, Shaftesbury Duo-Tone fuzz, early tapping | done |
| 363 | 1300 | Creeping Death (rhythm) | Metallica | James Hetfield | Ride the Lightning (1984) | SHIPPED 2026-10-21 as hetfield-creeping-death-rhythm. Hetfield names the Explorer for this song (Guitar World 'Prime Cuts'); borrowed Danish Marshall (2203 reported) + Tube Screamer boost (Guitar Player 1992). CORRECTIONS: the TC Electronic EQ is Kirk's (Hammett, same GW piece: black Flying V + Boss distortion + Marshalls + TC EQ on his double-tracked solo), not Hetfield's; '1960B' cab has no session citation (cabs were borrowed). Tuning/double-tracking undocumented. DEFERRED 2026-10-14 (same album/rig as For Whom the Bell Tolls, shipped that day -- promote next run; RTL rig: borrowed stock Marshall 2203 + TS boost, see #364). Gibson Flying V/Explorer → Marshall JMP 2203 + 1960B, Ibanez TS-9 boost; TC dual parametric EQ | done |
| 222 | — | Red (main riff) | King Crimson | Robert Fripp | Red (1974) | Gibson Les Paul Custom Black Beauty → Hiwatt DR103, raw blended-channel grind | done |
| 385 | 1300 | Cowboys from Hell (rhythm/solo) | Pantera | Dimebag Darrell | Cowboys from Hell (1990) | SHIPPED as dimebag-cowboys-from-hell-riff (2026-10-14). Dean from Hell (L-500XL) -> MXR six-band EQ mid hump -> Randall RG100 solid-state (Dime: "the old, carpeted Randall RG-100 head I recorded Cowboys From Hell with") at Pantego Sound / Terry Date; MXR flanger/doubler on a second stack (Date, secondhand). CORRECTIONS: Furman was PQ-4 not PQ-3 and not session-tied; NO Whammy on CFH (first on Far Beyond Driven); cab/mics/gate undocumented; tuned ~1/4 step flat. | done |
| 224 | — | La Villa Strangiato (solo) | Rush | Alex Lifeson | Hemispheres (1978) | Gibson ES-355 → Hiwatt heads + Marshall, fluid singing lead | done |
| 422 | 1300 | Simple Man (twin leads) | Lynyrd Skynyrd | Gary Rossington & Allen Collins | Pronounced 'Lĕh-'nérd 'Skin-'nérd (1973) | NEEDS-RESEARCH 2026-10-21. No source ties Bernice, Collins' Firebird or a Marshall 1959T to this 1973 session: the 1959T comes only from Equipboard citing a fan Scribd doc; Equipboard itself puts a '69 SG on the first album; the only Studio One Marshall reference (Sound on Sound) is for Second Helping. Solo credit to Rossington is Wikipedia-only; mics undocumented; main engineer was Bob Langford, not Rodney Mills. Needs a Rossington/Kooper/Langford primary source on the 1973 rig. Rossington '59 Les Paul "Bernice" + Collins Firebird → Marshall 1959T Super Tremolo, slow-build solo | needs-research |
| 226 | — | The Spirit of Radio (intro) | Rush | Alex Lifeson | Permanent Waves (1980) | Gibson ES-355 → Marshall/Hiwatt, Electro-Harmonix Electric Mistress flanged arpeggios | done |
| 778 | 1300 | More Than a Feeling solo / Peace of Mind (lead) | Boston | Tom Scholz | Boston (1976) | SHIPPED 2026-10-21 as scholz-peace-of-mind-lead (scoped to Peace of Mind; MTAF already has a riff recipe on the same rig). Scholz says Goudreau led only Long Time + Let Me Take You Home Tonight (Lefsetz 2011). Rig per Scholz (Guitar World 2006): Gold Top LP, Marshall + prototype Power Soak, Crybaby, Echoplex, EQ, EV RE16. FLAG for scholz-more-than-a-feeling-riff: its 'homemade compressor/sustainer' is undocumented for 1976 and its .008 strings are 2013 gear -- that recipe needs a correction pass. '68 Les Paul Goldtop (P-90s) → 100W Marshall + prototype Power Soak attenuator | done |
| 228 | — | Dogs (solo) | Pink Floyd | David Gilmour | Animals (1977) | Black Strat (DiMarzio FS-1 bridge) → Hiwatt DR103, ram's-head Big Muff, Yamaha rotary | done |
| 780 | 1300 | Crazy on You (electric lead) | Heart | Roger Fisher | Dreamboat Annie (1976) | SHIPPED 2026-10-21 as fisher-crazy-on-you-riff. Fisher's own statement (WoodyTone 2009, archived): 'Les Paul through a Fender Twin Reverb, LOUD' + Univibe. Howard Leese's '66 Tele also on the track (Vintage Guitar). Solo player undocumented, drive pedal unremembered, mics undocumented. Les Paul → Fender Twin Reverb, cranked loud | done |
| 230 | — | Aqualung (solo) | Jethro Tull | Martin Barre | Aqualung (1971) | 1958 Les Paul Junior → 100W Hiwatt + treble booster, straight-in grind | done |
| 919 | 1300 | Basket Case (riff) | Green Day | Billie Joe Armstrong | Dookie (1994) | SHIPPED as armstrong-basket-case-rhythm (2026-10-14). Promoted past Simple Man/More Than a Feeling/Crazy on You to replace skipped Santeria. Blue Fernandes Strat copy -> Cavallo's CAE "Dookie mod" 100W Plexi -> Marshall 4x12, SM57+421 close, U87 room (Neill King, SOS); E-flat tuning; no pedals; L/R double-track. CORRECTION: bridge pickup was likely a Bill Lawrence L-500XL in 1993 (JB came ~1994). | done |
| 232 | — | Lady Fantasy (solo) | Camel | Andrew Latimer | Mirage (1974) | Gibson Les Paul → Marshall, vocal sustained lead, less overdriven NEEDS-RESEARCH 2026-09-27 -- Latimer's Mirage-era rig will not verify. Equipboard's Latimer page is almost entirely 2018-tour and later gear (Strymon, JHS, Fender Bassman reissue); the only 1974-era claims found are 'Les Paul Deluxe through Marshall', a generic secondhand summary, plus forum posts hedged with 'i think'. No interview, rig rundown or liner note names the amp on this record. Shipping it would make the recipe's central spec a guess. | needs-research |
| 233 | — | Rhayader (theme) | Camel | Andrew Latimer | The Snow Goose (1975) | Les Paul → Marshall, melodic clean-to-mild-drive lead lines NEEDS-RESEARCH 2026-09-27 -- same blocker and same evidence as #232: no source found names Latimer's amp for the 1975 Snow Goose sessions. Resolve #232 first; one good Camel-era interview would unblock both rows at once. | needs-research |
| 234 | — | The Runaway (solo) | Gentle Giant | Gary Green | The Power and the Glory (1974) | Gibson Les Paul (PAF) → HH amp + EV folded horn, MXR Micro Amp boost NEEDS-RESEARCH 2026-09-27 -- TWO problems. (1) The album on this row is WRONG: 'The Runaway' is the opening track of In a Glass House (1973), not The Power and the Glory (1974) -- that album opens with Proclamation (#235). Fix the row before building it. (2) The amp era does not resolve. Gary Green's own gear notes on the official band site give an undated sequence -- 'early in the band's tenure' a Laney 100 with two 4x12 Laney cabs, 'later' an H&H solid-state 100w head with a 1x15 W cab, 'finally' a Fender Dual Showman -- and 1973 sits exactly on the Laney/H&H boundary; Vintage Guitar's '100-watt HH Amplification combo' quote is not tied to a year either. Everything else IS solid and worth keeping: 1960 Les Paul Standard flametop on just about everything, plus a documented board of Cry Baby, Dunlop volume, Electro-Harmonix Electric Mistress, MXR Phase and MXR Micro Amp. Needs one source dating the Laney-to-H&H switch. | needs-research |
| 235 | — | Proclamation (riff) | Gentle Giant | Gary Green | The Power and the Glory (1974) | Les Paul → HH amp, Electric Mistress flanger, angular riffing SKIPPED 2026-10-08. Two problems, both on defining specs. (1) The Electric Mistress post-dates the album -- EHX released it in 1976, The Power and the Glory is 1974 -- so that flanger cannot be on this track. (2) The official Gentle Giant site documents Gary Green's amps only as early (Laney 100 + two Laney 4x12s, inherited from the Simon Dupree days), middle (H&H solid-state 100w into a 1x15) and final (Fender Dual Showman Reverb), with no album or year mapping, so which amp was on a 1974 record is undetermined. The 1960 Les Paul Standard is solid -- the site says he played it 'on just about everything.' Needs a source dating the H&H changeover or a Power and the Glory session credit. | needs-research |
| 236 | — | The King Will Come (twin lead) | Wishbone Ash | Andy Powell / Ted Turner | Argus (1972) | Gibson Flying V → Marshall, harmonized twin-guitar leads NEEDS-RESEARCH 2026-09-27 -- the guitars verify and the amps do not. Vintage Guitar's dedicated Argus feature confirms Powell's '67 Flying V on every song and Ted Turner primarily on Stratocasters, and the sessions are documented as De Lane Lea, Jan-Mar 1972, Derek Lawrence producing, Martin Birch engineering. But no source found names the amps: the 'Marshall' on this row is unsourced, one content-farm page claims Orange/Matamp live with vintage Fender 4x10 Concerts in the studio, and Analog Man's Wishbone Ash page covers only Powell's 2003-04 rig. Two incompatible claims and no primary source between them. | needs-research |
| 237 | — | Warrior (twin harmony) | Wishbone Ash | Andy Powell / Ted Turner | Argus (1972) | Flying V → Marshall, dual-guitar melodic harmony NEEDS-RESEARCH 2026-09-27 -- same album and same blocker as #236. The Argus amps are the open question; the Flying V and Strat pairing is already confirmed. Resolving #236 resolves this row too. | needs-research |
| 238 | — | Metropolis Pt. 1 (unison) | Dream Theater | John Petrucci | Images and Words (1992) | Ernie Ball Music Man → Mesa/Boogie Mark series, tight unison shred | done |
| 239 | — | 6:00 (riff) | Dream Theater | John Petrucci | Awake (1994) | Ibanez JPM → Mesa Mark IIC+ blended with Dual Rectifier, quad-tracked rhythm SHIPPED 2026-10-08 as petrucci-six-oclock-riff. Gear confirmed by first-person Petrucci quote (musicplayers.com 2006): 'That album was a combination of the Mark IIC+ and the Dual Rectifiers. It's the only album where I actually did quadruple tracking... if it was a rhythm part or figure, I played two tracks, left and right, of the IIC+, and two tracks, left and right, of the Dual Rectifier.' Also confirmed: Ibanez JPM with DiMarzio Steve's Special bridge / Air Norton neck, Mesa Rectifier Standard 4x12, TC 2290 + Lexicon PCM 70 rack; One on One Studios North Hollywood May-July 1994, Purdell/Baron producing. The quad-track is the differentiator against the two existing Petrucci entries, which are both Images and Words. | done |
| 922 | 1300 | American Idiot (riff) | Green Day | Billie Joe Armstrong | American Idiot (2004) | SHIPPED 2026-10-21 as armstrong-american-idiot-riff. Guitar World 2024 documents LP Junior + 'Idiot Amp' (Marshall w/ extra gain stage) + 50W Park 75 w/ Dookie-style mod + tweed Tremolux for cleans. CORRECTIONS: 'Floyd' ('56) is uncited-reported only; Idiot Amp modder/base model undocumented; clean amp disputed (Tremolux vs Victoria Little Vicky); tuning inferred. 1956 Les Paul Junior ('Floyd') P90 → modded Marshall "Idiot Amp" + Park 75, spiky P90 bite | done |
| 241 | — | Of the Father and the Son (riff) | Symphony X | Michael Romeo | The Divine Wings of Tragedy (1997) | Caparison → ENGL Powerball, Ibanez TS808 boost, tight neoclassical gain SKIPPED 2026-10-08. The row's gear sketch is anachronistic: the ENGL Powerball did not exist in 1997 (Romeo moved to ENGL after The Odyssey, 2002) and the Caparison Dellinger signature is later still. What IS documented is better than the sketch -- Romeo's own words: 'By the third CD (Divine Wings), I had bought the Tri-Axis' and 'for some of the solos, I used a Rockman Compressor/Sustainer as a preamp (in front of the Marshall...if I remember correctly) - but only on that CD.' BLOCKER is what a riff recipe still needs: the power amp is secondhand speculation ('what he thinks was a 50/50'), the cab is unknown ('could be Marshall and Boogie'), and the guitar rests on a single forum post (ESP M-II with DiMarzio X2N/Tone Zone). Re-queue with a source naming the Divine Wings power amp and guitar; the TriAxis half is ready. | needs-research |
| 968 | 1300 | Every Breath You Take (rhythm) | The Police | Andy Summers | Synchronicity (1983) | SHIPPED 2026-10-21 as summers-every-breath-you-take-rhythm. Promoted to fill #422's slot. CORRECTIONS: amp is a Roland JC-120 with onboard stereo chorus, dry/chorused speakers panned hard L/R (Sound on Sound + Mix) -- the Marshall stacks were for the guitar-synth parts; no echo or Electric Mistress documented on this song; mic is 421 (SoS) vs SM57 (Mix). modified early-'60s Tele (PAF neck, out-of-phase switch) → Marshall stack low, chorus + echo, add9 chord shape | done |
| 243 | — | The Drapery Falls (solo) | Opeth | Mikael Åkerfeldt | Blackwater Park (2001) | PRS CE24 → ENGL Savage (studio), thick mid-gain, jazz-chord cleans NEEDS-RESEARCH 2026-09-27 -- the guitar verifies, the amp does not. Akerfeldt's own quote confirms the second-hand black PRS CE24 recorded all of Blackwater Park, and the sessions are documented as Studio Fredman, Gothenburg, Aug-Oct 2000, Steven Wilson producing. The ENGL Savage on this row does not hold up: Akerfeldt is documented as moving to Laney amps live around the time the album was finished, i.e. after tracking, and the only Fredman amp detail found (a Fender Twin for cleans) belongs to the Damnation sessions, a different record. No source names the rhythm amp on this album. | needs-research |
| 244 | — | Bleak (riff) | Opeth | Mikael Åkerfeldt | Blackwater Park (2001) | PRS CE24 / Les Paul Custom → ENGL, Peavey 5150, layered death-prog rhythm NEEDS-RESEARCH 2026-09-27 -- same album and same blocker as #243, and this row additionally asserts a Peavey 5150 alongside the ENGL; neither is sourced for these sessions. Resolve #243 first. | needs-research |
| 368 | 1000 | Tornado of Souls (solo) | Megadeth | Marty Friedman | Rust in Peace (1990) | SHIPPED 2026-10-29 as friedman-tornado-of-souls-solo. Guitar is first-person: Friedman's certificate of authenticity (Guitar.com + Guitar Player, 2023 sale) -- 1985 Jackson Kelly San Dimas '#2', repainted black and converted to one humbucker + one volume pot on joining Megadeth, 'heard on Rust in Peace and Countdown'. Amp: Bogner Triple Giant #11/25 listed for 'Rust in Peace album and tour' on Friedman's Wikipedia gear list (Equipboard mirrors it -- same source, not two). Power amp, cab, mic undocumented; JB pickup is forum/Equipboard only. Rumbo Recorders, Clink/Micajah Ryan, Norman mix. 1990 USA Jackson Kelly (black) → Bogner Triple Giant; legato, exotic phrasing | done |
| 371 | 1000 | Symphony of Destruction (main riff) | Megadeth | Dave Mustaine / Marty Friedman | Countdown to Extinction (1992) | SHIPPED 2026-10-29 as mustaine-symphony-of-destruction-riff. CAE 3+ SE tied to Countdown/Youthanasia by Friedman's Wikipedia gear list + Equipboard CAE item (both guitarists); VHT 2150 w/ 6550s and Marshall 4x12s are WoodyTone/forum-level only. Mustaine's guitar for the track is not pinned: Equipboard calls his custom Jackson V 'Number One' the main studio guitar post-Peace Sells. The Enterprise, Burbank, Jan-Apr 1992, Mustaine/Max Norman. Jackson King V → CAE 3+ SE preamp into VHT 2150 power; chunky midscoop | done |
| 247 | — | Sleep Together (riff) | Porcupine Tree | Steven Wilson | Fear of a Blank Planet (2007) | PRS Singlecut → Bad Cat Hot Cat + Diezel head, dark dual-channel grind SHIPPED 2026-10-08 as wilson-sleep-together-riff. Gear is a verbatim Wilson quote covering the album (musicplayers.com 2007): 'we had the Bad Cat Hot Cat in the studio, we also had a Diesel head, and were just going through a pretty generic 4x12 Celestion Greenback Marshall cab... we had a 58 and a 414.' Guitars are credited at album level ('Les Paul and Paul Reed Smith guitars'), so the recipe says that rather than inventing a per-track attribution; the row's 'PRS Singlecut' was not confirmed for this track. The Greenback cab under a Diezel is the detail the whole recipe turns on. | done |
| 458 | 1000 | Three Little Birds (skank) | Bob Marley & the Wailers | Junior Marvin / Al Anderson | Exodus (1977) | NEEDS-RESEARCH 2026-10-29 -- no amp and no guitar is tied to this track or the skank parts. Guitar Player's Roger Mayer interviews (Exodus) confirm Mayer rebuilt Bob's and Junior Marvin's guitars and 'selected tones for each track' with Junior, and mention earlier incarnations of Three Little Birds, but name no amp, guitar model or effect. The row's 'Strat -> Twin Reverb' is unsourced, and who played the skank (Bob vs Marvin) is unstated. Needs a session account naming the rhythm rig. Strat → Fender Twin Reverb, bright clipped chord stabs on the off-beat | needs-research |
| 249 | — | Selkies: The Endless Obsession (solo) | Between the Buried and Me | Paul Waggoner | Alaska (2005) | PRS Custom 24 → Mesa/Boogie, fluid sweep-and-legato leads SKIPPED 2026-10-08. The guitar is documented -- an Ibanez S1625TKS with EMG 85/81, NOT the PRS Custom 24 in this row -- but no source ties any amp to the Alaska sessions. Equipboard carries no dated statement for the album, and the Mesa Mark V / Dual Rectifier rackmount / Port City 2x12 / Axe-Fx II gear that shows up everywhere for Waggoner is all later touring and recording rigs. Shipping this would mean picking one of his career amps and asserting it was on a 2005 record. The same blocker most likely applies to #250. | needs-research |
| 291 | 880 | Iris (alt-tuning strum) | Goo Goo Dolls | Johnny Rzeznik | Dizzy Up the Girl (1998) | NEEDS-RESEARCH 2026-10-29 -- only the tuning verifies. Rzeznik (Guitar Player): 'The tuning for this was B D D D D -- I took the top E string off', written on a four-string guitar. But the guitar and amp on the record are undocumented, and the solo is session player Tim Pierce (slide) whose rig is unnamed. Rzeznik's own Les Paul + Crowther Hot Cake + Matchless was his REJECTED solo attempt, not the record. Recorded for City of Angels with Rob Cavallo, Jack Joseph Puig engineering. Needs Pierce's rig or a session account of the rhythm guitars. Rzeznik's Gibson in open tuning → Vox/Marshall, ringing open-string strum, light overdrive | needs-research |
| 251 | — | Kingdom of Loss (lead) | Allan Holdsworth | Allan Holdsworth | Hard Hat Area (1993) | Carvin Holdsworth signature → Hughes & Kettner, legato sheets-of-sound SKIPPED 2026-10-08 -- PHANTOM SONG. There is no track called 'Kingdom of Loss' on Hard Hat Area; the album is Prelude / Ruhkukah / Low Levels, High Stakes / Tullio / House of Mirrors / Hard Hat Area / Postlude. The row's gear is also wrong for 1993: Holdsworth was on Bill DeLap and Steinberger guitars and Mesa/Boogie amps by then, not Carvin into Hughes & Kettner. There is usable material for a future entry -- a documented amp-settings quote, 'Gain at around 2 o'clock, Treble and Middle at about 2 o'clock, Bass all the way off' -- but it needs a real track title and a studio-vs-live determination first, since that quote describes his live rig. | needs-research |
| 252 | — | Devil Take the Hindmost (head) | Allan Holdsworth | Allan Holdsworth | Secrets (1989) | Carvin headless → Hughes & Kettner, ultra-smooth distorted legato SKIPPED 2026-10-08 -- PHANTOM SONG, same as #251. 'Devil Take the Hindmost' is not on Secrets; that album is City Nights / 54 Duncan Terrace / Joshua / Secrets / Maid Marion / Spokes / Endomorph / Peril Premonition. The phrase appears to have come from a blog series title rather than a Holdsworth track. Needs a real song before any gear research is worth doing. | needs-research |
| 253 | — | The Death of Music (riff) | Devin Townsend | Devin Townsend | Ocean Machine: Biomech (1997) | guitar → Peavey 5150, dense wall-of-sound high-gain SHIPPED 2026-10-08 as townsend-death-of-music-wall. Gear from Townsend's own rig-by-rig retrospective: 2 Peavey 5150s, ESP Telecasters and Explorers with EMG 81s, Morley Bad Horsey, Roland GP100 fed via signal splitters, and the line the recipe is built on -- the era produced 'a noisy, inconsistent version of wet crunch' with no clean tone available at all. TONE_CONTEXT CHANGED from this row's '(riff)' to full_song: the documented gear is album-level and the track is a 12-minute build, so the honest recipe is the single wet-crunch texture plus the GP100 ambience doing a clean channel's job. Note for anyone revisiting: Townsend has elsewhere described a Mike Morin-modded Laney for this period, so that attribution is not invented -- his detailed account puts the 5150 pair on this album. | done |
| 254 | — | CAFO (riff) | Animals as Leaders | Tosin Abasi | Animals as Leaders (2009) | Ibanez 8-string → Fractal Axe-Fx, tight extended-range djent attack SHIPPED 2026-10-08 as abasi-cafo-riff. The row's 'Fractal Axe-Fx' is WRONG for this record and the correction is the recipe's hook: the 2009 self-titled debut was tracked on a Line 6 POD X3, direct -- no amp, no cab, no mic -- and the Axe-Fx belongs to the later touring rigs. Ibanez RG2228 (first mass-produced 8-string, stock EMG 808s, 27in scale, F#-B-E-A-D-G-B-E); Abasi played all guitar and bass, Misha Mansoor engineered, programmed drums and mixed; recorded March-June 2008. | done |
| 255 | — | The Sleepless (intro) | Marillion | Steve Rothery | Clutching at Straws (1987) | Squier Strat (EMG SA) → Roland JC-120, Analogman-modded Boss DS-1 solo SKIPPED 2026-10-08 -- PHANTOM SONG. There is no Marillion track called 'The Sleepless'; Clutching at Straws is Hotel Hobbies / Warm Wet Circles / That Time of the Night / Going Under / Just for the Record / White Russian / Incommunicado / Torch Song / Slainte Mhath / Sugar Mice / The Last Straw. Worth re-queueing against a real title, because Rothery's rig for this album IS well documented: a secondhand MIJ Squier Stratocaster bought around 1985-86 and used on every album from Clutching at Straws to 1999, out-of-phase positions 2 and 4, chorus and delay into a Roland JC-120, with a DS-1 for the solo sound. The EMG SA pickups in this row are unconfirmed. | needs-research |
| 310 | 880 | Them Bones (drop-D riff) | Alice in Chains | Jerry Cantrell | Dirt (1992) | SHIPPED 2026-10-29 as cantrell-them-bones-riff. Same Jerden three-band split as cantrell-rooster-lead (Gearspace Q&A via Guitar.com + Mixdown): Fish->VHT lows / Ecstasy mids / Rockman direct highs, Lucas Deceiver splitter, Bulldog 4x12, doubled + panned. Tuning confirmed by MusicRadar Dirt lesson: drop D down a half step (Db-Ab-Db-Gb-Bb-Eb). Method is album-level, not track-specific; no flanger on this song. G&L Rampage → Bogner Fish preamp/VHT/Marshall multi-amp blend, dropped tuning, dry and chuggy | done |
| 472 | 880 | Message in a Bottle (riff) | The Police | Andy Summers | Reggatta de Blanc (1979) | NEEDS-RESEARCH 2026-10-29 -- era-level only. Summers (Guitar Player/Guitar World): early on 'a Telecaster, a Fender Twin and maybe an MXR Phase 90'; by Reggatta 'more colors' -- a chorus and the Echoplex; Marshalls came later for live. No source names the amp or the chorus/flanger on the Message in a Bottle session (Surrey Sound, Nigel Gray, ~10 days). The row's 'Electric Mistress' is unconfirmed; the Line 6 template's Marshall 1959 is a reproduction guide, not documentation. '63 Tele Custom → Fender Twin Reverb, EHX Electric Mistress chorus, add9 arpeggio riff | needs-research |
| 667 | 880 | More Than Words (intro) | Extreme | Nuno Bettencourt | Extreme II: Pornograffitti (1990) | NEEDS-RESEARCH 2026-10-29 -- the studio acoustic is unpinned. Only a Japanese retailer page says a Washburn Festival Series was used on the record; the EA22 in MusicRadar's rig tour is a later live guitar. Mics/preamp undocumented. Needs a Pornograffitti session source. Nuno's Washburn N4 → acoustic-leaning clean, fingerpicked | needs-research |
| 923 | 880 | Boulevard of Broken Dreams (lead) | Green Day | Billie Joe Armstrong | American Idiot (2004) | NEEDS-RESEARCH 2026-10-29 -- no track-level gear. Equipboard ties a Les Paul Junior DC (and an ES-335) to the music VIDEO only; Premier Guitar's rundown ties a Crybaby + Line 6 Echo Pro to Jason White's live solo, not the record. The Tremolux in this row is unsourced for this song. The album-level Guitar World 2024 gear (used for armstrong-american-idiot-riff) does not say which amp made this lead. Les Paul Junior P90 → tweed Fender Tremolux clean / Marshall crunch | needs-research |
| 270 | 720 | Buddy Holly (crunch riff) | Weezer | Rivers Cuomo | Weezer (Blue Album) (1994) | SHIPPED 2026-11-04 as cuomo-buddy-holly-riff. CORRECTION: not the Strat -- Guitar.com says the blue Strat is NOT the Blue Album guitar; Cuomo re-recorded every part on Ric Ocasek's guitars (Les Paul Junior Specials + a 60s Jaguar; which-on-which-song unclear) into his Mesa/Boogie Mark I and a tall Marshall CAB (no Marshall head). Bridge pickup (Ocasek), no reverb, all downstrokes (Wikipedia citing Rolling Stone). Eb tuning is tab-level only. Cuomo's Strat → Mesa/Boogie + Marshall, thick crunch chords, tight palm-mutes | done |
| 262 | — | With or Without You (arpeggio swell) | U2 | The Edge | The Joshua Tree (1987) | Edge's Infinite Guitar/Strat → Vox AC30, volume swells with EBow-like sustain, long delay | done |
| 334 | 720 | In Bloom (riff) | Nirvana | Kurt Cobain | Nevermind (1991) | NEEDS-RESEARCH 2026-10-29 -- Vig's Mojo retrospective (livenirvana) covers In Bloom (tuned 'down to D or maybe even C sharp', quick second take) but names no amp or pedal for it; album-wide he lists a Mesa Boogie, rented Bassman/AC30/Marshall, Small Clone. The row's Studio .22 + DS-1 is Cobain's live rig. Needs a track-level source. Fender Jaguar/Mustang → Mesa/Boogie Studio .22, Boss DS-1 distortion | needs-research |
| 358 | 720 | Blackened (rhythm) | Metallica | James Hetfield | ...And Justice for All (1988) | SHIPPED 2026-11-04 as hetfield-blackened-rhythm. Album-level: ESP MX220/EMG 81 -> Mark IIC+ -> B&B EQ in amp loop (Rasmussen, Tape Op + SOS), two cabs, SM7 + U87 close. CORRECTION: Strategy 400 / ADA MP-1/MQ-1 are the Damaged Justice tour rig (MP-1 is Hammett's clean on One), not the studio chain. Track facts: reversed harmonised intro, ~190 BPM, Newsted riff. ESP Explorer w/ EMG 81 → Mesa/Boogie Mark IIC+ preamp into Strategy 400 power amp, ADA MP-1/MQ-1 in rack; dry tracked, EQ-scooped | done |
| 373 | 720 | Raining Blood (rhythm) | Slayer | Kerry King / Jeff Hanneman | Reign in Blood (1986) | SHIPPED 2026-11-04 as slayer-raining-blood-rhythm. CORRECTION: Mockingbird is King only; Hanneman played a B.C. Rich Bich (Kahler Pro); both Super Distortions -> probably-stock JCM800 2203s (Guitar.com, Guitar World). No reverb (Rubin). Eb standard (MusicRadar). No pedals confirmed; King's Boss EQ is live-only. B.C. Rich Mockingbird → Marshall JCM800 2203; forehead-hitting dry thrash | done |
| 520 | 720 | Take Me Out (riff) | Franz Ferdinand | Nick McCarthy / Alex Kapranos | Franz Ferdinand (2004) | NEEDS-RESEARCH 2026-11-04 -- amp is solid (Sound on Sound June 2004, Tore Johansson: nearly all guitar parts through Kapranos's old Selmer valve combo and Bob Hardy's Fender Bassman 100, live room at Gula Studion, echoes on the track) but NO 2003-04 source names either guitarist's guitar; every model found ('66 Tele, '73 Tele Deluxe, McCarthy SG) is 2013+ Premier Guitar. Vox/Carr/hollowbody in this row are unsupported (Carr is 2013-era). Needs a 2004-era interview naming the Gula guitars + Selmer model. Kapranos's hollowbody/McCarthy guitar → Vox/Carr-style combo, dry overdriven half-time disco-rock riff | needs-research |
| 267 | — | Yellow (verse→chorus) | Coldplay | Jonny Buckland | Parachutes (2000) | Buckland's Fender Telecaster → Vox AC30, light overdrive, warm jangly cleans | done |
| 782 | 720 | Mississippi Queen (riff) | Mountain | Leslie West | Climbing! (1970) | NEEDS-RESEARCH 2026-11-04 -- guitar verified ('56 single-cut Les Paul Junior, single P-90; Guitar Player x2), Record Plant Studio A NYC. But the AMP conflicts across two Leslie West quotes, both in Guitar Player: Sunn Coliseum PA head + four Eminence 4x12s ('that's the amp I used on Mountain Climbing, which included Mississippi Queen') vs 'a Les Paul TV Jr. into a 50-watt Marshall' for the one rhythm track. Needs an independent session/engineer account or the Climbing! reissue liner notes. '50s Les Paul Junior (single P-90) → Sunn Coliseum head, 4x12s w/ Eminence | needs-research |
| 920 | 720 | When I Come Around (riff) | Green Day | Billie Joe Armstrong | Dookie (1994) | SHIPPED 2026-11-04 as armstrong-when-i-come-around-riff. Album-level Dookie rig (same sources as armstrong-basket-case-rhythm): Blue Fernandes (L-500XL) -> Cavallo's Dookie-mod 1959SLP, SM57 + MD421 + U87 room, Eb, no pedals. Track: G-flat major (Wikipedia) confirms Eb shapes; no track-specific gear or gain note exists. 'Blue' Strat → modded Marshall 1959SLP ("Pete"), single-amp punk crunch | done |
| 935 | 720 | Misery Business (riff) | Paramore | Josh Farro | Riot! (2007) | NEEDS-RESEARCH 2026-11-04 -- Josh Farro is the sole credited guitarist (Wikipedia), but the Tele Deluxe -> JCM2000 DSL + Dual Rectifier sketch resolves to ONE era-level source (guitar.com retrospective) that does not say it was the recording rig; Equipboard/Uber are undated rig lists. Tuning unconfirmed (tabs conflict). Needs a 2007-08 Bendeth/Korneff/Farro session source. Telecaster Deluxe humbucker → Marshall JCM2000 DSL + Mesa Dual Rectifier, snappy pop-punk | needs-research |
| 297 | 590 | The Middle (riff) | Jimmy Eat World | Tom Linton / Jim Adkins | Bleed American (2001) | SHIPPED 2026-11-04 as adkins-the-middle-riff. CORRECTION: no Strat, no Mesa. Guitar World (2026 Bleed American feature): Adkins Les Paul Studio -> 1979 Marshall JMP Super Lead; Linton SG -> Orange AD140; AC30 + Princeton for overdubs. Solo: 'most likely an American Standard Telecaster into a Fender Champ' (Adkins, MusicRadar). Drop D is tab-level only -- verify. Strat/Tele → Mesa/Marshall, bright palm-muted riff, punchy power-chord chorus | done |
| 340 | 590 | Glycerine (clean) | Bush | Nigel Pulsford | Sixteen Stone (1994) | NEEDS-RESEARCH 2026-11-11 -- backlog row is wrong: Gavin Rossdale plays the main part (Mix Classic Tracks credits Rossdale guitar+vocal; Pulsford lead/string arrangements), tone is DISTORTED not clean (Rossdale: 'a ballad with a distorted guitar'), Westside Studios London not Sarm West. Langer says Rossdale's guitars were re-cut through a Marshall 50 (implied for this song, not stated). No source names the guitar model, pedal or tuning; Strat Plus/Tremoverb/CS-3 unsupported. Needs a 1994-95 Rossdale gear source. '89 Fender Strat Plus → Mesa/Boogie Tremoverb clean channel, Boss CS-3 compressor, simple and dry | needs-research |
| 640 | 590 | Eye of the Tiger (riff) | Survivor | Frankie Sullivan | Eye of the Tiger (1982) | NEEDS-RESEARCH 2026-11-11 -- Sullivan quote 'Les Paul into a 50-watt Marshall JMP' (Guitar Player, excerpt only) describes the Chicago Recording Co. DEMO (1 Feb 1982), not the Rumbo Recorders album take; musicplayers says 100W JMP (secondhand). No Strat source. Needs the full Guitar Player piece + album-version gear. Strat + Les Paul → 100W Marshall JMP, tight muted chug | needs-research |
| 704 | 590 | I Walk the Line (boom-chicka rhythm) | Johnny Cash | Luther Perkins | single (1956) | NEEDS-RESEARCH 2026-11-11 -- Esquire documented (Premier Guitar 1953 Esquire; bought used from O.K. Houck, NOT borrowed), but amp is undocumented for April 1956: Silvertone 1300 (Marshall Grant, forum-sourced) vs a Ray Butts EchoSonic reportedly bought Jan 1956; no Champ source. Paper-in-the-strings was CASH's guitar, not Perkins'. Needs a Sun-session history (Escott/ScottyMoore.net) naming the amp. Borrowed '55 Fender Esquire → Fender Champ, palm-muted single-note "boom-chicka," paper threaded in strings for damping | needs-research |
| 722 | 590 | Wichita Lineman (solo) | Glen Campbell | Glen Campbell (w/ Carol Kaye's instrument) | single (1968) | NEEDS-RESEARCH 2026-11-11 -- Campbell on Carol Kaye's borrowed six-string Danelectro bass is documented (Kaye FAQ via Wikipedia; Library of Congress Registry essay), but exact model (Longhorn tagged 'better source needed'), amp and tremolo source are undocumented. Studio is CAPITOL (Studio A), not United Western; basics 27 May 1968, Al De Lory producer. Fender Bass VI is a TV-appearance mix-up. Danelectro six-string bass (Bass VI-style) → Fender amp w/ tremolo, deep tremolo-quivered melodic solo | needs-research |
| 779 | 590 | Barracuda (riff) | Heart | Roger Fisher | Little Queen (1977) | SHIPPED 2026-11-11 as fisher-barracuda-riff. Fisher (WoodyTone interview): 'A Strat - not sure about the year', 'I think it was a Music Man head', small custom 2x12 w/ Celestions, Phoenix Systems KIT flanger (probably in the amp loop, slowest speed). Mix Classic Tracks: Kaye-Smith Seattle Feb-Apr 1977, Flicker's M69 + room-condenser practice. Orange/Marshall claims are secondhand. Stratocaster → Music Man head (6L6) into 2x12 Celestions, homemade flanger | done |
| 814 | 590 | Heartbreaker (solo) | Led Zeppelin | Jimmy Page | Led Zeppelin II (1969) | SHIPPED 2026-11-11 as page-heartbreaker-solo. Les Paul + Marshall is Page's own claim (GW 1998), disputed by Pilkington's On Track (Rickenbacker amp per others present); recipe says so. Solo cut separately at Atlantic Studios NYC; 'Super Lead 100' and 'first Marshall track' are NOT documented (Page: first Les Paul+Marshall combination). '59 Les Paul Standard → Marshall Super Lead 100, first Marshall-recorded track, unaccompanied break | done |
| 815 | 590 | Ten Years Gone | Led Zeppelin | Jimmy Page | Physical Graffiti (1975) | NEEDS-RESEARCH 2026-11-11 -- no primary source names the guitars or amp for this track; guitar.com's EDS-1275 claim is unsourced; '59 LP unverified. ~14 harmony guitar tracks per Wikipedia/Guitar World (not a direct Page quote). Headley Grange Jan-Feb 1974 (Nevison), orchestration prepared at Page's home studio (Rolling Stone 2015). '59 Les Paul → Marshall, ~14 overdubbed harmony-guitar layers | needs-research |
| 924 | 590 | Dammit (riff) | Blink-182 | Tom DeLonge | Dude Ranch (1997) | NEEDS-RESEARCH 2026-11-11 -- 'Sticker Strat' (sticker-heavy Strat, guitar.com) OK, but pickup conflicts (Invader per guitar.com 'if he remembers correctly' vs X2N per Equipboard contributor) and amp rests on an undated clip ('the Marshall and a Mesa Boogie', JCM800 2203 visible; no Mesa model). Big Fish Studios, Trombino, Dec 1996-Jan 1997. Needs the MusicRadar DeLonge Dude Ranch interview. 'Sticker' Strat w/ DiMarzio X2N bridge humbucker → Mesa Boogie, single-pickup buzz | needs-research |
| 926 | 590 | All the Small Things (riff) | Blink-182 | Tom DeLonge | Enema of the State (1999) | SHIPPED 2026-11-18 as delonge-all-the-small-things-riff. Strat → Mesa Triple Rectifier (Wikipedia/Gear Secrets citation, Bonedo, MusicRadar); JCM900 reported, blend vs separate takes undocumented; Royer R-121 mic per Equipboard. Rig is album-level, not track-specific. | done |
| 227 | 480 | Limelight (solo) | Rush | Alex Lifeson | Moving Pictures (1981) | SHIPPED 2026-11-18 as lifeson-limelight-solo. Hentor Sportscaster (modified Strat, humbucker + Floyd) → Marshall 100W + Club & Country combo, tape-loop delay off the 2-track, amps set up outdoors at Le Studio (Guitar World Hentor feature, MusicRadar, Guitar Player, 1981 Circus). | done |
| 327 | 480 | Fell on Black Days (leads) | Soundgarden | Kim Thayil | Superunknown (1994) | NEEDS-RESEARCH 2026-11-11 -- backlog row is wrong: song is in STANDARD tuning (Wikipedia Superunknown tuning list), not EBBBBB; EHX Micro POG didn't exist in 1993; Thayil as main player unverified (Cornell wrote it; Cornell reportedly tracked most Superunknown rhythms). No source ties a guitar or amp to this track. Bad Animals Seattle Jul-Sep 1993, Beinhorn/Corsaro. Guild S-100 → Mesa Dual Rectifier, EHX Micro POG/chorus textures, EBBBBB-ish detune | needs-research |
| 352 | 480 | Far Behind (riff/leads) | Candlebox | Peter Klett | Candlebox (1993) | SHIPPED 2026-11-18 as klett-far-behind-riff. Klett (Guitar World 2026): Peavey VTM120 + Marshall Mosfet + Ibanez Tube Screamer + '1987' Les Paul Classic (year conflicts with the ~1990 Classic launch, noted). Album take is the April 1992 Robert Lang demo. JC-120 cleans per Equipboard. | done |
| 356 | 480 | Hangar 18 (dual solo) | Megadeth | Marty Friedman / Dave Mustaine | Rust in Peace (1990) | SHIPPED 2026-11-11 as mustaine-hangar-18-solo. Mustaine: Jackson King V (JB/Jazz, fixed Kahler) -> Marshall JCM800s, all knobs dimed for leads (Guitar World + Total Guitar). Friedman: black '85 Kelly single SH-4 (Real Sound), Bogner Triple Giant (MusicRadar, single source). Standard tuning (Wikipedia). ADA preamp has NO source -- dropped. Solo-by-solo order of the 11 trades undocumented. Jackson KV/soloist → Marshall, ADA preamp; tight high-gain | done |
| 359 | 480 | Harvester of Sorrow (rhythm) | Metallica | James Hetfield | ...And Justice for All (1988) | SHIPPED 2026-11-11 as hetfield-harvester-of-sorrow-rhythm. Album-level Justice rig (same sources as hetfield-blackened-rhythm: ESP MX220/EMG -> Mark IIC+ -> B&B EQ in loop, Rasmussen Tape Op + SOS). Track facts: ~92 BPM, first Justice single (Aug 1988), verse riffs from Hetfield's 1987 Dyer's Eve demo (Wikipedia). Strategy 400 = tour rig. Tuning tab-level only. Gibson/ESP Explorer → Mesa Mark IIC+ "Crunchberries," Strategy 400; midrange-cut grind | done |
| 374 | 480 | South of Heaven (intro/rhythm) | Slayer | Jeff Hanneman / Kerry King | South of Heaven (1988) | NEEDS-RESEARCH 2026-11-11 -- studio facts solid (Hit City West + Chung King, Dec 1987-Feb 1988, Rubin/Andy Wallace) but NO 1988 source for either player's guitar or amps; B.C. Rich/JCM800 claims are Reign in Blood-era or generic. Hanneman's stickered Jackson Soloist is 'South of Heaven era' (one collector, GW). First Slayer album with undistorted guitars (Hanneman via Loudwire). Needs Decibel Hall of Fame #101 (Jan 2013). B.C. Rich → Marshall JCM800 2203 + 4x12; slower, menacing grind | needs-research |
| 386 | 480 | Domination (rhythm) | Pantera | Dimebag Darrell | Cowboys from Hell (1990) | NEEDS-RESEARCH 2026-11-11 -- Randall RG-100ES on CFH is one Guitar World article (plus an unopened 1992 Dime quote about the 'carpeted Randall'); Dean ML/L-500 is not tied to the 1990 sessions; Furman PQ-3 + MXR 6-band + MXR 126 doubler are his 'original rig' (GW) but undated; tuning undocumented. Pantego Sound, Terry Date. Needs a 1990-92 Dime interview naming the CFH guitar. Dean ML → Randall RG-100ES, MXR 6-band EQ; staccato breakdown | needs-research |
| 401 | 480 | Midnight Rider (slide) | The Allman Brothers Band | Duane Allman | Idlewild South (1970) | SKIPPED 2026-11-18. Premise wrong: studio Midnight Rider has NO Duane slide. Duane plays acoustic rhythm; Dickey Betts plays the electric lead (Guitar Player; Wikipedia citing Alan Paul's One Way Out). Neither the acoustic model nor Betts' 1970 studio rig is documented. Re-target options: Betts' lead, or Duane's slide on 'Don't Keep Me Wonderin'' (uDiscover). | needs-research |
| 423 | 480 | Tuesday's Gone (slide/lead) | Lynyrd Skynyrd | Gary Rossington | Pronounced (1973) | SHIPPED 2026-11-18 as rossington-tuesdays-gone-lead. CORRECTION: no slide on the studio track; Rossington's lead uses slide-like bends (Guitar Player album lesson). Ed King plays guitar fills, Kooper bass. '59 LP 'Bernice' (Premier Guitar/Vintage Guitar; Equipboard says '69 Goldtop, flagged) → Marshall 100W (era-documented, not track-specific). | done |
| 473 | 480 | What I Got (rhythm) | Sublime | Bradley Nowell | Sublime (1996) | SKIPPED 2026-11-18. Premise wrong: the album part is ACOUSTIC, and MusicBrainz credits acoustic guitar to Miguel Happoldt (Kahne-produced Total Access sessions); no Nowell guitar credit on the track, no guitar model or mic documented. Strat → Twin sketch has no support. The Leary-produced 'What I Got (Reprise)' credits Nowell on acoustic but gear is also undocumented. | needs-research |
| 507 | 480 | 505 (build) | Arctic Monkeys | Jamie Cook / Alex Turner | Favourite Worst Nightmare (2007) | SKIPPED 2026-11-18. Premise wrong: Alex Turner plays Hammond organ on 505; guitars are Jamie Cook + Miles Kane (lead line). No credible source for the studio guitar rig (Strat/AC30/outro fuzz all unsupported; only crowd-sourced Equipboard video sightings). Needs a 2007 Cook/Kane/Ford/Crossey interview. | needs-research |
| 559 | 480 | Black Magic Woman / Gypsy Queen (lead) | Santana | Carlos Santana | Abraxas (1970) | 1968 Gibson Les Paul → Fender Twin Reverb, singing sustain, vibrato-laden lead | done |
| 810 | 480 | Black Magic Woman | Fleetwood Mac | Peter Green | single (1968) | "Greeny" '59 Les Paul (documented) → amp NOT documented. 2026-11-29: Orange Matamp is wrong for a Feb 1968 session (first OR100s Nov 1968); engineer Mike Ross says the band was mainly DI'd into the desk; "fingers" unverified | needs-research |
| 812 | 480 | Good Times Bad Times | Led Zeppelin | Jimmy Page | Led Zeppelin (1969) | '59 "Dragon" Telecaster → Supro Coronado 1690T, Leslie-style stutter solo, no fuzz | done |
| 930 | 480 | Welcome to the Black Parade (lead) | My Chemical Romance | Ray Toro | The Black Parade (2006) | Les Paul Standard w/ Duncan Phat Cat P90s → Marshall JCM800 + Ibanez TS9 boost | done |
| 932 | 480 | Helena (lead) | My Chemical Romance | Ray Toro | Three Cheers for Sweet Revenge (2004) | Studio rig NOT documented. 2026-11-29: only era-level sightings (Epiphone Elitist Les Paul, TSL100 by fan video ID); no Benson/Plotnikoff/Toro account of the sessions; a JVM410H claim online is impossible (JVM launched 2007) | needs-research |
| 976 | 480 | Just Like Heaven (intro) | The Cure | Robert Smith | Kiss Me Kiss Me Kiss Me (1987) | Studio rig NOT documented. 2026-11-29: nothing ties a Jazzmaster or JC-120 to this track; Boss CH-1 did not exist until 1989; who played the descending lead (Smith or Thompson) is itself undocumented | needs-research |
| 300 | 390 | Hysteria (riff) | Muse | Matt Bellamy | Absolution (2003) | Bellamy's Manson → Marshall, fuzz + Big Muff-style riff over bass-driven groove | done |
| 323 | 390 | Spoonman (riff) | Soundgarden | Kim Thayil | Superunknown (1994) | Studio rig NOT documented for this track. 2026-12-02: no song-specific source; the riff is most likely Cornell's (GW 2019: Cornell cut almost all rhythm parts, via Marshall JMP + Mesa Dual Rectifier blend), not Thayil's; Thayil himself is unsure whether Superunknown was Peavey VTMs or Mesas; CAE boost is his 2012 rig (anachronistic); 'behind-the-bridge harmonics' unsupported | needs-research |
| 325 | 390 | Outshined (riff) | Soundgarden | Kim Thayil | Badmotorfinger (1991) | Guild S-100 → Peavey VTM-120 + Music Man HD-130, Drop-D heavy groove | done |
| 337 | 390 | Mayonaise (layered rhythm) | Smashing Pumpkins | Corgan/Iha | Siamese Dream (1993) | Strat + Les Paul Custom → twin Marshall JCM800s, Big Muff wash, shimmering clean layers | done |
| 302 | — | Knights of Cydonia (lead) | Muse | Matt Bellamy | Black Holes and Revelations (2006) | Bellamy's Manson MIDI → Marshall, Whammy + fuzz, galloping surf lead | done |
| 349 | 390 | Bound for the Floor (riff) | Local H | Scott Lucas | As Good as Dead (1996) | Studio amp NOT documented. 2026-12-02: Matchless Super Chief/AC15/Marshall cabs and the SG-bridge mod are the 2012 MusicRadar live rig; 1996 session guitar was a worn Japanese Strat (Spin 2026); Sun-Times 1996 says a real bass was used on some album cuts, track unknown; DOD FX59/FX20-B tie only via Equipboard auction captions | needs-research |
| 372 | 390 | Angel of Death (rhythm) | Slayer | Jeff Hanneman / Kerry King | Reign in Blood (1986) | B.C. Rich (Hanneman Bich / King Mockingbird w/ DiMarzio Super Distortion) → Marshall JCM800 2203 + stock 4x12, TS boost, Boss GE-10 EQ; dry, reverb-less | done |
| 305 | — | Would? (riff) | Alice in Chains | Jerry Cantrell | Dirt (1992) | Cantrell's G&L Rampage → Bogner Fish preamp/Mesa, drop-D, wah NEEDS-RESEARCH 2026-09-27 -- this row cannot inherit the Dirt session gear, which is the trap it sets. 'Would?' was produced by Rick Parashar at London Bridge Studio in Seattle for the Singles soundtrack, months before the Dave Jerden sessions that made the rest of the album, so the three-amp frequency split documented for Dirt does not describe this track. No source found names the amp on the Parashar session. The Blue Dress G&L Rampage is safe; the amp is not. cantrell-rooster-lead shipped this run and carries the Jerden method properly -- do not copy it onto this row. Also the 'drop-D' here is unverified: Rooster and most of Dirt are a half step down in standard. | needs-research |
| 309 | — | Rooster (intro/leads) | Alice in Chains | Jerry Cantrell | Dirt (1992) | G&L Rampage "Blue Dress" (Duncan JB) → Bogner-modded Marshall/Rockman-blend rhythm, EHX Small Stone phaser + flanger over intro | done |
| 556 | 390 | China Cat Sunflower (lead) | Grateful Dead | Jerry Garcia | Europe '72 (1972) | "Alligator" 1957 Strat + Alembic Stratoblaster → Fender Twin Reverb, bell-clear single-coil runs | done |
| 604 | 390 | Still Got the Blues (title / slow) | Gary Moore | Gary Moore | Still Got the Blues (1990) | 1959 Les Paul "Stripe" neck pickup → Marshall JTM45 + 1960B, Marshall Guv'nor boost | done |
| 610 | 390 | Sweet Dreams (Roy Buchanan / slow) | Roy Buchanan | Roy Buchanan | Roy Buchanan (1972) | SHIPPED 2026-12-09 as buchanan-sweet-dreams-lead. Stock 1953 Tele 'Nancy' (bridge) → Fender Vibrolux Reverb 2x10 wide open (his 1976 Guitar Player quote; era-level, not session-specific); no pedals, swells/wah sounds from guitar knobs. Record Plant East, Siegel/Yakus | done |
| 652 | 390 | You Give Love a Bad Name (solo) | Bon Jovi | Richie Sambora | Slippery When Wet (1986) | SKIPPED 2026-12-09. Studio rig NOT documented: no Sambora/Fairbairn/Bob Rock source names the Slippery When Wet amp, guitar for this track or effects; Kramer Baretta is tour-level (Bon Jovi archive); DiMarzio PAF claim is an unsourced forum post; Mesa Rectifier is anachronistic (c.1989-91). Lead: 1986-87 GW/GP Sambora interviews | needs-research |
| 665 | 390 | Round and Round (solo) | Ratt | Warren DeMartini | Out of the Cellar (1984) | SHIPPED 2026-12-09 as demartini-round-and-round-solo. Charvel 'Bomber'/'Bloody Skull' → Marshall Super Lead + Fender Super Champ (Guitar Player); solo tones = Super Champ into one 200W EV in an Orange 4x12, close-miked (WoodyTone 2010). No pedals; tuning undocumented | done |
| 785 | 390 | Stranglehold (lead) | Ted Nugent | Ted Nugent | Ted Nugent (1975) | SKIPPED 2026-12-09. 1975 amp NOT documented: Twin Reverb + Bell 15RV is Nugent's own Cat Scratch Fever (1977) account; Super Twins/Dual Showman 2x15 is the live rig. Byrdland for the solo rests on uncited Wikipedia. Documented: Sound Pit Atlanta, Werman built delay/tape-slap 'duet' echoes in the mix. Lead: 1975-76 Guitar Player interview or sleeve scan | needs-research |
| 910 | 390 | Monster (lead/riff) | Skillet | Ben Kasica | Awake (2009) | SKIPPED 2026-12-09. Studio rig NOT documented: Kasica is the only credited guitarist, but no source names Awake session guitars/amps (Dual Rectifier/Les Paul claims are unsourced Guitar Chalk; PRS/Vox/Recto sightings are live). Marshall 1987X, TS and gate have no source. Lead: Plotnikoff/Benson session interview | needs-research |
| 925 | 390 | What's My Age Again? (riff) | Blink-182 | Tom DeLonge | Enema of the State (1999) | SHIPPED 2026-12-09 as delonge-whats-my-age-again-riff. Album-level Enema rig, same as delonge-all-the-small-things-riff: humbucker Strat → Mesa Triple Rectifier + reported JCM900, R-121 reported (Equipboard); no song-specific session source; Invader is the 1999 signature model | done |
| 998 | 390 | Here Comes Your Man (jangle) | Pixies | Joey Santiago | Doolittle (1989) | SHIPPED 2026-12-09 as santiago-here-comes-your-man-riff. CORRECTION: Telecaster doubled with a Rickenbacker 12-string (Santiago, Guitar Player) → his Marshall, model undocumented, no pedals; Norton: Marshalls/Peaveys, SM57/414. ES-345 + Vibrolux was his 2014 live rig (Reverb) | done |
| 258 | 320 | Say It Ain't So (clean→crunch) | Weezer | Rivers Cuomo | Weezer (Blue Album) (1994) | SHIPPED 2026-12-09 as cuomo-say-it-aint-so-chorus. CORRECTION: no Strat (Warmoth swapped out by Ocasek). Clean part on Ocasek's red Jaguar (Chris Shaw via Weezerpedia; Twin unconfirmed); crunch = Ocasek's Les Paul Jr/Special → Mesa Mark I into 1968 Marshall 4x12 at low volume; no pedals; Eb tuning (Guitar.com, album-level) | done |
| 332 | 320 | Serve the Servants (riff) | Nirvana | Kurt Cobain | In Utero (1993) | SHIPPED 2026-12-16 as cobain-serve-the-servants-riff. CORRECTION: no Mustang evidence; Albini recalls a Univox Hi-Flier (Aaron Rash: Hi-Flier Phase II, stock pickups) + Veleno. Battered Fender Quad Reverb (own 4x12, worn tubes) + Tech 21 SansAmp confirmed album-level (Albini, MusicRadar). Single live take; pedal kicked on for loud section | done |
| 360 | 320 | The Thing That Should Not Be (rhythm) | Metallica | James Hetfield | Master of Puppets (1986) | SHIPPED 2026-12-16 as hetfield-thing-that-should-not-be-rhythm. 1985 Jackson King V (Invaders, not EMG) → Mark IIC+ as preamp → 100W Marshall power amp (JCM800 vs 2203 disputed) → two 4x12s. Down-tuned (first time); D standard per transcriptions. 'Kill Bon Jovi' sticker is 1987, anachronistic in older Puppets recipes | done |
| 362 | 320 | Welcome Home (Sanitarium) (clean intro) | Metallica | Kirk Hammett / James Hetfield | Master of Puppets (1986) | Clean-intro rig NOT documented. 2026-12-16: JC-120 for the cleans is backed only by Roland marketing copy and a pedal-retailer blog, no interview or Rasmussen account; player and guitar of the intro unnamed; 'Explorer' unsupported. Re-queue if the 1991 Guitar World 'Prime Cuts' text or a Rasmussen quote on the cleans surfaces | needs-research |
| 424 | 320 | Gimme Three Steps (twin leads) | Lynyrd Skynyrd | Allen Collins & Gary Rossington | Pronounced (1973) | Studio amps NOT documented. 2026-12-16: Collins rhythm / Rossington leads confirmed (Guitar Player, liner credits; Ed King on bass). Firebird + '59 LP album-level (uDiscover). No source names Pronounced amps; Marshalls documented only for the later Sweet Home Alabama session (SOS); 1959T/JBL claims are Equipboard-grade and conflict. Re-queue if a Langford/Kooper amp account turns up | needs-research |
| 482 | 320 | La Bamba (rhythm) | Los Lobos | David Hidalgo / Cesar Rosas | La Bamba OST (1987) | Amp NOT documented. 2026-12-16: solo is Cesar Rosas on a 1960 slab-board Strat (Vintage Guitar, Rosas). No source names any amp for the 1987 Record Plant/Mitchell Froom session; Deluxe Reverb is Hidalgo's modern rig; ES-335 unsupported. Re-queue if a Froom or Rosas account of the session amp surfaces | needs-research |
| 532 | 320 | Float On (riff) | Modest Mouse | Isaac Brock | Good News for People Who Love Bad News (2004) | Amp/effects NOT documented. 2026-12-16: the strummed riff is Dann Gallucci (capo 6, Telecaster Deluxe), Brock plays the palm-muted melody (Guitar.com). Only 'Fender amps', no model; Micro POG postdates 2004 and no octave/chorus is documented. Re-queue if a Gallucci gear interview or the 2026 GQ piece names the amp | needs-research |
| 636 | 320 | Hold the Line (riff/solo) | Toto | Steve Lukather | Toto (1978) | SHIPPED 2026-12-16 as lukather-hold-the-line-riff. CORRECTION: no Marshall. '71 Les Paul Deluxe main track ('58 Goldtop on solo, hedged) → Rivera-modded blackface Fender Deluxe Reverb, guitar on 10 (Guitar.com 2026 + Vintage Guitar 2000). Doubling is the solo's harmony punch-ins, not the riff | done |
| 713 | 320 | El Paso (lead fills) | Marty Robbins | Grady Martin | Gunfighter Ballads (1959) | Guitar NOT documented. 2026-12-16: April 7 1959, Bradley studio, Martin + Jack Pruett confirmed. Nylon vs steel string is disputed (obits say gut; Harold Bradley via Steel Guitar Forum hearsay says Jim Glaser's borrowed steel-string); no make named; no amp (acoustic part). Bigsby/Gibson/amp claims unsupported | needs-research |
| 817 | 320 | Pinball Wizard (intro) | The Who | Pete Townshend | Tommy (1969) | SHIPPED 2026-12-23 as townshend-pinball-wizard-rhythm. Page covers the ELECTRIC part (strummed intro is a 1968 J-200 acoustic). SG Special (session photos; Owsinski allows ES-355) into customised Sound City L100, one 4x12 each; true Hiwatts came Aug 1969. Mostly clean with delayed reverb (Owsinski, isolated track). Morgan vs IBC disputed | done |
| 858 | 320 | Unchained (riff) | Van Halen | Eddie Van Halen | Fair Warning (1981) | SHIPPED 2026-12-16 as evh-unchained-riff. MXR M-117 settings straight from EVH (GW 2015: knobs ~11 o'clock, regen full, toggled); drop D flat; Sunset Sound/Templeman/Landee. Variac'd '67-68 Super Lead era-level. Recording guitar undocumented (striped 'Unchained' Boogie Bodies is tour/video). 'Frankenstrat loaded with flanger' was garbled | done |
| 927 | 320 | Fat Lip (riff) | Sum 41 | Dave Baksh | All Killer No Filler (2001) | Studio amps NOT documented. 2026-12-23: only Equipboard user claims (Whibley Dual Rectifier, which contradict themselves about the video); no source for a JCM2000 or PRS on the sessions. Leads: Stereogum 20th-anniversary Q&A has no gear; try 2001-02 GW/Total Guitar or a Jerry Finn session account | needs-research |
| 988 | 320 | Psycho Killer (clean lines) | Talking Heads | David Byrne | Talking Heads: 77 (1977) | Amp NOT documented. 2026-12-23: Ed Stasium (Mix Classic Tracks) says Byrne was mostly on a Gibson, some Strat, amp miked with probably a 57 and an 87, but names no amp. JC-120 unsupported. Re-queue if Stasium, Harrison or Byrne names the Sundragon amp | needs-research |
| 991 | 320 | Just What I Needed (solo) | The Cars | Elliot Easton | The Cars (1978) | SHIPPED 2026-12-16 as easton-just-what-i-needed-solo. CORRECTION: Ampeg V-2 (not V4) into a Marshall cab; no Twin (Ocasek's, My Best Friend's Girl); NO pedals (Easton brought a Boss chorus + Morley, used neither). '77 LP Standard w/ Super Distortions. Chorus sound = Baker double-tracking with tape-speed shift; three-mic blend | done |
| 265 | 260 | When You Were Young (anthem lead) | The Killers | Dave Keuning | Sam's Town (2006) | SHIPPED 2026-12-23 as keuning-when-you-were-young-lead. CORRECTION: Strat take was scrapped; Starcaster into Hiwatt head + Laney head + Hot Rod DeVille, each isolated/miked/tracked separately (Keuning, Guitar Player, song-specific). No delay documented | done |
| 292 | 260 | Slide (open-tuning riff) | Goo Goo Dolls | Johnny Rzeznik | Dizzy Up the Girl (1998) | Studio guitar and amp NOT documented. 2026-12-23: tuning IS documented as DADGDD, .054 .042 .032 .024 .012 .012 (Guitar World). No source names the Dizzy Up the Girl amp; Matchless HC-30 is an artist-page listing. Re-queue on a Cavallo or Rzeznik session account | needs-research |
| 299 | 260 | Soul Meets Body (clean) | Death Cab for Cutie | Chris Walla | Plans (2005) | Plans rig NOT documented. 2026-12-23: MusicRadar podcast covers Narrow Stairs gear, Tape Op piece predates Plans. No guitar or amp named for this song. Lead: Mix magazine 2005 Death Cab feature (not opened) | needs-research |
| 303 | 260 | Supermassive Black Hole (riff) | Muse | Matt Bellamy | Black Holes and Revelations (2006) | LEAD 2026-12-23: Bellamy says the riff relies on DI'd fuzz, no amp (Guitar World 2022), so the sketch is right on fuzz but the page needs a no-cab exemption in audit-recipes.ts (like page-black-dog-riff) and a source for the actual fuzz. Rich Costey's Mix With The Masters video covers this song | queued |
| 313 | 260 | Dam That River (riff) | Alice in Chains | Jerry Cantrell | Dirt (1992) | SHIPPED 2026-12-23 as cantrell-dam-that-river-riff. Drop Db (MusicRadar; Cantrell cites this song, GW). Album-level Jerden split: Bogner Fish/VHT, Bogner Ecstasy, Rockman direct, doubled. Leads used Jerden's modded 1988 Marshall | done |
| 331 | 260 | Pennyroyal Tea (verse/chorus) | Nirvana | Kurt Cobain | In Utero (1993) | Song-level guitar NOT documented. 2026-12-23: Ground Guitar only guesses ('possibly Mustang'); a borrowed amp was used for clean guitars on the album (Guitar.com), song not named; no source for Small Clone on this track. Album rig already covered by cobain-serve-the-servants-riff | needs-research |
| 343 | 260 | Lightning Crashes (build/leads) | Live | Chad Taylor | Throwing Copper (1994) | Throwing Copper rig NOT documented for this song. 2026-12-23: Equipboard quotes an unopened Guitar World interview (Les Pauls, Jazzmaster, Strats; Diaz CD-100, Marshall JMP); Rotovibe and AC30 unsupported. Re-queue if that interview is found | needs-research |
| 361 | 260 | Disposable Heroes (rhythm) | Metallica | James Hetfield | Master of Puppets (1986) | SHIPPED 2026-12-23 as hetfield-disposable-heroes-rhythm. White Explorer with stock ceramic pickups (EMGs 1987) as main album guitar (Rasmussen, GW); IIC+ as preamp into 100W Marshall power amp; no pedals. Album-level, not song-specific | done |
| 367 | 260 | Peace Sells (main riff/solo) | Megadeth | Dave Mustaine / Chris Poland | Peace Sells... But Who's Buying? (1986) | Studio rig NOT documented. 2026-12-30: no source names the amps or the Rockman; King V is a user-photo claim, and Mustaine's own amp quote (GW) is about Killing Is My Business. Poland's guitar not found. Re-queue on a Mustaine, Poland, or Randy Burns gear interview | needs-research |
| 396 | 260 | Old (rhythm/breakdown) | Machine Head | Robb Flynn / Logan Mader | Burn My Eyes (1994) | 1994 guitar NOT documented. 2026-12-30: Flynn's stock 5150 'Bubba' is his long-time recording amp (GW Dear Guitar Hero) and Mader confirms 5150s, but no source names the Burn My Eyes guitars or an SD-1. Re-queue on a Colin Richardson or 1994 Flynn interview | needs-research |
| 435 | 260 | One of These Nights (solo) | Eagles | Don Felder | One of These Nights (1975) | SHIPPED 2026-12-23 as felder-one-of-these-nights-solo. CORRECTION: no Echoplex (Hotel California) and no Boss chorus (modern rig). '59 Les Paul into narrow-panel Tweed Deluxe (Felder, GW, song-specific); Criteria, Miami | done |
| 470 | 260 | Roxanne (rhythm) | The Police | Andy Summers | Outlandos d'Amour (1978) | SHIPPED 2026-12-30 as summers-roxanne-rhythm. Dry on purpose: Summers got the Echoplex around Christmas 1978 and chorus after it (Guitar Player), both after this April 1978 single. Twin + Phase 90 is period-level; he told MusicRadar he can't remember the amps on the records | done |
| 503 | 260 | Someday (lead) | The Strokes | Nick Valensi | Is This It (2001) | SHIPPED 2026-12-30 as valensi-someday-riff. Raphael (Sound on Sound): DeVille per guitarist, MD 421, API, no EQ, unchanged all month. '95 Riviera with P-94s. Sources disagree on who plays which line, so the page covers Valensi's rig only | done |
| 664 | 260 | Still of the Night (solo) | Whitesnake | John Sykes | Whitesnake (1987) | SHIPPED 2026-12-30 as sykes-still-of-the-night-solo. '78 Custom (Dirty Fingers) into two Coliseum heads, album-level. PCM41 is forum-only, so delay is marked our pick. Original Guitar World quote on this song not found | done |
| 670 | 260 | Lay It Down (main riff) | Ratt | Robbin Crosby | Out of the Cellar (1984) | CORRECTION: the song is on Invasion of Your Privacy (1985), not Out of the Cellar. 2026-12-30: Beau Hill says DeMartini bought about 25 Marshalls and they ended up using the same head as Out of the Cellar (Full in Bloom), but no source says who played the riff or on what guitar | needs-research |
| 690 | 260 | 18 and Life (intro/solo) | Skid Row | Dave "Snake" Sabo | Skid Row (1989) | SHIPPED 2026-12-30 as sabo-18-and-life-clean. CORRECTION: covers the CLEAN part, because Sabo names a JC-120 for this song (Guitar World). The solo is Scotti Hill, not Sabo (blue Jackson/red Spector, ADA MP-1). No Big Muff in the interview | done |
| 768 | 260 | Soothsayer (main theme) | Buckethead | Buckethead | Crime Slunk Scene (2006) | Gibson Buckethead Les Paul → Marshall JVM410H, Boss DD delay, soaring sustained leads | queued |
| 821 | 260 | Honky Tonk Women | The Rolling Stones | Keith Richards | single (1969) | Amp NOT documented. 2026-12-30: Richards himself: 'I really can't honestly say what it was, but the guitar was probably a Telecaster, maybe a Les Paul Jr.' (1989, timeisonourside.com). Open G is confirmed. Re-queue only if a Glyn Johns or Jimmy Miller account names the amp | needs-research |
| 906 | 260 | Meant to Live (riff) | Switchfoot | Jon Foreman / Drew Shirley | The Beautiful Letdown (2003) | LEAD 2026-12-30: one search found no source for the album's guitars or amps (only Equipboard and later live rigs). Try John Fields or a 2003 Guitar World piece | queued |
| 268 | 210 | Clocks (riff) | Coldplay | Jonny Buckland | A Rush of Blood to the Head (2002) | LEAD 2026-12-30: only general Hot Rod DeVille references; nothing ties an AC30 or a Strat to this song. Needs a Ken Nelson interview | queued |
| 271 | 210 | Hash Pipe (fuzz riff) | Weezer | Rivers Cuomo | Weezer (Green Album) (2001) | LEAD 2026-12-30: Equipboard has a Dual Rectifier plus a 100W Marshall on Green Album rhythms and links the black Warmoth to the era; Weezerpedia says several amps. No song-specific source and nothing on a fuzz. Needs a first-hand source | queued |
| 294 | 210 | Hey Jealousy (jangle) | Gin Blossoms | Jesse Valenzuela / Scott Johnson | New Miserable Experience (1992) | CORRECTION: lead guitar on the album is Doug Hopkins, fired near the end of the sessions; not Scott Johnson. 2026-12-30: Valenzuela kept Hiwatt and Marshall amps for recording and a Vibrolux for doubling (Vintage Guitar), not tied to this song. Open that interview before building | queued |
| 318 | 210 | Daughter (solo) | Pearl Jam | Mike McCready | Vs. (1993) | Fender Stratocaster → Marshall JCM800 2203 dirty / Fender Twin clean blend, TS-9 boost | queued |
| 329 | 210 | Heart-Shaped Box (verse/chorus) | Nirvana | Kurt Cobain | In Utero (1993) | LEAD 2026-12-30: Albini puts the battered Quad Reverb on nearly every In Utero song, miked with an RCA BK5 (MusicRadar); Polychorus on the solo is well sourced. Guitar is disputed (Veleno or Hi-Flier). Buildable next run | queued |
| 335 | 210 | Today (intro/riff) | Smashing Pumpkins | Billy Corgan | Siamese Dream (1993) | late-'80s Fender Strat → 1984 Marshall JCM800 (KT88s), EHX Op-Amp Big Muff into low-gain input | queued |
| 339 | 210 | Soma (clean/solo) | Smashing Pumpkins | Corgan/Iha | Siamese Dream (1993) | Strat lead + Iha Les Paul/E-Bow → JCM800 and Fender Twin clean, Big Muff for the solo | queued |
| 341 | 210 | Machinehead (riff) | Bush | Nigel Pulsford | Sixteen Stone (1994) | Strat Plus / '50s Les Paul Jr → Mesa Tremoverb, Boss DS-2 Turbo Distortion + Big Muff | queued |
| 353 | 210 | Sex Type Thing (riff) | Stone Temple Pilots | Dean DeLeo | Core (1992) | Gibson Les Paul Standard → Demeter tri-modal preamp/VHT power, Cry Baby wah, big detuned rhythm | queued |
| 387 | 210 | This Love (rhythm/solo) | Pantera | Dimebag Darrell | Vulgar Display of Power (1992) | Dean ML (Bill Lawrence) → Randall Century 200, MXR 6-band EQ, Rocktron Hush gate; clean-to-crushing dynamics | queued |
| 390 | 210 | I'm Broken (main riff) | Pantera | Dimebag Darrell | Far Beyond Driven (1994) | Dean ML → Randall Century 200 + Furman PQ-4 + MXR 6-band; lurching groove riff | queued |
| 415 | 210 | Fire on the Mountain (lead) | The Marshall Tucker Band | Toy Caldwell | Searchin' for a Rainbow (1975) | sunburst Les Paul, thumb → Twin Reverb-into-Marshall rig, smooth country-rock lead | queued |
| 434 | 210 | Rocky Mountain Way (slide/talk box) | Joe Walsh (Barnstorm) | Joe Walsh | The Smoker You Drink... (1973) | SHIPPED 2026-12-30 as walsh-rocky-mountain-way-slide. Open E Les Paul, chrome slide, tweed Champ, one take (Walsh, GP 1988 and GW 2012), one SM57 (Szymczyk). Guitar MODEL year not named. Talk box solo is a separate sound, not covered | done |
| 476 | 210 | Closer to the Sun (rhythm) | Slightly Stoopid | Miles Doughty / Kyle McDonald | Closer to the Sun (2005) | Fender-style electric → clean/overdriven tube amp, reggae upstroke with bluesy fills | queued |
| 505 | 210 | You Only Live Once (riff) | The Strokes | Nick Valensi / Albert Hammond Jr. | First Impressions of Earth (2006) | Riviera + Strat → Fender Hot Rod, layered clean-to-crunch octave riff | queued |
| 543 | 210 | White Room (verse/solo) | Cream | Eric Clapton | Wheels of Fire (1968) | "The Fool" psychedelic 1964 Gibson SG → cranked Marshall, Vox wah, vocal woman-tone leads | queued |
| 623 | 210 | Blue on Black (Kenny Wayne Shepherd / riff) | Kenny Wayne Shepherd | Kenny Wayne Shepherd | Trouble Is... (1997) | Fender Stratocaster → Fender Vibro-King / Dumble-style, Tube Screamer, slide-edged bends | queued |
| 635 | 210 | Separate Ways (lead) | Journey | Neal Schon | Frontiers (1983) | Gibson Les Paul Custom → Marshall, Echoplex slap | queued |
| 672 | 210 | Shout at the Devil (main riff) | Mötley Crüe | Mick Mars | Shout at the Devil (1983) | Gibson Les Paul Custom → Marshall Super Lead (plexi-style), Cry Baby wah for leads | queued |
| 740 | 210 | For the Love of God (main theme) | Steve Vai | Steve Vai | Passion and Warfare (1990) | Ibanez JEM → Carvin/Marshall, Eventide harmonizer, wah | queued |
| 795 | 210 | The Joker (slide/lead) | Steve Miller Band | Steve Miller | The Joker (1973) | Stratocaster → Fender Bassman-style amp, slide on the lead figure | queued |
| 851 | 210 | No One Like You (solo) | Scorpions | Matthias Jabs | Blackout (1982) | Gibson Explorer → 50W Marshall 1987, Cry Baby | queued |
| 933 | 210 | Sugar, We're Goin Down (solo) | Fall Out Boy | Joe Trohman | From Under the Cork Tree (2005) | Fender Telecaster → Orange Rockerverb/Thunderverb, sharp emo-pop lead | queued |
| 963 | 210 | Cute Without the 'E' (Cut from the Team) (riff) | Taking Back Sunday | John Nolan | Tell All Your Friends (2002) | Guild M-75 Aristocrat → Supro Thunderbolt + Boss DS-2, raw emo crunch | queued |
| 274 | 170 | Chocolate (clean riff) | The 1975 | Adam Hann | The 1975 (2013) | Hann's Jaguar → Hiwatt Custom 50, Strymon TimeLine delay, clean funky single-notes | queued |
| 312 | 170 | No Excuses (clean/leads) | Alice in Chains | Jerry Cantrell | Jar of Flies (1994) | G&L Rampage → semi-clean Bogner channel, Cry Baby GCB-95, light chorus shimmer | queued |
| 314 | 170 | Angry Chair (riff) | Alice in Chains | Jerry Cantrell | Dirt (1992) | G&L Rampage → Bogner-modded Marshall multi-amp wall, mid-scooped dirty rhythm | queued |
| 315 | 170 | Got Me Wrong (clean) | Alice in Chains | Jerry Cantrell | Sap (1992) | G&L Rampage → clean Bogner channel into Marshall cab, jangly arpeggios | queued |
| 319 | 170 | Animal (riff/solo) | Pearl Jam | Mike McCready | Vs. (1993) | Stratocaster → Marshall JCM800, TS-9 Tube Screamer into the dirty amp | queued |
| 324 | 170 | Rusty Cage (riff) | Soundgarden | Kim Thayil | Badmotorfinger (1991) | Guild S-100 → Peavey VTM-120 / Mesa Dual Rectifier, dropped/detuned riff | queued |
| 330 | 170 | Rape Me (riff) | Nirvana | Kurt Cobain | In Utero (1993) | Fender Mustang → Tech 21 SansAmp into Fender Quad Reverb, Boss DS-1 grit | queued |
| 351 | 170 | Shine (riff) | Collective Soul | Ross Childress | Hints Allegations and Things Left Unsaid (1994) | guitar → Peavey 5150 head + Peavey 4x12, thick driven power-chord rhythm | queued |
| 375 | 170 | Seasons in the Abyss (rhythm) | Slayer | Kerry King / Jeff Hanneman | Seasons in the Abyss (1990) | B.C. Rich Mockingbird → Marshall JCM800 2203; mid-boosted thrash | queued |
| 388 | 170 | Mouth for War (rhythm) | Pantera | Dimebag Darrell | Vulgar Display of Power (1992) | Dean ML → Randall Century 200, three-amp dry/flange/gain blend, MXR 6-band; percussive groove | queued |
| 394 | 170 | Roots Bloody Roots (main riff) | Sepultura | Andreas Kisser | Roots (1996) | ESP/Fernandes, drop-tuned (low C) → Mesa Triaxis + Strategy 500; nu-thrash low-end crush | queued |
| 408 | 170 | Jessica (lead) | The Allman Brothers Band | Dickey Betts | Brothers and Sisters (1973) | Les Paul → 50-watt Marshall, JBL D123 4x12, clean major-key instrumental | queued |
| 419 | 170 | Hold On Loosely (solo) | .38 Special | Jeff Carlisi | Wild-Eyed Southern Boys (1981) | '69 Les Paul Deluxe goldtop → Peavey Mace VT into Marshall 4x12 w/ 25W Greenbacks | queued |
| 425 | 170 | That Smell (lead) | Lynyrd Skynyrd | Steve Gaines | Street Survivors (1977) | Les Paul Custom → Peavey Mace (JBL E120s, Marshall-voiced mod), grinding lead | queued |
| 438 | 170 | Tush (lead) | ZZ Top | Billy Gibbons | Fandango! (1975) | '59 Les Paul "Pearly Gates" → '68 Marshall Super Lead 100W, raw boogie-shuffle lead | queued |
| 478 | 170 | Samba Pa Ti (lead) | Santana | Carlos Santana | Abraxas (1970) | refinished Les Paul → Fender Twin Reverb, vocal-like sustained legato phrasing | queued |
| 479 | 170 | Oye Como Va (rhythm/lead) | Santana | Carlos Santana | Abraxas (1970) | refinished Les Paul → cranked Fender Twin Reverb, percussive comping + creamy sustained leads | queued |
| 498 | 170 | Obstacle 1 (riff) | Interpol | Daniel Kessler | Turn On the Bright Lights (2002) | 1967 Epiphone Casino → Fender '65 Twin Reverb (Princeton in studio), chiming arpeggio, light spring reverb | queued |
| 511 | 170 | Gold on the Ceiling (riff) | The Black Keys | Dan Auerbach | El Camino (2011) | Custom Bigsby-equipped guitar → Marshall + Fender, fuzz with EHX-style octave shimmer | queued |
| 536 | 170 | What You Know (riff) | Two Door Cinema Club | Sam Halliday | Tourist History (2010) | Gibson ES-330 → Mesa/Boogie Mark V, Boss DD-20 + Line 6 DL4 dotted-eighth delay sparkle | queued |
| 553 | 170 | White Rabbit (lead) | Jefferson Airplane | Jorma Kaukonen | Surrealistic Pillow (1967) | Guild Thunderbird → Standel Super Imperial, bolero crescendo, clean-to-fuzz build | queued |
| 602 | 170 | Oh Well (Part 1) (Fleetwood Mac / riff) | Fleetwood Mac | Peter Green | Then Play On (1969) | 1959 Les Paul "Greeny" (out-of-phase neck) → Marshall, raw clean-edge tone | queued |
| 673 | 170 | Looks That Kill (rhythm) | Mötley Crüe | Mick Mars | Shout at the Devil (1983) | Les Paul Custom → Marshall Super Lead, dark mid-scooped grind | queued |
| 700 | 170 | Rainbow in the Dark (solo) | Dio | Vivian Campbell | Holy Diver (1983) | 1977 Gibson Les Paul Deluxe (DiMarzio X2N) → stock Marshall JCM800, Boss SD-1 boost | queued |
| 708 | 170 | Mama Tried (lead) | Merle Haggard | Roy Nichols | single (1968) | Telecaster w/ Gibson neck humbucker → dimed Fender Twin Reverb w/ JBLs, pedal-steel-style finger bends | queued |
| 748 | 170 | Black Star (intro/solo) | Yngwie Malmsteen | Yngwie Malmsteen | Rising Force (1984) | scalloped Strat → Marshall 50-watt, DOD 250 boost, neoclassical vibrato | queued |
| 786 | 170 | Cat Scratch Fever (riff) | Ted Nugent | Ted Nugent | Cat Scratch Fever (1977) | '66 blond Gibson Byrdland → Fender Twin Reverb (double-tracked w/ Bell 15RV combo) | queued |
| 787 | 170 | (Don't Fear) The Reaper (riff) | Blue Öyster Cult | Buck Dharma | Agents of Fortune (1976) | Gibson ES-175 → Music Man 410-65 combo, clean chime | queued |
| 796 | 170 | China Grove (riff) | Doobie Brothers | Tom Johnston | The Captain and Me (1973) | Gibson SG → Fender Bassman/Bandmaster, straight in | queued |
| 820 | 170 | Brown Sugar (riff) | The Rolling Stones | Keith Richards | Sticky Fingers (1971) | open-G 5-string Telecaster → small blackface Fender (Deluxe/Pro Reverb), no pedals | queued |
| 828 | 170 | Highway Star (solo) | Deep Purple | Ritchie Blackmore | Machine Head (1972) | CBS-era Stratocaster (neck/bridge only) → 200w Marshall Major, Hornby-Skewes treble booster, baroque solo | queued |
| 836 | 170 | Fearless | Pink Floyd | David Gilmour | Meddle (1971) | Black Strat (open-G/E tuning) → Hiwatt DR103 into WEM Super Starfinder cabs, clean-to-fuzz | queued |
| 857 | 170 | Mean Street (intro) | Van Halen | Eddie Van Halen | Fair Warning (1981) | Frankenstrat → variac'd Marshall Super Lead 100, MXR flanger/Phase 90 | queued |
| 921 | 170 | Longview (verse) | Green Day | Billie Joe Armstrong | Dookie (1994) | 'Blue' Strat → Marshall 1959SLP, clean-to-dirty dynamic | queued |
| 942 | 170 | Ocean Avenue (riff) | Yellowcard | Ryan Mendez | Ocean Avenue (2003) | Gibson Les Paul Custom → Mesa Boogie Dual Rectifier, bright violin-backed crunch | queued |
| 365 | 140 | Trapped Under Ice (rhythm) | Metallica | Kirk Hammett / James Hetfield | Ride the Lightning (1984) | Explorer → Marshall JMP 2203 + TS-9; fast tremolo-picked thrash | queued |
| 366 | 140 | Wake Up Dead (solo) | Megadeth | Chris Poland / Dave Mustaine | Peace Sells... But Who's Buying? (1986) | B.C. Rich Warlock → post-Plexi '75 Marshall, Rockman into front for gain; fluid fusion-thrash lead | queued |
| 370 | 140 | Take No Prisoners (rhythm) | Megadeth | Dave Mustaine / Marty Friedman | Rust in Peace (1990) | Jackson King V → Marshall/Bogner Triple Giant; razor downpicking | queued |
| 409 | 140 | Blue Sky (twin leads) | The Allman Brothers Band | Dickey Betts & Duane Allman | Eat a Peach (1972) | Betts goldtop + Duane Les Paul → Marshalls w/ JBLs, harmonized clean leads | queued |
| 412 | 140 | Can't You See (intro/lead) | The Marshall Tucker Band | Toy Caldwell | The Marshall Tucker Band (1973) | '70s sunburst Les Paul (PAFs), thumb-picked → Fender Twin Reverb chassis into Marshall 4x12 w/ JBL K120s | queued |
| 493 | 140 | Maps (verse) | Yeah Yeah Yeahs | Nick Zinner | Fever to Tell (2003) | '80s Japanese Fender Strat → Fender Hot Rod DeVille 4x10 + Deluxe, ProCo RAT for the swell-to-fuzz lift | queued |
| 504 | 140 | Hard to Explain (riff) | The Strokes | Albert Hammond Jr. / Nick Valensi | Is This It (2001) | Hammond's Fender Strat → Fender amp, thin overdriven rhythm against Valensi lead | queued |
| 514 | 140 | Dead Leaves and the Dirty Ground (riff) | The White Stripes | Jack White | White Blood Cells (2001) | Airline → Silvertone 1485, Big Muff + DigiTech Whammy octave-up stab | queued |
| 549 | 140 | Bold as Love (outro solo) | The Jimi Hendrix Experience | Jimi Hendrix | Axis: Bold as Love (1967) | Strat → Marshall, Fuzz Face, swirling Roger Mayer phase/flange leads | queued |
| 564 | 140 | The End (raga lead) | The Doors | Robby Krieger | The Doors (1967) | Gibson SG (P-90s) → Fender Twin Reverb, Indian-raga sustain and slides | queued |
| 634 | 140 | Stone in Love (solo) | Journey | Neal Schon | Escape (1981) | '77 Gibson Les Paul Deluxe (black) → Peavey Mace/Marshall, Echoplex | queued |
| 710 | 140 | Suspicious Minds (live, '70s) | Elvis Presley | James Burton | On Stage / TCB era (1969–73) | '69 Pink Paisley Telecaster → Fender Twin (K-model Lansing speakers), country-funk fills | queued |
| 720 | 140 | Amos Moses (riff/lead) | Jerry Reed | Jerry Reed | single (1970) | Baldwin electric (Prismatone) → studio amp, swamp-funk claw-style fingerpicked riff | queued |
| 721 | 140 | Guitar Man (riff) | Jerry Reed (and Elvis cut) | Jerry Reed | single (1967) | Baldwin electric → studio amp, syncopated claw-style fingerstyle hook | queued |
| 743 | 140 | Always With Me, Always With You (main melody) | Joe Satriani | Joe Satriani | Surfing with the Alien (1987) | Ibanez JS prototype → Marshall, Chandler Tube Driver, chorus + delay | queued |
| 756 | 140 | Technical Difficulties (main riff) | Racer X | Paul Gilbert | Second Heat (1987) | Ibanez → Laney GH100L into Marshall cabs, MXR Distortion+, no-frills high gain | queued |
| 791 | 140 | Slow Ride (slide) | Foghat | Rod Price | Fool for the City (1975) | Modified late-'50s Les Paul Jr. slide, open E → Sunn Model T 100W stack | queued |
| 809 | 140 | Albatross | Fleetwood Mac | Peter Green | single (1968) | Fender Stratocaster (subtle vibrato) → Fender amp with heavy spring reverb, no pedals | queued |
| 824 | 140 | All Right Now (riff) | Free | Paul Kossoff | Fire and Water (1970) | '59 Les Paul Standard → cranked Marshall Super Lead 100, no master volume, fingers | queued |
| 928 | 140 | In Too Deep (chorus) | Sum 41 | Deryck Whibley | All Killer No Filler (2001) | Gibson SG Classic → Marshall JCM2000 DSL, glossy power-pop drive | queued |
| 941 | 140 | My Friends Over You (riff) | New Found Glory | Chad Gilbert | Sticks and Stones (2002) | Gibson Les Paul Custom → Mesa Boogie Dual Rectifier Solo Head, chunky pop-punk | queued |
| 946 | 140 | Savior (riff) | Rise Against | Zach Blair | Appeal to Reason (2008) | Les Paul Custom w/ Duncan Distortion → '70s Marshall JMP + Ibanez TS9, melodic-hardcore drive | queued |
| 245 | 110 | Forty Six & 2 (riff) | Tool | Adam Jones | Ænima (1996) | 1979 Gibson Les Paul Custom Silverburst → hot-rodded Marshall Super Bass + Mesa 2x15, MXR Micro Amp boost | queued |
| 272 | 110 | Beverly Hills (talkbox+crunch) | Weezer | Rivers Cuomo | Make Believe (2005) | Cuomo's Strat → Mesa/Boogie, crunchy power chords, talkbox solo | queued |
| 301 | 110 | Stockholm Syndrome (riff) | Muse | Matt Bellamy | Absolution (2003) | Bellamy's Manson → Marshall/Diezel, heavy fuzz drop-D riff, octave fuzz lead | queued |
| 347 | 110 | Doll Parts (build) | Hole | Eric Erlandson | Live Through This (1994) | '60s Fender Mustang/Jaguar → '60s Fender Super Reverb, raw and dynamic, swelling distortion | queued |
| 392 | 110 | Dead Embryonic Cells (rhythm/solo) | Sepultura | Andreas Kisser | Arise (1991) | Jackson RR (EMG) → ADA MP-1 into Marshall JCM800 power; dark, slithering riffs and lead | queued |
| 437 | 110 | Witchy Woman (lead) | Eagles | Bernie Leadon | Eagles (1972) | tobacco-burst Les Paul (mini-humbuckers) → Fender Deluxe Reverb, eerie bent-note lead | queued |
| 442 | 110 | Soulshine (lead) | Gov't Mule | Warren Haynes | Dose (1998) | Les Paul "Chester" → Soldano SLO-100, warm singing-blues lead | queued |
| 454 | 110 | Could You Be Loved (skank) | Bob Marley & the Wailers | Junior Marvin / Al Anderson | Uprising (1980) | Les Paul/Strat → Fender clean, off-beat upstroke 'skank', spring reverb | queued |
| 516 | 110 | Blue Orchid (riff) | The White Stripes | Jack White | Get Behind Me Satan (2005) | Airline → small combo, DigiTech Whammy octave-up + Big Muff for the falsetto-pitch riff | queued |
| 552 | 110 | Somebody to Love (solo) | Jefferson Airplane | Jorma Kaukonen | Surrealistic Pillow (1967) | Guild Thunderbird → Standel Super Imperial, biting fuzz-edged single notes | queued |
| 561 | 110 | Light My Fire (solo) | The Doors | Robby Krieger | The Doors (1967) | 1964 Gibson SG Special (P-90s) → Fender Twin Reverb w/ JBLs, modal flamenco-inflected lead | queued |
| 619 | 110 | Cold Shot (SRV / funk-blues) | Stevie Ray Vaughan | Stevie Ray Vaughan | Couldn't Stand the Weather (1984) | Strat "Number One" → Fender Vibroverb, Tube Screamer, neck pickup | queued |
| 632 | 110 | Wheel in the Sky (solo) | Journey | Neal Schon | Infinity (1978) | Gibson Les Paul Custom → Peavey Mace, Echoplex tape echo for the soaring lead | queued |
| 637 | 110 | Africa (guitar pads) | Toto | Steve Lukather | Toto IV (1982) | Strat-style → clean amp, heavy chorus shimmer | queued |
| 650 | 110 | Photograph (solo) | Def Leppard | Phil Collen | Pyromania (1983) | Fender Telecaster → Marshall JMP-1 / Randall power amp, 4x12s | queued |
| 675 | 110 | Talk Dirty to Me (riff) | Poison | C.C. DeVille | Look What the Cat Dragged In (1986) | Charvel super-strat → Soldano (custom Mike Soldano build) blended with Crate G-60 and Marshall JTM45 | queued |
| 684 | 110 | The Final Countdown (solo) | Europe | John Norum | The Final Countdown (1986) | 1965 Fender Stratocaster → Marshall JCM800 2205, Boss Octaver | queued |
| 689 | 110 | Youth Gone Wild (riff) | Skid Row | Dave "Snake" Sabo | Skid Row (1989) | Kramer super-strat → ADA MP-1 into McIntosh transistor power amp → Marshall 4x12, EHX Big Muff | queued |
| 726 | 110 | Guitars, Cadillacs (lead) | Dwight Yoakam | Pete Anderson | Guitars, Cadillacs, Etc., Etc. (1986) | '56 Tele → modded '65 Deluxe Reverb, Goodrich volume pedal, sharp clean honky-tonk lead | queued |
| 741 | 110 | Tender Surrender (head + solo) | Steve Vai | Steve Vai | Alien Love Secrets (1995) | Ibanez JEM → Bogner Ecstasy into Laney power amp, Boss DS-1 boost, Cry Baby wah | queued |
| 747 | 110 | Far Beyond the Sun (main theme) | Yngwie Malmsteen | Yngwie Malmsteen | Rising Force (1984) | scalloped '72 Strat "Duck" → 50-watt Marshall stacks, DOD Overdrive Preamp 250, Boss chorus | queued |
| 777 | 110 | Whipping Post (lead) | Allman Brothers Band | Duane Allman | At Fillmore East (1971) | '58/'59 tobacco-burst Les Paul Standard → 50W Marshall plexi heads into 4x12s, straight in | queued |
| 789 | 110 | On the Hunt (harmony leads) | Lynyrd Skynyrd | Collins / King / Rossington | Nuthin' Fancy (1975) | Firebird + Strat + Les Paul → Marshall Super Leads, three-guitar attack | queued |
| 794 | 110 | Fly Like an Eagle (lead) | Steve Miller Band | Steve Miller | Fly Like an Eagle (1976) | Stratocaster → '59 Fender Bassman, Echoplex set to triplet repeats | queued |
| 808 | 110 | Badge (intro/arpeggio) | Cream | Eric Clapton | Goodbye (1969) | '63–65 reverse Firebird I → Marshall stack, Leslie cabinet on the chiming bridge figure | queued |
| 822 | 110 | Can't You Hear Me Knocking (solo) | The Rolling Stones | Mick Taylor | Sticky Fingers (1971) | Gibson Les Paul → Ampeg VT-22, fluid Latin-jam lead over the outro | queued |
| 823 | 110 | Stay With Me | Faces | Ronnie Wood | A Nod Is As Good As a Wink (1971) | Gibson SG → Ampeg V-4/SVT, slide and crunch rhythm | queued |
| 835 | 110 | Moonage Daydream (solo) | David Bowie | Mick Ronson | The Rise and Fall of Ziggy Stardust (1972) | stripped '68 Les Paul Custom → Marshall Major, Tone Bender fuzz, soaring sustained outro | queued |
| 854 | 110 | Hair of the Dog (riff) | Nazareth | Manny Charlton | Hair of the Dog (1975) | Gibson Les Paul → Marshall Super Lead 100, talk-box on "Love Hurts"-era tracks | queued |
| 869 | 110 | Man on the Silver Mountain | Rainbow | Ritchie Blackmore | Ritchie Blackmore's Rainbow (1975) | Fender Stratocaster → Marshall Major 200W, Hornby-Skewes treble booster | queued |
| 874 | 110 | Oceans (Where Feet May Fail) (ambient swells) | Hillsong UNITED | worship guitarist | Zion (2013) | Strat/Tele → Vox AC30, Strymon Timeline dotted-eighth + BigSky, volume swells | queued |
| 891 | 110 | Do It Again (ambient swells) | Elevation Worship | worship guitarist | There Is a Cloud (2017) | Tele → AC30, Strymon Timeline + BigSky, volume swells | queued |
| 954 | 110 | Hands Down (acoustic-electric) | Dashboard Confessional | Chris Carrabba | A Mark, a Mission, a Brand, a Scar (2003) | Gibson J-185 / Mustang → Vox AC30 HWH + Bogner Shiva, emo strum-pop | queued |
| 972 | 110 | Sunday Bloody Sunday (chime) | U2 | The Edge | War (1983) | Explorer → Fender amp + AC30, Memory Man dialed back, martial open-string ostinato | queued |
| 977 | 110 | Pictures of You (lead) | The Cure | Robert Smith | Disintegration (1989) | Fender Bass VI (octave-down baritone) → Roland JC-120, heavy chorus, shimmering drone lines | queued |
| 980 | 110 | The One I Love (riff) | R.E.M. | Peter Buck | Document (1987) | Rickenbacker 360 → Vox AC30, minor-key arpeggio with occasional overdrive | queued |
| 986 | 110 | Once in a Lifetime (stabs) | Talking Heads | David Byrne | Remain in Light (1980) | '62 Sunburst Stratocaster → Roland JC-120 chorus, MXR Dyna Comp, percussive single-note funk | queued |
| 260 | 90 | Motion Sickness (clean lead) | Phoebe Bridgers | Phoebe Bridgers | Stranger in the Alps (2017) | Danelectro 59 → Fender Deluxe Reverb, spring reverb, soft chorus on chime parts | queued |
| 296 | 90 | 3AM (riff) | Matchbox Twenty | Kyle Cook / Adam Gaynor | Yourself or Someone Like You (1996) | Strat/Tele → Fender, jangly clean riff, mild crunch chorus | queued |
| 350 | 90 | Tomorrow (riff/solo) | Silverchair | Daniel Johns | Frogstomp (1995) | PRS Custom 24 → Mesa/Boogie Dual Rectifier, Boss DS-1 for the raw early grit | queued |
| 404 | 90 | Statesboro Blues (slide intro) | The Allman Brothers Band | Duane Allman | At Fillmore East (1971) | '61 Gibson SG → 50-watt Marshall, Coricidin-bottle slide, open E | queued |
| 405 | 90 | One Way Out (slide) | The Allman Brothers Band | Duane Allman | Eat a Peach (1972) | Les Paul → tweed-era Marshall bass head, glass slide, dueling-lead breaks | queued |
| 406 | 90 | In Memory of Elizabeth Reed (lead) | The Allman Brothers Band | Dickey Betts | At Fillmore East (1971) | '57 Les Paul goldtop "Goldie" → 50-watt Marshall Super Lead, JBL D120s, Dorian modal lines | queued |
| 416 | 90 | Green Grass and High Tides (twin leads) | The Outlaws | Hughie Thomasson & Billy Jones | Outlaws (1975) | '72 three-bolt Strat → blackface Fender Super Twin into Marshall 4x12, clean-but-loud harmonized leads | queued |
| 427 | 90 | Flirtin' with Disaster (twin leads) | Molly Hatchet | Dave Hlubek & Steve Holland | Flirtin' with Disaster (1979) | Les Paul Standard / Gibson Explorer → Peavey Mace 100W heads (Skynyrd-style JBL/Marshall voicing), galloping harmonized leads | queued |
| 439 | 90 | Jesus Just Left Chicago (slow lead) | ZZ Top | Billy Gibbons | Tres Hombres (1973) | "Pearly Gates" Les Paul → '68 Marshall Super Lead, smoky slow-blues bends | queued |
| 477 | 90 | Europa (lead) | Santana | Carlos Santana | Amigos (1976) / Moonflower (1977) | Yamaha SG2000 → Mesa/Boogie Mark, endless singing sustain, slow vibrato bends | queued |
| 508 | 90 | Crying Lightning (riff) | Arctic Monkeys | Jamie Cook / Alex Turner | Humbug (2009) | Cook's Strat → Vox AC30, heavy fuzz (Fuzz Factory-style) desert-rock grind | queued |
| 523 | 90 | Cape Cod Kwassa Kwassa (riff) | Vampire Weekend | Ezra Koenig | Vampire Weekend (2008) | Strat → Roland JC-120, clean chorused Afro-pop guitar lines | queued |
| 687 | 90 | We're Not Gonna Take It (rhythm) | Twisted Sister | Jay Jay French | Stay Hungry (1984) | "Pink Burst" 1978 Gibson Les Paul → non-master-volume Marshall Super Lead stacks | queued |
| 688 | 90 | I Wanna Rock (riff) | Twisted Sister | Jay Jay French | Stay Hungry (1984) | Pink Les Paul → Marshall Super Lead (50/100W mix), raw cranked plexi | queued |
| 693 | 90 | To Be With You (intro) | Mr. Big | Paul Gilbert | Lean Into It (1991) | Ibanez (fixed-bridge) → clean/acoustic-leaning, jangly strummed | queued |
| 729 | 90 | One More Last Chance (solo) | Vince Gill | Vince Gill | I Still Believe in You (1992) | '53 blackguard Telecaster → driven Deluxe-style amp, compressed twangy lead | queued |
| 746 | 90 | Satch Boogie (solo) | Joe Satriani | Joe Satriani | Surfing with the Alien (1987) | Ibanez JS prototype → Marshall, Chandler Tube Driver, whammy bar dives | queued |
| 788 | 90 | The Needle and the Spoon (solo) | Lynyrd Skynyrd | Allen Collins | Second Helping (1974) | Gibson Firebird → Marshall Super Lead, wah-colored solo | queued |
| 813 | 90 | Black Mountain Side | Led Zeppelin | Jimmy Page | Led Zeppelin (1969) | Gibson J-200 acoustic (DADGAD) → close-miked, tabla accompaniment, no amp | queued |
| 818 | 90 | Baba O'Riley | The Who | Pete Townshend | Who's Next (1971) | '59 Gretsch 6120 → '59 Fender Bandmaster 3x10, Edwards volume pedal swells over the synth | queued |
| 831 | 90 | Bridge of Sighs | Robin Trower | Robin Trower | Bridge of Sighs (1974) | '73 Stratocaster → Marshall JMP-100, Uni-Vibe + treble booster + Electric Mistress, slow Hendrixian melody | queued |
| 842 | 90 | Cowboy Song (solo) | Thin Lizzy | Scott Gorham | Jailbreak (1976) | Gibson Les Paul Deluxe → Marshall Super Lead 100, treble-forward EQ | queued |
| 852 | 90 | Juke Box Hero (riff) | Foreigner | Mick Jones | 4 (1981) | '57 black Gibson Les Paul Custom (middle pickup removed) → modified Marshall 100W Plexi, Hiwatt cabs, digital delay | queued |
| 861 | 90 | Let There Be Rock (solo) | AC/DC | Angus Young | Let There Be Rock (1977) | 1968 Gibson SG Standard → cranked Marshall Super Lead 100, no pedals | queued |
| 872 | 90 | Rocket Queen (solo) | Guns N' Roses | Slash | Appetite for Destruction (1987) | 1959 Les Paul replica (Kris Derrig) → modified Marshall (rented "S.I.R. #36"), Cry Baby | queued |
| 873 | 90 | Nightrain (solo) | Guns N' Roses | Slash | Appetite for Destruction (1987) | Derrig Les Paul replica → modified Marshall 1959 Super Lead, MXR delay | queued |
| 882 | 90 | Reckless Love (swells/lead) | Cory Asbury / Bethel Music | worship guitarist | Reckless Love (2018) | Strat → AC30, Strymon Timeline dotted-eighth + BigSky, ambient swells | queued |
| 917 | 90 | Bleed American (riff) | Jimmy Eat World | Tom Linton | Bleed American (2001) | Les Paul → Marshall JMP, driving rhythm grind | queued |
| 936 | 90 | crushcrushcrush (riff) | Paramore | Josh Farro | Riot! (2007) | Tele Deluxe → Marshall JCM800, driving chug with DigiTech Whammy accents | queued |
| 974 | 90 | A Forest (lead) | The Cure | Robert Smith | Seventeen Seconds (1980) | Olympic White Jazzmaster (Woolworth's Top 20 pickup) → Roland JC-120 stereo chorus, Boss BF-2 Flanger | queued |
| 246 | 70 | The Grudge (riff) | Tool | Adam Jones | Lateralus (2001) | Les Paul Custom Silverburst → Marshall Super Bass + Mesa cabs, MXR Micro Amp, churning gain | queued |
| 256 | 70 | Pigs (Three Different Ones) (solo) | Pink Floyd | David Gilmour | Animals (1977) | Black Strat → Hiwatt DR103, Big Muff + talk-box, snarling lead | queued |
| 273 | 70 | Sex (clean→chorus) | The 1975 | Adam Hann | The 1975 (2013) | Hann's Fender Jaguar → Hiwatt Custom 50, Boss CE-1 chorus, bright chiming cleans | queued |
| 282 | 70 | Amsterdam (lead) | Nothing But Thieves | Joe Langridge-Brown | Nothing But Thieves (2015) | Joe's Gibson Les Paul → Vox AC30/Fender Twin, BigSky reverb, soaring clean-to-drive lead | queued |
| 295 | 70 | Drops of Jupiter (verse) | Train | Jimmy Stafford | Drops of Jupiter (2001) | Stafford's Strat → Fender, warm clean verses, crunchy chorus power chords | queued |
| 320 | 70 | Rearviewmirror (riff) | Pearl Jam | Stone Gossard | Vs. (1993) | Gibson Les Paul Custom (Duncan Alnico II) → Marshall JCM800, DOD EQ boost driving the preamp | queued |
| 376 | 70 | War Ensemble (rhythm) | Slayer | Jeff Hanneman / Kerry King | Seasons in the Abyss (1990) | B.C. Rich → Marshall JCM800 2203 + 4x12; relentless downpick | queued |
| 378 | 70 | Indians (rhythm/breakdown) | Anthrax | Scott Ian / Dan Spitz | Among the Living (1987) | Jackson RR → Marshall JCM800 2203 w/ TC Booster; chugging mosh-part grind | queued |
| 393 | 70 | Refuse/Resist (rhythm) | Sepultura | Andreas Kisser | Chaos A.D. (1993) | ESP/Jackson (EMG) → Mesa/Boogie Triaxis into Strategy power amp; downtuned tribal groove | queued |
| 426 | 70 | I Know a Little (lead) | Lynyrd Skynyrd | Steve Gaines | Street Survivors (1977) | Les Paul → Peavey Mace rig, fast hybrid-picked country-boogie lead | queued |
| 471 | 70 | Walking on the Moon (chord stab) | The Police | Andy Summers | Reggatta de Blanc (1979) | '63 Tele Custom → Fender Twin, MXR Dyna Comp + EHX Electric Mistress, dubby Dadd9 stab | queued |
| 499 | 70 | NYC (arpeggio) | Interpol | Daniel Kessler | Turn On the Bright Lights (2002) | Epiphone Casino → Fender Twin Reverb, clean compressed delay-tinged arpeggios | queued |
| 506 | 70 | Brianstorm (riff) | Arctic Monkeys | Jamie Cook / Alex Turner | Favourite Worst Nightmare (2007) | Cook's Fender Strat → Vox AC30, gated tremolo-picked attack, light fuzz | queued |
| 517 | 70 | Steady, As She Goes (riff) | The Raconteurs | Jack White / Brendan Benson | Broken Boy Soldiers (2006) | Benson's Gretsch/Jack's Airline → Fender + Marshall, tight overdrive Motown-bass-driven riff | queued |
| 527 | 70 | Somebody Told Me (riff) | The Killers | Dave Keuning | Hot Fuss (2004) | Fender Strat → Matchless DC30, Ibanez TS9 + delay, palm-muted new-wave riff | queued |
| 558 | 70 | Sugar Magnolia (lead) | Grateful Dead | Jerry Garcia | American Beauty (1970) | "Alligator" Strat → Fender Twin Reverb, bright country-rock fills | queued |
| 567 | 70 | Broken Arrow (textures) | Buffalo Springfield | Neil Young | Buffalo Springfield Again (1967) | Gretsch 6120 → tweed Fender Deluxe, fragmented psych collage tones | queued |
| 572 | 70 | Summertime Blues (solo) | Blue Cheer | Leigh Stephens | Vincebus Eruptum (1968) | 1968 Gibson SG → wall of Marshall 100W Super Lead stacks, Fuzz Face, proto-metal sludge | queued |
| 591 | 70 | Stormy Monday (slow blues) | Bobby "Blue" Bland / T-Bone style | B.B. King | Live at the Regal (1965) | Gibson ES-355 → Fender amp, clean jazzy chord-melody | queued |
| 616 | 70 | Midnight in Harlem (Tedeschi Trucks / slide) | Tedeschi Trucks Band | Derek Trucks | Revelator (2011) | 1961 Gibson SG, neck pickup → Fender Super Reverb, glass Dunlop 215 slide, no pedals | queued |
| 646 | 70 | Take It on the Run (solo) | REO Speedwagon | Gary Richrath | Hi Infidelity (1980) | Les Paul Standard → 50W non-master Marshall, wah | queued |
| 651 | 70 | Rock of Ages (rhythm) | Def Leppard | Steve Clark | Pyromania (1983) | Gibson Les Paul → Marshall JCM800, Boss chorus | queued |
| 655 | 70 | Heat of the Moment (power chords) | Asia | Steve Howe | Asia (1982) | late-'50s Gibson Les Paul Junior → Gibson amp, multi-tracked | queued |
| 661 | 70 | Working for the Weekend (riff/solo) | Loverboy | Paul Dean | Get Lucky (1981) | rebuilt '64 Fender Strat → Hiwatt 50 + Marshall, Roland RE-301 Chorus Echo preamp | queued |
| 775 | 70 | Hocus Pocus (lead) | Gary Hoey | Gary Hoey | Hocus Pocus Live (1998) | superstrat → triple Marshall-style 4x12 rack rig, full live FX rack, yodel/whammy gimmicks | queued |
| 781 | 70 | Magic Man (lead) | Heart | Roger Fisher | Dreamboat Annie (1976) | Custom Les Paul → Fender Twin Reverb, loud, repeat-echo solo | queued |
| 790 | 70 | Saturday Night Special (riff) | Lynyrd Skynyrd | Ed King | Nuthin' Fancy (1975) | '73 Stratocaster → 50W Marshall cranked, slight phaser | queued |
| 886 | 70 | This Is Amazing Grace (intro riff) | Phil Wickham | worship guitarist | The Ascension (2013) | Strat → Vox AC30, dotted-eighth delay (Strymon Timeline), plate reverb | queued |
| 905 | 70 | Dare You to Move (dual-amp leads) | Switchfoot | Drew Shirley | The Beautiful Letdown (2003) | Elliott Tonemaster → '65 London head + Supro Super, TS808 (Keeley), Line 6 DL4 delay | queued |
| 908 | 70 | Brother (lead) | NEEDTOBREATHE | Bo Rinehart | Rivers in the Wasteland (2014) | Gibson Les Paul Standard → tweed/combo amp, Line 6 DL4 delay, room reverb | queued |
| 914 | 70 | Forever (Crowder) (ambient/loops) | Kari Jobe / Bethel | worship guitarist | Majestic (2014) | Strat → AC30, Strymon Timeline + BigSky, layered ambient swells | queued |
| 947 | 70 | Prayer of the Refugee (riff) | Rise Against | Zach Blair | The Sufferer & the Witness (2006) | Les Paul Custom → Marshall JMP, urgent punk crunch | queued |
| 953 | 70 | The Quiet Things That No One Ever Knows (riff) | Brand New | Vincent Accardi / Jesse Lacey | Deja Entendu (2003) | Telecaster → Marshall MKII, jangly-to-driven emo | queued |
| 960 | 70 | A Favor House Atlantic (riff) | Coheed and Cambria | Claudio Sanchez | In Keeping Secrets of Silent Earth: 3 (2003) | Gibson Explorer → Marshall Super Lead-type, bright melodic crunch | queued |
| 995 | 70 | Need You Tonight (riff) | INXS | Tim Farriss | Kick (1987) | Fender Stratocaster → Marshall JCM800 2203, Roland multi-FX delay, dirty single-note hook | queued |
| 261 | 50 | Vertigo (riff) | U2 | The Edge | How to Dismantle an Atomic Bomb (2004) | Edge's Gibson Explorer → Vox AC30, garage crunch, minimal delay | queued |
| 336 | 50 | Rocket (riff) | Smashing Pumpkins | Billy Corgan | Siamese Dream (1993) | Fender Strat → JCM800 2203 (KT88 "Soul" head) + Marshall "Mars" 4x12, Op-Amp Big Muff | queued |
| 354 | 50 | Crackerman (riff) | Stone Temple Pilots | Dean DeLeo | Core (1992) | '78 Les Paul Standard → Demeter/VHT stereo rig into 4x12s, SIB Varidrive overdrive | queued |
| 537 | 50 | Ain't No Rest for the Wicked (riff) | Cage the Elephant | Lincoln Parish / Brad Shultz | Cage the Elephant (2008) | Gretsch hollowbody slide + Tele → Fender Super-Sonic, ZVEX Fuzz Factory/Mastotron, honky slide riff | queued |
| 566 | 50 | Bluebird (lead) | Buffalo Springfield | Stephen Stills | Buffalo Springfield Again (1967) | Gibson Super 400CES → Fender amp, ringing electric breaks | queued |
| 648 | 50 | Renegade (solo) | Styx | Tommy Shaw | Pieces of Eight (1978) | black Les Paul (maple board) → Marshall Plexi | queued |
| 834 | 50 | Ziggy Stardust (riff) | David Bowie | Mick Ronson | The Rise and Fall of Ziggy Stardust (1972) | stripped '68 Les Paul Custom → Marshall Major 200w, Tone Bender + Cry Baby (parked), Echoplex | queued |
| 855 | 50 | Feel Your Love Tonight (solo) | Van Halen | Eddie Van Halen | Van Halen (1978) | "Frankenstrat" (PAF in maple Strat body) → 100W Marshall Super Lead (variac'd), MXR Phase 90 + Echoplex | queued |
| 867 | 50 | Cold Gin (solo) | Kiss | Ace Frehley | Kiss (1974) | 1959 Gibson Les Paul (3-pickup) → Marshall Super Lead 100, no pedals | queued |
| 909 | 50 | Multiplied (clean lead) | NEEDTOBREATHE | Bo Rinehart | Rivers in the Wasteland (2014) | Les Paul → vintage combo, Visual Sound Route 66 drive, slap delay, light reverb | queued |
| 937 | 50 | Ignorance (riff) | Paramore | Taylor York / Josh Farro | Brand New Eyes (2009) | Les Paul → Marshall JCM800 (Dookie amp), tight modern rock crunch | queued |
| 997 | 50 | Debaser (riff) | Pixies | Joey Santiago | Doolittle (1989) | Les Paul Standard → Marshall JCM800 50-watt, raw cranked single-coil-style bite | queued |
| 293 | 40 | Semi-Charmed Life (riff) | Third Eye Blind | Kevin Cadogan | Third Eye Blind (1997) | Cadogan's guitar → Marshall, bright clean riff into crunchy chorus chords | queued |
| 317 | 40 | Given to Fly (leads) | Pearl Jam | Mike McCready | Yield (1998) | Fender Stratocaster → Marshall JCM800, Dunlop Uni-Vibe and Cry Baby for the soaring solo | queued |
| 468 | 40 | Our House (intro/riff) | Madness | Chris Foreman | The Rise & Fall (1982) | Fender Telecaster → layered Fender Twin + Mesa/Boogie, bright arpeggiated riff | queued |
| 526 | 40 | Elephant (riff) | Tame Impala | Kevin Parker | Lonerism (2012) | Telecaster → cranked amp, heavy fuzz + phaser glam-stomp riff | queued |
| 628 | 40 | Rosanna (solo) | Toto | Steve Lukather | Toto IV (1982) | Lukather's '60 Les Paul → Marshall, slight chorus/delay | queued |
| 659 | 40 | Surrender (riff) | Cheap Trick | Rick Nielsen | Heaven Tonight (1978) | Hamer Standard (Explorer-shape) → '60s Orange 80W 2x12 | queued |
| 695 | 40 | Modern Day Cowboy (solo) | Tesla | Frank Hannon | Mechanical Resonance (1986) | Gibson Les Paul → Marshall stack, bluesy Thin Lizzy-flavored leads | queued |
| 850 | 40 | Blackout (main riff) | Scorpions | Matthias Jabs | Blackout (1982) | 1976 Gibson Explorer → 50W Marshall 1987 (1978), power-tube distortion only | queued |
| 879 | 40 | Hosanna (intro riff) | Hillsong UNITED | Nigel Hendroff | All of the Above (2007) | Strat → AC30, Line 6 DL4 / analog delay dotted-eighth, hall reverb | queued |
| 231 | 30 | Locomotive Breath (solo) | Jethro Tull | Martin Barre | Aqualung (1971) | Les Paul Junior → Hiwatt, treble-boosted lead, Leslie West-inspired bite DEFERRED 2026-09-27 -- not a sourcing problem: the gear is solid ('58 Les Paul Junior, Hiwatt, homemade treble booster, no pedals). BLOCKER is redundancy. barre-aqualung-solo shipped earlier the same day and covers the same guitarist, the same album, the same rig AND the same tone_context (solo), and it already uses the Leslie West story that is this row's differentiator. The genuinely different angle available here is the intro rather than the solo -- Barre playing pentatonic fills live against John Evan's piano, a quieter and more interactive tone -- which is legitimate but wants a run where it is not landing beside the other Aqualung recipe. Same convention as #196 and #204. | queued |
| 269 | 30 | In My Place (lead) | Coldplay | Jonny Buckland | A Rush of Blood to the Head (2002) | Buckland's Telecaster → Vox AC30, ringing lead, slap-back delay | queued |
| 342 | 30 | Everything Zen (riff) | Bush | Nigel Pulsford | Sixteen Stone (1994) | Strat Plus → Mesa/Boogie Tremoverb, Boss DS-2 grind, Boss DD-3 delay | queued |
| 344 | 30 | I Alone (riff) | Live | Chad Taylor | Throwing Copper (1994) | Les Paul → Marshall JMP + Fender + Vox AC30 overdub stack, Eventide 3000 ambience | queued |
| 430 | 30 | Long Haired Country Boy (lead) | The Charlie Daniels Band | Tommy Crain | Fire on the Mountain (1974) | Les Paul → Marshall cab, laid-back bluesy country-rock lead | queued |
| 445 | 30 | Thorn in My Pride (slide/lead) | The Black Crowes | Marc Ford | The Southern Harmony and Musical Companion (1992) | Les Paul → Twin/Marshall blend, wah + Octavia, building jam lead | queued |
| 575 | 30 | Who Do You Love (live lead) | Quicksilver Messenger Service | John Cipollina | Happy Trails (1969) | Gibson SG → Fender Dual Showman + Wurlitzer horns / Standel bass amps, tremolo and feedback acid-rock | queued |
| 597 | 30 | Killing Floor (Howlin' Wolf / riff) | Howlin' Wolf | Hubert Sumlin | single (1964) | Gibson Les Paul → Fender amp, clean cutting tone, fingerstyle | queued |
| 633 | 30 | Lights (intro/lead) | Journey | Neal Schon | Infinity (1978) | Fender Strat (reverse bridge pickup) → Peavey Mace, clean-to-edge | queued |
| 766 | 30 | Electric Gypsy (main theme) | Andy Timmons | Andy Timmons | Ear X-tacy (1994) | Ibanez AT100 prototype → Mesa/Boogie Lone Star ("Fender on steroids"), light overdrive, delay | queued |
| 862 | 30 | Riff Raff | AC/DC | Angus Young | Powerage (1978) | Gibson SG Standard → Marshall Super Lead 100, Malcolm's Gretsch Jet rhythm bed | queued |
| 863 | 30 | Shot Down in Flames (rhythm) | AC/DC | Malcolm Young | Highway to Hell (1979) | 1963 Gretsch "Jet Firebird" (G6131) → Marshall Super Bass 100, no pedals | queued |
| 868 | 30 | Parasite | Kiss | Ace Frehley | Hotter Than Hell (1974) | Gibson Les Paul → Marshall Super Lead 100, straight in | queued |
| 973 | 30 | Bad (build) | U2 | The Edge | The Unforgettable Fire (1984) | Strat → AC30, Korg SDD-3000 long delay, two-chord swell crescendo | queued |
| 987 | 30 | Burning Down the House (riff) | Talking Heads | David Byrne | Speaking in Tongues (1983) | '62 Strat (+ Martin D-35 gallop) → Roland JC-120, MXR Dyna Comp + Distortion+, choppy rhythm | queued |
| 101 | 20 | Loco (main riff) | Coal Chamber | Meegs Rascon | Coal Chamber (1997) | DEFERRED 2026-06-19 — GEAR fully researched & solid: DROP B (B-F#-B-E-G#-C#), Marshall JCM800 (Meegs direct quote, JCM900 on sections), NRG / Jay Gordon, Duncan JB; debut-era guitar = B.C. Rich (NOT the later Yamaha Drop-6, which is his 2001+ rig). BLOCKER: Coal Chamber's self-titled debut is not on iTunes, so album_art_url can't be verified per our rule. Needs a verified album-art source, then ship. | queued |
| 204 | 20 | Into the Fire (solo) | Dokken | George Lynch | Tooth and Nail (1984) | DEFERRED 2026-09-03 -- gear is fully researched and solid (identical to #203: Randall RG100ES solid-state for the whole record and tour, pre-ESP Charvel-type super-strat, Duncan Distortion, Floyd Rose, Cherokee Studios). BLOCKER is redundancy, not sourcing: we now have two Lynch recipes, and this row would be the third with the same album AND the same tone context as one of them -- lynch-tooth-and-nail-riff covers the Randall rig, george-lynch-mr-scary-lead covers the lead voice. The genuinely different angle available here is lead-on-a-solid-state-amp (sustain without power-supply sag), which is a legitimate one, but it wants a slot where it is not landing alongside another Lynch recipe. Built #205 in its place this run. Same convention as #196. | queued |
| 210 | 20 | I Don't Believe in Love (solo) | Queensrÿche | Chris DeGarmo | Operation: Mindcrime (1988) | ESP → JCM800 + Soldano preamp, BBE Sonic Maximizer, TC chorus DEFERRED 2026-09-09 -- gear is researched and fine (ESP -> JCM800 + Soldano preamp, BBE Sonic Maximizer, TC chorus). BLOCKER is redundancy, not sourcing: degarmo-eyes-of-a-stranger-solo already ships the same guitarist, the same album (Operation: Mindcrime), the same tone_context (solo) and the same JCM800 rig -- and that recipe's own description says it holds whichever part you are playing. The rack details here are a differentiator on paper but not an audibly different tone. Re-queue when it can land on a genuinely different angle (the Soldano preamp as its own voice, or a Wilton-side recipe contrasting the twin-guitar split). Same convention as #196 and #204. | queued |
| 217 | 20 | Yours Is No Disgrace (riff) | Yes | Steve Howe | The Yes Album (1971) | Gibson ES-175 → Fender Dual Showman, biting jangle, no pedals DEFERRED 2026-09-09 -- gear researched and solid (Gibson ES-175D -> Fender Dual Showman into 2x15 cabs, no pedals). BLOCKER is redundancy within the Howe cluster: this run shipped howe-roundabout-lead (ES-5 Switchmaster, Fragile) and howe-siberian-khatru-riff (ES-175 split across two amps in stereo, Close to the Edge), and this row is a third Howe recipe on the same ES-175-into-Dual-Showman rig with no technique that the Khatru recipe does not already cover better. The genuinely different angle available is the 1971 Yes Album production -- a drier, earlier, more mono capture than either shipped recipe -- which is legitimate but wants a slot where it is not landing beside two other Howe entries. Same convention as #196 and #204. | queued |
| 221 | 20 | The Musical Box (climax) | Genesis | Steve Hackett | Nursery Cryme (1971) | Les Paul → Hiwatt, Schaller/Tonebender fuzz swell DEFERRED 2026-09-27 -- this is a sourcing blocker, not a redundancy one. The rig sketch is roughly right (Les Paul into a Hiwatt stack at Trident, Aug-Sep 1971) but the central fact will not verify: the 1957 Goldtop that carries hackett-firth-of-fifth-solo and hackett-moonlit-knight-tapping was bought around 1972, AFTER these sessions, and no source found says which Les Paul was on Nursery Cryme. Premier Guitar says the '57 is 'all over' the 1970s Genesis records without dating the purchase, which is the contradiction rather than the resolution. Guessing the guitar would make the recipe's defining spec a fabrication. Needs a source that names the Nursery Cryme-era instrument; the fuzz on the climax swell is also unattributed. | queued |
| 223 | 20 | Larks' Tongues in Aspic Pt. II (riff) | King Crimson | Robert Fripp | Larks' Tongues in Aspic (1973) | Les Paul Custom → Hiwatt DR103, Guild Foxey Lady fuzz, jagged sustain DEFERRED 2026-09-27 -- gear is now better established than the row suggests (1959 Les Paul Custom on every KC album 1969-74, Hiwatt DR103 with the channels jumpered), but the differentiator this row is queued on does not hold up. The Guild Foxey Lady is not documented on this track: Fripp's own stated fuzz preference is the Burns Buzzaround, one account has a Strat from Wetton at these sessions rather than the Custom, and no source ties a specific fuzz to Pt. II. That leaves the same guitar, same amp and same jumpered-channel grind as fripp-red-riff, which shipped this run. Re-queue when the fuzz is attributable or the Strat question is settled -- either would make it a genuinely different recipe. Same convention as #196 and #204. | queued |
| 225 | 20 | Xanadu (intro/solo) | Rush | Alex Lifeson | A Farewell to Kings (1977) | Gibson EDS-1275 doubleneck → Roland JC-120 (rhythm) + 100W Hiwatt (solo) DEFERRED 2026-09-27 -- the guitar is solid (the white EDS-1275 doubleneck is documented as used to record Xanadu) but the amp routing this row is built on is not. The JC-120-for-rhythm split traces to a Lifeson quote about 'The Trees' on Hemispheres in 1978, a different record a year later; nothing found puts a JC-120 on the 1977 A Farewell to Kings sessions, and the CE-1 is documented from the AFTK tour rather than the tracking. Shipping it would mean asserting a signal path from an adjacent album. Also lands as a third Lifeson recipe alongside #224 and #226, both shipped this run. | queued |
| 229 | 20 | Sheep (riff/solo) | Pink Floyd | David Gilmour | Animals (1977) | Fender Telecaster/Black Strat → Hiwatt DR103, ram's-head Big Muff aggression DEFERRED 2026-09-27 -- not reached this run rather than blocked. gilmour-dogs-solo shipped from the same album and the same rig, and a second Animals recipe in one batch is the redundancy pattern. One correction for whoever picks this up: the Black Strat in the row note is wrong for this record. Gilmourish has the Animals guitar parts on a 1959 Telecaster Custom tuned D-G-C-F-A-D, which is a real differentiator worth building on rather than a detail to smooth over. | queued |
| 240 | 20 | The Dance of Eternity (solo) | Dream Theater | John Petrucci | Metropolis Pt. 2: Scenes from a Memory (1999) | Music Man JP → Mesa Mark IIC+, articulate high-gain runs | queued |
| 242 | 20 | Set the World on Fire (solo) | Symphony X | Michael Romeo | The Divine Wings of Tragedy (1997) | Caparison Dellinger → ENGL, TS808-driven, fast harmonic-minor leads | queued |
| 248 | 20 | Anesthetize (solo) | Porcupine Tree | Steven Wilson | Fear of a Blank Planet (2007) | PRS Custom 22 → Bad Cat, soaring sustained lead over odd-meter bed | queued |
| 250 | 20 | White Walls (solo) | Between the Buried and Me | Paul Waggoner | Colors (2007) | PRS Custom 24 → Mesa/Boogie 2:90 power amp + Port City 2x12, melodic outro lead | queued |
| 263 | 20 | Pride (In the Name of Love) (chime) | U2 | The Edge | The Unforgettable Fire (1984) | Edge's Stratocaster → Vox AC30, dotted-eighth Memory Man delay, bright chime | queued |
| 266 | 20 | Read My Mind (chime) | The Killers | Dave Keuning | Sam's Town (2006) | Keuning's Strat → Fender, dotted-eighth delay, clean shimmering arpeggios | queued |
| 275 | 20 | Robbers (swell lead) | The 1975 | Adam Hann | The 1975 (2013) | Hann's Jaguar → Hiwatt + Roland JC-120, BigSky reverb, soaring delayed lead | queued |
| 276 | 20 | Kathleen (verse riff) | Catfish and the Bottlemen | Johnny Bond | The Balcony (2014) | Bond's Les Paul Custom → Marshall Plexi/JCM800, Fuzz Factory bite, driving riff | queued |
| 277 | 20 | Cocoon (lead) | Catfish and the Bottlemen | Johnny Bond | The Balcony (2014) | Bond's Les Paul Custom (Bigsby) → Marshall Plexi, Tube Screamer leads, anthemic crunch | queued |
| 279 | 20 | Figure It Out (riff/bass-guitar) | Royal Blood | Mike Kerr | Royal Blood (2014) | Kerr's bass → EHX POG2 octave split → Ampeg SVT + guitar amp, fuzz, faux-guitar riff | queued |
| 280 | 20 | Out of the Black (riff) | Royal Blood | Mike Kerr | Royal Blood (2014) | Kerr's bass → POG2 + Mastotron fuzz → Ampeg/Orange rig, massive octave riff | queued |
| 281 | 20 | Trip Switch (riff) | Royal Blood | Mike Kerr | How Did We Get So Dark? (2017) | Kerr's bass → POG2 octave + Big Muff → Ampeg SVT, dual-amp guitar/bass blend | queued |
| 284 | 20 | Red Eyes (chord swell) | The War on Drugs | Adam Granduciel | Lost in the Dream (2014) | Granduciel's '65 Jazzmaster → Hiwatt Custom 100, Stereo Memory Man delay, anthemic strum | queued |
| 285 | 20 | Under the Pressure (lead) | The War on Drugs | Adam Granduciel | Lost in the Dream (2014) | Granduciel's Jazzmaster → Hiwatt, Fulltone OCD + Strymon Flint, washy delayed lead | queued |
| 289 | 20 | Sea of Love (riff) | The National | Bryce Dessner | Trouble Will Find Me (2013) | Bryce's Jaguar → Fender Twin, Pro Co Rat grit, driving riff | queued |
| 298 | 20 | Sweetness (riff) | Jimmy Eat World | Jim Adkins | Bleed American (2001) | Adkins' guitar → Mesa, driving emo crunch, anthemic chorus | queued |
| 304 | 20 | Time Is Running Out (riff) | Muse | Matt Bellamy | Absolution (2003) | Bellamy's Manson → Marshall, fuzz-driven single-note riff, expressive vibrato | queued |
| 316 | 20 | Hail, Hail (solo/leads) | Pearl Jam | Mike McCready | No Code (1996) | 1960 Fender Stratocaster → Marshall JCM800 2203, Ibanez TS-9 push, Cry Baby wah | queued |
| 321 | 20 | Once (riff) | Pearl Jam | Stone Gossard | Ten (1991) | Les Paul Custom → Marshall JCM800 dirty + blackface Fender Twin clean via Ernie Ball pan | queued |
| 322 | 20 | Why Go (riff) | Pearl Jam | Stone Gossard | Ten (1991) | Les Paul Custom → Marshall JCM800, Boss HyperFuzz for the snarling rhythm | queued |
| 326 | 20 | Jesus Christ Pose (riff) | Soundgarden | Kim Thayil | Badmotorfinger (1991) | Guild S-100 → Mesa Dual Rectifier/Peavey VTM-120, relentless detuned tremolo riffing | queued |
| 328 | 20 | My Wave (riff) | Soundgarden | Kim Thayil | Superunknown (1994) | Guild S-100 → Mesa Dual Rectifier, E-E-B-B-B-B tuning, CAE boost | queued |
| 338 | 20 | Hummer (riff/leads) | Smashing Pumpkins | Billy Corgan | Siamese Dream (1993) | Fender Strat → JCM800 (KT88s), Op-Amp Big Muff, MXR Phase 100 swirl | queued |
| 346 | 20 | Nearly Lost You (riff) | Screaming Trees | Gary Lee Conner | Sweet Oblivion (1992) | Gibson SG/Firebird → Ampeg V4, Univox U-1095 Super-Fuzz for the fuzzed-out riff | queued |
| 348 | 20 | Violet (riff) | Hole | Eric Erlandson | Live Through This (1994) | Fender Telecaster Thinline/Mustang → Fender Super Reverb + small Ampeg, gritty quiet-loud dynamics | queued |
| 355 | 20 | Crown of Thorns (build/leads) | Mother Love Bone | Bruce Fairweather | Apple (1990) | Gibson Les Paul Standard → Marshall stack, Cry Baby wah, swelling clean-to-crunch dynamics | queued |
| 377 | 20 | Caught in a Mosh (rhythm) | Anthrax | Scott Ian / Dan Spitz | Among the Living (1987) | Scott: Gibson V / Jackson RR → '82 Marshall JCM800 2203, TC Electronic Booster+Distortion as boost; Spitz: Jackson RR w/ EMG → Mesa/Boogie | queued |
| 379 | 20 | Among the Living (rhythm) | Anthrax | Scott Ian / Dan Spitz | Among the Living (1987) | Gibson V → Marshall JCM800 2203, TC Booster boost; tight gallop | queued |
| 380 | 20 | The New Order (rhythm/solo) | Testament | Eric Peterson / Alex Skolnick | The New Order (1988) | Skolnick: Ibanez 540 → Marshall Super Lead w/ ADA MP-1 in front; Peterson: Marshall JCM800 2203 w/ parametric EQ + Tube Screamer | queued |
| 381 | 20 | Practice What You Preach (solo) | Testament | Alex Skolnick / Eric Peterson | Practice What You Preach (1989) | Ibanez 540S → Marshall Super Lead, ADA MP-1, '70s 4x12 w/ 25W Celestions; melodic, vocal-like lead | queued |
| 382 | 20 | Into the Pit (rhythm) | Testament | Eric Peterson / Alex Skolnick | The New Order (1988) | Marshall JCM800 2203 + Tube Screamer + parametric EQ; frantic thrash riffing | queued |
| 383 | 20 | Bonded by Blood (rhythm) | Exodus | Gary Holt / Rick Hunolt | Bonded by Blood (1985) | ESP w/ EMG → Marshall JCM800 + 4x12 (Vintage 30s); aggressive bay-area downpick | queued |
| 384 | 20 | The Toxic Waltz (rhythm) | Exodus | Gary Holt / Rick Hunolt | Fabulous Disaster (1989) | ESP w/ EMG → Marshall JCM800; mosh-anthem chug | queued |
| 389 | 20 | Becoming (rhythm/whammy) | Pantera | Dimebag Darrell | Far Beyond Driven (1994) | "Far Beyond Driven" sunburst Dean ML → Randall Century 200, MXR 6-band EQ, MXR flanger; detuned whammy-dive groove | queued |
| 391 | 20 | Arise (rhythm) | Sepultura | Andreas Kisser / Max Cavalera | Arise (1991) | Charvel Model / Jackson RR w/ EMG → Marshall JCM800 (one modded, one as power amp for ADA MP-1); ADA MP-1 preamp grind | queued |
| 395 | 20 | Davidian (main riff) | Machine Head | Robb Flynn / Logan Mader | Burn My Eyes (1994) | Ibanez RG w/ EMG 81 / Gibson Explorer → modded Peavey 5150 + Mesa oversized 4x12 (greenbacks), Boss SD-1; "let freedom ring" groove-thrash | queued |
| 399 | 20 | Alison Hell (rhythm/solo) | Annihilator | Jeff Waters | Alice in Hell (1989) | Vantage V → 1980s Marshall JCM800 50-watt heads, Boss OD-1 boost; precise, neoclassical thrash riffing/lead | queued |
| 400 | 20 | The Fun Palace (rhythm/solo) | Annihilator | Jeff Waters | Never, Neverland (1990) | Vantage V → Marshall JCM800 50W; intricate riff-shred | queued |
| 407 | 20 | Ramblin' Man (lead) | The Allman Brothers Band | Dickey Betts | Brothers and Sisters (1973) | '57 goldtop "Goldie" → Marshall Super Lead 4x12 w/ JBLs, no pedals, bright country-rock lead | queued |
| 410 | 20 | Midnight Blues / Don't Keep Me Wonderin' (slide) | The Allman Brothers Band | Duane Allman | Idlewild South (1970) | Les Paul → 50-watt Marshall, Coricidin slide, open-tuned bottleneck | queued |
| 417 | 20 | There Goes Another Love Song (lead) | The Outlaws | Hughie Thomasson | Outlaws (1975) | '74 Strat (Tele bridge pickup, out-of-phase) → Fender Super Twin/Marshall cab, bright single-coil lead | queued |
| 418 | 20 | Hurry Sundown (lead) | The Outlaws | Hughie Thomasson | Hurry Sundown (1977) | Strat → Super Twin into Marshall cab, Dunlop Tortex .60, clean Florida-Strat tone | queued |
| 420 | 20 | Caught Up in You (solo) | .38 Special | Jeff Carlisi | Special Forces (1982) | Les Paul Deluxe goldtop → Peavey Mace VT, Marshall slant cab Greenbacks, arena-rock lead | queued |
| 431 | 20 | Dixie Chicken (slide) | Little Feat | Lowell George | Dixie Chicken (1973) | Strat (Tele bridge pickup) → twin MXR Dyna Comps (stacked) into Fender Twin / Music Man, Sears 11/16 socket slide | queued |
| 436 | 20 | Victim of Love (solo) | Eagles | Don Felder | Hotel California (1976) | Telecaster → tweed Fender Champ, raw single-coil rock lead | queued |
| 441 | 20 | Mr. Big (solo) | Gov't Mule | Warren Haynes | Dose (1998) | Gibson Les Paul → Soldano SLO-100 (low-mid mod) into Marshall 4x12, sustaining power-trio lead | queued |
| 443 | 20 | Thorazine Shuffle (slide) | Gov't Mule | Warren Haynes | Dose (1998) | Les Paul, slide → Soldano SLO-100/Marshall cab, heavy Southern slide riff | queued |
| 444 | 20 | Sting Me (lead) | The Black Crowes | Marc Ford | The Southern Harmony and Musical Companion (1992) | '59 Historic Les Paul → red-knob Fender Twin into Marshall half-stack, Fuzz Face + treble booster | queued |
| 446 | 20 | Remedy (rhythm/lead) | The Black Crowes | Rich Robinson | The Southern Harmony and Musical Companion (1992) | open-G guitar capo 3 → Marshall Silver Jubilee, fat riff bed; Marc Ford leads atop | queued |
| 447 | 20 | Sometimes Salvation (slide) | The Black Crowes | Rich Robinson | The Southern Harmony and Musical Companion (1992) | Gibson into Marshall Silver Jubilee, slide-driven open tuning | queued |
| 450 | 20 | Decoration Day (twin leads) | Drive-By Truckers | Mike Cooley & Jason Isbell | Decoration Day (2003) | Cooley Thinline Tele → 20W Marshall 2061X handwired into 4x10; Isbell Les Paul, harmonized leads | queued |
| 452 | 20 | Sin City (pedal steel) | The Flying Burrito Brothers | Sneaky Pete Kleinow | The Gilded Palace of Sin (1969) | Fender 400 8-string pedal steel → fuzzbox + Leslie, pioneering distorted steel | queued |
| 456 | 20 | Exodus (lead/wah) | Bob Marley & the Wailers | Junior Marvin | Exodus (1977) | Fender Stratocaster → two Fender Twin Reverbs, Roger-Mayer Cry Baby + EHX Dr. Q envelope filter | queued |
| 457 | 20 | Jamming (skank) | Bob Marley & the Wailers | Junior Marvin / Al Anderson | Exodus (1977) | Strat / Les Paul → Fender Twin Reverb clean, off-beat 'skank' upstroke, spring reverb | queued |
| 460 | 20 | Pressure Drop (rhythm) | Toots & the Maytals | Hux Brown | Monkey Man / Funky Kingston era (1969–73) | archtop/solidbody → Fender clean, syncopated rocksteady skank, palm-muted bubble | queued |
| 462 | 20 | The Harder They Come (rhythm) | Jimmy Cliff | Hux Brown | The Harder They Come OST (1972) | electric → Fender clean, crisp skank upstrokes over the one-drop | queued |
| 465 | 20 | A Message to You Rudy (skank) | The Specials | Lynval Golding / Roddy Radiation | The Specials (1979) | Gibson Les Paul → Vox AC30, fast clean off-beat skank chops | queued |
| 467 | 20 | Concrete Jungle (lead) | The Specials | Roddy Radiation | The Specials (1979) | Gibson Les Paul → Vox AC30 driven, punk-edged lead over ska rhythm | queued |
| 469 | 20 | Baggy Trousers (rhythm) | Madness | Chris Foreman | Absolutely (1980) | Telecaster → Fender Twin, bouncy clean off-beat ska chop | queued |
| 481 | 20 | Hanuman (percussive) | Rodrigo y Gabriela | Rodrigo Sánchez / Gabriela Quintero | 11:11 (2009) | Yamaha NTX/NCX nylon → PA, thrash-derived nylon runs over hand-drum body slaps | queued |
| 484 | 20 | Low Rider (rhythm) | War | Howard Scott | Why Can't We Be Friends? (1975) | Gibson semi-hollow → Fender Twin Reverb, tight funk-Latin clean comp, Cry Baby | queued |
| 486 | 20 | Bamboleo (rumba flamenca) | Gipsy Kings | Nicolas/Tonino Baliardo | Gipsy Kings (1987) | spruce-top cypress flamenco nylon (Conde-style) → DI/PA, rasgueado rumba strum, golpe | queued |
| 487 | 20 | Chan Chan (son) | Buena Vista Social Club | Compay Segundo / Eliades Ochoa | Buena Vista Social Club (1997) | Compay's 7-string 'armónico' + Ochoa archtop → mic'd, interlocking son montuno | queued |
| 488 | 20 | Barcelona Nights (lead) | Ottmar Liebert | Ottmar Liebert | Nouveau Flamenco (1989) | nylon flamenco w/ black nylon strings, D'Addario → DI, rumba-flamenco picado melody | queued |
| 489 | 20 | Mario Takes a Walk (lead) | Jesse Cook | Jesse Cook | Tempest (1995) | Condé Hermanos / Godin Multiac nylon (RMC pickup) → DI/PA, rumba flamenca with percussive golpe | queued |
| 490 | 20 | Clandestino (rhythm) | Manu Chao | Manu Chao | Clandestino (1998) | Gretsch G6120 hollowbody → clean amp, gentle Latin-reggae off-beat strum | queued |
| 496 | 20 | Gold Lion (riff) | Yeah Yeah Yeahs | Nick Zinner | Show Your Bones (2006) | Strat → Fender Deluxe + DeVille, RAT into Line 6 DL4, taut tremolo-picked figure | queued |
| 500 | 20 | Slow Hands (riff) | Interpol | Daniel Kessler | Antics (2004) | Epiphone Casino → Fender Twin Reverb, bright neck-pickup staccato stabs | queued |
| 501 | 20 | Evil (riff) | Interpol | Daniel Kessler | Antics (2004) | Casino / 1960 Gibson ES-330 → Fender Twin Reverb, clean angular plucked lead | queued |
| 510 | 20 | Howlin' for You (riff) | The Black Keys | Dan Auerbach | Brothers (2010) | Supro/Harmony → cranked small combo, fuzz-stomp glam-blues stomp riff | queued |
| 512 | 20 | Tighten Up (riff) | The Black Keys | Dan Auerbach | Brothers (2010) | Harmony-style → Fender amp, whistled-melody-doubling clean-to-fuzz lick | queued |
| 515 | 20 | The Hardest Button to Button (riff) | The White Stripes | Jack White | Elephant (2003) | Kay Hollowbody → Silvertone/Fender, Big Muff + Whammy pulsing octave riff | queued |
| 519 | 20 | Walk Idiot Walk (riff) | The Hives | Nicholaus Arson | Tyrannosaurus Hives (2004) | Telecaster Custom → Fender Vibrolux + Bandmaster, bright-switch staccato garage stab | queued |
| 521 | 20 | The Dark of the Matinée (riff) | Franz Ferdinand | Alex Kapranos / Nick McCarthy | Franz Ferdinand (2004) | Telecaster-style → Vox AC30, clean angular dual-guitar lines | queued |
| 524 | 20 | Cousins (riff) | Vampire Weekend | Ezra Koenig | Contra (2010) | Strat → Fender Hot Rod / JC-120, frantic bright single-coil surf-punk riff | queued |
| 525 | 20 | Solitude Is Bliss (riff) | Tame Impala | Kevin Parker | Innerspeaker (2010) | Fender Telecaster → vintage combo, fuzz + phaser, swirling psych lead | queued |
| 528 | 20 | Smile Like You Mean It (lead) | The Killers | Dave Keuning | Hot Fuss (2004) | Strat → Matchless DC30, Line 6 DL4 + Ibanez Analog Delay, soaring delayed lead | queued |
| 529 | 20 | Knocked Up (riff) | Kings of Leon | Matthew Followill | Because of the Times (2007) | Gibson ES-137 → Ampeg Reverberocket, EHX Bad Stone, atmospheric delayed arpeggio build | queued |
| 531 | 20 | I Turn My Camera On (riff) | Spoon | Britt Daniel | Gimme Fiction (2005) | Thinline Tele → Vox Pathfinder, scrape-y muted funk-falsetto chord chops | queued |
| 533 | 20 | My Number (riff) | Foals | Yannis Philippakis | Holy Fire (2013) | Travis Bean 1000 Artist → Hiwatt, clean interlocking math-pop arpeggios, slap delay | queued |
| 534 | 20 | Inhaler (riff) | Foals | Yannis Philippakis | Holy Fire (2013) | Travis Bean → Hiwatt, Fuzzrocious RAT-style fuzz, crushing riff-to-clean dynamic | queued |
| 538 | 20 | Caring Is Creepy (riff) | The Shins | James Mercer | Oh, Inverted World (2001) | Fender-style → small combo, chorus/reverb, jangly lo-fi clean arpeggio | queued |
| 539 | 20 | Eight Miles High (intro/solo) | The Byrds | Roger McGuinn | Fifth Dimension (1966) | McGuinn's Rickenbacker 360-12 → Vox AC30, compressed jangle | queued |
| 545 | 20 | SWLABR (solo) | Cream | Eric Clapton | Disraeli Gears (1967) | 1964 Gibson SG, tone rolled off → cranked Marshall stack, thick woman tone | queued |
| 546 | 20 | Spoonful (live solo) | Cream | Eric Clapton | Wheels of Fire (1968) | Gibson Les Paul/SG → Marshall 100W stack, no pedals, sustained blues-rock fury | queued |
| 547 | 20 | Machine Gun (lead) | Band of Gypsys | Jimi Hendrix | Band of Gypsys (1970) | Fender Stratocaster → Marshall Super Lead 100W, Fuzz Face + Uni-Vibe, dive-bomb feedback wails | queued |
| 550 | 20 | 1983... (A Merman I Should Turn to Be) (mood) | The Jimi Hendrix Experience | Jimi Hendrix | Electric Ladyland (1968) | Strat → Marshall Super Lead, Uni-Vibe + Fuzz Face, underwater swells | queued |
| 551 | 20 | Burning of the Midnight Lamp (intro) | The Jimi Hendrix Experience | Jimi Hendrix | Electric Ladyland (1968) | Strat → Marshall, Vox wah + Fuzz Face, harpsichord-like wah comping | queued |
| 557 | 20 | Dark Star (jam) | Grateful Dead | Jerry Garcia | Live/Dead (1969) | Gibson SG → Fender Twin Reverb, clean modal exploration into feedback | queued |
| 560 | 20 | Soul Sacrifice (solo) | Santana | Carlos Santana | Santana (1969) | Gibson SG Special → Fender Twin Reverb, percussive Latin-rock attack | queued |
| 562 | 20 | When the Music's Over (lead) | The Doors | Robby Krieger | Strange Days (1967) | Gibson SG → Fender Twin Reverb, Maestro Fuzztone FZ-1 screams + feedback | queued |
| 563 | 20 | Five to One (riff) | The Doors | Robby Krieger | Waiting for the Sun (1968) | Gibson SG → Fender Twin Reverb, Maestro Fuzztone, gritty stomping fuzz | queued |
| 565 | 20 | Mr. Soul (riff) | Buffalo Springfield | Neil Young | Buffalo Springfield Again (1967) | Gretsch 6120 Chet Atkins → tweed Fender Deluxe 5C3, "Satisfaction"-derived fuzzy riff | queued |
| 568 | 20 | Heart Full of Soul (riff) | The Yardbirds | Jeff Beck | single (1965) | Borrowed Fender Esquire/Telecaster → Vox AC30, Sola Sound Tone Bender fuzz, sitar-like raga riff | queued |
| 569 | 20 | Shapes of Things (solo) | The Yardbirds | Jeff Beck | single (1966) | Fender Esquire → Vox AC30, Tone Bender fuzz, proto-raga feedback solo | queued |
| 570 | 20 | Happenings Ten Years Time Ago (dual lead) | The Yardbirds | Jeff Beck & Jimmy Page | single (1966) | Fender Telecasters → Vox/Marshall, Tone Bender fuzz, chaotic twin-guitar freakout | queued |
| 571 | 20 | Over Under Sideways Down (riff) | The Yardbirds | Jeff Beck | Roger the Engineer (1966) | Fender Esquire → Vox AC30, fuzz, descending Eastern-flavored hook | queued |
| 576 | 20 | Mona (live jam) | Quicksilver Messenger Service | John Cipollina | Happy Trails (1969) | Gibson SG → Fender Twin/Dual Showman hybrid stack, quivering bias-tremolo and slide | queued |
| 579 | 20 | Roller Coaster (lead) | The 13th Floor Elevators | Stacy Sutherland | The Psychedelic Sounds of... (1966) | Gibson ES-330 → blackface Fender Twin Reverb, Maestro FZ-1 Fuzz-Tone + reverb haze | queued |
| 580 | 20 | Magic Carpet Ride (solo) | Steppenwolf | Michael Monarch | The Second (1968) | Fender Esquire → Fender Concert (4x10, cranked), amp-overload feedback intro and fuzzy lead | queued |
| 581 | 20 | Nature's Way (lead) | Spirit | Randy California | Twelve Dreams of Dr. Sardonicus (1970) | Stratocaster → Ampeg V4 stack, Jordan Boss Tone fuzz, melodic ringing leads | queued |
| 582 | 20 | Crosscut Saw (Albert King / shuffle) | Albert King | Albert King | Born Under a Bad Sign (1967) | 1958 Gibson Flying V "Lucy", strings flipped lefty → solid-state Acoustic head + 2x15 cab, clean, fingers only | queued |
| 585 | 20 | The Hunter (Albert King / riff) | Albert King | Albert King | Born Under a Bad Sign (1967) | Gibson Flying V → Acoustic solid-state, clean punch, fingers | queued |
| 586 | 20 | Hide Away (Freddie King / instrumental) | Freddie King | Freddie King | Let's Hide Away and Dance Away (1961) | Gibson Les Paul goldtop → Fender tweed combo, clean, plastic+steel fingerpicks | queued |
| 587 | 20 | The Stumble (Freddie King / instrumental) | Freddie King | Freddie King | Let's Hide Away and Dance Away (1961) | Gibson Les Paul goldtop → Fender tweed amp, clean bright stinging tone | queued |
| 588 | 20 | Going Down (Freddie King / riff) | Freddie King | Freddie King | Getting Ready (1971) | Gibson ES-345 → Fender amp, slight overdrive, thumb/finger picks | queued |
| 589 | 20 | Sweet Little Angel (B.B. King / slow blues) | B.B. King | B.B. King | Live at the Regal (1965) | Gibson ES-355 "Lucille" → Fender twin-style combo, clean, vibrato vocal bends | queued |
| 590 | 20 | How Blue Can You Get (B.B. King / dynamics) | B.B. King | B.B. King | Live at the Regal (1965) | Gibson ES-355 "Lucille" → Fender combo, clean, neck pickup | queued |
| 592 | 20 | First Time I Met the Blues (Buddy Guy / wild) | Buddy Guy | Buddy Guy | I Was Walking Through the Woods (1960) | Fender Stratocaster → Fender Bassman, edge-of-breakup, no pedals | queued |
| 594 | 20 | Damn Right I've Got the Blues (title / modern) | Buddy Guy | Buddy Guy | Damn Right, I've Got the Blues (1991) | polka-dot Fender Stratocaster → Fender Bassman, neck pickup, raw overdrive | queued |
| 596 | 20 | Hoochie Coochie Man (stop-time) | Muddy Waters | Muddy Waters | single (1954) | Fender Telecaster → small tweed combo, clean, thumb-picked slide | queued |
| 598 | 20 | Wang Dang Doodle (Howlin' Wolf / groove) | Howlin' Wolf | Hubert Sumlin | The Real Folk Blues (1966) | Gibson Les Paul → Fender combo, clean, no pedals | queued |
| 599 | 20 | Hideaway / Have You Heard (Bluesbreakers / Beano) | John Mayall's Bluesbreakers | Eric Clapton | Blues Breakers with Eric Clapton (1966) | 1960 Les Paul Standard "Beano burst" → Marshall JTM45 combo cranked, no pedals | queued |
| 600 | 20 | Steppin' Out (Bluesbreakers / instrumental) | John Mayall's Bluesbreakers | Eric Clapton | Blues Breakers with Eric Clapton (1966) | 1960 Les Paul → Marshall JTM45 2x12, full-up overdrive | queued |
| 605 | 20 | Midnight Blues (Gary Moore / slow) | Gary Moore | Gary Moore | Still Got the Blues (1990) | 1959 Les Paul → Marshall JTM45, Guv'nor pedal, neck pickup vibrato | queued |
| 607 | 20 | A Million Miles Away (Rory / slow build) | Rory Gallagher | Rory Gallagher | Tattoo (1973) | battered 1961 Fender Stratocaster → Vox AC30 Normal channel + Dallas Rangemaster booster | queued |
| 608 | 20 | Bad Penny (Rory / riff) | Rory Gallagher | Rory Gallagher | Jinx (1982) | 1961 Stratocaster → Fender tweed / Vox AC30, Rangemaster treble booster | queued |
| 609 | 20 | The Messiah Will Come Again (slow instrumental) | Roy Buchanan | Roy Buchanan | Roy Buchanan (1972) | 1953 Telecaster "Nancy" → Fender Vibrolux cranked, reverb on 2, volume/tone controlled | queued |
| 612 | 20 | Be Careful with a Fool (Johnny Winter / fast blues) | Johnny Winter | Johnny Winter | Johnny Winter (1969) | Gibson Firebird → Fender Twin / Music Man, slide, raw overdrive, thumbpick | queued |
| 615 | 20 | While My Guitar Gently Weeps (Jeff Healey / cover) | Jeff Healey Band | Jeff Healey | See the Light (1988) | Strat lap-style → Marshall stack, smooth sustain, no pedals | queued |
| 617 | 20 | Anyday (Derek Trucks / slide cover) | Tedeschi Trucks Band | Derek Trucks | Live: Everybody's Talkin' (2012) | Gibson SG → Fender Super Reverb, glass slide, fingerpicked | queued |
| 618 | 20 | Empty Arms (SRV deep cut / shuffle) | Stevie Ray Vaughan | Stevie Ray Vaughan | Soul to Soul (1985) | "Number One" Strat → Fender Vibroverb/Super Reverb + Marshall, Ibanez Tube Screamer | queued |
| 620 | 20 | Tin Pan Alley (SRV / slow blues) | Stevie Ray Vaughan | Stevie Ray Vaughan | Couldn't Stand the Weather (1984) | Strat → Fender Super Reverb, very low volume clean, no drive | queued |
| 621 | 20 | Talk to Your Daughter (title / shuffle) | Robben Ford | Robben Ford | Talk to Your Daughter (1988) | 1960 Fender Telecaster → Dumble Overdrive Special #002 + 212EV cab (G12-65), smooth OD | queued |
| 622 | 20 | Help the Poor (Robben Ford / cover) | Robben Ford | Robben Ford | Talk to Your Daughter (1988) | Fender Telecaster → Dumble Overdrive Special, Celestion G12-65, no pedals | queued |
| 624 | 20 | Lie to Me (Jonny Lang / shuffle) | Jonny Lang | Jonny Lang | Lie to Me (1997) | Fender Stratocaster → Fender Bassman / Twin, light overdrive, neck pickup | queued |
| 627 | 20 | Marie (Walter Trout / slow blues) | Walter Trout | Walter Trout | Common Ground (2010) | Fender Stratocaster → Mesa/Boogie, overdrive, neck pickup vibrato | queued |
| 638 | 20 | Jukebox Hero (riff) | Foreigner | Mick Jones | 4 (1981) | '57 Les Paul Custom (mid pickup removed) → modded 100W Marshall Plexi, Hiwatt cabs | queued |
| 639 | 20 | Urgent (rhythm) | Foreigner | Mick Jones | 4 (1981) | '57 Les Paul Custom → Marshall Plexi, Tele layered for sparkle | queued |
| 641 | 20 | Burning Heart (solo) | Survivor | Frankie Sullivan | Rocky IV OST (1985) | Les Paul → Marshall JMP, ProCo RAT | queued |
| 642 | 20 | Sister Christian (solo) | Night Ranger | Brad Gillis | Midnight Madness (1983) | '62 Fender Strat (Floyd Rose) → Mesa Boogie, dive-bomb whammy | queued |
| 643 | 20 | (You Can Still) Rock in America (lead) | Night Ranger | Brad Gillis | Midnight Madness (1983) | Fernandes Strat (Floyd) → Mesa Boogie, whammy squeals | queued |
| 645 | 20 | Keep On Loving You (solo) | REO Speedwagon | Gary Richrath | Hi Infidelity (1980) | '59 Gibson Les Paul Standard → Marshall JMP 2104, wah | queued |
| 647 | 20 | Blue Collar Man (riff/solo) | Styx | Tommy Shaw | Pieces of Eight (1978) | white Les Paul Custom → Marshall Plexi + 4x12 | queued |
| 649 | 20 | Too Much Time on My Hands (lead) | Styx | Tommy Shaw | Paradise Theatre (1981) | '59 Les Paul → Marshall, bright crunch | queued |
| 656 | 20 | Only Time Will Tell (lead) | Asia | Steve Howe | Asia (1982) | Gibson ES-Artist → clean-ish amp, chorus | queued |
| 660 | 20 | Dream Police (rhythm/solo) | Cheap Trick | Rick Nielsen | Dream Police (1979) | '78 Hamer (checkerboard Standard) → Orange combo | queued |
| 662 | 20 | Broken Wings (solo) | Mr. Mister | Steve Farris | Welcome to the Real World (1985) | Charvel San Dimas → Dumble Overdrive Special, Boss HM-2 | queued |
| 674 | 20 | In My Dreams (solo) | Dokken | George Lynch | Back for the Attack (1987) | ESP Kamikaze → cranked Marshall, Boss DS-1, smooth legato leads | queued |
| 677 | 20 | Seventeen (riff/solo) | Winger | Reb Beach | Winger (1988) | Kramer Pacer → Soldano SLO-100, tight high-gain shred | queued |
| 679 | 20 | Headed for a Heartbreak (solo) | Winger | Reb Beach | Winger (1988) | Kramer super-strat → Soldano SLO-100, soaring sustained leads | queued |
| 680 | 20 | Get the Funk Out (solo) | Extreme | Nuno Bettencourt | Extreme II: Pornograffitti (1990) | Washburn N4 → ADA MP-1 preamp into McIntosh tube power amp, BBE Sonic Maximizer | queued |
| 681 | 20 | Decadence Dance (riff) | Extreme | Nuno Bettencourt | Extreme II: Pornograffitti (1990) | Washburn N4 → ADA MP-1 → McIntosh power amp, dry snapped funk-metal chug | queued |
| 683 | 20 | Judgement Day (riff) | Whitesnake | Steve Vai | Slip of the Tongue (1989) | Ibanez JEM → early Soldano SLO-100 (the "pink" heads) plus Jose-modded Marshalls | queued |
| 685 | 20 | Rock the Night (rhythm) | Europe | John Norum | The Final Countdown (1986) | Fender Stratocaster → Marshall JCM800 2205, mid-gain crunch | queued |
| 686 | 20 | Metal Health (Bang Your Head) (riff) | Quiet Riot | Carlos Cavazo | Metal Health (1983) | Washburn A-series → Marshall JCM800 2203, MXR 1500 slapback delay | queued |
| 691 | 20 | Nobody's Fool (solo) | Cinderella | Tom Keifer | Night Songs (1986) | 1978 Gibson Les Paul Custom → early-'70s Marshall Super Lead 100W (rented), Boss overdrive | queued |
| 692 | 20 | Gypsy Road (riff) | Cinderella | Jeff LaBar | Long Cold Winter (1988) | Gibson Les Paul → Marshall Super Lead crunch, Boss overdrive | queued |
| 696 | 20 | Little Suzi (riff) | Tesla | Frank Hannon | Mechanical Resonance (1986) | Gibson → Marshall, melodic mid-gain crunch | queued |
| 697 | 20 | Once Bitten, Twice Shy (solo) | Great White | Mark Kendall | …Twice Shy (1989) | Gibson ES-335 → Soldano SLO-100, pure non-metal bluesy lead tone | queued |
| 698 | 20 | Rock Me (rhythm) | Great White | Mark Kendall | Once Bitten… (1987) | 1962 Fender Bassman driven into natural saturation, Les Paul/335, plus Marshall | queued |
| 701 | 20 | Fool for Your Loving '89 / Slip of the Tongue (rhythm) | Whitesnake | Adrian Vandenberg | Slip of the Tongue (1989) | Fernandes super-strat → modified Marshall JCM2240 100W + 50W Super Lead into Celestion 4x12 | queued |
| 702 | 20 | Hello Mary Lou (solo) | Ricky Nelson | James Burton | single (1961) | Burton's '53/'68 Tele → Fender, flatwound 'banjo-string' bends | queued |
| 705 | 20 | Act Naturally (intro/fills) | Buck Owens | Don Rich | single (1963) | '60s Fender Telecaster → blackface Fender Twin Reverb w/ Jensens, bright clean Bakersfield twang, no effects | queued |
| 707 | 20 | Tiger by the Tail (lead) | Buck Owens | Don Rich | single (1964) | Fender Telecaster → blackface Twin Reverb, driving treble-bridge twang, snappy hybrid picking | queued |
| 711 | 20 | Mystery Train / That's All Right (TCB live) | Elvis Presley | James Burton | TCB Band era (1969–77) | Pink Paisley Tele → Fender Twin w/ JBLs, fast banjo-roll Tele runs | queued |
| 712 | 20 | Sugarfoot Rag (lead) | Hank Garland | Hank Garland | single (1949) | Bigsby-modified Epiphone Zephyr → Standel 25-L-15 (cowhide, JBL D-130), lightning-fast western-swing single-note runs | queued |
| 715 | 20 | Yakety Axe (lead) | Chet Atkins | Chet Atkins | single (1965) | Gretsch Country Gentleman → Standel 25L15, staccato fingerstyle "yakety" picking | queued |
| 724 | 20 | Are You Sure Hank Done It This Way (lead) | Waylon Jennings | Waylon Jennings | Dreaming My Dreams (1975) | Leather-wrapped '53 Telecaster → '72 Fender Super Six Reverb, Maestro Phaser swirl over outlaw groove | queued |
| 725 | 20 | Honky Tonk Man (lead) | Dwight Yoakam | Pete Anderson | Guitars, Cadillacs, Etc., Etc. (1986) | '56 Telecaster → '65 Deluxe Reverb (Twin transformers, EV speaker) + tube Echoplex, Bakersfield twang | queued |
| 727 | 20 | Highway 40 Blues (solo) | Ricky Skaggs | Ray Flacke | Highways & Heartaches (1982) | Telecaster (11-gauge strings, high action) → Lab Series L9 1x15, behind-the-nut bends and chicken-pickin' flurries | queued |
| 728 | 20 | Oklahoma Borderline (solo) | Vince Gill | Vince Gill | The Things That Matter (1985) | White '53 blackguard Telecaster → driven Fender Deluxe-style amp, Sparkle Drive + DD-3 delays, fast bends | queued |
| 730 | 20 | Liza Jane (solo) | Vince Gill | Vince Gill | Pocket Full of Gold (1991) | '53 blackguard Telecaster → two Rivera amps in stereo, heavy compression + multiple delays | queued |
| 731 | 20 | Mud on the Tires (solo) | Brad Paisley | Brad Paisley | Mud on the Tires (2003) | Grey Crook Paisley Tele (G-bender) → '62 Vox AC30 + Dr. Z Z-28 (JBL D130), Boss CS-2, Aqua-Puss delay | queued |
| 733 | 20 | Hot Wired (lead) | Brent Mason | Brent Mason | Hot Wired (1997) | '67 "Brent Mason mod" Telecaster (mini-hum neck, Strat mid) → Matchless DC-30 / Fender Bassman, twangy session lead | queued |
| 742 | 20 | The Audience Is Listening (intro/solo) | Steve Vai | Steve Vai | Passion and Warfare (1990) | Ibanez Universe 7-string → modded Marshall, Eventide harmonizer, whammy/wah | queued |
| 744 | 20 | Flying in a Blue Dream (title track) | Joe Satriani | Joe Satriani | Flying in a Blue Dream (1989) | Ibanez JS1 → silverface Fender Pro Reverb, Chandler Tube Driver, Boss DS-1 | queued |
| 745 | 20 | The Extremist (main theme) | Joe Satriani | Joe Satriani | The Extremist (1992) | Ibanez JS → Marshall, Chandler Tube Driver, wah | queued |
| 749 | 20 | Glasgow Kiss (main theme) | John Petrucci | John Petrucci | Suspended Animation (2005) | Ernie Ball Music Man JP6 → Mesa/Boogie Mark IV, Dunlop wah, TC Electronic delay | queued |
| 750 | 20 | Damage Control (solo) | John Petrucci | John Petrucci | Suspended Animation (2005) | EBMM JP6 → Mesa/Boogie Road King, Keeley-style comp, delay | queued |
| 751 | 20 | Bad Horsie (riff) | Steve Vai | Steve Vai | Alien Love Secrets (1995) | Ibanez JEM → Bogner Ecstasy, Morley Bad Horsie wah (signature), Boss DS-1 | queued |
| 752 | 20 | Trilogy Suite Op. 5 (main) | Yngwie Malmsteen | Yngwie Malmsteen | Trilogy (1986) | scalloped Strat → Marshall 50-watt stacks, DOD 250, Boss chorus | queued |
| 753 | 20 | Trademark (head) | Eric Johnson | Eric Johnson | Ah Via Musicom (1990) | '57 Strat "Virginia" → Fender Deluxe Reverb (clean), Maestro Echoplex EP-3, TC Stereo Chorus | queued |
| 754 | 20 | Desert Rose (lead) | Eric Johnson | Eric Johnson | Ah Via Musicom (1990) | Strat → '69 Marshall Super Lead 100, TS-808 boost, Echoplex, Fuzz Face | queued |
| 755 | 20 | Manhattan (clean theme) | Eric Johnson | Eric Johnson | Ah Via Musicom (1990) | Strat neck pickup → Fender Twin / Deluxe Reverb clean, Echoplex, TC Stereo Chorus | queued |
| 757 | 20 | Scarified (intro/solo) | Racer X | Paul Gilbert | Second Heat (1987) | Ibanez → Laney GH100L, MXR Distortion+, picking-driven shred | queued |
| 758 | 20 | Altitudes (main theme) | Jason Becker | Jason Becker | Perpetual Burn (1988) | Carvin/Hurricane → borrowed '70s Marshall half-stack, Boss SD-1 Super Overdrive, MXR Phase 90 | queued |
| 759 | 20 | Perpetual Burn (title track) | Jason Becker | Jason Becker | Perpetual Burn (1988) | superstrat → '70s Marshall half-stack, Boss SD-1, sweep-picked runs | queued |
| 762 | 20 | Tumeni Notes (main) | Dixie Dregs | Steve Morse | Dregs of the Earth (1980) | Frankenstein Tele-style (later Music Man) → Engl-style clean/crunch, volume-pedal swells, compressor | queued |
| 765 | 20 | The King's Cup (main) | Tony MacAlpine | Tony MacAlpine | Edge of Insanity (1986) | Kramer w/ DiMarzio → Peavey Classic XTV hybrid into 4x12s, neoclassical runs | queued |
| 767 | 20 | Cry for You (lead) | Andy Timmons | Andy Timmons | Ear X-tacy (1994) | Ibanez AT100 → Mesa/Boogie Lone Star, vocal vibrato, plate-style reverb + delay | queued |
| 769 | 20 | Waves (intro/solo) | Guthrie Govan | Guthrie Govan | Erotic Cakes (2006) | mahogany Suhr Standard → Cornford MK50 II (Martin Kidd), light gain, fusion phrasing | queued |
| 770 | 20 | Erotic Cakes (title track) | Guthrie Govan | Guthrie Govan | Erotic Cakes (2006) | Suhr Standard HSH → Cornford MK50, TS-style boost, legato fusion | queued |
| 771 | 20 | Kick It All Over (main) | Greg Howe | Greg Howe | Greg Howe (1988) | superstrat w/ DiMarzio → Marshall, fusion-shred hybrid picking, light overdrive | queued |
| 772 | 20 | Midnight Express (instrumental) | Extreme | Nuno Bettencourt | Extreme II: Pornograffitti (1990) | Washburn N4 → ADA MP-1 preamp into Marshall, funk-metal phrasing | queued |
| 773 | 20 | Flight of the Wounded Bumblebee (solo) | Extreme | Nuno Bettencourt | Extreme II: Pornograffitti (1990) | Washburn N4 → ADA MP-1 / Marshall, fast scalar runs, tight gate | queued |
| 774 | 20 | Django / Mountain Time (instrumental head) | Joe Bonamassa | Joe Bonamassa | Live From the Royal Albert Hall (2009) | Gibson Les Paul → Marshall Silver Jubilee + Van Weelden Twinkleland, Fuzz Face, Tube Screamer | queued |
| 783 | 20 | Funk #49 (riff) | James Gang | Joe Walsh | Rides Again (1970) | Fender Telecaster → blackface Fender Champ, straight in | queued |
| 784 | 20 | Walk Away (lead) | James Gang | Joe Walsh | Thirds (1971) | Les Paul (Page's future #1) → tweed Fender Champ | queued |
| 792 | 20 | Takin' Care of Business (rhythm/lead) | Bachman-Turner Overdrive | Randy Bachman | BTO II (1973) | '60 Les Paul → Garnet Herzog tube distortion unit into amp, creamy sustain | queued |
| 793 | 20 | You Ain't Seen Nothing Yet (lead) | Bachman-Turner Overdrive | Randy Bachman | Not Fragile (1974) | Fender Stratocaster → Garnet amp w/ Herzog drive | queued |
| 798 | 20 | We're an American Band (riff) | Grand Funk Railroad | Mark Farner | We're an American Band (1973) | Messenger guitar / Veleno aluminum → West Laboratories Fillmore 200W | queued |
| 806 | 20 | Hideaway | John Mayall's Bluesbreakers | Eric Clapton | Blues Breakers with Eric Clapton (1966) | Clapton's '60 Les Paul Standard (PAFs) → Marshall 1962 2x12 "Bluesbreaker" combo (JTM45 circuit) cranked, no pedals | queued |
| 807 | 20 | All Your Love | John Mayall's Bluesbreakers | Eric Clapton | Blues Breakers with Eric Clapton (1966) | '60 Les Paul Standard → Marshall 1962 "Bluesbreaker" combo, neck pickup, bridge-of-amp breakup, no pedals | queued |
| 811 | 20 | The Green Manalishi (With the Two-Prong Crown) | Fleetwood Mac | Peter Green | single (1970) | "Greeny" '59 Les Paul (out-of-phase) → Orange Matamp, layered overdriven rhythm | queued |
| 816 | 20 | Substitute | The Who | Pete Townshend | single (1966) | Rickenbacker (jangle rhythm) → Marshall stack, power-chord drive | queued |
| 819 | 20 | Bargain | The Who | Pete Townshend | Who's Next (1971) | '59 Gretsch 6120 → Fender Bandmaster, Edwards pedal, Joe Walsh-gifted rig | queued |
| 825 | 20 | Can't Get Enough | Bad Company | Mick Ralphs | Bad Company (1974) | sunburst Les Paul Junior (open-C tuning, CCGCEC) → Marshall stack, no pedals | queued |
| 826 | 20 | 30 Days in the Hole | Humble Pie | Steve Marriott | Smokin' (1972) | '57 Les Paul Custom "Black Beauty" (middle PAF removed) → Marshall Plexi Super PA, raw crunch | queued |
| 827 | 20 | I Don't Need No Doctor (live) | Humble Pie | Steve Marriott | Performance: Rockin' the Fillmore (1971) | '57 Les Paul Custom → Marshall Plexi Super PA, cranked live grind | queued |
| 829 | 20 | Blowin' Free | Wishbone Ash | Andy Powell & Ted Turner | Argus (1972) | Powell's '67 Flying V + Turner's pre-CBS Stratocaster → Orange stacks, twin-lead harmony | queued |
| 830 | 20 | Day of the Eagle | Robin Trower | Robin Trower | Bridge of Sighs (1974) | '73 Stratocaster (maple neck) → Marshall JMP-100 Mark II into 1960B 4x12s, treble booster | queued |
| 832 | 20 | Caroline | Status Quo | Francis Rossi & Rick Parfitt | Hello! (1973) | Rossi's '57 green Telecaster + Parfitt's '60 white Tele → cranked Vox AC30s, 12-bar boogie | queued |
| 833 | 20 | Down Down | Status Quo | Francis Rossi & Rick Parfitt | On the Level (1974) | green Telecasters → Vox AC30 (later mixed with Marshall), driving boogie riff | queued |
| 837 | 20 | Rock Bottom (solo) | UFO | Michael Schenker | Phenomenon (1974) | Schenker's '70s Gibson Flying V → Marshall Super Lead 100, wah half-cocked | queued |
| 838 | 20 | Lights Out (main riff) | UFO | Michael Schenker | Lights Out (1977) | '70s Gibson Flying V → Marshall Super Lead 50W, modified Cry Baby + WEM Copicat echo | queued |
| 839 | 20 | Only You Can Rock Me (solo) | UFO | Michael Schenker | Obsession (1978) | '70s Gibson Flying V → 50W Marshall 1987, half-cocked Cry Baby, WEM Copicat | queued |
| 840 | 20 | Doctor Doctor (intro) | UFO | Michael Schenker | Phenomenon (1974) | '70s Gibson Flying V → Marshall Super Lead 100, minimal effects | queued |
| 841 | 20 | Emerald (twin solo) | Thin Lizzy | Brian Robertson | Jailbreak (1976) | 1973 Gibson Les Paul Deluxe (minihumbuckers) → early-'70s Marshall Super Lead 100, Cry Baby | queued |
| 843 | 20 | Don't Believe a Word | Thin Lizzy | Brian Robertson | Johnny the Fox (1976) | Gibson Les Paul Deluxe → Marshall Super Lead 100, WEM Copicats boosting front end | queued |
| 844 | 20 | Black Rose (solo) | Thin Lizzy | Gary Moore | Black Rose: A Rock Legend (1979) | 1959 Gibson Les Paul "Greeny" → Marshall, Cry Baby wah | queued |
| 845 | 20 | Rock Candy (main riff) | Montrose | Ronnie Montrose | Montrose (1973) | Gibson Les Paul → tweed Fender Bandmaster 3x10, Electro-Harmonix Ram's Head Big Muff | queued |
| 846 | 20 | Bad Motor Scooter | Montrose | Ronnie Montrose | Montrose (1973) | Gibson Les Paul → tweed Fender Bandmaster 3x10, Big Muff + slide | queued |
| 848 | 20 | Boom Boom (Out Go the Lights) (solo) | Pat Travers Band | Pat Travers | Live! Go for What You Know (1979) | '60s Gibson Melody Maker (T-Top bridge) → 50W Marshall, Cry Baby + Maestro Echoplex | queued |
| 849 | 20 | The Sails of Charon (solo) | Scorpions | Uli Jon Roth | Taken by Force (1977) | 1975 Fender Stratocaster (maple) → 1972 Marshall 1959T Super Lead 100, Vox Cry Baby | queued |
| 853 | 20 | Long, Long Way from Home | Foreigner | Mick Jones | Foreigner (1977) | '58 Gibson Les Paul Custom → modified Marshall 100W Plexi, Hiwatt/Fane cabs | queued |
| 864 | 20 | Toys in the Attic (riff) | Aerosmith | Joe Perry | Toys in the Attic (1975) | 1959 Gibson Les Paul → Marshall Super Lead 100, straight in | queued |
| 870 | 20 | Feel Like Makin' Love (riff) | Bad Company | Mick Ralphs | Straight Shooter (1975) | Gibson Les Paul Junior → cranked Marshall, no pedals | queued |
| 871 | 20 | Ready for Love | Bad Company | Mick Ralphs | Bad Company (1974) | Gibson Les Paul Junior (P-90) → Marshall Super Lead 100, straight in | queued |
| 875 | 20 | Touch the Sky (intro/build) | Hillsong UNITED | Nigel Hendroff | Empires (2015) | Strat → Matchless/AC30, Strymon Timeline rhythmic delay + BigSky, ebow-style swells | queued |
| 880 | 20 | From the Inside Out (ambient) | Hillsong UNITED | Nigel Hendroff | United We Stand (2006) | Strat → AC30, DD-style delay + reverb, layered cleans | queued |
| 881 | 20 | No Longer Slaves (ambient bed) | Bethel Music | worship guitarist | We Will Not Be Shaken (2015) | Strat → Vox AC30, Strymon Timeline + BigSky, volume-swell pads | queued |
| 883 | 20 | Goodness of God (ambient) | Bethel Music | worship guitarist | Victory (2019) | Strat → AC30/Strymon Iridium, Strymon Timeline + BigSky, sustained pads | queued |
| 885 | 20 | Ever Be (pads) | Bethel Music | worship guitarist | We Will Not Be Shaken (2015) | Telecaster → AC30, Strymon Timeline + BigSky, volume swells | queued |
| 889 | 20 | O Come to the Altar (ambient) | Elevation Worship | worship guitarist | Here as in Heaven (2016) | Strat → AC30, Strymon Timeline + Klon drive, BigSky pads | queued |
| 896 | 20 | Whom Shall I Fear (lead) | Chris Tomlin | Daniel Carson | Burning Lights (2013) | Tele → AC30, Strymon Timeline + Hot Cake, dotted-eighth delay | queued |
| 897 | 20 | Everlasting God (lead/build) | Lincoln Brewster | Lincoln Brewster | Let the Praises Ring (2005) | Fender Strat (DiMarzio Area pickups) → Line 6 POD, BD-2 Blues Driver, DD-3 delay, shred leads | queued |
| 899 | 20 | Your Grace Is Enough (lead) | Lincoln Brewster | Lincoln Brewster | Today Is the Day (2008) | Strat → POD HD500, BD-2/Full-Drive, dotted-eighth delay, bright cleans | queued |
| 900 | 20 | Your Love Never Fails (ambient) | Jesus Culture | worship guitarist | Come Away (2010) | Strat → AC30, Line 6 DL4 / Strymon Timeline + BigSky, swelling pads | queued |
| 901 | 20 | Rooftops (lead/build) | Jesus Culture | worship guitarist | Awakening: Live from Chicago (2011) | Strat → AC30, Strymon Timeline dotted-eighth + reverb, anthemic lead | queued |
| 903 | 20 | One Thing Remains (ambient) | Jesus Culture / Kristian Stanfill | worship guitarist | Passion: White Flag (2012) | Strat → AC30, Strymon Timeline + reverb, sustained pads | queued |
| 911 | 20 | Feel Invincible (lead) | Skillet | Seth Morrison | Unleashed (2016) | PRS SC250 / Tremonti → Mesa Dual Rectifier + PRS Archon, Source Audio Nemesis delay, Blue Sky reverb | queued |
| 918 | 20 | A Praise Chorus (lead) | Jimmy Eat World | Jim Adkins | Bleed American (2001) | Tele → later Vox AC30 Custom Classic for chime, layered jangle | queued |
| 929 | 20 | Still Waiting (riff) | Sum 41 | Dave Baksh | Does This Look Infected? (2002) | PRS SC-250 → Marshall JCM800 + Diezel layered, heavier punk-metal grind | queued |
| 931 | 20 | I'm Not Okay (I Promise) (riff) | My Chemical Romance | Ray Toro | Three Cheers for Sweet Revenge (2004) | Les Paul → Marshall, punchy pop-punk-emo crunch | queued |
| 939 | 20 | The Artist in the Ambulance (riff) | Thrice | Teppei Teranishi | The Artist in the Ambulance (2003) | electric → Mesa Boogie Dual Rectifier, parked-wah melodic post-hardcore | queued |
| 949 | 20 | Writing on the Walls (riff) | Underoath | Tim McTague | Define the Great Line (2006) | SG Special → Marshall JCM800 2203, heavy post-hardcore | queued |
| 956 | 20 | Buried a Lie (riff) | Senses Fail | Garrett Zablocki | Let It Enfold You (2004) | Gibson "The SG" → Mesa Boogie Dual Rectifier + Marshall JCM2000 + Boss SD-1, screamo crunch | queued |
| 957 | 20 | Understanding in a Car Crash (riff) | Thursday | Tom Keeley / Steve Pedulla | Full Collapse (2001) | Tele w/ Duncan Hot Rails → Marshall JCM800 + Vox AC30, melodic post-hardcore | queued |
| 958 | 20 | Smashed Into Pieces (riff) | Silverstein | Neil Boshart | Discovering the Waterfront (2005) | Les Paul Custom → Mesa Boogie Dual Rectifier + Maxon OD808, post-hardcore chug | queued |
| 959 | 20 | Everything Is Alright (riff) | Motion City Soundtrack | Joshua Cain | Commit This to Memory (2005) | Gibson SG Junior → Vox/Fender clean-crunch, Moog-tinged pop-punk | queued |
| 966 | 20 | Have Faith in Me (chorus) | A Day to Remember | Kevin Skaff | Homesick (2009) | electric → Marshall JCM800 + EVH 5150 III, big melodic chorus | queued |
| 969 | 20 | So Lonely (chorus push) | The Police | Andy Summers | Outlandos d'Amour (1978) | Tele Custom → Marshall, light overdrive on the punk-reggae lift | queued |
| 970 | 20 | I Will Follow (riff) | U2 | The Edge | Boy (1980) | '76 Gibson Explorer → '64 Vox AC30 Top Boost, EH Deluxe Memory Man (vibrato setting) | queued |
| 971 | 20 | New Year's Day (arpeggio) | U2 | The Edge | War (1983) | Gibson Explorer → Vox AC30 Top Boost, Memory Man dotted-eighth delay, sparse chiming figure | queued |
| 978 | 20 | Radio Free Europe (jangle) | R.E.M. | Peter Buck | Murmur (1983) | '81 Jetglo Rickenbacker 360 → Vox AC30, light chorus, arpeggiated open-string ring | queued |
| 979 | 20 | Driver 8 (riff) | R.E.M. | Peter Buck | Fables of the Reconstruction (1985) | Rickenbacker 360 → Vox AC30, no distortion, descending arpeggio | queued |
| 981 | 20 | Killing Moon (lead) | Echo & the Bunnymen | Will Sergeant | Ocean Rain (1984) | Telecaster (+ hired Rickenbacker 12 on outro) → Fender Twin Reverb / Roland JC-120, Spanish-tinged lines | queued |
| 983 | 20 | Brass in Pocket (lead) | Pretenders | James Honeyman-Scott | Pretenders (1980) | Gibson ES-335 / Tele → Fender amp, Boss chorus, melodic clean hook | queued |
| 985 | 20 | Talk of the Town (jangle) | Pretenders | James Honeyman-Scott | Extended Play EP (1981) | Rickenbacker 360/12 + Tele → Fender amp, chorus, Byrds-style 12-string ring | queued |
| 989 | 20 | Senses Working Overtime (riff) | XTC | Andy Partridge | English Settlement (1982) | '75 Ibanez Artist → Session/Sessionnette 75 solid-state combo, jangly verse-to-anthem shift | queued |
| 990 | 20 | Making Plans for Nigel (chime) | XTC | Andy Partridge | Drums and Wires (1979) | Ibanez Artist → Session combo (studio: '63 Fender Super Reverb), angular clean chords | queued |
| 993 | 20 | Rio (riff) | Duran Duran | Andy Taylor | Rio (1982) | Yamaha SG → late-'70s Marshall JMP 100-watt head, bright cutting power chords | queued |
| 996 | 20 | What You Need (stabs) | INXS | Tim Farriss | Listen Like Thieves (1985) | Stratocaster → Marshall JCM800, funk-rock chord stabs | queued |
| 999 | 20 | Gigantic (lead) | Pixies | Joey Santiago | Surfer Rosa (1988) | Les Paul → Marshall JCM800, bend-heavy melodic riff over Kim Deal's bass | queued |
| 286 | 10 | I Don't Live Here Anymore (lead) | The War on Drugs | Adam Granduciel | I Don't Live Here Anymore (2021) | Granduciel's Jazzmaster → Alembic F-2B preamp, delay swells, heartland lead | queued |
| 288 | 10 | Fake Empire (clean) | The National | Bryce Dessner | Boxer (2007) | Bryce's Les Paul Deluxe → Fender Twin Reverb, clean Klon-boosted picking | queued |
| 290 | 10 | Closer (riff) | Kings of Leon | Matthew Followill | Because of the Times (2007) | Followill's Casino → Vox AC30, atmospheric delay, hypnotic arpeggio | queued |
| 440 | 10 | Waitin' for the Bus (riff) | ZZ Top | Billy Gibbons | Tres Hombres (1973) | "Pearly Gates" → Marshall Super Lead, treble-booster grind, staccato boogie riff | queued |
| 448 | 10 | Ain't Got the Blues (lead) | Blackberry Smoke | Charlie Starr | The Whippoorwill (2012) | '56 Les Paul Junior (P-90) → 50W Germino Lead 55LV into 4x12, gritty single-P90 lead | queued |
| 492 | 10 | Fluorescent Adolescent (riff) | Arctic Monkeys | Jamie Cook / Alex Turner | Favourite Worst Nightmare (2007) | Cook's Strat → Vox/Fender, clean-to-edge | queued |
| 494 | 10 | Rich (riff) | Yeah Yeah Yeahs | Nick Zinner | Fever to Tell (2003) | Japanese Strat → Fender DeVille/Deluxe pair, DigiTech Whammy + RAT, jagged single-note stab | queued |
| 495 | 10 | Y Control (riff) | Yeah Yeah Yeahs | Nick Zinner | Fever to Tell (2003) | Strat → Fender combos, ProCo RAT fuzz, EHX POG octave thickening | queued |
| 513 | 10 | Fell in Love with a Girl (riff) | The White Stripes | Jack White | White Blood Cells (2001) | 1964 Airline Res-O-Glas → Sears Silvertone 1485, EHX Big Muff Pi blasting the staccato riff | queued |
| 574 | 10 | In-A-Gadda-Da-Vida (solo) | Iron Butterfly | Erik Brann | In-A-Gadda-Da-Vida (1968) | Mosrite Ventures Mark I → Vox Super Beatle, Mosrite Fuzzrite, frantic psych lead | queued |
| 595 | 10 | Mannish Boy (Muddy Waters / riff) | Muddy Waters | Muddy Waters | Hard Again (1977) | Fender Telecaster → Fender tweed amp, clean, slide stabs | queued |
| 644 | 10 | Don't Tell Me You Love Me (eight-finger solo) | Night Ranger | Jeff Watson | Dawn Patrol (1982) | Gibson Les Paul ('68 goldtop) → Marshall, wah | queued |
| 653 | 10 | Livin' on a Prayer (talkbox/solo) | Bon Jovi | Richie Sambora | Slippery When Wet (1986) | Kramer Jersey Star → Marshall, Heil/Framptone talkbox, harmonizer | queued |
| 654 | 10 | Don't Look Back (lead) | Boston | Tom Scholz | Don't Look Back (1978) | '68 stripped goldtop Les Paul (DiMarzio Super Distortion) → modded Marshall "Mars," Hyperdrive (modded Echoplex) | queued |
| 764 | 10 | Mind's Eye (title track) | Vinnie Moore | Vinnie Moore | Mind's Eye (1986) | Ibanez w/ DiMarzio Super Distortion → loaner Marshall (via Mike Varney), Ibanez Super Metal pedal | queued |
| 856 | 10 | Atomic Punk | Van Halen | Eddie Van Halen | Van Halen (1978) | Frankenstrat → variac'd Marshall Super Lead 100, MXR Phase 90, Univox EC-80 echo | queued |
| 876 | 10 | So Will I (100 Billion X) (ambient pads) | Hillsong UNITED | Nigel Hendroff | Wonder (2017) | Telecaster → AC30, Strymon Timeline + BigSky cloud reverb, sustained swells | queued |
| 877 | 10 | Mighty to Save (lead) | Hillsong Worship | Nigel Hendroff | Mighty to Save (2006) | Strat → Vox AC30, Line 6 DL4 dotted-eighth delay, plate reverb | queued |
| 888 | 10 | House of the Lord (lead) | Phil Wickham | worship guitarist | Hymn of Heaven (2021) | Strat → AC30, Strymon Timeline rhythmic delay + reverb, anthemic lead | queued |
| 890 | 10 | Graves Into Gardens (lead/build) | Elevation Worship | worship guitarist | Graves Into Gardens (2020) | Strat → AC30, Strymon Timeline dotted-eighth + BigSky, swelling lead | queued |
| 893 | 10 | How Great Is Our God (lead) | Chris Tomlin | Daniel Carson | Arriving (2004) | Fender Tele Thinline → Vox AC30, Line 6 DL4 dotted-eighth delay, light reverb | queued |
| 895 | 10 | Holy Forever (lead) | Chris Tomlin | Daniel Carson | Always (2022) | Tele Thinline → AC30, Strymon Timeline dotted-eighth + reverb, anthemic lead | queued |
| 955 | 10 | Vindicated (riff) | Dashboard Confessional | Chris Carrabba | Spider-Man 2 OST (2004) | 1967 Fender Mustang → Vox AC30 HWH + Bogner Shiva, driving emo-rock | queued |
| 1000 | 10 | Teen Age Riot (drone) | Sonic Youth | Thurston Moore / Lee Ranaldo | Daydream Nation (1988) | '61 Jazzmaster, altered tuning → Peavey Roadmaster + Marshall cab / Fender Twin, ProCo Rat | queued |
| 259 | 0 | Boygenius (clean→bright lead) | boygenius | Phoebe Bridgers | the record (2023) | Bridgers' Danelectro 59 → Fender Deluxe Reverb, light reverb + delay, jangly cleans | queued |
| 264 | 0 | Bullet the Blue Sky (slide) | U2 | The Edge | The Joshua Tree (1987) | Edge's Strat with slide → Vox AC30, heavy distortion, aggressive whammy/slide | queued |
| 278 | 0 | Soundcheck (riff) | Catfish and the Bottlemen | Johnny Bond | The Ride (2016) | Bond's Les Paul Custom → Marshall JCM800 + Orange 4x12s, thick fuzz-driven riff | queued |
| 283 | 0 | Excuse Me (riff) | Nothing But Thieves | Joe Langridge-Brown | Broken Machine (2017) | Joe's Les Paul → Fender Bassbreaker/Vox AC30, DM-2W delay, sharp riff | queued |
| 287 | 0 | Bloodbuzz Ohio (arpeggio) | The National | Aaron Dessner | High Violet (2010) | Dessner's Fender Jaguar → Vox/Fender, Hot Cake drive, DL4 delay, intricate arpeggios | queued |
| 345 | 0 | Touch Me I'm Sick (riff) | Mudhoney | Steve Turner | Superfuzz Bigmuff EP (1988) | Fender Mustang → Fender Super Reverb, Electro-Harmonix Big Muff Pi for the saturated sustain | queued |
| 369 | 0 | Holy Wars... The Punishment Due (rhythm/solo) | Megadeth | Dave Mustaine / Marty Friedman | Rust in Peace (1990) | Jackson King V (Duncan JB) → Marshall + Bogner Triple Giant preamp; tight palm-mute, ADA-era gain | queued |
| 397 | 0 | Act III lead (Seemingly Endless Time, solo) | Death Angel | Rob Cavestany / Gus Pepa | Act III (1990) | Jackson → Marshall JCM800 (100W Super Lead); fluid, melodic thrash lead | queued |
| 398 | 0 | Voracious Souls (rhythm) | Death Angel | Rob Cavestany / Gus Pepa | The Ultra-Violence (1987) | Jackson → Marshall JCM800; raw teenage thrash attack | queued |
| 411 | 0 | Get the slide tone — Mountain Jam (slide) | The Allman Brothers Band | Duane Allman | Eat a Peach (1972) | Les Paul → Marshall bass head, glass slide, extended modal jam | queued |
| 413 | 0 | Searchin' for a Rainbow (lead) | The Marshall Tucker Band | Toy Caldwell | Searchin' for a Rainbow (1975) | post-CBS sunburst Strat → twin Fender Twin Reverbs into Marshall cabs w/ K120s, thumb-picked | queued |
| 414 | 0 | This Ol' Cowboy (jazzy lead) | The Marshall Tucker Band | Toy Caldwell | Where We All Belong (1974) | Gibson ES-350T → Fender Twin Reverb rig, K120 JBLs, clean swing phrasing | queued |
| 421 | 0 | Rockin' Into the Night (solo) | .38 Special | Jeff Carlisi | Rockin' Into the Night (1979) | Les Paul Deluxe → Mace VT into Marshall cab, JBL K-series live, melodic solo | queued |
| 428 | 0 | Gator Country (lead) | Molly Hatchet | Dave Hlubek | Molly Hatchet (1978) | Gibson Explorer → Peavey Mace, thick Southern-boogie lead | queued |
| 429 | 0 | The South's Gonna Do It Again (lead) | The Charlie Daniels Band | Charlie Daniels & Tommy Crain | Fire on the Mountain (1974) | '58 Les Paul Standard "The Lady" → Marshall cab, .010s, buttery dual-lead | queued |
| 432 | 0 | Rock and Roll Doctor (slide) | Little Feat | Lowell George | Feats Don't Fail Me Now (1974) | compressed Strat → stacked Dyna Comps into Fender Twin, socket-wrench slide, greasy tone | queued |
| 433 | 0 | Willin' / Spanish Moon (slide) | Little Feat | Lowell George | Feats Don't Fail Me Now (1974) | Strat → Dyna Comp pair into Fender Twin, socket slide, vocal-like phrasing | queued |
| 449 | 0 | Six Ways to Sunday (lead) | Blackberry Smoke | Charlie Starr | The Whippoorwill (2012) | Les Paul Junior / '59 Les Paul Special → Germino head, raw Southern lead | queued |
| 451 | 0 | Sinkhole (lead) | Drive-By Truckers | Mike Cooley | Decoration Day (2003) | "Cooleycaster" → 18W handwired Marshall 1974X 1x12, no pedals, amp-driven grind | queued |
| 453 | 0 | Christine's Tune / Devil in Disguise (pedal steel) | The Flying Burrito Brothers | Sneaky Pete Kleinow | The Gilded Palace of Sin (1969) | Fender cable-pull steel → fuzz + Echoplex, wailing steel "lead guitar" | queued |
| 459 | 0 | Legalize It (rhythm) | Peter Tosh | Peter Tosh | Legalize It (1976) | Fender Stratocaster → Fender Twin Reverb clean, choppy off-beat skank, light spring reverb | queued |
| 461 | 0 | 54-46 That's My Number (rhythm) | Toots & the Maytals | Hux Brown | Sweet and Dandy / From the Roots (1968) | electric → Fender clean, percussive off-beat chop driving the rocksteady groove | queued |
| 463 | 0 | Handsworth Revolution (rhythm) | Steel Pulse | David Hinds | Handsworth Revolution (1978) | Fender Stratocaster → clean amp, tight roots-reggae skank, dub-style spring reverb | queued |
| 464 | 0 | Train to Skaville (rhythm) | The Ethiopians / Skatalites scene | Ernest Ranglin | single (1967) | archtop Gibson → clean amp, palm-muted low-string ska riff, thick flatwounds + heavy pick | queued |
| 466 | 0 | Gangsters (rhythm) | The Specials | Roddy Radiation / Lynval Golding | The Specials (1979) | Les Paul Special → Vox AC30, punchy 2-Tone upstroke skank | queued |
| 475 | 0 | Stomp the Land (rhythm) | Stick Figure | Scott Woodruff | Set in Stone (2015) | electric → Fender '65 Twin Reverb + Ibanez TS9DX, dub skank with heavy delay/reverb | queued |
| 480 | 0 | T(r+) Tied To the Sky (percussive) | Rodrigo y Gabriela | Rodrigo Sánchez / Gabriela Quintero | 11:11 (2009) | Yamaha NX nylon (7-piezo system) → DI/PA, golpe body percussion + plectrum-driven nylon shredding | queued |
| 483 | 0 | Will the Wolf Survive? (lead) | Los Lobos | David Hidalgo | How Will the Wolf Survive? (1984) | goldtop Les Paul / Nocaster → Fender Hot Rod, roots-rock lead, Tube Screamer push | queued |
| 485 | 0 | The Cisco Kid (rhythm) | War | Howard Scott | The World Is a Ghetto (1972) | Gibson → Marshall/Fender clean, syncopated Latin-funk chord stabs | queued |
| 491 | 0 | Cumbia de los Muertos (rhythm) | Ozomatli | Raúl Pacheco | Ozomatli (1998) | Echopark Clarence-style electric → clean amp, cumbia/Latin-funk syncopated comp | queued |
| 497 | 0 | Heads Will Roll (stabs) | Yeah Yeah Yeahs | Nick Zinner | It's Blitz! (2009) | Strat → Fender combos, EHX POG + RAT, percussive disco-punk chord chops | queued |
| 502 | 0 | The Modern Age (riff) | The Strokes | Nick Valensi / Albert Hammond Jr. | Is This It (2001) | Valensi's Epiphone Riviera + Hammond's Strat → Fender Hot Rod, slightly broken-up rhythm interplay | queued |
| 509 | 0 | Next Girl (riff) | The Black Keys | Dan Auerbach | Brothers (2010) | Custom Harmony/Teisco-style → Fender amp + Marshall, Fuzz for swampy bent-note riff | queued |
| 518 | 0 | Hate to Say I Told You So (riff) | The Hives | Nicholaus Arson | Veni Vidi Vicious (2000) | Fender Telecaster Custom → Fender Bandmaster + Hiwatt cab, Boss AW-3 wah intro | queued |
| 522 | 0 | A-Punk (riff) | Vampire Weekend | Ezra Koenig | Vampire Weekend (2008) | Stratocaster → Fender Hot Rod Deluxe, bright clean staccato, Boss DD-3 eighth-note slap | queued |
| 530 | 0 | The Way We Get By (riff) | Spoon | Britt Daniel | Kill the Moonlight (2002) | Fender Thinline Telecaster → Vox AC30, JHS Colour Box grit, percussive piano-doubled riff | queued |
| 535 | 0 | Kids (lead) | MGMT | Andrew VanWyngarden / Ben Goldwasser | Oracular Spectacular (2007) | Stratocaster → small combo, fuzz over synth, simple bright lead doubling the hook | queued |
| 541 | 0 | So You Want to Be a Rock 'n' Roll Star (riff) | The Byrds | Roger McGuinn | Younger Than Yesterday (1967) | Rickenbacker 360-12 + built-in treble booster → Vox AC30, compressed jangle | queued |
| 542 | 0 | Mr. Tambourine Man (intro) | The Byrds | Roger McGuinn | Mr. Tambourine Man (1965) | Rickenbacker 360-12 → Vox AC30, Fairchild 670 studio compressor, chiming arpeggios | queued |
| 544 | 0 | Tales of Brave Ulysses (main) | Cream | Eric Clapton | Disraeli Gears (1967) | 1964 Gibson SG → Marshall, Vox wah (one of rock's earliest), liquid wah swells | queued |
| 548 | 0 | House Burning Down (solo) | The Jimi Hendrix Experience | Jimi Hendrix | Electric Ladyland (1968) | Strat → Marshall Super Lead, Fuzz Face + Vox wah, jagged tremolo-picked stabs | queued |
| 554 | 0 | 3/5 of a Mile in 10 Seconds (solo) | Jefferson Airplane | Jorma Kaukonen | Surrealistic Pillow (1967) | Guild Thunderbird → Standel Super Imperial, raw garage-psych lead | queued |
| 555 | 0 | The Ballad of You & Me & Pooneil (jam) | Jefferson Airplane | Jorma Kaukonen | After Bathing at Baxter's (1967) | Gibson ES-345 → Fender Twin Reverb, Ampeg Scrambler fuzz, sprawling acid lead | queued |
| 573 | 0 | Out of Focus (lead) | Blue Cheer | Leigh Stephens | Vincebus Eruptum (1968) | Gibson SG → stacked Marshall Super Leads cranked to 10, Fuzz Face roar | queued |
| 577 | 0 | East-West (modal lead) | The Paul Butterfield Blues Band | Mike Bloomfield | East-West (1966) | 1954 Gibson Les Paul Goldtop → Fender Twin/Super Reverb, raga-blues modal exploration | queued |
| 578 | 0 | 7 and 7 Is (solo) | Love | Johnny Echols | Da Capo (1966) | Gibson SG-style → Fender piggyback amp, explosive proto-punk fuzz burst | queued |
| 583 | 0 | As the Years Go Passing By (slow blues) | Albert King | Albert King | Born Under a Bad Sign (1967) | Gibson Flying V → Acoustic solid-state amp, flatwounds, no pedals, vocal upward bends | queued |
| 584 | 0 | Personal Manager (Albert King / slow) | Albert King | Albert King | King of the Blues Guitar (1969) | Gibson Flying V → Acoustic head 2x15, clean clipped attack | queued |
| 593 | 0 | Stone Crazy (Buddy Guy / extended jam) | Buddy Guy | Buddy Guy | Left My Blues in San Francisco (1967) | Fender Stratocaster → Fender Bassman cranked, dynamic clean-to-dirty | queued |
| 601 | 0 | Hideaway live feedback (Cream era) | Cream | Eric Clapton | Wheels of Fire (1968) | Gibson SG "The Fool" → Marshall 100W stack, sustain/feedback, no pedals | queued |
| 603 | 0 | The Supernatural (instrumental) | John Mayall's Bluesbreakers | Peter Green | A Hard Road (1967) | 1959 Les Paul "Greeny" → Marshall combo, sustained feedback, neck pickup | queued |
| 606 | 0 | A Fool No More (Gary Moore / Greeny) | Gary Moore | Gary Moore | Blues for Greeny (1995) | Peter Green's "Greeny" '59 Les Paul → Marshall, out-of-phase tones, no pedals | queued |
| 611 | 0 | Mellow Down Easy (Butterfield / shuffle) | Paul Butterfield Blues Band | Mike Bloomfield | The Paul Butterfield Blues Band (1965) | Fender Telecaster/Les Paul → Fender Twin Reverb, clean bite | queued |
| 613 | 0 | Dallas (Johnny Winter / acoustic-electric slide) | Johnny Winter | Johnny Winter | Johnny Winter (1969) | National steel resonator / Firebird → Fender amp, bottleneck slide | queued |
| 614 | 0 | Mind Your Own Business (Jeff Healey / shuffle) | Jeff Healey Band | Jeff Healey | See the Light (1988) | Fender Stratocaster played lap-style → Marshall JCM800, light overdrive | queued |
| 625 | 0 | Sloe Gin-era deep cut: Dust Bowl (Bonamassa) | Joe Bonamassa | Joe Bonamassa | Dust Bowl (2011) | 1959 Les Paul → Dumble / Marshall Silver Jubilee, Way Huge / Tube Screamer drive | queued |
| 626 | 0 | Mountain Time (Bonamassa / slow ballad) | Joe Bonamassa | Joe Bonamassa | So, It's Like That (2002) | Gibson Les Paul → Marshall, Tube Screamer, neck pickup, slow vibrato | queued |
| 657 | 0 | The Analog Kid (solo) | Rush | Alex Lifeson | Signals (1982) | Fender Strat → Marshall combo + Hiwatt, heavy chorus | queued |
| 658 | 0 | Point of Know Return (riff) | Kansas | Kerry Livgren | Point of Know Return (1977) | Gibson Les Paul → 100W Marshall + 4x12 | queued |
| 663 | 0 | Kyrie (lead) | Mr. Mister | Steve Farris | Welcome to the Real World (1985) | Charvel San Dimas → Dumble Overdrive Special, stereo via modded Boss CE-1 | queued |
| 666 | 0 | Cum on Feel the Noize (solo) | Quiet Riot | Carlos Cavazo | Metal Health (1983) | Gibson Flying V → Marshall JCM800 2203, slapback delay | queued |
| 671 | 0 | Wanted Man (rhythm) | Ratt | Warren DeMartini | Out of the Cellar (1984) | Charvel super-strat → Marshall Super Lead stack, slapback delay, raw plexi crunch | queued |
| 676 | 0 | I Want Action (rhythm) | Poison | C.C. DeVille | Look What the Cat Dragged In (1986) | B.C. Rich Mockingbird → Soldano + Marshall JTM45 stack, bright party crunch | queued |
| 678 | 0 | Madalaine (lead) | Winger | Reb Beach | Winger (1988) | Kramer super-strat → Soldano SLO-100, fast legato runs | queued |
| 682 | 0 | Here I Go Again '87 (solo) | Whitesnake | John Sykes | Whitesnake (1987) | Les Paul Custom → Mesa/Boogie Coliseum, thick saturated lead | queued |
| 694 | 0 | Daddy, Brother, Lover, Little Boy (solo) | Mr. Big | Paul Gilbert | Lean Into It (1991) | Ibanez super-strat → ADA MP-1 preamp (Voodoo-modded), cordless-drill picking on solo | queued |
| 699 | 0 | Sex Action (riff) | L.A. Guns | Tracii Guns | L.A. Guns (1988) | Gibson/Charvel → Marshall JCM800 (his go-to record amp), sleazy raw crunch | queued |
| 706 | 0 | Together Again (lead) | Buck Owens | Don Rich | single (1964) | Fender Telecaster (later silver-sparkle) → Fender Twin Reverb, sweet clean double-stops behind the steel | queued |
| 709 | 0 | Workin' Man Blues (solo) | Merle Haggard | Roy Nichols | single (1969) | Fender Telecaster → Twin Reverb w/ JBLs cranked, aggressive Bakersfield string-bending lead | queued |
| 714 | 0 | Mr. Sandman (lead) | Chet Atkins | Chet Atkins | single (1955) | Gretsch 6120 → Ray Butts EchoSonic (built-in tape slapback), thumb-and-fingers fingerstyle with slap echo | queued |
| 716 | 0 | Time Between (lead) | The Byrds | Clarence White | Younger Than Yesterday (1967) | '54 Telecaster (pre-StringBender) → Fender Vibrolux, flatpicked country-rock bends | queued |
| 717 | 0 | Nashville West (lead) | The Byrds | Clarence White | Dr. Byrds & Mr. Hyde (1969) | '54 Parsons/White StringBender Telecaster → Fender Vibrolux, pedal-steel B-string pulls | queued |
| 718 | 0 | Country Boy (lead) | Heads Hands & Feet | Albert Lee | Heads Hands & Feet (1971) | Telecaster → Music Man amp, blistering hybrid-picked country-rock runs | queued |
| 719 | 0 | Luxury Liner (lead) | Emmylou Harris | Albert Lee | Luxury Liner (1977) | Telecaster → Music Man 130-watt, rapid-fire pedal-steel-style bends and open-string cascades | queued |
| 723 | 0 | Sugarfoot Rag-era Galveston/Gentle on My Mind (lead) | Glen Campbell | Glen Campbell | singles (1967–69) | Fender solidbody → Fender amp, clean flatpicked rhythm-lead, Wrecking Crew session | queued |
| 732 | 0 | Time Well Wasted (lead) | Brad Paisley | Brad Paisley | Time Well Wasted (2005) | 52/57 Telecaster → Dr. Z EZG-50/Maz 38, Boss CS-2, Aqua-Puss delay, G-bender twang | queued |
| 734 | 0 | Steve Wariner instrumental (lead) | Steve Wariner | Steve Wariner | No More Mr. Nice Guy (2000) | '86 Glaser Telecaster (B-bender, Ron Ellis pickups) → '58 Fender Bassman, Atkins-style fingerstyle twang | queued |
| 735 | 0 | Johnny Hiland chicken-pickin' (lead) | Johnny Hiland | Johnny Hiland | Johnny Hiland (2004) | Fender Telecaster → Fender Twin, Wampler Ego comp + ISP Decimator, blazing pedal-steel bends | queued |
| 736 | 0 | Marty Stuart Tele showcase (lead) | Marty Stuart & His Fabulous Superlatives | Marty Stuart | Ghost Train era (2010) | Clarence White's '54 StringBender Telecaster → Fender Deluxe Reverb, B-bender pedal-steel licks | queued |
| 737 | 0 | The Humbler / 88 Elmira St. (lead) | Danny Gatton | Danny Gatton | 88 Elmira St. (1991) | '53 Telecaster w/ Joe Barden pickups → '63 Vibrolux / '58 Bassman (beefed transformers), genre-hopping bends, behind-nut pulls | queued |
| 738 | 0 | Redneck Jazz (lead) | Danny Gatton | Danny Gatton | Redneck Jazz (1978) | '53 Telecaster + Magic Dingus Box → Fender Vibrolux + Leslie/Echoplex switching, jazz-country fusion runs | queued |
| 739 | 0 | Hellecasters lead (Tele duel) | The Hellecasters | Jerry Donahue | The Return of the Hellecasters (1993) | Fender JD signature Telecaster (5-way wiring) → Fender amp, Deep Blue delay, extreme multi-string and behind-nut bends | queued |
| 760 | 0 | Go Off! (solos) | Cacophony | Jason Becker & Marty Friedman | Go Off! (1988) | Carvin DC guitars → Carvin X100B stacks, dual-lead harmonies, light overdrive | queued |
| 761 | 0 | Dragon's Kiss (title track) | Marty Friedman | Marty Friedman | Dragon's Kiss (1988) | superstrat → Marshall / borrowed stack, Boss overdrive, exotic-scale bends | queued |
| 763 | 0 | Cruise Control (theme) | Dixie Dregs | Steve Morse | Industry Standard (1982) | custom multi-pickup guitar → Marshall/Engl, compressor, wet/dry delay | queued |
| 797 | 0 | Long Train Runnin' (rhythm) | Doobie Brothers | Tom Johnston | The Captain and Me (1973) | Gibson SG → Fender Bassman/Bandmaster, percussive single-coil funk | queued |
| 799 | 0 | I'm Your Captain (Closer to Home) (lead) | Grand Funk Railroad | Mark Farner | Closer to Home (1970) | Messenger guitar → West Laboratories Fillmore 200W head | queued |
| 847 | 0 | Space Station No. 5 | Montrose | Ronnie Montrose | Montrose (1973) | Gibson Les Paul → tweed Fender Bandmaster, Ram's Head Big Muff fuzz | queued |
| 859 | 0 | Let Me Swim | Cactus | Jim McCarty | Cactus (1970) | Gibson Les Paul → Marshall Super Lead 100, minimal effects | queued |
| 860 | 0 | Problem Child (riff) | AC/DC | Angus Young | Let There Be Rock (1977) | 1968 Gibson SG Standard → Marshall Super Lead 100, guitar straight in | queued |
| 865 | 0 | Last Child (riff) | Aerosmith | Brad Whitford | Rocks (1976) | Gibson Les Paul → Marshall 100W, funk-rock rhythm | queued |
| 866 | 0 | Nobody's Fault | Aerosmith | Joe Perry / Brad Whitford | Rocks (1976) | Gibson Les Paul → Marshall Super Lead, B.C. Rich on Perry's leads | queued |
| 878 | 0 | What a Beautiful Name (lead/build) | Hillsong Worship | Nigel Hendroff | Let There Be Light (2016) | Telecaster → AC30, Strymon Timeline dotted-eighth + BigSky, swells into chorus | queued |
| 884 | 0 | You Make Me Brave (ambient lead) | Bethel Music | worship guitarist | You Make Me Brave (2014) | Strat → AC30, Strymon Timeline + BigSky shimmer, swelling leads | queued |
| 887 | 0 | Living Hope (build/lead) | Phil Wickham | worship guitarist | Living Hope (2018) | Tele/Strat → AC30, Strymon Timeline dotted-eighth + BigSky, swelling build | queued |
| 892 | 0 | The Blessing (pads) | Elevation Worship / Kari Jobe / Cody Carnes | worship guitarist | Graves Into Gardens (2020) | Strat → AC30, Strymon Timeline + BigSky shimmer, sustained pads | queued |
| 894 | 0 | Our God (intro/lead) | Chris Tomlin | Daniel Carson | And If Our God Is for Us (2010) | Tele Thinline → AC30/Matchless, Strymon Timeline + Crowther Hot Cake drive, dotted-eighth | queued |
| 898 | 0 | Today Is the Day (lead) | Lincoln Brewster | Lincoln Brewster | Today Is the Day (2008) | Signature Strat → POD HD500 direct, Full-Drive 2 drive, delay + reverb, melodic shred | queued |
| 902 | 0 | Set a Fire (ambient swells) | Jesus Culture | worship guitarist | Live from New York (2012) | Tele → AC30, Strymon Timeline + BigSky, volume swells | queued |
| 904 | 0 | Build My Life (ambient) | Passion / Pat Barrett | worship guitarist | Worthy of Your Name (2017) | Tele → AC30, Strymon Timeline + BigSky, volume-swell pads | queued |
| 907 | 0 | Stars (ambient verses) | Switchfoot | Drew Shirley | Nothing Is Sound (2005) | Elliott → Vox AC30 + dual amps, Holy Grail reverb, DL4 delay swells | queued |
| 912 | 0 | I Can Only Imagine (build/lead) | MercyMe | Mike Scheuchzer | Almost There (2001) | Strat → Fender/Vox-style combo, chorus + delay, swelling clean lead | queued |
| 913 | 0 | Even So Come (ambient) | Passion / Kristian Stanfill | worship guitarist | Even So Come (2015) | Tele → AC30, Strymon Timeline dotted-eighth + BigSky, swelling pads | queued |
| 915 | 0 | Million Little Miracles (ambient) | Maverick City Music / Elevation | worship guitarist | Old Church Basement (2021) | Strat → AC30/Iridium, Strymon Timeline + BigSky, volume swells | queued |
| 916 | 0 | Wake (build) | Hillsong Young & Free | worship guitarist | We Are Young & Free (2013) | Strat → AC30, Strymon Timeline + Mobius modulation, synth-paired ambient lead | queued |
| 934 | 0 | This Ain't a Scene (riff) | Fall Out Boy | Joe Trohman | Infinity on High (2007) | Tele Deluxe-style → Orange Rockerverb, bright modern crunch | queued |
| 938 | 0 | My Own Worst Enemy-era / Cute Without the 'E' (Cut from the Team) (riff) | Taking Back Sunday | John Nolan | Tell All Your Friends (2002) | Guild M-75 Aristocrat / Tele Deluxe → Supro Thunderbolt + Boss DS-2, raw emo crunch | queued |
| 940 | 0 | Stare at the Sun (lead) | Thrice | Dustin Kensrue / Teppei Teranishi | The Artist in the Ambulance (2003) | electric → Mesa Boogie Dual Rectifier, soaring twin-guitar leads | queued |
| 943 | 0 | The Reckless and the Brave-era / Sing the Sorrow Girl's Not Grey (riff) | AFI | Jade Puget | Sing the Sorrow (2003) | Les Paul / SG → producer's Marshall + Mesa Dual Rectifier blend, dark melodic punk | queued |
| 944 | 0 | The Taste of Ink (riff) | The Used | Quinn Allman | The Used (2002) | Telecaster '72 Deluxe-style → Marshall JCM2000 + Line 6 DL4, frantic emo-rock | queued |
| 945 | 0 | All That I've Got (riff) | The Used | Quinn Allman | In Love and Death (2004) | Gibson SG → Marshall JCM2000, melodic post-hardcore crunch | queued |
| 948 | 0 | A Boy Brushed Red... (Living in Black and White) (riff) | Underoath | Tim McTague | They're Only Chasing Safety (2004) | Tele HH w/ Duncan JB → Marshall JCM800 2203 + Ibanez TS808, screamo chug | queued |
| 950 | 0 | The Downfall of Us All (riff) | A Day to Remember | Neil Westfall | Homesick (2009) | electric → EVH 5150 III + Marshall JCM800 (Kemper-profiled), easycore breakdown crunch | queued |
| 951 | 0 | Mr. Highway's Thinking About the End-era / Have Faith in Me (chorus) | A Day to Remember | Kevin Skaff | Homesick (2009) | electric → Marshall JCM800 + EVH 5150 III, big melodic chorus | queued |
| 952 | 0 | Sic Transit Gloria (Glory Fades) (riff) | Brand New | Jesse Lacey | Deja Entendu (2003) | '70s Fender Telecaster → Marshall MKII into Matchless ES412, dynamic indie-emo | queued |
| 961 | 0 | Time to Waste (riff) | Alkaline Trio | Matt Skiba | Crimson (2005) | Gibson Les Paul/SG → Diezel VH4 / Bogner Shiva, dark melodic punk | queued |
| 962 | 0 | This Ain't a Scene, It's an Arms Race (riff) | Fall Out Boy | Joe Trohman | Infinity on High (2007) | Tele Deluxe-style → Orange Rockerverb, bright modern crunch | queued |
| 964 | 0 | Girl's Not Grey (riff) | AFI | Jade Puget | Sing the Sorrow (2003) | Les Paul → producer's Marshall + Mesa Dual Rectifier blend, dark melodic punk | queued |
| 965 | 0 | A Boy Brushed Red... Living in Black and White (riff) | Underoath | Tim McTague | They're Only Chasing Safety (2004) | Tele HH (Duncan JB) → Marshall JCM800 2203 + Ibanez TS808, screamo chug | queued |
| 975 | 0 | Boys Don't Cry (jangle) | The Cure | Robert Smith | Boys Don't Cry (1980) | Jazzmaster (Top 20 pickup) → Roland JC-120 clean chorus, bright single-note hook | queued |
| 982 | 0 | Rescue (intro) | Echo & the Bunnymen | Will Sergeant | Crocodiles (1980) | Telecaster → Roland JC-120 chorus (live), tape-delay textures on record | queued |
| 984 | 0 | Kid (solo) | Pretenders | James Honeyman-Scott | Pretenders (1980) | Chrissie Hynde's Telecaster → Fender amp, Boss CE chorus + compressor, lyrical bends | queued |
| 992 | 0 | My Best Friend's Girl (solo) | The Cars | Elliot Easton | The Cars (1978) | Tele w/ Bartolini mini-humbucker → Fender Twin / Ampeg, Roland chorus, rockabilly-tinged bends | queued |
| 994 | 0 | Girls on Film (riff) | Duran Duran | Andy Taylor | Duran Duran (1981) | Yamaha SG → Marshall JMP/JCM800, tight post-punk funk-rock chording | queued |

---

## Done

(Recipes that have been produced. The daily routine appends here after each
successful run.)

| Date | Slug | Backlog # |
|------|------|-----------|
| 2026-06-01 | felder-hotel-california-solo | 1 |
| 2026-06-01 | collins-free-bird-outro-solo | 2 |
| 2026-06-01 | blackmore-smoke-on-the-water-riff | 3 |
| 2026-06-01 | clapton-sunshine-of-your-love-woman-tone | 4 |
| 2026-06-01 | knopfler-money-for-nothing-intro | 5 |
| 2026-06-02 | edking-sweet-home-alabama-intro | 6 |
| 2026-06-02 | page-black-dog-riff | 7 |
| 2026-06-02 | gilmour-money-solo | 8 |
| 2026-06-02 | scholz-more-than-a-feeling-riff | 10 |
| 2026-06-02 | livgren-carry-on-wayward-son-riff | 11 |
| 2026-06-03 | mccready-black-solo | 12 |
| 2026-06-03 | mccready-even-flow-solo | 13 |
| 2026-06-03 | grohl-the-pretender-riff | 14 |
| 2026-06-03 | frusciante-snow-hey-oh-intro | 15 |
| 2026-06-03 | marr-this-charming-man-jangle | 17 |
| 2026-06-05 | marr-there-is-a-light-jangle | 18 |
| 2026-06-05 | metallica-one-clean-to-thrash | 19 |
| 2026-06-05 | metallica-battery-acoustic-to-thrash | 20 |
| 2026-06-05 | gorham-boys-are-back-twin-lead | 21 |
| 2026-06-05 | murray-run-to-the-hills-gallop | 22 |
| 2026-06-06 | tipton-painkiller-speed-metal | 23 |
| 2026-06-06 | campbell-holy-diver-les-paul-marshall | 24 |
| 2026-06-06 | dimebag-cemetery-gates-clean-to-crushing | 25 |
| 2026-06-06 | clapton-crossroads-live-solo | 26 |
| 2026-06-06 | srv-the-sky-is-crying-slow-blues | 27 |
| 2026-06-07 | perry-walk-this-way-riff | 30 |
| 2026-06-07 | perry-sweet-emotion-talk-box | 31 |
| 2026-06-07 | slash-november-rain-solo | 32 |
| 2026-06-07 | keuning-mr-brightside-riff | 33 |
| 2026-06-07 | thayil-black-hole-sun-rotary-verse | 34 |
| 2026-06-07 | mccready-alive-solo | 35 |
| 2026-06-07 | mccready-yellow-ledbetter-clean | 36 |
| 2026-06-07 | corgan-cherub-rock-big-muff | 37 |
| 2026-06-07 | corgan-bullet-butterfly-fender-blender | 39 |
| 2026-06-07 | walsh-life-in-the-fast-lane-riff | 43 |
| 2026-06-08 | followill-use-somebody-octave-lead | 41 |
| 2026-06-08 | leadon-take-it-easy-tele-lead | 42 |
| 2026-06-08 | valensi-reptilia-lead-riff | 44 |
| 2026-06-08 | hammond-last-nite-riff | 45 |
| 2026-06-08 | perkins-folsom-prison-blues-boom-chicka | 46 |
| 2026-06-09 | gibbons-sharp-dressed-man-eliminator | 48 |
| 2026-06-09 | reid-cult-of-personality-riff | 49 |
| 2026-06-09 | malakian-toxicity-drop-c-riff | 50 |
| 2026-06-09 | malakian-chop-suey-clean-to-crushing | 51 |
| 2026-06-09 | deleo-plush-les-paul | 52 |
| 2026-06-10 | deleo-interstate-love-song-clean-intro | 53 |
| 2026-06-10 | dharma-dont-fear-the-reaper-clean-riff | 54 |
| 2026-06-10 | angus-highway-to-hell-riff | 55 |
| 2026-06-10 | angus-whole-lotta-rosie-riff | 56 |
| 2026-06-10 | murray-number-of-the-beast-twin-riff | 57 |
| 2026-06-11 | murray-aces-high-gallop | 58 |
| 2026-06-11 | chuck-berry-johnny-b-goode | 60 |
| 2026-06-11 | carpenter-my-own-summer | 61 |
| 2026-06-11 | korn-falling-away-from-me | 62 |
| 2026-06-11 | morello-bulls-on-parade | 73 |
| 2026-06-12 | hendroff-what-a-beautiful-name | 1001 |
| 2026-06-12 | hislop-goodness-of-god | 1002 |
| 2026-06-12 | moore-living-hope | 1004 |
| 2026-06-12 | moore-way-maker | 1007 |
| 2026-06-12 | garrard-great-are-you-lord | 1009 |
| 2026-06-13 | korn-freak-on-a-leash | 63 |
| 2026-06-13 | korn-got-the-life | 65 |
| 2026-06-13 | korn-blind-intro | 64 |
| 2026-06-13 | carpenter-be-quiet-and-drive | 66 |
| 2026-06-13 | carpenter-change-in-the-house-of-flies | 67 |
| 2026-06-14 | carpenter-hexagram | 68 |
| 2026-06-14 | malakian-sugar | 69 |
| 2026-06-14 | malakian-spiders | 70 |
| 2026-06-14 | malakian-aerials | 71 |
| 2026-06-14 | malakian-byob | 72 |
| 2026-06-15 | morello-guerrilla-radio | 74 |
| 2026-06-15 | morello-sleep-now-in-the-fire | 75 |
| 2026-06-15 | morello-people-of-the-sun | 76 |
| 2026-06-15 | jones-stinkfist-drop-d-crush | 77 |
| 2026-06-15 | jones-sober-dynamic-crush | 78 |
| 2026-06-16 | jones-the-pot-drop-c-crush | 79 |
| 2026-06-16 | jones-jambi-drop-d-talk-box | 80 |
| 2026-06-16 | delson-crawling-clean-to-heavy | 81 |
| 2026-06-16 | delson-one-step-closer-drop-d | 82 |
| 2026-06-16 | delson-faint-drop-d-octave-hook | 83 |
| 2026-06-17 | delson-papercut-rhythm | 84 |
| 2026-06-17 | thomson-duality-riff | 85 |
| 2026-06-17 | root-before-i-forget-riff | 86 |
| 2026-06-17 | thomson-psychosocial-riff | 88 |
| 2026-06-17 | donegan-down-with-the-sickness-riff | 89 |
| 2026-06-18 | donegan-stricken-riff | 90 |
| 2026-06-18 | donegan-stupify-riff | 91 |
| 2026-06-18 | rombola-whatever-riff | 92 |
| 2026-06-18 | rombola-awake-riff | 94 |
| 2026-06-19 | horton-last-resort-riff | 96 |
| 2026-06-19 | pierce-bodies-riff | 99 |
| 2026-06-19 | lowery-enemy-riff | 102 |
| 2026-06-19 | campbell-refugee-lead | 103 |
| 2026-06-19 | kelliher-blood-and-thunder-riff | 104 |
| 2026-06-20 | pierce-sinner-riff | 100 |
| 2026-06-20 | homme-go-with-the-flow-riff | 107 |
| 2026-06-20 | morello-like-a-stone-solo | 113 |
| 2026-06-20 | slash-slither-riff | 116 |
| 2026-06-20 | stockdale-woman-riff | 119 |
| 2026-06-21 | homme-first-it-giveth-riff | 108 |
| 2026-06-21 | homme-3s-and-7s-riff | 109 |
| 2026-06-21 | homme-green-machine-riff | 111 |
| 2026-06-21 | homme-thumb-riff | 112 |
| 2026-06-21 | morello-cochise-riff | 114 |
| 2026-06-22 | morello-show-me-how-to-live-riff | 115 |
| 2026-06-22 | slash-fall-to-pieces-solo | 117 |
| 2026-06-22 | stockdale-joker-and-the-thief-riff | 120 |
| 2026-06-22 | kiszka-highway-tune-riff | 125 |
| 2026-06-22 | sult-electric-worry-riff | 129 |
| 2026-06-23 | slash-dirty-little-thing-riff | 118 |
| 2026-06-23 | stockdale-dimension-riff | 121 |
| 2026-06-23 | kiszka-black-smoke-rising-riff | 126 |
| 2026-06-23 | kiszka-when-the-curtain-falls-riff | 127 |
| 2026-06-23 | kiszka-sacred-the-thread-riff | 128 |
| 2026-06-24 | sult-earth-rocker-riff | 130 |
| 2026-06-24 | myers-second-chance-lead | 132 |
| 2026-06-24 | myers-cut-the-cord-riff | 133 |
| 2026-06-24 | hottinger-i-miss-the-misery-riff | 134 |
| 2026-06-24 | hottinger-love-bites-solo | 135 |
| 2026-06-25 | cronise-open-casket-riff | 136 |
| 2026-06-25 | cronise-freya-riff | 137 |
| 2026-06-25 | cronise-maiden-mother-crone-riff | 138 |
| 2026-06-25 | giles-wires-riff | 140 |
| 2026-06-25 | baizley-take-my-bones-away-riff | 141 |
| 2026-06-26 | nilsson-hisingen-blues-riff | 145 |
| 2026-06-26 | kelliher-wolf-is-loose-riff | 149 |
| 2026-06-26 | kelliher-oblivion-riff | 151 |
| 2026-06-26 | tremonti-my-own-prison-riff | 152 |
| 2026-06-26 | tremonti-higher-riff | 153 |
| 2026-07-01 | kelliher-colony-of-birchmen-riff | 150 |
| 2026-07-01 | tremonti-what-if-riff | 154 |
| 2026-07-01 | tremonti-metalingus-riff | 156 |
| 2026-07-01 | tremonti-kennedy-blackbird-solo | 157 |
| 2026-07-01 | grohl-all-my-life-riff | 158 |
| 2026-07-15 | grohl-monkey-wrench-riff | 162 |
| 2026-07-15 | george-lynch-mr-scary-lead | 164 |
| 2026-07-15 | glenn-tipton-beyond-the-realms-clean-to-lead | 166 |
| 2026-07-15 | kk-downing-hell-bent-for-leather-riff | 169 |
| 2026-07-15 | dave-murray-wrathchild-riff | 170 |
| 2026-07-22 | downing-victim-of-changes-riff | 167 |
| 2026-07-22 | tipton-exciter-riff | 168 |
| 2026-07-22 | murray-phantom-of-the-opera-riff | 171 |
| 2026-07-22 | murray-22-acacia-avenue-riff | 172 |
| 2026-07-22 | smith-wasted-years-riff | 174 |
| 2026-07-29 | smith-evil-that-men-do-solo | 173 |
| 2026-07-29 | smith-sea-of-madness-riff | 176 |
| 2026-07-29 | blackmore-stargazer-solo | 178 |
| 2026-07-29 | blackmore-kill-the-king-riff | 179 |
| 2026-07-29 | campbell-stand-up-and-shout-riff | 181 |
| 2026-08-05 | blackmore-gates-of-babylon-solo | 180 |
| 2026-08-05 | campbell-dont-talk-to-strangers-clean | 182 |
| 2026-08-05 | iommi-neon-knights-riff | 185 |
| 2026-08-05 | rhoads-mr-crowley-solo | 188 |
| 2026-08-05 | jake-e-lee-bark-at-the-moon-riff | 191 |
| 2026-08-12 | campbell-we-rock-riff | 183 |
| 2026-08-12 | iommi-children-of-the-sea-solo | 186 |
| 2026-08-12 | rhoads-diary-of-a-madman | 189 |
| 2026-08-12 | jake-e-lee-killer-of-giants-solo | 192 |
| 2026-08-12 | zakk-wylde-miracle-man-riff | 193 |
| 2026-08-19 | campbell-the-last-in-line-solo | 184 |
| 2026-08-19 | iommi-the-mob-rules-riff | 187 |
| 2026-08-19 | rhoads-flying-high-again-solo | 190 |
| 2026-08-19 | hoffmann-fast-as-a-shark-riff | 194 |
| 2026-08-19 | tatler-am-i-evil-riff | 197 |
| 2026-08-26 | hoffmann-restless-and-wild-solo | 195 |
| 2026-08-26 | tatler-lightning-to-the-nations-riff | 198 |
| 2026-08-26 | lynch-tooth-and-nail-riff | 203 |
| 2026-08-26 | clarke-ace-of-spades-riff | 206 |
| 2026-08-26 | hackett-firth-of-fifth-solo | 219 |
| 2026-09-03 | shermann-a-dangerous-meeting-riff | 202 |
| 2026-09-03 | lynch-unchain-the-night-riff | 205 |
| 2026-09-03 | clarke-overkill-riff | 207 |
| 2026-09-03 | degarmo-eyes-of-a-stranger-solo | 209 |
| 2026-09-03 | petrucci-pull-me-under-riff | 214 |
| 2026-09-09 | hansen-a-tale-that-wasnt-right-lead | 211 |
| 2026-09-09 | hansen-im-alive-riff | 212 |
| 2026-09-09 | howe-roundabout-lead | 216 |
| 2026-09-09 | howe-siberian-khatru-riff | 218 |
| 2026-09-09 | hackett-moonlit-knight-tapping | 220 |
| 2026-09-27 | fripp-red-riff | 222 |
| 2026-09-27 | lifeson-la-villa-strangiato-solo | 224 |
| 2026-09-27 | lifeson-spirit-of-radio-intro | 226 |
| 2026-09-27 | gilmour-dogs-solo | 228 |
| 2026-09-27 | barre-aqualung-solo | 230 |
| 2026-09-27 | petrucci-metropolis-unison-lead | 238 |
| 2026-09-27 | edge-with-or-without-you-infinite-sustain | 262 |
| 2026-09-27 | buckland-yellow-dual-twin-clean | 267 |
| 2026-09-27 | bellamy-knights-of-cydonia-lead | 302 |
| 2026-09-27 | cantrell-rooster-lead | 309 |
| 2026-10-08 | hoffmann-balls-to-the-wall-riff | 196 |
| 2026-10-08 | petrucci-six-oclock-riff | 239 |
| 2026-10-08 | wilson-sleep-together-riff | 247 |
| 2026-10-08 | townsend-death-of-music-wall | 253 |
| 2026-10-08 | abasi-cafo-riff | 254 |
| 2026-10-14 | cobain-come-as-you-are-riff | 333 |
| 2026-10-14 | hetfield-for-whom-the-bell-tolls-riff | 364 |
| 2026-10-14 | cantrell-man-in-the-box-riff | 311 |
| 2026-10-14 | dimebag-cowboys-from-hell-riff | 385 |
| 2026-10-14 | armstrong-basket-case-rhythm | 919 |
| 2026-10-21 | hetfield-creeping-death-rhythm | 363 |
| 2026-10-21 | scholz-peace-of-mind-lead | 778 |
| 2026-10-21 | fisher-crazy-on-you-riff | 780 |
| 2026-10-21 | armstrong-american-idiot-riff | 922 |
| 2026-10-21 | summers-every-breath-you-take-rhythm | 968 |
| 2026-10-29 | friedman-tornado-of-souls-solo | 368 |
| 2026-10-29 | mustaine-symphony-of-destruction-riff | 371 |
| 2026-10-29 | cantrell-them-bones-riff | 310 |
| 2026-11-04 | cuomo-buddy-holly-riff | 270 |
| 2026-11-04 | hetfield-blackened-rhythm | 358 |
| 2026-11-04 | slayer-raining-blood-rhythm | 373 |
| 2026-11-04 | adkins-the-middle-riff | 297 |
| 2026-11-04 | armstrong-when-i-come-around-riff | 920 |
| 2026-11-11 | fisher-barracuda-riff | 779 |
| 2026-11-11 | page-heartbreaker-solo | 814 |
| 2026-11-11 | mustaine-hangar-18-solo | 356 |
| 2026-11-11 | hetfield-harvester-of-sorrow-rhythm | 359 |
| 2026-11-18 | delonge-all-the-small-things-riff | 926 |
| 2026-11-18 | lifeson-limelight-solo | 227 |
| 2026-11-18 | klett-far-behind-riff | 352 |
| 2026-11-18 | rossington-tuesdays-gone-lead | 423 |
| 2026-11-29 | santana-black-magic-woman-lead | 559 |
| 2026-11-29 | page-good-times-bad-times-riff | 812 |
| 2026-11-29 | toro-welcome-to-the-black-parade-lead | 930 |
| 2026-11-29 | bellamy-hysteria-guitar | 300 |
| 2026-12-02 | thayil-outshined-riff | 325 |
| 2026-12-02 | corgan-mayonaise-guitar | 337 |
| 2026-12-02 | slayer-angel-of-death-rhythm | 372 |
| 2026-12-02 | garcia-china-cat-sunflower-lead | 556 |
| 2026-12-02 | moore-still-got-the-blues-lead | 604 |
| 2026-12-09 | buchanan-sweet-dreams-lead | 610 |
| 2026-12-09 | demartini-round-and-round-solo | 665 |
| 2026-12-09 | delonge-whats-my-age-again-riff | 925 |
| 2026-12-09 | santiago-here-comes-your-man-riff | 998 |
| 2026-12-09 | cuomo-say-it-aint-so-chorus | 258 |
| 2026-12-16 | cobain-serve-the-servants-riff | 332 |
| 2026-12-16 | hetfield-thing-that-should-not-be-rhythm | 360 |
| 2026-12-16 | lukather-hold-the-line-riff | 636 |
| 2026-12-16 | evh-unchained-riff | 858 |
| 2026-12-16 | easton-just-what-i-needed-solo | 991 |
| 2026-12-23 | townshend-pinball-wizard-rhythm | 817 |
| 2026-12-23 | keuning-when-you-were-young-lead | 265 |
| 2026-12-23 | cantrell-dam-that-river-riff | 313 |
| 2026-12-23 | hetfield-disposable-heroes-rhythm | 361 |
| 2026-12-23 | felder-one-of-these-nights-solo | 435 |
| 2026-12-30 | summers-roxanne-rhythm | 470 |
| 2026-12-30 | valensi-someday-riff | 503 |
| 2026-12-30 | sykes-still-of-the-night-solo | 664 |
| 2026-12-30 | sabo-18-and-life-clean | 690 |
| 2026-12-30 | walsh-rocky-mountain-way-slide | 434 |


### Corrections applied this run (2026-08-12)

- **#193 Miracle Man** — the backlog sketch listed an "MXR Rotovibe," which is
  **wrong on two counts.** The Rotovibe is a *Dunlop* pedal, and it is a
  nineties signature product — it did not exist when No Rest for the Wicked was
  recorded in 1988. Wylde's documented effects for this period are a Boss SD-1
  Super Overdrive, a Boss CH-1 Super Chorus and a Dunlop Jimi Hendrix JH-1 wah.
  The sketch's "bullseye Gibson Les Paul Custom" is also anachronistic as
  written: the guitar is right (the 1981 Les Paul Custom he calls "the Grail,"
  acquired 1987), but it was still cream at this point. Wylde had it refinished
  *afterwards* precisely because a cream Custom in Ozzy's band looked like a
  Randy Rhoads impression — he asked for a Vertigo-poster spiral and got the
  bullseye back instead. Recipe written with the corrected gear.
- **#193 amp, flagged not resolved** — sources conflict on whether No Rest for
  the Wicked was tracked with the Marshall JCM800 2203 or the Lee Jackson
  Metaltronix M-1000. The 2203 is documented as his amp from 1987 onward and is
  what most sources point to; the Metaltronix is certainly all over the
  supporting tour and may have been in the studio. The recipe is built on the
  2203 and says so, with the ambiguity stated in `other_notes` rather than
  papered over.
- **#183 We Rock** — watch out for Campbell's ENGL Ritchie Blackmore signature
  head turning up in interview quotes attached to these songs. That refers to
  re-recording the Dio material with his band Last In Line decades later; no
  such amp existed in 1984. The 1984 rig is the Les Paul Deluxe / DiMarzio X2N
  / Boss overdrive / JCM800 chain, in his own words "a Les Paul through an
  overdrive pedal into a Marshall."
- **#192 Killer of Giants** — no track-level gear documentation exists for this
  song. What is documented is album-level (white Charvel for basics and solos,
  doubled with the blue or purple burst through whichever Marshall was not used
  on the first pass; EV-loaded straight 4x12; Boss OD-1 and a Rat), and the
  blue-burst credit for this specific solo comes from transcription sources
  rather than from Lee. The recipe states this distinction rather than
  presenting album-level gear as track-level fact.


### Corrections applied this run (2026-08-05)

- **#185 Neon Knights** — the backlog sketch's "Laney Klipp / Marshall,
  Tycobrahe/Dallas Rangemaster-style treble boost" is **wrong for this album.**
  The Laney Supergroups + treble booster are the Ozzy-era rig. For Heaven and
  Hell, John "Dawk" Stillwell (previously Ritchie Blackmore's amp tech) rebuilt
  six **Marshall 1959 Super Leads** with an extra gain stage and a master
  volume, and Iommi has said directly: **"He'd done away with the treble
  booster I had forever."** The absence of the booster is the defining
  characteristic of the tone, so shipping the sketch as written would have
  produced the wrong recipe. Guitars: **'Monkey'** (left-handed cherry-red SG
  with a John Birch neck pickup and a Birch-rehoused Gibson P-90 in the bridge)
  for the main tracks, **'Old Boy'** (John Diggins, 1975) for overdubs. Only
  effects on the album per Iommi: chorus, delay, wah. Recorded January 1980 at
  Studio Ferber, Paris; Martin Birch producing. **#186 has been corrected in
  place with the same details; #187 (Mob Rules, 1981) still carries the
  unverified Laney sketch and needs its own amp check before it ships.**
- **#191 Bark at the Moon** — the sketch listed an "MXR Distortion+," which is
  the *Rhoads* pedal, not Jake E. Lee's. Lee's own account is that he took a
  **Jose Arredondo-modified Marshall** to England and recorded the album with
  it — the mod's cascading gain is the source, with **no boost pedal in front**.
  Guitar is the blue-burst **Charvel San Dimas Style 1** (Seymour Duncan JB
  with an Alnico II magnet in the bridge, DiMarzio SDS-1 singles elsewhere),
  confirmed by Charvel's own signature-model documentation. The one documented
  pedal is an **Ibanez SF10 Swell Flanger**, and it is on the solo, not the
  riff. Same studio and engineer as Blizzard of Ozz (Ridge Farm / Max Norman).

### Corrections applied this run (2026-06-09)

- **#48 Sharp Dressed Man** — the backlog sketch's "Pearly Gates LP through
  cranked Marshall, Eliminator-era processing/synth pads" is **myth on every
  count.** Per engineer Terry Manning (Tape Op interview #58 + his verbatim
  messageboard post), the recorded rig was a **custom Dean solidbody with a
  single DiMarzio Super Distortion humbucker → a small 'Legend' 50W hybrid
  combo (tube preamp, solid-state power, one 12" Celestion) → AKG C414 B-ULS
  (~4-5" off-axis) → SpectraSonics pre → UA 176 limiter → tape.** Manning is
  emphatic: **NO Rockman, NO Marshall, no guitar pedals.** The Pearly Gates
  '59 LP is Gibbons' signature instrument but was NOT the Eliminator guitar.
  Recipe ships the Dean/Legend/176 chain; the Legend has no modeler model, so
  a cranked tweed Bassman stands in (noted as an approximation). String
  gauge/tuning for the sessions are undocumented (standard E assumed).
- **#49 Cult of Personality** — headline correction: the **A/DA MP-1 preamp
  in the sketch belongs to Time's Up (1990), NOT Vivid.** Per Reid's 1989
  Music Technology interview, the Vivid distortion was a **Pro-Co RAT into
  Marshalls blended with a Dean Markley DR150** (a Fender Showman added to the
  blend for the solo), and the guitar was his multi-colored **ESP Mirage with
  EMG 81 + two EMG SA pickups** (H-S-S) and a Floyd Rose — not a Les Paul or a
  Hamer (Hamer came later). Recorded at Skyline, NY by Ed Stasium with a
  multi-corner room-mic ambience (not outboard reverb). Standard E.
- **#50 Toxicity** — resolved the Marshall-vs-Mesa dispute: it's **both, at
  once.** Engineer Dave Schiffman (Mix Online): "the Mesa gave us the teeth,
  and the Marshall gave us the body" — a **Mesa Rectifier blended with a
  Marshall Plexi-type**, no overdrive pedals, each cab mic'd **SM57 + SM87
  into paired 1176s.** Guitar = **Ibanez Iceman IC300** (the DMM1 signature is
  2004, post-album; the Friedman Marshall and SG are Mezmerize-era). **Drop C
  (C-G-C-F-A-D).** Recorded dry at Cello Studios, Rubin/Malakian production,
  Andy Wallace mix. Mids kept IN (not the live scoop) so the riff reads.
- **#51 Chop Suey!** — same Toxicity rig (Iceman, drop C, Mesa+Marshall blend,
  no pedals). The clean-intro-to-crushing-chorus dynamic is **playing
  technique** — guitar volume rolled back + light pick attack on the neck
  pickup for the intro, dig in on the bridge for the chorus — not a clean
  channel or a distortion pedal. Built as a single-patch, volume-knob-dynamics
  recipe. Drop C confirmed across tab sources.
- **#52 Plush** — built in place of the skipped #47. Two sketch corrections:
  tuning is **standard E** (the low drone is the open D string, not drop D),
  and there is **no Mesa/Boogie Mark IIB** (unsourced). Per MusicRadar +
  Guitar World, DeLeo's documented Core rig was a **1978 sunburst Gibson Les
  Paul Standard → Demeter TGP-3 tube preamp → VHT Classic stereo power amp →
  two Marshall 4x12s**, at **Rumbo Recorders** with **Brendan O'Brien.** The
  **Rocktron Intelliverb** is the one effect documented specifically for Plush
  (recipe pushes the reverb up to reflect that). The exact track guitar and
  mic model are undocumented (album-default '78 LP used).

**Album-art note:** Eliminator (ZZ Top), Toxicity (SOAD) auto-matched iTunes;
Vivid (Living Colour) and Core (STP) are band-credited tracks that the
album-art audit can't auto-match (it searches iTunes by guitarist name) — both
covers were **visually verified via the Read tool** at 600x600 before shipping.

**Queue note:** the queue is down to **14 queued entries** (#47 re-flagged
needs-research, #48-52 done) — **below the 30-entry refill threshold.** The
weekly audit task should top it up.

### Corrections applied this run (2026-06-08)

- **#41 Use Somebody** — the backlog sketch credits "Caleb Followill / Tele +
  AC30." Research (Sound on Sound's Jacquire King interview, official song
  credits) shows the iconic delayed octave hook is **Matthew Followill (lead)**,
  not Caleb (rhythm + vocal), and King confirmed the **Matchless** combo was the
  amp on this track (a Vox AC-15 was the documented second amp). Guitar is a
  semi-hollow Epiphone (Sheraton, era-documented). Recipe centers on Matthew's
  DL4-delay + lush Eventide-style reverb tone.
- **#42 Take It Easy** — built on **Bernie Leadon's** B-Bender Telecaster lead
  (not Frey's acoustic). Key corrected to **G major, no capo** (sketch implied
  otherwise). Amp is a clean Fender (Deluxe Reverb / Tweed Deluxe, era-inferred);
  Olympic Studios, Glyn Johns. Avoided two common errors: the '53 maple-neck Tele
  (post-1974) and Frey's Takamine (1976+) — neither belongs to this 1972 track.
- **#44 Reptilia** — **Nick Valensi** lead on an Epiphone Riviera (P-94
  single-coils), not "two Strats." Documented chain (Gordon Raphael): Visual
  Sound Jekyll & Hyde → **Fender Hot Rod DeVille**, MD 421 → API no EQ. Not high
  gain — edge-of-breakup. Hard L/R two-guitar panning foregrounded.
- **#45 Last Nite** — **CORRECTED the Crate VC30 myth.** No primary source
  supports it; producer Gordon Raphael documents **Fender DeVille** amps. Recipe
  centers on **Albert Hammond Jr's** white '70s-reissue Strat, with the Crate
  story explicitly flagged as unverified lore and corrected.
- **#46 Folsom Prison Blues** — built on the **1955 Sun studio** version:
  **Luther Perkins's early-'50s Fender Esquire** (single bridge pickup, dead
  vol/tone pots) — not a Telecaster — flatwounds, palm-muted boom-chicka, into a
  small **Silvertone 1300** (per Marshall Grant; NOT a Fender on this cut) with
  **Sam Phillips's Sun tape slapback**. Album art anchored to the studio LP
  *With His Hot and Blue Guitar*, not the live At Folsom Prison cover.

**Album-art note:** all 5 new covers were visually verified via the Read tool
(the album-art audit can't auto-match because it searches iTunes by guitarist
name while these tracks are credited to bands — same false-negative as the
existing Walsh / Keuning / Thayil / Corgan band-member recipes).

### Corrections applied this run (2026-06-07, batch 2)

- **#35 Alive** — the backlog sketch's "Strat → Mesa/Boogie Studio .22" is the
  same myth corrected on #12 Black: the Studio .22 was Cobain's, not
  McCready's. Per Premier Guitar (McCready's own account), the recorded Alive
  solo is the black **1962 Japanese-reissue Strat → Ibanez TS-9 → cranked
  Marshall JCM800 → 4x12 (25W Greenbacks)**, with a **Cry Baby** in the solo
  and a **Uni-Vibe on the one-take outro** (overdubbed at Tim Palmer's mix in
  England). Also flagged: the "Alive = 1959 Les Paul" belief is a LIVE fact —
  McCready didn't acquire that guitar until 1998, so it can't be on the 1991
  record. Recipe ships the Strat and debunks both in its notes.
- **#36 Yellow Ledbetter** — guitar corrected. Not the black '62 used on the
  rest of Ten: per McCready (Vintage Guitar), Yellow Ledbetter is a **Fender
  '57 reissue Strat with a maple neck**. The amp is **genuinely undocumented**
  for this track — built on a clean **Fender Bassman** voice (his documented
  Ten clean amp) and labeled "inferred" throughout. Pedal-free, big studio
  plate; the tone is technique + reverb.
- **#37 Cherub Rock** — well-documented and shipped as-is. The dirt is
  specifically the **late-'70s op-amp Big Muff** (Helix "Industrial Fuzz"),
  into the **low-gain input** of a cranked, KT88-loaded **JCM800 2203** run as
  a loud near-clean power stage (preamp low, master high). Eb standard;
  quad-tracked wall. Pickup (DiMarzio vs Lace) and speaker model flagged
  uncertain.
- **#39 Bullet With Butterfly Wings** — the headline correction: the loud
  chorus is a **Fender Blender** (octave fuzz), **not** the Siamese Dream Big
  Muff. Corgan names the pedal and the song together in his Dec-1995 Guitar
  World interview. Built on the Mellon Collie rig (JCM800 2203/KT88 → Mesa
  Strategy 500 at half power → Marshall 4x12). Clean verse path is inferred
  (fuzz bypassed); exact Bullet-take guitar not documented (era number-one '57
  reissue Strat used). Eb standard.
- **#43 Life in the Fast Lane** — amp corrected. The catalog's Walsh chain
  (Les Paul → Music Man HD-130 + Echoplex) is the **Hotel California outro**,
  NOT this track. Per the official Line 6 song tone template + Vintage Guitar,
  Walsh cut the Fast Lane riff on a **1950s Strat → cranked tweed Fender
  Deluxe (5E3)**, with **Felder's '59 Les Paul doubling the riff an octave up**
  through the same amp. No talk box (that's Rocky Mountain Way), no confirmed
  Echoplex; amp-only. Strat-vs-Tele and Deluxe-vs-Champ flagged as the
  documented uncertainties.

### Corrections applied this run (2026-06-07)

- **#33 Mr. Brightside** — the backlog sketch ("Tele into Vox AC30 with Boss
  DD-3 dotted eighth") is a **myth that contradicts the primary source.** Per
  Dave Keuning's own GuitarPlayer account, ~90% of Hot Fuss — including this
  riff — was **a 1970s Ibanez Destroyer straight into a Fender Hot Rod
  DeVille**, standard tuning, edge-of-breakup. There is **no documented delay
  on the recording**; the cascading, Edge-adjacent feel is the moving Dadd9
  voicing with the open high E ringing. The Telecaster, AC30, dotted-eighth
  delay, and Eb-standard claims are all unsourced tone-blog folklore. The
  recipe ships the documented rig and debunks the myth in its notes.
- **#34 Black Hole Sun** — attribution corrected. The watery **verse rotary
  part was tracked by Chris Cornell**, not Kim Thayil — per producer Michael
  Beinhorn (via Guitar World), Cornell cut most of Superunknown's rhythm and
  Thayil played lead. The verse tone is a 1989 **Gretsch Duo Jet through a real
  Leslie Model 16 (Fender Vibratone) driven by a Marshall JMP**, fast rotor —
  not a chorus pedal or Univibe. The off-pitch shimmer is a **tape speed-up
  (~75 cents sharp of drop D)**, not an alternate tuning. Attributed to Thayil
  (Soundgarden's guitarist, matching the queue) with Cornell's role flagged
  throughout. Mic/room reverb undocumented; not asserted.
- **#30 Walk This Way** — the amp is genuinely disputed in the sources: Joe
  Perry (first-person) recalls a 1950s 50W Fender Twin; Guitar World's
  track-by-track analysis says an Ampeg V-2 (mid selector at 800 Hz). Both
  agree the riff growl IS the midrange push, so the recipe centers on the
  bass-low / mid-forward voicing and flags both amps rather than picking one.
  The riff is amp-only (Maestro fuzz appears only on the outro); 3-mic capture
  (Sony C37 + SM57 + MD421 → 1176 → Pultec) per engineer Jay Messina.

### Corrections applied earlier (2026-06-06)

- **#23 Painkiller** — the backlog sketch's "Marshall JMP-1" is anachronistic
  (the JMP-1 rackmount preamp launched in 1992, *after* Painkiller's 1990
  recording). Built on the well-cited consensus instead: hot-humbucker Hamer
  solidbodies into a cranked **Marshall JCM800-era** head, recorded by Chris
  Tsangarides at Miraval Studios, France. Attributed to Glenn Tipton (the
  title-track solo); K.K. Downing credited in the notes.
- **#24 Holy Diver** — the sketch's "Strat (later Charvel)" is wrong for the
  record. Per Vintage Guitar + Equipboard + Campbell interviews, Holy Diver
  was cut on a **wine-red Gibson Les Paul Deluxe** (refinished matte black,
  DiMarzio X2N bridge) boosted by a **Boss SD-1** into a stock cranked
  **JCM800** at Sound City Studios. The Charvels came later, on the Last in
  Line tour.

### needs-research

- **2026-12-30 run: #367, #396, #670, #821 skipped; four shipped sketches were corrected.**
  - Skips (details in each row): no session rig source for Peace Sells, Old, or Lay It Down, and Keith Richards says he doesn't know the amp on Honky Tonk Women.
  - #434 Rocky Mountain Way was shipped ahead of its rank because its guitar, tuning, slide, amp, and mic are all sourced. #768 Soothsayer and #318 Daughter were not researched and keep their places.
  - #329 Heart-Shaped Box is ready to write next: amp, mic, and solo pedal are sourced; only the guitar is disputed.
  - Corrected sketches: Roxanne (no chorus or echo yet), 18 and Life (JC-120 clean; solo is Scotti Hill), Still of the Night (delay is our pick), Rocky Mountain Way (tweed Champ on the slide; talk box is a separate part).
  - Quad Cortex model names came from Neural DSP's own list (neuraldsp.com/device-list). Older recipes use names that aren't on it, such as "Tilt EQ" and "US Twin Nrm".

- **2026-12-23 run: #927, #988, #292, #299, #331, #343 skipped; #303 left queued with a lead.**
  - Skips (details in each row): no session amp or guitar source for Fat Lip, Psycho Killer (amp only), Slide (tuning is documented), Soul Meets Body, Pennyroyal Tea or Lightning Crashes.
  - #367 Peace Sells and #396 Old got one search each and stay queued. Peace Sells: only the debut album's Marshall/Rockman rig turned up. Old: the 5150 is well attested for Burn My Eyes, but a forum post claims a reamped Randall, and no source names the guitars.
  - #503 Someday is ready to write: Sound on Sound has Gordon Raphael on the rig (Riviera with P-94s, Fender DeVille, Sennheiser 421, API preamp, no EQ).
  - Corrected sketches: When You Were Young (Starcaster and three amps, not a Strat and one Fender), One of These Nights (no effects), Pinball Wizard (Sound City, not Hiwatt).

- **2026-12-16 run: #362, #424, #482, #532, #713 skipped; five shipped sketches were corrected.**
  - Skips (details in each row): Welcome Home (Sanitarium) clean intro has only retailer/marketing JC-120 claims; Gimme Three Steps has no session amp source; La Bamba has no amp source (solo = Rosas, 1960 Strat); Float On has one gear source and no amp model (riff is Gallucci, not Brock); El Paso guitar type is disputed and unnamed.
  - #817 Pinball Wizard, #927 Fat Lip and #988 Psycho Killer were not researched this run and stay queued at their rank; #858 and #991 were shipped ahead of them after five of the first eight entries failed the gate.
  - Corrected sketches: Serve the Servants (Hi-Flier, not Mustang), Hold the Line (Deluxe Reverb, not Marshall), Just What I Needed (Ampeg V-2, no pedals), Unchained (flanger is a pedal; recording guitar undocumented).

- **2026-12-02 run: #323, #349 skipped; five shipped sketches were wrong.**
  - **#323 Spoonman (Soundgarden, 1994)** — nothing song-specific exists in
    any source we could open. The backlog premise is the wrong guitarist:
    Guitar World (2019) says Cornell cut almost all of Superunknown's rhythm
    parts, through a Marshall JMP 50 blended with a Mesa Dual Rectifier, so the
    7/4 riff is most likely his. Thayil told Guitar World (2023) he isn't sure
    whether the album was still Peavey VTMs or Mesas. The CAE boost is his
    2012 King Animal rig. Re-queue only if the June 1994 Guitar Player
    "Alone in the Superunknown" text, or a Beinhorn/Kasper track note, surfaces.
  - **#349 Bound for the Floor (Local H, 1996)** — the backlog chain is the
    2012 MusicRadar live rig. The 1996 session guitar was a worn Japanese Strat
    (Spin, 2026); no source names a studio amp, cab or mic, and the 1996
    Sun-Times says a real bass was used on some album cuts. Re-queue if a
    Haigler/Katz or Lucas account of the As Good as Dead amps turns up.
  - Where the shipped rows' sketches were wrong (the recipes carry the corrected gear): Outshined (no source for VTM-120 /
    HD-130 models; Thayil says Peavey, Music Man, Mesa "probably"); Mayonaise
    (one JCM800 head, not twin; the song guitar is the $65 Kimberly); Angel of
    Death (guitars disputed; TS and GE-10 unsupported); China Cat (Alligator
    is a 1955 Strat; blaster undated; Twin is era-only); Still Got the Blues
    (Guv'nor was the distortion into a clean JTM45, not a boost; guitar is the
    1988-bought '59, not Greeny).

- **2026-11-29 run: #810, #932, #976 skipped; four gear sketches corrected.**
  - **#810 Black Magic Woman (Peter Green, 1968 single)** — the guitar is
    documented (the '59 Les Paul; Guitar World and Guitar Player both say it
    was used to write and record the song) but the **amp is not**. Orange
    Matamp is out: Guitar World dates the first OR100s to November 1968, nine
    months after the 14 Feb 1968 CBS session. Engineer Mike Ross says the early
    sessions were mainly DI'd into the desk, which contradicts every "Fender +
    reverb" guess online. Re-queue only if a Vernon/Ross/Green statement on the
    amp for this session surfaces.
  - **#932 Helena (Ray Toro, 2004)** — no artist, producer or engineer account
    of the Three Cheers guitar sessions could be opened. What exists is
    era-level (Epiphone Elitist Les Paul from an Epiphone ad; a TSL100
    identified by fans from documentary footage).
  - **#976 Just Like Heaven (The Cure, 1987)** — nothing ties any guitar, amp
    or pedal to this track, and sources do not agree on whether Smith or
    Thompson played the lead line. The sketch's Boss CH-1 was released in 1989.
  - **Built with corrected sketches:** #559 (Santana: Les Paul Custom per
    Guitar Player, Fender Twins per Santana; NOT a Mesa, which he dates to
    1972); #812 (Page: "no fuzz" is unsupported, Page lists a Tone Bender for
    the album, so it ships default-off; Supro model is the Sundragon builders'
    ID, not Page's); #930 (Toro: no TS9 in his account; amp is "JCM 800 series
    100 watt", borrowed from Rob Cavallo); #300 (Bellamy: the fuzz riff is the
    BASS; guitar is a Diezel head + Soldano cab per Bellamy, not a Marshall +
    Big Muff).
- **#47 The Devil Went Down to Georgia (Tom Crain, Million Mile Reflections
  1979)** — skipped 2026-06-09. The famous lead is the **fiddle** (Charlie
  Daniels); the track's guitar break is **Tom Crain**, but his per-track rig is
  **not documented to magazine standard.** The official band history confirms
  only the studio (Woodland Sound, Nashville; mixed at Westlake; engineer Paul
  Grupp) and the **fiddle**-solo production (seven layered fiddle parts) — zero
  guitar-gear detail. No credible source documents Crain's guitar OR amp for
  this recording; the sketch's "Strat through a Music Man amp" is an unverified
  hypothesis, not documentation. Equipboard/Vintage Guitar/forums were blocked
  or carried no per-track Crain gear. Building it would mean guessing both the
  guitar and the amp — exactly what the no-approximation bar forbids, and the
  payoff is low since the hook is the fiddle. Re-queue only if a primary source
  on Crain's 1979 studio rig surfaces, or re-scope to a fiddle-tone entry.
  Built **#52 (Plush)** in its place this run.

- **#38 1979 (Billy Corgan, Mellon Collie 1995)** — skipped 2026-06-07. The
  *production* of 1979 is exceptionally well-documented (Corgan, Flood,
  Moulder, Chamberlin) — but the **specific clean guitar rig is not**. No
  credible source names the guitar, amp, or modulation chain for 1979's
  chiming part; it began as an acoustic/vocal demo and was rebuilt around a
  loop processed through a **Kurzweil K2600**. Every "1979 guitar tone" gear
  list online (Yamaha SG, Marshall + chorus, "Eventide instant flanger") is an
  unsourced tone-match *suggestion*, not documentation. Building a guitar-rig
  recipe would mean guessing the guitar, amp, and chorus — exactly what the
  no-approximation bar forbids. Re-queue only if a primary source names the
  1979 guitar/amp/effects, or re-scope to a "studio production — loop +
  Kurzweil" entry. Built #43 (Life in the Fast Lane) in its place this run.

- **#40 Sex on Fire (Kings of Leon, Only by the Night 2008)** — skipped
  2026-06-07. The **amp is genuinely undocumented**, same failure mode as #9.
  Per the primary Sound on Sound interview, engineer Jacquire King ran a
  rotating "mix and match" of **5-6 amps, two at a time** per guitar part and
  names **no model**; the Vox AC30 in the backlog sketch is an unsourced
  tone-guide suggestion (debunked). The riff delay is also not pinned to a
  named pedal/setting. What IS documented: the guitar (**Gibson ES-325**), the
  dual-amp SM57+U67 Blackbird tracking, and an **Eventide DSP4000** "synth-like
  reverb" — not enough to name an amp model for six platform translations
  without guessing. **Attribution correction for the re-queue:** the signature
  high riff was **written and recorded by Caleb Followill** (on his ES-325,
  playing high-neck while recovering from shoulder surgery) — not Matthew, and
  not in Caleb's usual rhythm role. Re-queue only if a primary source names the
  Sex on Fire amp.

- **#28 Born Under a Bad Sign (Albert King, 1967)** — skipped 2026-06-07.
  The guitar half is magazine-grade (Gibson Flying V, played as a flipped
  right-handed instrument with the strings in factory order so the low E sits
  at the bottom; Erlewine-documented light gauges; an unusual down-tuning that
  the sources themselves conflict on). But the **amp is genuinely undocumented
  for the 1966–67 Stax sessions** — and the Acoustic 270 in the backlog sketch
  is **anachronistic** (Acoustic Control Corp. was founded in 1967; the 270
  shipped ~1970, and those were his later live amps, not the record). No
  primary source names the Stax studio amp, cab, or mic for this track, and the
  candidates (a borrowed Fender, a small tweed) are speculation. The amp/cab/mic
  half fails the no-approximation bar. Re-queue only if a primary source on the
  1967 studio amp surfaces, or re-scope to a guitar/technique-only entry. Built
  #33 (Mr. Brightside) in its place this run.

- **#29 Crazy (Joe Perry, Get a Grip 1993)** — skipped 2026-06-07. There is
  **no song-specific gear documented** for this track — no interview, rig
  rundown, or liner note ties named gear to "Crazy." The backlog sketch's two
  headline details both failed verification: the **Bogner Fish preamp has no
  documented Joe Perry connection** (its known users are Megadeth/Slayer/
  Anthrax members, Vernon Reid, Jerry Cantrell), and the **Strat slide-intro
  guitar is unsourced** (slide tuning also unknown). Perry himself describes the
  Get a Grip sessions as ~75 amps and countless guitars pieced together per
  break — i.e. no single per-song rig. Re-queue only if a primary source on the
  "Crazy" rig (or its slide intro) surfaces. Built #34 (Black Hole Sun) in its
  place this run.

- **#16 Dani California (John Frusciante, Stadium Arcadium 2006)** — skipped
  2026-06-03. The backlog sketch (Big Muff Pi verses + Octave Fuzz solo →
  Marshall Major) is **contradicted by the documentation.** Per Ground
  Guitar's Stadium Arcadium tone breakdown, the verses were a *clean* 1954
  Strat split in stereo through a **Doepfer A100 modular synth** controlling
  a low-pass filter, with harmony guitars run through a **Moog MF-105 MuRF**;
  the solo was "primarily clean," later processed with a **Delta Labs
  Effectron II delay** — and the source explicitly notes **no traditional
  fuzz** (no Big Muff) was used. That signal path is exotic, studio-bound,
  and not reproducible as a trustworthy player-facing rig recipe, and it
  doesn't match the queued premise. Re-queue only if a simpler, well-sourced
  account of a guitar-rig (amp + pedal) version of the tone surfaces, or
  re-scope the entry to "studio chain — modular synth + MuRF." Built #17
  (This Charming Man) in its place this run.

- **#9 Don't Stop Believin' (Neal Schon, Escape 1981)** — skipped 2026-06-02.
  The guitar (black 1977 Gibson Les Paul) and studio (Fantasy Studios,
  Berkeley; Elson/Stone production) are well-documented, but the **amp is
  genuinely unsourced** — no primary source quotes Schon or the producers
  naming the Escape studio amp. Candidates conflict wildly (Peavey Mace vs.
  a Marshall vs. a Mesa/Boogie Mark), and they're different enough voicings
  that guessing one would fail the no-approximation bar. Mic placement and
  the specific chorus/delay/reverb units are also undocumented. Re-queue
  only if a primary source (Schon interview / producer account) on the
  Escape amp surfaces. Built #11 in its place this run.

---

## Backlog Maintenance

**2026-06-10 — bulk expansion to 1000.** The queue was grown from 60 to 1000
entries via a fresh, parallel, genre-by-genre research sweep (~29 scenes:
classic/hard/prog/psych rock, NWOBHM/thrash/glam/shred metal, blues, southern,
country, rockabilly/surf, punk/post-punk, new wave, grunge, britpop, indie
revival, pop-punk/emo, nu-metal, metalcore/djent, funk/soul, jazz/fusion,
worship/CCM, modern hard rock, singer-songwriter, reggae/latin, 2010s alt).
Each entry names a specific guitarist + guitar + amp on a specific record;
entries with undocumented amps were dropped at research time. **These are
candidate gear *sketches*, not finished recipes** — the daily routine still does
deep per-song research, and may downgrade an entry to `needs-research` or skip
it if the rig doesn't hold up on closer inspection. ~300 additional researched
candidates that didn't fit the 1000 live in `docs/RECIPE_BACKLOG_OVERFLOW.md`.

**Weekly task** (in `weekly-recipe-audit`): when the queue drops below 30
entries, first promote from `docs/RECIPE_BACKLOG_OVERFLOW.md`; once that's
exhausted, add 10 new candidates from these sources:
- Spotify "Top 50 Most Streamed Rock Songs" of the past month
- Reddit r/guitar "what tone is this" recurring questions
- YouTube guitar-cover top videos (high-traffic = high-search)
- Genre coverage gaps in the existing catalog (if we have only one country
  recipe, queue 3 country songs; if zero metal-core, queue some)

Don't randomly add songs — every queue entry should answer "which guitarist
with which gear on what record." If you can't fill those four blanks
confidently, it's not ready for the queue.
