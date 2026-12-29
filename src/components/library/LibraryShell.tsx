import type { ReactNode } from "react";
import Link from "next/link";
import { SITE_URL } from "@/lib/constants";
import { LIBRARIES, LIBRARY_UPDATED, type LibraryId } from "@/lib/library";

export interface Crumb {
  label: string;
  href: string;
}

/**
 * The frame every library page shares: structured data, breadcrumbs, the
 * library's own menu, and the wrap. `trail` is the path below the hub, ending
 * with this page.
 */
export default function LibraryShell({
  library,
  trail = [],
  description,
  type = "Article",
  children,
}: {
  library: LibraryId;
  trail?: Crumb[];
  description: string;
  type?: "Article" | "CollectionPage";
  children: ReactNode;
}) {
  const lib = LIBRARIES[library];
  const crumbs: Crumb[] = [{ label: "Learn", href: "/blog" }, { label: lib.name, href: `/${library}` }, ...trail];
  const here = crumbs[crumbs.length - 1];
  const url = `${SITE_URL}${here.href}`;
  const org = { "@type": "Organization", name: "Fader & Knob", url: SITE_URL };

  const pageLd =
    type === "Article"
      ? { "@context": "https://schema.org", "@type": "Article", headline: here.label, description, url, mainEntityOfPage: url, dateModified: LIBRARY_UPDATED, author: org, publisher: org }
      : { "@context": "https://schema.org", "@type": "CollectionPage", name: here.label, description, url, dateModified: LIBRARY_UPDATED };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${SITE_URL}${c.href}` })),
  };

  const menu: Crumb[] = [
    { label: "Overview", href: `/${library}` },
    { label: "User guide", href: `/${library}/guide` },
    { label: lib.models.title, href: lib.models.path },
    ...(library === "katana" ? [{ label: "Effects", href: "/katana/effects" }] : []),
    { label: "Tips", href: `/${library}/tips` },
    { label: "Tutorials", href: `/${library}/tutorials` },
  ];
  const section = trail[0]?.href ?? `/${library}`;

  return (
    <div className="fk-wrap fkp-page fk-lib">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <nav aria-label="Breadcrumb" className="fk-crumbs fk-caption">
        {crumbs.map((c, i) =>
          i === crumbs.length - 1 ? (
            <span key={c.href} aria-current="page">{c.label}</span>
          ) : (
            <span key={c.href} className="fk-lib-crumb">
              <Link href={c.href}>{c.label}</Link>
              <span aria-hidden="true">/</span>
            </span>
          ),
        )}
      </nav>
      <nav aria-label={lib.name} className="fk-chips fk-lib-menu">
        {menu.map((m) => (
          <Link
            key={m.href}
            href={m.href}
            className={`fk-chip${m.href === section ? " is-on" : ""}`}
            aria-current={m.href === here.href ? "page" : undefined}
          >
            {m.label}
          </Link>
        ))}
      </nav>
      {children}
    </div>
  );
}
