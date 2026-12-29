import type { ReactNode } from "react";
import Link from "next/link";
import Thumb, { type ThumbProps } from "@/components/gear/Thumb";
import ToneCard from "@/components/recipe/redesign/ToneCard";
import { toneRecipes } from "@/lib/data";
import { LIBRARIES, type LibraryId } from "@/lib/library";
import { recipeBlocks } from "@/lib/library/recipe-settings";
import Inline from "./Inline";
import LibraryShell from "./LibraryShell";
import { PageHead, Related, Rows, Tiles, type Row } from "./parts";

export interface HubContent {
  title: string;
  description: string;
  answer: string;
  art: Pick<ThumbProps, "pattern" | "frame" | "gear" | "color">;
  /** The one thing to know first. */
  lead: { title: string; body: string[]; label: string; href: string };
  start: Row[];
  models: { title: string; intro: ReactNode; rows: Row[]; label: string; href: string };
  songs: { title: string; body: string; slugs: string[] };
  posts: string[];
}

const PICKS = 5;

/** The front page of a library. It introduces each part and sends people on. */
export default function HubView({ library, hub }: { library: LibraryId; hub: HubContent }) {
  const lib = LIBRARIES[library];
  const songs = hub.songs.slugs.flatMap((s) => toneRecipes.find((r) => r.slug === s && recipeBlocks(library, r).length > 0) ?? []);
  const tutorials = lib.tutorials.map((g) => g.items[0]).slice(0, 4);
  return (
    <LibraryShell library={library} description={hub.description} type="CollectionPage">
      <div className="fk-guide-head">
        <PageHead title={hub.title} answer={hub.answer} />
        <Thumb {...hub.art} ratio="4 / 3" />
      </div>

      <section className="fk-tile fk-lib-lead fkp-prose">
        <h2 className="fk-t2">{hub.lead.title}</h2>
        {hub.lead.body.map((p) => (
          <p key={p}>
            <Inline text={p} />
          </p>
        ))}
        <p>
          <Link href={hub.lead.href}>{hub.lead.label}</Link>
        </p>
      </section>

      <div className="fk-pillar-sections fk-lib-hubgrid">
        <section className="fk-pillar-sec">
          <h2 className="fk-t2">Start here</h2>
          <Rows items={hub.start} />
        </section>
        <section className="fk-pillar-sec">
          <h2 className="fk-t2">The user guide</h2>
          <ul className="fkp-list fk-lib-links">
            {lib.guide.map((g) => (
              <li key={g.slug}>
                <Link href={`/${library}/guide/${g.slug}`}>{g.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="fkp-section">
        <div className="fkp-sectionhead">
          <h2 className="fk-t2">{hub.models.title}</h2>
          <Link href={hub.models.href} className="fk-link fk-body-sm">{hub.models.label}</Link>
        </div>
        <p className="fk-body fkp-measure fk-lib-intro">{hub.models.intro}</p>
        <Tiles items={hub.models.rows} />
      </section>

      <div className="fk-pillar-sections fk-lib-hubgrid">
        <section className="fk-pillar-sec">
          <h2 className="fk-t2">Tips that change your sound</h2>
          <ul className="fkp-list fk-lib-links">
            {lib.tips.slice(0, PICKS).map((t) => (
              <li key={t.id}>
                <Link href={`/${library}/tips#${t.id}`}>{t.title}</Link>
              </li>
            ))}
          </ul>
          <p className="fk-body">
            <Link href={`/${library}/tips`} className="fk-link">All {lib.unit} tips</Link>
          </p>
        </section>
        <section className="fk-pillar-sec">
          <h2 className="fk-t2">Best tutorials</h2>
          <ul className="fkp-list fk-lib-links">
            {tutorials.map((t) => (
              <li key={t.url}>
                <a href={t.url} target="_blank" rel="noopener noreferrer">{t.title}</a>, by {t.by}
              </li>
            ))}
          </ul>
          <p className="fk-body">
            <Link href={`/${library}/tutorials`} className="fk-link">All {lib.unit} tutorials</Link>
          </p>
        </section>
      </div>

      <section className="fkp-section">
        <div className="fkp-sectionhead">
          <h2 className="fk-t2">{hub.songs.title}</h2>
          <Link href={lib.platform} className="fk-link fk-body-sm">All {lib.unit} settings</Link>
        </div>
        <p className="fk-body fkp-measure fk-lib-intro">{hub.songs.body}</p>
        <div className="fk-card-grid">
          {songs.map((r) => (
            <ToneCard key={r.slug} recipe={r} />
          ))}
        </div>
      </section>

      <Related slugs={hub.posts} title="Go deeper" />
    </LibraryShell>
  );
}
