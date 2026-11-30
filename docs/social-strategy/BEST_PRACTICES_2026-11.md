# Social best practices, checked 2026-11-30

What current sources say about Instagram posts like ours (settings carousels), and what we changed because of it. It builds on `EVIDENCE_BRIEF.md` and the council decisions in `README.md`.

First-party means Instagram or Adam Mosseri (head of Instagram) said it on the record. Everything else is a vendor's data or opinion.

## What Instagram ranks on

- **Sends per reach is the big lever for new people.** Mosseri (Jan 2025) named three top signals: watch time, likes per reach, and sends per reach. Likes weigh a bit more with followers. Sends weigh a bit more with non-followers. First-party, as reported by [Buffer](https://buffer.com/resources/instagram-algorithms/) and [ALXO](https://alxo.ae/whats-on/instagram-ranking-2026-signals-on-the-record/).
- **Sends track reach more than anything else.** Mosseri, May 2024. First-party, per [ALXO](https://alxo.ae/whats-on/instagram-ranking-2026-signals-on-the-record/).
- **Feed posts:** time spent on a post, comments, likes, shares and profile taps weigh most, per Instagram's own feed explainer quoted by [Buffer](https://buffer.com/resources/instagram-algorithms/).
- **Carousels get a second chance.** Instagram often shows the next slide of a carousel someone scrolled past. Mosseri, Oct 2024, per [ALXO](https://alxo.ae/whats-on/instagram-ranking-2026-signals-on-the-record/).
- **Saves are not one of the three named signals.** Blog claims like "saves count 3x likes" or "sends count 3 to 5x" have no official source ([ALXO](https://alxo.ae/whats-on/instagram-ranking-2026-signals-on-the-record/)). Ignore exact multipliers.
- **Sharing a feed post to Stories does not add reach.** Mosseri, Apr 2026, per [ALXO](https://alxo.ae/whats-on/instagram-ranking-2026-signals-on-the-record/).

## Format

- Reels get about 36% more reach than carousels. Carousels get about 12% more engagement. Buffer data from 4M posts ([Buffer](https://buffer.com/resources/instagram-algorithms/)). Our rule of no synthetic audio still blocks Reels until real audio exists, so carousels stay the main format.
- Slide count: one vendor claims 5 to 7 slides give the most saves and that more than 12 slides lowers completion ([INITE](https://inite.digital/en/blog/instagram-carousel-slides-count)). No sample sizes are given, so treat it as a hint, not a fact.
- Slide 1 is the hook and the last slide is the ask. That is common advice with no measured data behind it in the sources read.

## Hashtags

- Instagram now caps posts and reels at **5 hashtags**, rolled out from Dec 2025 ([Social Media Today](https://www.socialmediatoday.com/news/instagrams-implementing-new-limits-on-hashtag-use/808309/)).
- Mosseri says hashtags don't add reach but help say what a post is about (same source). Our code already caps at 5.

## When to post

- Buffer's 2026 study of 9.6M posts from 200,000+ accounts: the top slots are Thursday 9 a.m., Wednesday 12 p.m. and Wednesday 6 p.m. Evenings (6 to 11 p.m.) lead on most days. Friday and Saturday are weakest. Times are the viewer's local time ([Buffer](https://buffer.com/resources/when-is-the-best-time-to-post-on-instagram)).
- It pools all post types and all niches. Our audience (church and hobby guitarists) may differ, so we test it.

## AI labels

- Meta requires its "Made with AI" label for **photorealistic video and realistic-sounding audio** that were made or changed with AI. It is not required for AI-made images or for cartoon-style video, though Meta may add a label if it detects AI ([Instagram Help](https://help.instagram.com/761121959519495)).
- Since Aug 2026, profiles whose featured person is AI-made need the "AI-generated profile" label or may lose reach. Using AI to "polish captions" or "create graphics" does not need it ([TechCrunch](https://techcrunch.com/2026/08/31/instagram-puts-new-limits-on-undisclosed-ai-profiles/)).
- Our carousels are typographic cards rendered from site data. There is no AI image, voice or persona. So no platform label is required, and the code sends `isAiGenerated: false` to Instagram and Pinterest. That matches the media.
- If we ever post AI video or a realistic AI voice, the label becomes required. The old v1 publisher (`src/lib/social/publishers/zernio.ts`) still sets YouTube's synthetic-media flag for its AI clips. That is correct and was left alone.

## What we changed

1. **Removed the AI line** ("Settings researched and written by AI…") from captions, the closing slide and Pinterest descriptions. On-site authorship pages are unchanged.
2. **Added an experiment loop** (`scripts/social/experiments.ts`). The test order follows the evidence above:
   1. Ask for a **send vs a save** (sends drive reach to new people).
   2. **Hook style**: name a problem (H1) vs state a fact (H2).
   3. **Post time**: 11:30 vs 18:00.
   4. **Caption length**: up to 60 words vs up to 25.
   5. **Hashtags**: 5 vs 0.

## Not tested yet (needs code or a decision)

- Slide count (5 to 7 vs longer). The slide count comes from the data today.
- Trial Reels to non-followers. Blocked on real audio.
- Threads and Pinterest. Pinterest needs Daniel to connect it in Zernio.
