# Content lab: steps to add to the blog and news routines

These go into the two scheduled tasks on Daniel's Mac:
`~/.claude/scheduled-tasks/daily-content-production/SKILL.md` (blog) and
`~/.claude/scheduled-tasks/daily-news-check/SKILL.md` (news).
NOT installed yet. Paste the block below near the top of each, after the step that pulls `main`.
How it works: docs/content-lab/README.md.

---

## Content lab (every run, before writing)

Goal (Daniel, 2026-12-07): don't just repeat the task. Each day, look at how yesterday's posts did, run one A/B test at a time for about a week, and keep what wins. Blog and news optimize for Google and AI-answer reach (SEO and AEO).

1. **Record yesterday's numbers.** Skip this step if `docs/content-lab/log.md` already has today's date as a heading (the other routine got there first).
   - With the OpenSEO tools (project faderandknob.com, id b0267603-449f-4517-ac2f-407d6f7000c3). They use no credits.
     - `get_search_console_performance`: dimensions ["page"], startDate = endDate = today minus 3 days (Search Console runs 3 days behind), rowLimit 1000.
     - Same date, dimensions ["query","page"], minImpressions 1, rowLimit 1000, paging with startRow while hasMore is true.
     - `get_google_analytics_page_performance`: channel "all", startDate = endDate = yesterday, limit 1000.
   - Write one JSON file to /tmp (not the repo):
     `{"gscDate": "<that date>", "gscPages": <rows>, "gscQueryPages": <rows>, "ga4Date": "<yesterday>", "ga4Pages": <rows>}`
     Copy the rows exactly as the tools returned them. Never type or estimate a number.
   - `npx tsx scripts/content-lab/run.ts record --file /tmp/content-lab-<date>.json`
   - First run only (no `docs/content-lab/metrics/` folder yet): also backfill. Same tool, dimensions ["date","page"], dateRange last_28_days, filter page contains "/blog/" (then again for "/news/"), rowLimit 1000, paging with startRow while hasMore is true. Save as `{"gscPages": <all rows>}` and `record` it too. That lets the traffic floor judge recent posts right away.
   - If the OpenSEO tools are missing or fail, record nothing and pass `--note "No numbers today: <why>"` in step 2.
2. **Review the tests.** `npx tsx scripts/content-lab/run.ts daily` (add `--note "..."` if step 1 failed). It moves each test along, picks a winner when one is clear, updates `docs/content-lab/PLAYBOOK.md`, starts the next test, and appends to `docs/content-lab/log.md`. It also checks the traffic floor: tests on new or refreshed posts stay paused while recent new posts get under 25 Google impressions a day. A paused test is normal, not an error; keep recording numbers.
3. **Research, when needed.** If the output says a queue is empty, or a test was just decided, research before writing: web search (Firecrawl when available) for what changed in the last 30 days in Google Search guidance, AI Overviews and AI Mode, and AI answer citations, plus what the log shows. Add a dated note with sources to `docs/content-lab/research/<YYYY-MM>.md`. If the queue is empty, turn the strongest finding into ONE test and run `npx tsx scripts/content-lab/run.ts propose --file <test.json>` (fields: id, channel, variable, kind new|refresh|existing, metric, arms A/B with value + instruction, hypothesis, source). Don't edit `scripts/content-lab/lab.json` or code.

## For every post you write or refresh

4. **Before writing:** `npx tsx scripts/content-lab/run.ts assign --channel blog|news --slug <slug> --kind new|refresh`. Follow every rule it prints. The line marked TEST VERSION is the one under test: follow it exactly, even where it differs from the usual style. Don't pick the version yourself.
5. If the running test's kind is `existing` (blog title test): each blog run, also pick 2 live posts that fit the instruction in the test (for the title test: 700+ Google impressions in the last 28 days and a click rate under 2%, from Search Console grouped by page). Run `assign --kind existing --slug <slug> --impressions28 <that post's impressions>` for each; it refuses posts under the floor. For version B make exactly the change the instruction says; for version A change nothing.
6. **After writing:** `npx tsx scripts/content-lab/run.ts check --channel blog|news --slug <slug>`. For the grade test, revise until the grade matches the version (B: 6.5 or under). Facts, gear names and settings never change to hit a number.
7. Commit `docs/content-lab/` with the posts. In the commit message, name the test and version for each post ("blog-grade-6-vs-8: B").

## Report

Add to the run's report: the `daily` lines, which version each post got, and any test you proposed and why.
