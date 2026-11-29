import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getRecipeBySlug, getSongBySlug, getArtistBySlug } from "@/lib/data";
import RecipeVerification from "@/components/recipe/RecipeVerification";

/**
 * Admin: the QA notes for one recipe. These used to sit on the public
 * recipe page as "What we checked"; they are for the team, so they live
 * here now. Rendered on request, so the build doesn't grow by a page per
 * recipe.
 */

export const metadata: Metadata = {
  title: "Recipe checks",
  robots: { index: false, follow: false },
};

export default async function AdminRecipeChecks({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);
  if (!recipe) notFound();
  const song = getSongBySlug(recipe.song_slug);
  const artist = song ? getArtistBySlug(song.artist_slug) : undefined;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <nav aria-label="Breadcrumb" className="fk-crumbs fk-caption mb-6">
        <Link href="/dashboard/admin">Admin</Link>
        <span aria-hidden="true">/</span>
        <Link href="/dashboard/admin/recipes">Recipes</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Checks</span>
      </nav>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="page-title page-title-sm">{song?.title ?? recipe.title}</h1>
          {artist && <p className="mt-1 text-sm text-[var(--ink-muted)]">{artist.name}</p>}
        </div>
        <Link href={`/recipe/${recipe.slug}`} className="fk-btn fk-btn-sm">
          View recipe page
        </Link>
      </div>
      <div className="fk-recipe-legacy">
        <RecipeVerification recipe={recipe} />
      </div>
    </div>
  );
}
