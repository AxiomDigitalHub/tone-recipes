---
name: ten-pass-edit
description: Daniel's ten-pass edit, required for all Fader & Knob (faderandknob.com) and Diagram Wiring (diagramwiring.com) writing. Use after a first draft and before validation, commit, or publishing of any blog post, Learn article, news piece, email, diagram page copy, social caption, syndicated excerpt, or landing page for either site, and when refreshing or rewriting existing copy. Says which passes apply to which kind of writing.
---

# Ten-pass edit: Fader & Knob and Diagram Wiring

Takes a first draft to a final one. Work through the passes in order and finish one before starting the next, because the early ones change what the later ones have to fix. Don't polish sentences until Pass 5.

## Which passes to run

| Writing | Passes |
|---|---|
| Blog post, Learn article, data study, pillar page, landing page | All ten |
| Refresh of an existing article | All ten on the sections you change, then 9 and 10 on the whole page |
| News piece | 1, 2, 3, 5, 6, 7, 9, 10. End on what the news means for the reader's rig instead of the Pass 8 closing |
| Weekly email, welcome emails | 1, 3 (open on the reader, skip the "in this article" line), 5, 6, 7, 10 |
| Diagram page copy, recipe descriptions and notes | 5, 6, 7, 10. The data itself is never touched |
| Social posts, syndicated excerpts, video scripts | 1, 7, 10. The format's own limits and gate win |
| UI labels, tables of data, code, logs, commit messages | None |

Facts come first. Fact checks and the non-commodity gate happen on the draft, before Pass 1. If a draft fails those, this edit won't save it.

## Rules that hold in every pass

- Keep every fact, quote, source link, and legally required line (Amazon, trademarks, terms) unless a pass says to cut or move it. List anything you cut.
- Add no fact, number, or claim that isn't in the draft or its sources. In a draft a person will review, leave a note in [brackets] where one is needed. **In a scheduled run that publishes, never ship a bracket:** find a source, or cut the sentence and say so in the report.
- Every setting, pot value, wire color, lug, and meter reading stays exactly as verified. Never reword a setting or a wiring step in a way that changes what the reader does.
- No invented first-hand experience ("I tested," "at my church," "on our bench"), no made-up customers, and no promise of what a person will do ("we read every reply"). If a site rule asks for a surprise or a finding, take it from a source.
- No lines about who or what wrote the piece.
- No em dashes. Use the Oxford comma. Sentence case for new headings, and no all-caps labels. In a refresh, match the page's existing heading style.
- **Length has a limit.** The finished body is at most 20% longer than the draft, counting any section a pass adds. When something new goes in, something weaker comes out. Count the words before Pass 1 and after Pass 10, and put both numbers in the report. The weekly email stays under about 400 words. A safety warning is the only reason to go over.

## Fill these in first

| | Fader & Knob | Diagram Wiring |
|---|---|---|
| **Reader** | Usually a worship or hobby guitarist on a Helix or HX Stomp who has to sound right by a certain day. Name the exact one for this piece | Someone with a guitar open on the bench, an iron nearby, and one job to finish. Often a first or second rewire |
| **What it is** | Settings for the guitar sounds on real songs, translated to the modelers people own | Wiring diagrams for guitars and basses, plus a builder for wirings that aren't in the catalog |
| **What qualifies it** | Rigs researched from published sources, with sources listed and our own choices marked "our pick" | Diagrams drawn by an engine that checks the wiring, with meter readings to test your work |
| **The one offer** | The recipe page that matches the article. If none fits, the matching guide | The free diagram that matches the article. If none fits, the builder |
| **Offer facts** | Check `src/lib/permissions.ts` before stating limits or prices | Reading is free; printing and downloading need a free account. Check the live site before stating more |
| **Voice** | `content/writers.md` for the assigned writer, `content/editorial-standards.md` | Plain, exact, and calm, like a tech talking you through it at the bench. Follow the repo's `CLAUDE.md` |

