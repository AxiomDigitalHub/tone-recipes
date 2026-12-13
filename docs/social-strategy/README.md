# Social v2: council decisions (2026-10-25)

Three agents debated the rebuild of the autoposter: Mara Quinn (Marketing Lead), Sasha Okafor (Social Media Manager) and Theo Lindqvist (Prompt Engineer). Their memos are in `council/` in order: `00` recon, `01` openings, `02` replies, `03` unified spec, `04` sign-offs. The fact base is in `EVIDENCE_BRIEF.md`.

## What they agreed
- **Diagnosis.** v1 reached 1 account in 30 days. The causes: no seed audience, signals that read as a bot (no avatar, a template caption, 12–13 hashtags), a blog hero image with nothing on it worth saving, wrong-audience topics, and a dead "link in bio".
- **Format.** v1's blog-hero posts are replaced by 4:5 carousels plus 2:3 Pinterest pins, rendered from recipe and settings data.
  - Weekly grid: 2 worship (Sunday Sound + a worship-rig card), 2 Knob Cards, 1 Fix-It.
  - "Just unwrapped" takes Mondays from Nov 30.
  - **Thursday = New Tone** (added 2026-10-25 at Daniel's request; it replaced the second Knob Card). The newest released recipe, laid out like its recipe page:
    - Song cover with a mini chain strip.
    - A signal-path slide with a guitar card, the site's block tiles and "← real gear".
    - "Every knob, broken out" cards.
    - Close.
    It's built through the site's own `recipeToBlocks` + `BlockIcon` (`scripts/social/render/site-chain.tsx`), so the card and the page can't disagree.
- **Numbers never pass through the LLM.** Templates render every value. The model writes only the headline and caption lines, cited to fact IDs, and a deterministic gate blocks any uncited number, musical key, banned phrase, or post that answers none of the six visitor questions.
- **KPI.** (saves + shares) per 1k reach, tracked per format. North star: social-sourced email signups, attributed through the `/ig` page via `newsletter_subscribers.source = social:<src>:<slot>`.
- **Channels.**
  - Instagram and Pinterest now.
  - Threads in week 2, only if Daniel commits about 10 minutes a week to replies.
  - Silent Trial Reels from day 30.
  - X off.
  - TikTok/YouTube wait until real audio exists, so hiring the audio contractor is the unlock.
- **Day-45 review.** It is flagged to Daniel; nothing changes automatically.

## Code
- `scripts/social/run.ts` runs the pipeline: `plan | gate | render | publish | reconcile | metrics | digest | status`. It is dry-run by default and refuses `--live` until `config.profileReady` is set.
- Tests are in `tests/social-gate.test.ts`.
- `src/app/ig/` is the link page.
- The proposed scheduled-task text is `PROPOSED_SKILL.md`. It is not installed yet.

## Experiments and the AI line (2026-11-30)
- **Experiment loop.** The routine now tests one thing at a time and keeps what wins. The queue is `scripts/social/experiments.json`; the logic is `scripts/social/experiments.ts`. Order: send vs save CTA, hook style, post time, caption length, hashtags. Each slot gets version A or B, balanced within each format. The Monday digest scores both versions on (saves + shares) per 1k reach, using posts at least 7 days old. A version wins with at least 6 posts and 300 reach each, a 20% lead, and a shuffle test saying luck is unlikely (p 0.1 or less). At 12 posts each with no clear winner, the default stays. Winners are saved in `docs/social-queue/v2/experiments-state.json`. Check progress with `run.ts experiments`.
- **Daily loop (2026-12-07).** Daniel asked for the test to be read every day, not just Mondays. `run.ts daily` pulls the numbers, lists the last 7 days of posts, scores the running test and appends to `docs/social-queue/v2/experiments-log.md`. A test isn't called before day 7 and ends with no winner at day 21. When the queue runs out, the routine researches and adds its own test with `run.ts propose` (only variables the renderer supports). Blog and news have the same loop for search: `docs/content-lab/README.md`.
- **AI line removed.** At Daniel's request, captions, closing slides and Pinterest descriptions no longer say the settings were written by AI. No platform label is required for our typographic cards; see `BEST_PRACTICES_2026-11.md`.
- **Research.** Current best practices with sources: `BEST_PRACTICES_2026-11.md`. `PROPOSED_SKILL.md` adds a monthly research step to the routine.

## Needs Daniel
1. Pause the v1 task `faderandknob-social-autopost`.
2. Fix the Instagram profile: avatar, and a bio with the AI disclosure.
3. Deploy `/ig`.
4. Set `profileReady`.
5. Review `scripts/social/fixit-candidates.json`.
6. Connect Pinterest in Zernio (check pricing first).
7. Confirm the timezone, assumed to be America/Chicago.
8. Decide on the audio contractor.

## Found along the way
- **Site bug fixed while building New Tone.** `variantFor()` in `src/components/v3/recipe-to-blocks.ts` matched "mic" inside "Dynamics", so 94 noise-gate and dynamics blocks drew as Cab·Mic tiles on live recipe pages. The fix is in the working tree and not deployed yet.
- **Image fetch 403.** Zernio's validator got a 403 fetching faderandknob.com images, which is the likely cause of v1's failed and duplicate publishes. v2 uploads its media to Zernio instead.
- **Kinky Boost data conflict.** On `hislop-goodness-of-god`, the Kinky Boost notes say "DEFAULT-OFF" but the block is enabled.

## Swipe file: emulate what's winning (2026-12-13)
Daniel asked the routine to find and emulate the best-performing guitar posts in our niche, adapted to our product, and to fix the fact that strangers don't know what we do.
- `run.ts swipe` builds `docs/social-queue/v2/swipe/<monday>.json`. Sources: Reddit top-of-week in the worship, modeler and pedal subs, plus posts the routine finds by web search (Instagram, TikTok, YouTube) logged in `swipe/inbox.jsonl` with their visible counts.
- Ranking is by outlier ratio: how many times its own community's normal a post did (Reddit: against the sub's weekly median; Instagram/TikTok: against 3% of followers). Only 2x or better makes the file, so a small worship account can beat a big gear account.
- Each post is tagged with a shape (contrarian, versus, list, before/after, problem, settings share, gear reveal, question). `plan` gives each slot the best unused post whose shape fits its format, and adds our own top posts by saves+shares per 1k reach. Both go into `copy-request.md`.
- The copy borrows the shape only. Gate check D8 blocks any five-word run copied from the source post.
- Every caption and every closing slide now carries one code-written line saying what Fader & Knob is (`WHAT_WE_DO` in `render/compose.ts`). The hook still leads with the reader's song, gear or problem, never our name.
- Code: `scripts/social/swipe.ts`. Tests: the "swipe file" block in `tests/social-gate.test.ts`.
