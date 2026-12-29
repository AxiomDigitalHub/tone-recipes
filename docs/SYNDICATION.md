# Content Syndication

Automated republishing of F&K blog posts to outside platforms, with credit
pointing back to faderandknob.com. Shipped 2026-11-19.

**Update 2026-12-29:** Daniel picked a ring of two, Blogger and Medium.
Blogger now posts our own short take on each News story, never an excerpt
of an article. Medium gets a hand-off email with the import link, because
Medium no longer supports its API and new accounts can't get a token.
Social channels are not part of this; they live in the social routine.

**Code:** `src/app/api/cron/syndicate/route.ts` (runner),
`src/lib/syndication/takes.ts` (Blogger news takes: parse, lint, template),
`content/syndication/blogger/` (one reviewed take per News story),
`src/lib/syndication/content.ts` (HTML extraction + article shapes),
`src/lib/syndication/platforms.ts` (adapters),
`supabase/migrations/029_syndication_ledger.sql` (ledger),
`.github/workflows/syndicate-cron.yml` (daily trigger, 15:30 UTC),
`tests/syndication-content.test.ts`.

## Why it's built this way

The old web 2.0 play (full copies on many free blogs, all linking home) is a
link scheme under Google's spam policies. It also backfires on a young domain:
a Medium or Blogger copy can outrank the original, and on Bing it can be the
page ChatGPT cites. That runs against `AI_SEARCH_PLAYBOOK.md`. So every
platform gets one of two treatments, fixed per platform in code:

| Platform | What goes out | Why |
|---|---|---|
| **Blogger** (in use) | Our own 60 to 300 word take on a News story, then a link to the story and one recipe or guide | No per-post canonical, so it never gets a copy. A take is original, so it isn't a thin duplicate |
| **medium-import** (in use) | An email to `SYNDICATE_HANDOFF_TO` with the article's address and the steps for Medium's "Import a story" | The importer backdates the post and sets the canonical to our page. One email every 3 days at most |
| Medium API (legacy) | Whole article with `canonicalUrl` | Runs only with an old `MEDIUM_TOKEN`; when set, medium-import stays off |
| Hashnode, WordPress.com | Full copy / excerpt | Built but not part of the ring of two. They stay off with no env vars |

### Blogger news takes

A take is a file in `content/syndication/blogger/<news-slug>.md` (see the
README there). The cron posts it only if the News story exists and
`lintTake()` passes: 60 to 300 words, no em or en dashes, no [bracket]
notes, no links in the body, no line about who wrote it, and a
`related_path` on the site. Problems show up in the run's `takeProblems`.
Write each take with passes 1, 7, and 10 of `content/ten-pass-edit.md`.
The 30-day window applies to the News story's date, so old news doesn't
go out unless `SYNDICATE_SINCE` is moved back.

Timing guards:
- **Full copies and Medium imports wait 7 days** (`SYNDICATE_DELAY_DAYS`) after our publish date
  so Google indexes the original first. Excerpts wait 1 day.
- **2 posts per platform per run** (`SYNDICATE_PER_RUN`). A backlog goes out
  slowly, not all at once.
- **Window:** only posts dated after `SYNDICATE_SINCE` (default: 30 days back).
  Turning this on does not dump all 450+ posts. Move the date back to
  backfill on purpose.
- **Drafts first:** `SYNDICATE_DRAFT` defaults to `true`, so remote posts are
  created as drafts. Check a few, then set it to `false`.

Body source: the cron fetches its own rendered `/blog/<slug>` page over
loopback and cuts out `.post-body`. The MDX can't be used directly because
290+ posts use custom components. Knob and SettingsGrid readings become plain
lists. In-body CTAs (`<aside>`), SVG, classes and styles are stripped, and
all links and images become absolute faderandknob.com URLs. Medium has no
tables, so tables become "Header: value" lists there. The FAQ, related posts
and the site chrome are left out. A cleaned body under 500 characters is
refused, which guards against a markup change silently shipping empty posts.

