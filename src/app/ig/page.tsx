import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";
import { buildIgLinks, fetchZernioPosts, SAVED_POSTS, todayInPostTimezone, type IgLink } from "@/lib/social/ig-links";
import IgSignup from "./IgSignup";

/**
 * /ig: the link-in-profile page for Instagram (docs/social-strategy/council/03).
 * Lists each recent and upcoming post with a UTM-tagged link, plus the newsletter
 * signup that records utm_source/utm_content. Posts come from the committed
 * src/data/ig-posts.json, topped up hourly from Zernio when the server has
 * ZERNIO_API_KEY (src/lib/social/ig-links.ts). The hub links only show if both
 * are empty.
 */
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "From Instagram",
  description: "The full settings behind every Fader & Knob post: Helix and HX Stomp settings, worship sounds, amp guides.",
  alternates: { canonical: "/ig" },
  robots: { index: false, follow: true },
};

interface Tile {
  href: string;
  title: string;
  kicker: string;
}

const FALLBACK: Tile[] = [
  { href: "/platforms/helix", title: "Helix settings for every sound", kicker: "Helix" },
  { href: "/guides/amp-settings-and-tone", title: "Amp settings guides", kicker: "Guides" },
  { href: "/blog", title: "Latest fixes and walkthroughs", kicker: "Blog" },
];

function utm(path: string, content: string): string {
  const u = new URL(path, SITE_URL);
  u.searchParams.set("utm_source", "instagram");
  u.searchParams.set("utm_medium", "social");
  u.searchParams.set("utm_campaign", "bio");
  u.searchParams.set("utm_content", content);
  return `${u.pathname}${u.search}`;
}

const toTile = (l: IgLink): Tile => ({ href: utm(l.path, l.slotId), title: l.title, kicker: l.kicker });

function TileList({ tiles }: { tiles: Tile[] }) {
  return (
    <ul className="fkp-iglist">
      {tiles.map((t) => (
        <li key={t.href}>
          <Link href={t.href} className="fk-tile fkp-iglink">
            <span className="fkp-iglink-text">
              <span className="fk-caption">{t.kicker}</span>
              <span className="fk-t3">{t.title}</span>
            </span>
            <ChevronRight size={20} strokeWidth={1.75} aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default async function IgPage() {
  const today = todayInPostTimezone();
  const { live, upcoming } = buildIgLinks(SAVED_POSTS, await fetchZernioPosts(today), today);
  const tiles = live.length || upcoming.length ? live.map(toTile) : FALLBACK.map((t) => ({ ...t, href: utm(t.href, "bio-hub") }));
  return (
    <div className="fk-wrap fkp-page">
      <div className="fkp-textcol">
        <header className="fkp-head">
          <h1 className="fk-display">The full settings behind every post</h1>
          <p className="fk-lead">
            Tap a post for every block and knob, plus versions for other rigs.
          </p>
        </header>
        <TileList tiles={tiles} />
        {upcoming.length > 0 && (
          <section className="fkp-igsection">
            <h2 className="fk-t2">Coming up</h2>
            <TileList tiles={upcoming.map(toTile)} />
          </section>
        )}
        <IgSignup />
      </div>
    </div>
  );
}
