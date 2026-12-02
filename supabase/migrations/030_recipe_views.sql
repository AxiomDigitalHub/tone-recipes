-- Migration 030: first-party recipe page view counts
--
-- One row per (recipe, UTC day) holding a running count. Written by
-- POST /api/recipe-views, which a recipe page calls once per browser
-- session; read by /api/admin/growth for the "Most viewed tones" list.
--
-- Deliberately aggregate-only: no user id, IP, user agent or referrer is
-- stored, so there is no personal data here and nothing to purge.
--
-- Service role only. RLS on with no policies = deny-all for
-- anon/authenticated; the increment function is not executable by them
-- either, so the count cannot be inflated straight from the browser.

CREATE TABLE IF NOT EXISTS recipe_views (
  recipe_slug TEXT NOT NULL,
  day DATE NOT NULL DEFAULT ((now() AT TIME ZONE 'utc')::date),
  views INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (recipe_slug, day)
);

CREATE INDEX IF NOT EXISTS recipe_views_day_idx ON recipe_views (day);

ALTER TABLE recipe_views ENABLE ROW LEVEL SECURITY;

-- Atomic upsert-and-increment, so concurrent views never lose a count.
CREATE OR REPLACE FUNCTION increment_recipe_view(p_slug TEXT)
RETURNS VOID
LANGUAGE sql
SET search_path = public
AS $$
  INSERT INTO recipe_views (recipe_slug, day, views)
  VALUES (p_slug, (now() AT TIME ZONE 'utc')::date, 1)
  ON CONFLICT (recipe_slug, day)
  DO UPDATE SET views = recipe_views.views + 1;
$$;

REVOKE ALL ON FUNCTION increment_recipe_view(TEXT) FROM PUBLIC;
REVOKE ALL ON FUNCTION increment_recipe_view(TEXT) FROM anon, authenticated;
GRANT EXECUTE ON FUNCTION increment_recipe_view(TEXT) TO service_role;
