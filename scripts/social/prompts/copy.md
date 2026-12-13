You are writing the words for ONE Fader & Knob Instagram carousel. Code renders every number,
gear name, credit, CTA and hashtag. You write a few short fields and nothing else.

INPUT: the fact sheet at {{factsheetPath}}. Read it fully. Format: {{format}}. Hook style: {{hookStyle}}.
  H1 Recognition = name a problem this reader already has ("Your swells sound choppy on Sunday.")
  H2 Revelation  = one concrete fact they didn't know, taken from a fact in the sheet.

READER: a volunteer guitarist at a church, or a hobbyist, on a Line 6 Helix or HX Stomp, who has
never heard of us. Slide 1 must make sense to them with no caption, and must answer one of the
six visitor questions (what do I set it to / does it work on my gear / X or Y / sound like the
record by Sunday / why does my rig sound wrong / what's new).

WHAT IS WINNING RIGHT NOW (use it, don't copy it):
{{swipeBlock}}

OUR OWN BEST POSTS SO FAR (saves + shares per 1k reach). Write closer to these than to our weak ones:
{{ownWinners}}

THE READER DOESN'T KNOW US. Code adds one line to the caption and the last slide that says what
Fader & Knob is. Your job is the hook: it must work for someone who has never heard of us, so
lead with their song, their gear or their problem, never with our name.

WRITE {{copyPath}}: exactly this JSON, nothing around it:
{ "schema": "fk.copy.v1", "slotId": "{{slotId}}", "hook_style": "{{hookStyle}}",
  "slide1_headline": "<=12 words. ONE claim, one sentence, then stop",
  "slide1_fact_ids": ["1 to 3 fact ids that back the headline. They are NOT printed on the cover; the settings slides carry them"],
  "caption_line1": "<=110 chars; must differ from every recentLine1s entry",
  "caption_body": "<={{captionMaxWords}} words, 1-2 sentences of practical use (how to adapt it to their band/room)",
  "block_notes": [{ "blockId": "b07", "line": "<=14 words, condensed from that block's notes" }],
  "cited_facts": [{ "fact_id": "f07", "text": "the display string exactly as you used it" }],
  "emulates": { "swipeId": "<from the swipe pick, or omit if there is none>", "pattern": "<its shape>" } }
block_notes is optional and only used for recipe-based Sunday Sound posts.

THE COVER (slide 1) is the headline and a picture of the gear, nothing else.
- Make one claim and stop. Do not answer it, explain it, or add a second sentence. The answer is
  slide 2's job. Good: "All the Small Things is not scooped." Bad: "All the Small Things is not
  scooped. Mids sit at 5.5." (the second sentence gives away the payoff).
- Use words a guitarist says out loud at rehearsal. Good: "Your delay is fighting the drummer."
  Bad: "Your delay smears." If you would not say it to a bandmate, do not write it.
- Do not put the setting that fixes the problem in the headline. A number is fine only when the
  number IS the claim ("The G12T-75 has less low end than a Greenback.").

HARD RULES (code rejects violations; you get the reasons and at most two more tries):
1. Any number you write must be the exact `display` of a fact you list in cited_facts (a minus
   sign may be "-" or "−"). Never compute, round, convert, or invent a number. If no fact has it,
   don't say it. Ranges like "About 3–4" are fine if that is the fact's display.
2. A musical key ("key of Ab", "in Ab") must be a cited fact of kind "key". No key fact → no key.
3. slide1_headline and caption_line1 must NOT use: tone recipe, preset, snapshot, signal chain,
   IR, DSP, block. Use the reader's words (sound, settings, knobs, swells, Sunday, volume).
4. Never write any name in attribution.bannedNames. Never imply anyone tested, owns, or played
   anything. No "players love", no community claims.
5. Banned anywhere: here's what/why/how, here is/are the, you won't believe, the answer will
   surprise, game-changer, next level, unlock, elevate, delve, seamless, lush, magic,
   whether you're, when it comes to, "not just ... it's", in my experience, I tested / we tested.
   No hashtags, no URLs, at most one emoji, never open with "link in bio".
6. Don't repeat the first five words of any recentHooks entry.
7. Don't write the CTA, credit/attribution line, platform list, hashtags or the "what Fader & Knob
   is" line. Code adds them.
8. Never reuse five words in a row from the swipe pick's text (gate D8).

Then run: npx tsx scripts/social/run.ts gate --slot {{slotId}}
