# Content Syndication

Automated republishing of F&K blog posts to outside platforms, with credit
pointing back to faderandknob.com. Shipped 2026-11-19.

**Code:** `src/app/api/cron/syndicate/route.ts` (runner),
`src/lib/syndication/content.ts` (HTML extraction + article shapes),
`src/lib/syndication/platforms.ts` (adapters),
`src/lib/syndication/social.ts` (LinkedIn, X, Instagram, Medium import, Substack),
`src/lib/syndication/takes.ts` (per-platform post rules),
`src/lib/syndication/feed.ts` (Diagram Wiring RSS reader),
`supabase/migrations/029_syndication_ledger.sql` (ledger),
`supabase/migrations/030_syndication_social_modes.sql` (social + hand-off rows),
`.github/workflows/syndicate-cron.yml` (daily trigger, 15:30 UTC),
`tests/syndication-content.test.ts`, `tests/syndication-social.test.ts`.

## Why it's built this way

The old web 2.0 play (full copies on many free blogs, all linking home) is a
link scheme under Google's spam policies. It also backfires on a young domain:
a Medium or Blogger copy can outrank the original, and on Bing it can be the
page ChatGPT cites. That runs against `AI_SEARCH_PLAYBOOK.md`. So every
platform gets one of two treatments, fixed per platform in code:

| Mode | What goes out | Platforms | Why |
|---|---|---|---|
| **full** | Whole article, "Originally published on F&K" at top and bottom, cross-domain `rel=canonical` to our URL | Medium, Hashnode | Their APIs set the canonical for us (`canonicalUrl` / `originalArticleURL`) |
| **excerpt** | Hero, description, up to 4 takeaways, "Read the full guide" link | Blogger, WordPress.com | No per-post cross-domain canonical, so a full copy would compete with the original |
| **social** | A short post written for that platform, with a tracked link | LinkedIn, X, Instagram (through Zernio) | Each platform gets its own take, never one snippet pasted everywhere |
| **handoff** | An email to Daniel with the finished text and where to paste it | Medium import, Substack Note | No posting API open to new accounts; Substack's terms bar unattended posting |

Timing guards:
- **Full copies wait 7 days** (`SYNDICATE_DELAY_DAYS`) after our publish date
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
   | Medium | `MEDIUM_TOKEN` | Settings → Security and apps → Integration tokens. **Medium stopped issuing new tokens in 2023.** If the account has none, skip this and use Medium's manual "Import a story" (it also sets the canonical). |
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

## Two sites

Fader & Knob posts come from the blog. Diagram Wiring posts come from its RSS
feed (`DW_FEED_URL`, items kept only if they sit on `DW_SITE_ORIGIN`, default
`https://diagramwiring.com`). Nothing in the Diagram Wiring repo changes; it
only needs to publish an RSS feed with `<link>`, `<pubDate>` and ideally an
image (`media:content` or an image `enclosure`) per item. Diagram Wiring rows
in the ledger have slugs prefixed `dw:`. Run one site with `?brand=fk` or
`?brand=dw`.

## Social takes

Spec for every post the social and hand-off channels send.

| Platform | Length | Link | Hashtags | Cadence per site |
|---|---|---|---|---|
| X | 60 to 280 (a link counts 23) | required | 1 | at most 1 a day |
| LinkedIn | 250 to 1300 | required | 3 | 1 every 2 days |
| Instagram | 150 to 1500 | none ("linked in our bio") | 5 | 1 every 3 days, Diagram Wiring only |
| Substack Note | 150 to 900 | required | 0 | 1 every 3 days |
| Medium import | whole article | canonical set by Medium's importer | n/a | 1 a week, after the 7-day delay |

- A model (`claude-sonnet-5-5`) writes each take from the article's title,
  description and takeaways. `checkTake` then rejects it for: wrong length,
  missing or extra links, too many hashtags, em or en dashes, any mention of
  AI, stock phrases, a closing question, or **any number not in the article**
  (no invented settings or prices). Two tries, then a plain template take.
- Links carry `utm_source=<platform>&utm_medium=social&utm_campaign=syndication`
  so each platform shows up on its own in GA4.
- Fader & Knob's Instagram stays on the card routine in `scripts/social`.
  This cron only posts Diagram Wiring's Instagram.
- X charges per post (about $0.20 with a link, from a prepaid Zernio
  balance), which is why it is capped at one a day per site.
- Experiments: posts are tagged `syndication` and `brand:<id>` in Zernio, so
  results can be pulled alongside the routine's experiments.

A social platform switches on for a site only when that site's Zernio profile
has a healthy connected account for it. Connecting the account is the switch;
`SYNDICATE_ENABLED` is still the master kill switch.

## Hand-offs

Medium closed its API to new integrations, and Substack has no posting API.
So for these two the cron emails `SYNDICATE_HANDOFF_TO` (through Resend) with
the steps and the text to paste:

- **Medium:** Import a story (medium.com/p/import) with the article's URL,
  which sets the canonical back to the original, plus a closing line. If
  `MEDIUM_TOKEN` is set, the full-copy `medium` platform posts for F&K instead.
- **Substack:** a ready Note. Paste and post.

Nobody's account is driven by a script, so nothing breaks either site's terms.

## Social setup

1. **Apply migration 030** (allows `social` and `handoff` ledger rows).
2. **Zernio:** one profile per site. The F&K profile already exists
   (`ZERNIO_PROFILE_ID`, or set `ZERNIO_PROFILE_ID_FK`). Create a Diagram
   Wiring profile and set `ZERNIO_PROFILE_ID_DW`. In each, connect LinkedIn
   (the brand's Page), X, and for Diagram Wiring, Instagram (a professional
   account). Zernio's first 2 accounts are free, then $6 a month each. Add a
   prepaid balance for X.
3. **Env vars** in `.env.production`: `ZERNIO_API_KEY` (already set for the
   routine), `ZERNIO_PROFILE_ID_DW`, `DW_FEED_URL`, `DW_SITE_ORIGIN`
   (optional), `SYNDICATE_HANDOFF_TO`, `RESEND_API_KEY` (already set),
   `ANTHROPIC_API_KEY` (already set; without it, template takes are used).
4. **Preview:** a dry run lists each take as text. One take:
   `?dry=1&platform=linkedin&slug=<slug>&brand=dw`.
5. Keep `SYNDICATE_DRAFT=true` first. Social posts then land as Zernio drafts
   to check before anything goes public.

## Not included, on purpose

- **Tumblr:** OAuth2 refresh tokens rotate on every use, so the token would
  have to live in the database. Add it if the other platforms pay off.
- **dev.to:** supports a canonical, but it's a developer community. Guitar
  posts there would be off-topic and get flagged.
- **LinkedIn articles, Substack posts:** no publishing API. Short LinkedIn
  posts and Substack Notes are covered above.
- **Buffer for Substack Notes:** Buffer can post Notes on a schedule. Worth a
  look if the hand-off email gets tedious.
- **Re-syncing edits:** a post is syndicated once. Later edits to the
  original don't propagate, which is fine because the canonical/link sends
  readers to the current version.

## Measuring it

Referral sessions from medium.com, hashnode.dev, blogspot.com and
wordpress.com in GA4, and `utm_campaign=syndication` split by `utm_source`
for the social channels. Check Bing Webmaster AI Performance
(`BING_AI_CITATIONS.md`) for syndicated copies being cited instead of the
original. If that happens, switch that platform to excerpt mode.
