# Content lab

The blog and news routines run one A/B test at a time and keep what wins. Daniel asked for this on 2026-12-07: "run an experiment each day where we look at the performance of the thing yesterday, posit an experiment that we can A/B test over the next week, run that experiment, and then improve the way we do things continually."

Social has its own loop (scripts/social/experiments.ts). This folder is the blog and news side.

## The daily loop

1. **Read yesterday.** The routine pulls Search Console and GA4 numbers per page through the OpenSEO tools and records them (`run.ts record`) into `metrics/<month>.jsonl`.
2. **Check the tests.** `run.ts daily` scores each test, adopts a winner into `PLAYBOOK.md`, starts the next test, and writes `log.md`.
3. **Run the test.** Before each post, `run.ts assign` gives it version A or B of the running test. A and B take turns so each gets the same number of posts. `run.ts check` measures the post so we know the version really went in.
4. **Propose the next one.** When a queue runs out, the routine researches current guidance and adds a test (`run.ts propose`) with a hypothesis and a source.

## Timing

- A test hands out versions for 7 days, longer (up to 21) until each version has 4 posts.
- Each post then needs 3 days to get indexed, 14 days of data, and Search Console's 3-day lag.
- So a test on new posts reads in about 4 to 5 weeks. A test on live posts (the title test) reads in about 3. The next test starts handing out versions while the last one waits for data, so a new test starts about every week.

## Traffic floor (added 2026-12-29)

A test only runs where posts get enough Google traffic to read. Below that, the "winner" is noise. Same idea as the social-v3 plan, which pauses social tests until median reach passes 200 per post.

- The floor is a median of 25 Google impressions a day per post (700 in 28 days). It's a model or target, set in `lab.json`.
- Tests on new or refreshed posts wait until the channel's 10 most recent new posts reach the floor in their first 14 days after indexing.
- Tests on live posts (the title test) only take pages above the floor.
- Daily numbers are recorded either way, so a paused test starts on its own once traffic grows.

Where it stood on 2026-12-29 (Search Console, Nov 29 to Dec 26):
- New blog posts (15 published Nov 20 to Dec 11): a median 0.6 impressions a day, and almost no clicks.
- News posts: about 1 to 2 impressions a day each, and more than half had no clicks at all.
- Live blog posts: 115 had 700+ impressions in 28 days. That's enough for the title test.

So today only the blog title test can run. The new-post blog tests and both news tests wait.

## What counts as a win

- Each post gives one number for the test's metric. New posts: their first 14 days after indexing. Refreshed or live posts: the 14 days after the change divided by the 14 days before, so each page is compared with itself.
- A version wins if its average is at least 20% better and a shuffle test puts the chance of luck at 10% or less. Otherwise the default stays. These are models or targets, set in `scripts/content-lab/lab.json`.
- With 4 to 10 posts per version, only big differences will show. Small ones read as "no real difference". That is the honest result at this volume.

## Files

- `scripts/content-lab/lab.json`: rules, the default playbook, and the test queue (Daniel's to edit).
- `state.json`: running tests, which post got which version, results, routine proposals.
- `metrics/`: daily numbers per blog and news page.
- `log.md`: one entry per day.
- `PLAYBOOK.md`: the rules every post follows now (generated).
- `research/`: dated research notes with sources.
- `ROUTINE_STEPS.md`: the steps to paste into the two scheduled tasks.

## Known gaps

- AI-answer reach is measured by a stand-in: Google impressions on question searches. Search Console doesn't split out AI Overview or AI Mode clicks.
- OpenSEO's AI visibility tracker for faderandknob.com is set up but skips its runs for lack of credits.
- The routines run on Daniel's Mac. If OpenSEO isn't connected there, step 1 records nothing and the log says so.
