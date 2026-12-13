import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/set-packs" },
  title: "Set Packs: Genre Presets for Your Whole Setlist",
  description:
    "One Helix preset with 8 snapshots that covers your whole worship set, with a Setlist Mapper for every song.",
};

const packs = [
  {
    slug: "worship",
    name: "Worship",
    description: "AC30 + Klon + delays + shimmer. 8 snapshots from clean ambient to rock crunch.",
    status: "available" as const,
  },
];

export default function SetPacksPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 md:py-24 fkx-wrap">
      <h1 className="page-title page-title-md">Set packs</h1>
      <p className="mt-4 max-w-xl text-lg text-[var(--ink-muted)]">
        One preset with 8 snapshots that covers your entire gig. Each pack includes a Setlist Mapper
        showing which snapshot to use for every song.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {packs.map((pack) => (
          <div
            key={pack.slug}
            className={`rounded-2xl border p-6 transition-all ${
              pack.status === "available"
                ? "border-[var(--ink)]/15 bg-[var(--paper)] hover:border-[var(--ink)]/40"
                : "border-[var(--ink)]/15 bg-[var(--paper-2)]"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-lg font-bold text-[var(--ink)]">{pack.name}</h2>
            </div>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">{pack.description}</p>
            <Link
                href={`/set-packs/${pack.slug}`}
                className="mt-4 inline-block rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-[var(--paper)] transition-opacity hover:opacity-90"
              >
                View the set pack
              </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
