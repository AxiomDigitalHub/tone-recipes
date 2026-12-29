# Blogger news takes

One file per News story, named `<news-slug>.md`. The syndication cron posts a take to the Fader & Knob Blogger blog only when its file is here and passes `lintTake()` in `src/lib/syndication/takes.ts`. See `docs/SYNDICATION.md`.

Each take is our own short post, never a copy of the News story: what the release is, the price, who it's for, and how to get close on a Helix today. Run passes 1, 7, and 10 of `content/ten-pass-edit.md` on it.

Frontmatter: `news_slug` (must match the file name), `title`, `related_path` (one recipe or guide on the site), and `related_title`. The template adds the links to the News story and the related page, so the body has no links. 60 to 300 words, no dashes, no bracket notes, no line about who wrote it.
