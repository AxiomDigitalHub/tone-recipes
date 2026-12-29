import type { ReactNode } from "react";
import Link from "next/link";
import PostsRail from "@/app/_pages/PostsRail";
import { getAllPosts, type BlogPost } from "@/lib/blog";
import { SOURCES, type LibrarySection } from "@/lib/library";
import type { SourceId } from "@/lib/library/sources";
import Inline from "./Inline";

export function PageHead({ title, answer, children }: { title: string; answer: string; children?: ReactNode }) {
  return (
    <header className="fk-lib-head">
      <h1 className="fk-display">{title}</h1>
      <p className="fk-lead fkp-measure-lg fk-lib-answer">
        <Inline text={answer} />
      </p>
      {children}
    </header>
  );
}

export function DataTable({
  head,
  rows,
  caption,
  rowText,
}: {
  head: string[];
  rows: ReactNode[][];
  caption: string;
  /** Search text for each row, when a ModelFilter works on this table. */
  rowText?: string[];
}) {
  return (
    <div className="fk-tablewrap fk-lib-table" tabIndex={0} role="region" aria-label={caption}>
      <table className="fk-table">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} data-row={rowText?.[i]}>
              {r.map((c, j) => (
                <td key={j} data-label={head[j]}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Paragraphs({ items }: { items: string[] }) {
  return items.map((p) => (
    <p key={p}>
      <Inline text={p} />
    </p>
  ));
}

export const anchor = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function Section({ section }: { section: LibrarySection }) {
  return (
    <section className="fkp-prose fk-lib-sec" id={anchor(section.title)}>
      <h2 className="fk-t2">{section.title}</h2>
      {section.body && <Paragraphs items={section.body} />}
      {section.steps && (
        <ol className="fk-lib-steps">
          {section.steps.map((s) => (
            <li key={s}>
              <Inline text={s} />
            </li>
          ))}
        </ol>
      )}
      {section.bullets && (
        <ul className="fkp-list">
          {section.bullets.map((s) => (
            <li key={s}>
              <Inline text={s} />
            </li>
          ))}
        </ul>
      )}
      {section.table && <DataTable head={section.table.head} rows={section.table.rows} caption={section.title} />}
      {section.after && <Paragraphs items={section.after} />}
    </section>
  );
}

export function Sources({ ids }: { ids: SourceId[] }) {
  return (
    <section className="fk-lib-sources" aria-labelledby="sources">
      <h2 id="sources" className="fk-t3">Sources</h2>
      <ul>
        {ids.map((id) => (
          <li key={id}>
            <a href={SOURCES[id].url} target="_blank" rel="noopener noreferrer">{SOURCES[id].label}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function postsBySlug(slugs: string[]): BlogPost[] {
  const all = new Map(getAllPosts().map((p) => [p.slug, p]));
  return slugs.flatMap((s) => all.get(s) ?? []);
}

export const Related = ({ slugs, title = "Read next" }: { slugs: string[]; title?: string }) => (
  <PostsRail title={title} posts={postsBySlug(slugs)} />
);

export interface Row {
  href: string;
  title: string;
  note: string;
}

/** A linked list: title on the first line, one line of help under it. */
export function Rows({ items }: { items: Row[] }) {
  return (
    <ul className="fk-guiderows fk-lib-rows">
      {items.map((r) => (
        <li key={r.href}>
          <Link href={r.href}>
            <span className="fk-guiderow-title">{r.title}</span>
            <span className="fk-body-sm fk-lib-note">{r.note}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** The same links as compact tiles, for short names. */
export function Tiles({ items }: { items: Row[] }) {
  return (
    <div className="fkp-tiles">
      {items.map((r) => (
        <Link key={r.href} href={r.href} className="fk-tile">
          <h3 className="fk-t3">{r.title}</h3>
          <p className="fk-body-sm fk-lib-note">{r.note}</p>
        </Link>
      ))}
    </div>
  );
}