Also write down the main search phrase, 3 to 5 supporting phrases, and the publish month.

## Pass 1. Understand the reader

Read the whole draft as the reader. In a sentence each, write down what they are trying to decide or fix, what they gain if they get it right and what it costs them if they don't, and what they would push back on.

Then make a table with one row per section: the heading, the question it promises to answer, the one point the reader should leave with, and what the section's first sentence does now. The rows where those don't line up are your to-do list.

## Pass 2. Fix the order

- Each section answers its own heading first.
- Put choices in the order the reader would try them. Start with what costs least or changes least: turn a knob before buying a pedal, check the cable and the jack before reflowing joints.
- If the draft jumps straight to a number or setting, add a section before it on what makes that number go up or down and why people pick one way or the other. Use only what's in the draft and sources. **Exception:** a settings table or a fix the reader came for stays near the top; put the reasoning right after it.
- If a supporting search phrase is a question the reader really has, give it its own section, not an FAQ line.
- When two examples make the same point, make the point once.
- Read only the headings, in order. They should follow the way the reader thinks.

## Pass 3. Rebuild the opening

- Start with the reader's problem in plain words, and keep the math out of it. If the title asks for a number, put that number in the bold answer.
- Give the direct answer in bold within the first 100 words or so.
- Add one line that says what the article covers and what the reader gets from it: "In this article, we'll go through..., so you can..." Word it differently from the site's last few articles. Under about 600 words, fold it into the answer instead of giving it its own line.

## Pass 4. Rebuild each section

**If it explains a cost or a choice:** say why people choose one way or the other, then give the number. End on what it means for the reader.

**If it gives steps:**
- Each label starts with one strong verb and covers one thing.
- The text delivers what the label promises. It opens on what the reader gets, then says how. If there's a real catch in the draft or sources, name it last. A safety warning goes before the step it protects.
- The steps match what the intro promised, in the same order, and none overlap.

**If it advises against something:** say why it's tempting. Put what they'd save next to what they'd risk, with proof for the risk. Then offer what works better, and say in the first sentence which readers it fits.

## Pass 5. Move the numbers and sources

- Take figures out of openings and FAQ answers unless the reader asked for a number. Don't walk through math in sentences when a table or picture shows it.
- **Fader & Knob:** talk like a player. "Dotted eighth," "tap it in," and "about noon" go in the prose; milliseconds, hertz, decibels, and percentages go in the settings table. One figure is fine when it's the point of the sentence. If `content/jargon-codex.json` exists, use it to explain insider terms.
- **Diagram Wiring:** the values the job depends on (250k, 500k, 22 nF, the meter reading) stay in the sentence where the reader needs them.
- Give one plain range in place of a list of averages or survey sizes. Never turn an exact verified setting or a component value into a range.
- Table headings are short, plain names. The cells say how it affects the reader, not what to do. Settings tables and wiring tables are data and keep their form.
- Use a callout only where the heading asks for a number or a definition. Don't repeat the bold answer. The text below it has to make sense to someone who skips the callout.
- Use one source link per point, on the claim a reader might doubt.
- Cut every disclaimer and cover-yourself line: "starting points, not gospel," "adjust to taste," "I haven't played one," "we couldn't confirm," "not documented," "lug order varies by maker." If a fact is in doubt, cut the fact too.
- When a setting or a piece of gear is our choice and not the artist's, say "our pick." Never drop the label in a way that turns a guess into a fact.
- Keep a safety line only where someone could get hurt (amp voltage, wall grounds, string shocks, eye protection). Say it once per article, right before the step.

## Pass 6. Give advice, not orders or promises

- Read every sentence that starts with a verb. Turn advice into guidance: "you can," "it helps to," "it's worth." Vary them.
- **These stay as commands:** step labels, buttons, numbered wiring and soldering steps, meter tests, dial-in steps, and safety lines. Someone holding an iron needs "Solder the red wire to lug 2."
- Take out "we'd" and "we start" where the site isn't really doing the work.
- Make the offer once, at the end. Ordinary links to a related recipe, diagram, or guide inside a sentence aren't an offer.

