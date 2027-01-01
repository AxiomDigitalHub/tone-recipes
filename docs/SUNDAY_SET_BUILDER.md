# Sunday set builder (private first version)

Takes one Helix preset and a set list, and writes one preset per song: a
snapshot for each part, in the order the church plays it, at the song's tempo.

| File | What it does |
|---|---|
| `src/lib/helix/sunday-set/engine.ts` | The rules. No imports, so the page can carry it as it is. |
| `src/lib/helix/sunday-set/rig.ts` | The built-in rig, from Daniel's Streets preset. |
| `src/lib/helix/sunday-set/songs.ts` | Key, tempo, and order for the songs our guides cover. |
| `scripts/build-sunday-set-page.ts` | Builds the private test page. |
| `tests/sunday-set.test.ts` | Runs every known song through three base presets. |

## What it will and won't change

It copies the base preset's own snapshots. It changes their order and names,
the tempo, and the note value of delays that follow the tempo in 6/8, 9/8, and
12/8. Everything else leaves as it came in.

## Delay notes in 6/8

A dotted eighth becomes an eighth, and a quarter becomes a dotted quarter. This
assumes the tempo counts quarter notes, which is how MultiTracks lists 6/8.

## Not checked

- No file has been loaded on a Helix or heard.
- The mixes in the built-in rig, and the loudness of each snapshot, are guesses.
- Helix's number for a dotted quarter (5) is worked out from the order of the
  list. No real preset we have uses it.
- The track cue files haven't been played into a Helix.
- Floor, LT, and Rack only. No HX Stomp or Stadium files.
