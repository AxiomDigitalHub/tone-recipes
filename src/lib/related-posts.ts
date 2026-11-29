import { getAllPosts, type BlogPost } from "@/lib/blog";
import { getSongBySlug, getArtistBySlug } from "@/lib/data";
import { norm, gearBigrams } from "@/lib/match-text";
import { getBandName } from "@/lib/song-band";
import type { Artist, Song, ToneRecipe } from "@/types/recipe";

/**
 * A proper name as a whole word, capitals kept. "Tool" matches "Tool's
 * Lateralus tone" and not "the right tool for the job"; "Page" does not
 * match "this page".
 */
function names(text: string, name: string): boolean {
  if (!name) return false;
  const esc = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^A-Za-z0-9])${esc}([^A-Za-z0-9]|$)`).test(text);
}

/**
 * Is this post about the player, the band or one of the songs? Only the
 * title and tags count. A guide that mentions a player in passing, or
 * shares a genre, is not about them.
 */
function isAbout(post: BlogPost, who: string[], songs: string[]): boolean {
  const title = post.title ?? "";
  const tags = (Array.isArray(post.tags) ? post.tags : []).map((t) => norm(String(t ?? "")));
  for (const name of who) {
    if (!name) continue;
    if (names(title, name) || tags.includes(norm(name))) return true;
  }
  // Short song titles ("Creep", "Time") are ordinary words. Skip them.
  return songs.some((t) => t.length >= 6 && names(title, t));
}

/** Guides about one artist, newest first. Empty when there are none. */
export function findPostsAboutArtist(artist: Artist, songs: Song[], limit = 3): BlogPost[] {
  const bands = songs.map((s) => getBandName(s, artist) ?? "");
  const who = [...new Set([artist.name, ...bands])];
  const titles = songs.map((s) => s.title);
  return getAllPosts()
    .filter((post) => isAbout(post, who, titles))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
}

/**
 * Matches blog posts to a recipe page — the reverse of related-recipes.ts
 * (which links blog posts into the recipe catalog). Same signals, same
 * precision-first philosophy: a recipe page should only link to posts
 * that are genuinely about its tone, not "also mentions overdrive".
 *
 * Pure data matching, no LLM. A post qualifies only when its title or
 * tags name the player, the band or the song (see isAbout). Gear and
 * tag overlap then decide the order.
 *
 * Server-only (getAllPosts reads the filesystem) — call from server
 * components / route handlers, never client code.
 */

export interface RelatedPostMatch {
  post: BlogPost;
  score: number;
}

export function findRelatedPosts(
  recipe: ToneRecipe,
  limit = 3,
): RelatedPostMatch[] {
  const song = getSongBySlug(recipe.song_slug);
  const artist = song ? getArtistBySlug(song.artist_slug) : undefined;

  const artistName = artist ? norm(artist.name) : "";
  const songTitle = song ? norm(song.title) : "";
  const recipeTags = new Set((recipe.tags ?? []).map(norm));

  // Bigrams from the recipe's original gear (amp + effects), matched
  // against post titles — a Big Muff recipe links the Big Muff post.
  const gearNames = [
    recipe.original_gear?.amp ?? "",
    ...(recipe.original_gear?.effects ?? []),
  ];
  const bigrams = gearNames.flatMap(gearBigrams);

  const who = [artist?.name ?? "", song ? getBandName(song, artist) ?? "" : ""];
  const songs = song ? [song.title] : [];

  const matches: RelatedPostMatch[] = [];
  for (const post of getAllPosts()) {
    // Only guides about this player, band or song. Shared gear and tags
    // rank the matches below; they no longer qualify a post on their own.
    if (!isAbout(post, who, songs)) continue;
    const title = norm(post.title ?? "");
    if (!title) continue;
    // Defensive String() — some agent-edited posts carry non-string tags
    // (see the same guard in components/v3/findRelatedPosts.ts).
    const postTags = (Array.isArray(post.tags) ? post.tags : []).map((t) =>
      norm(String(t ?? "")),
    );
    const haystack = `${title} ${postTags.join(" ")}`;

    let score = 0;
    if (artistName && haystack.includes(artistName)) score += 6;

    // Short titles ("Creep") only count in the post title, not tag soup —
    // and the ≥6 guard keeps them out of accidental substring hits.
    if (songTitle.length >= 6 && title.includes(songTitle)) score += 5;

    if (bigrams.some((b) => title.includes(b))) score += 4;

    for (const t of postTags) {
      if (t && recipeTags.has(t)) score += 2;
    }

    // 5+ = an artist/song hit, a gear hit + any tag overlap, or ≥3 shared
    // tags. Two generic shared tags ("blues" + "overdrive") stay below.
    if (score >= 5) matches.push({ post, score });
  }

  matches.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return new Date(b.post.date).getTime() - new Date(a.post.date).getTime();
  });
  return matches.slice(0, limit);
}