## Pass 7. Say the exact thing

Go line by line and ask what each phrase really means.

- **Action hiding in a noun?** Find the verb and say who does it.
- **Word too narrow?** Name the whole thing, then its parts.
- **Is there one word for it?** Use it, and say what it means. Check that it doesn't mean something else to players or techs (coil split and coil tap are different mods).
- **Vague pointer?** Name the thing. Look hard at "each one," "yours," "the first one," and "something." In wiring copy, name the lug, the lead, and the color every time.
- **Could it sit on any site's page?** Name what this reader is dealing with, or cut the line.
- **Describing a rule?** Show what the reader has to do, in the exact words or settings.
- **Only introducing the next line?** Cut it, or say something true there.

## Pass 8. Write the closing

Follow this order. Don't recap the article, repeat a step, or put a tip in it.

1. **Empathy:** how it feels.
2. **The outside problem:** what's happening to them.
3. **Why it isn't right.**
4. **Authority:** what qualifies the site, and what that lets the reader do. Use the table above. Claim nothing it doesn't support.
5. **The offer:** one next step, in its own short paragraph.

Write new lines every time, and check them against the site's last few articles so the closings don't turn into a template. Keep the feeling the right size: a scratchy pot is annoying, not heartbreaking. If a line sounds like an ad, cut it. If the draft ends on a quick "what to do tonight" list the reader would use, keep it as its own section before the closing. For articles under about 600 words, two or three sentences plus the offer can cover all five. On Fader & Knob the closing stays in the assigned writer's voice. No "Conclusion" heading.

## Pass 9. Check the FAQ, search, and AI answers

- Ask only what the article leaves open, using the worry behind the question. There's no right number, unless the site's validator requires one. If it does, find questions the article really leaves open.
- Answer each one in a whole first sentence that makes sense on its own.
- The main phrase is in the title and the first paragraph. A close version is in two section headings where it reads naturally, or one when the article is under about 800 words. The supporting phrases each appear once.
- Replace "this year" with the year, and say when prices, firmware, or rules were checked. Read it as if it's the publish month.
- Make steps real headings, not bold text. Short numbered wiring steps stay a numbered list.
- Link to the site's related pages, and name the ones that should link back. Open or check every link.
- **Diagram Wiring:** no "Fender" or "Gibson" in URLs or page titles.

## Pass 10. Read it cold

Give the finished article, and nothing else, to a fresh subagent. Ask it to read from top to bottom as the reader and list every line that makes it stop, reread, or doubt. If subagents aren't available, reread it yourself after the other passes are done, and say so in the report. Fix the lines that would make a reader do the wrong thing or give up. Fix them by rewording or cutting before you add an explanation. Then check:

- Does each paragraph follow from the one before it?
- Did a change in one place leave an old word somewhere else, including the title, description, takeaways, and FAQ?
- Does any phrase or sentence shape show up more than twice?
- Is there an em dash, or a missing Oxford comma?
- **Do the settings, values, colors, and steps still match the draft exactly?** Compare them against the draft, not from memory.

Then run the site's own checks (validator, audits, build). They have the last word on format.

## What to report

For a piece Daniel will review, give all four:
1. The final article, ready to paste.
2. The Pass 1 table, with a last column for what changed.
3. Anything cut, and any place you weren't sure.
4. Questions only Daniel can answer. Check the draft and notes first.

In a scheduled run, the article goes to its file, and the report gets one short line per piece: which passes ran, the biggest change, anything cut, and any open question. None of this goes in the published page.

## When rules disagree

Accuracy and safety come first, then Daniel's newest instruction, then this edit, then older site documents. Format limits (schema, character counts, the social gate) always hold.