Ledger: one row per (platform, slug). Each slot is claimed as `pending`
before the API call, so overlapping runs can't double-post. Failures retry up
to 3 times. A `pending` row older than an hour means a run died mid-publish.
It is reported (the workflow fails and files an issue) and never retried
automatically, because the remote post may already exist. Check the platform,
then set the row to `published` or delete it.

## One-time setup

1. **Apply migration 029** to production Supabase (`syndication_ledger`).
   Real runs return 500 until it exists. Dry runs work without it.
2. **Create the accounts.** Brand them "Fader & Knob" with the bio linking to
   faderandknob.com. Then put each platform's env vars in `.env.production`
   on the droplet (`/opt/faderandknob`) and `docker compose up -d app`. A
   platform switches on only when all of its vars are set.

   | Platform | Env vars | How to get them |
   |---|---|---|
   | Medium (import) | `SYNDICATE_HANDOFF_TO`, `RESEND_API_KEY` | The address that gets the import emails, and the Resend key the site already uses. Make a Medium account named Fader & Knob; nothing else to set up. Leave `MEDIUM_TOKEN` unset. |
   | Hashnode | `HASHNODE_TOKEN`, `HASHNODE_PUBLICATION_ID` | Create a blog (custom domain optional), then Settings → Developer → Personal Access Token. The publication id is in the blog dashboard URL. |
   | Blogger | `BLOGGER_BLOG_ID`, `BLOGGER_CLIENT_ID`, `BLOGGER_CLIENT_SECRET`, `BLOGGER_REFRESH_TOKEN` | Google Cloud OAuth client (Desktop type) with the Blogger API enabled. Get a refresh token once for scope `https://www.googleapis.com/auth/blogger` (OAuth Playground with "use your own credentials" works). **Set the OAuth consent screen to "In production"**, or Google expires the refresh token after 7 days. The blog id is in the Blogger dashboard URL. |
   | WordPress.com | `WORDPRESS_TOKEN`, `WORDPRESS_SITE` | Register an app at developer.wordpress.com/apps and run the OAuth flow once for a token (they don't expire). `WORDPRESS_SITE` is the site domain, e.g. `faderandknob.wordpress.com`. |

   Optional tuning: `SYNDICATE_DRAFT`, `SYNDICATE_DELAY_DAYS`,
   `SYNDICATE_PER_RUN`, `SYNDICATE_SINCE`.
3. **Preview** with Actions → Syndication cron → Run workflow (dry run is
   ticked by default). To see the exact article a platform would get, run
   this inside the app container:
   `fetch("http://localhost:3000/api/cron/syndicate?dry=1&platform=medium&slug=<slug>")`
   with the CRON_SECRET bearer (add `&format=md` for Markdown).
4. **Go live:** set the repo variable `SYNDICATE_ENABLED=true` (starts the
   daily schedule). Leave `SYNDICATE_DRAFT` at `true` for the first few runs,
   check the drafts, then set it to `false` in `.env.production`.

## Not included, on purpose

- **Social channels** (Instagram, Pinterest, X, LinkedIn): owned by the
  social routine, not this cron.
- **Tumblr:** OAuth2 refresh tokens rotate on every use, so the token would
  have to live in the database. Add it if the other platforms pay off.
- **dev.to:** supports a canonical, but it's a developer community. Guitar
  posts there would be off-topic and get flagged.
- **LinkedIn articles, Substack:** no publishing API.
- **Re-syncing edits:** a post is syndicated once. Later edits to the
  original don't propagate, which is fine because the canonical/link sends
  readers to the current version.

## Measuring it

Referral sessions from medium.com and blogspot.com in GA4. Check Bing Webmaster AI Performance
(`BING_AI_CITATIONS.md`) for syndicated copies being cited instead of the
original. If that happens, switch that platform to excerpt mode.
