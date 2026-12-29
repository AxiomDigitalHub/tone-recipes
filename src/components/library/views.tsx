import Link from "next/link";
import Gear from "@/components/gear/Gear";
import ToneCard from "@/components/recipe/redesign/ToneCard";
import { LIBRARIES, SOURCES, type ClassicPage, type GuidePage, type LibraryId, type Tutorial } from "@/lib/library";
import { knobSummary, recipesUsing } from "@/lib/library/recipe-settings";
import Inline from "./Inline";
import LibraryShell from "./LibraryShell";
import { DataTable, PageHead, Paragraphs, Related, Rows, Section, Sources, anchor } from "./parts";

/* The pages /helix and /katana have in common. Route files pick the data. */

export function GuideIndexView({ library, description, answer }: { library: LibraryId; description: string; answer: string }) {
  const lib = LIBRARIES[library];
  const manual = library === "helix" ? SOURCES.l6Manuals : SOURCES.bossGen3Ref;
  return (
    <LibraryShell library={library} trail={[{ label: "User guide", href: `/${library}/guide` }]} description={description} type="CollectionPage">
      <PageHead title={`${lib.unit} user guide`} answer={answer} />
      <section className="fkp-section">
        <h2 className="fk-t2">What do you want to do?</h2>
        <Rows items={lib.guide.map((g) => ({ href: `/${library}/guide/${g.slug}`, title: g.title, note: g.summary }))} />
      </section>
      <p className="fk-body fkp-prose fk-lib-foot">
        <span>
          Need a detail that isn&apos;t here? The official manual has every menu and setting:{" "}
          <a href={manual.url} target="_blank" rel="noopener noreferrer">{manual.label}</a>.
        </span>
      </p>
    </LibraryShell>
  );
}

export function GuideView({ library, guide }: { library: LibraryId; guide: GuidePage }) {
  const lib = LIBRARIES[library];
  const base = `/${library}/guide`;
  const i = lib.guide.findIndex((g) => g.slug === guide.slug);
  const next = lib.guide[i + 1];
  return (
    <LibraryShell
      library={library}
      trail={[{ label: "User guide", href: base }, { label: guide.title, href: `${base}/${guide.slug}` }]}
      description={guide.description}
    >
      <PageHead title={guide.title} answer={guide.answer}>
        <p className="fk-body-sm fk-lib-covers"><Inline text={guide.covers} /></p>
      </PageHead>
      <nav aria-label="On this page" className="fk-lib-toc">
        <h2 className="fk-t3">On this page</h2>
        <ul>
          {guide.sections.map((s) => (
            <li key={s.title}>
              <a href={`#${anchor(s.title)}`}>{s.title}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="fk-lib-body">
        {guide.sections.map((s) => (
          <Section key={s.title} section={s} />
        ))}
      </div>
      {next && (
        <p className="fk-body fk-lib-next">
          Next in the guide: <Link href={`${base}/${next.slug}`} className="fk-link">{next.title}</Link>
        </p>
      )}
      <Related slugs={guide.related} />
      <Sources ids={guide.sources} />
    </LibraryShell>
  );
}

export function TipsView({ library, description, title, answer }: { library: LibraryId; description: string; title: string; answer: string }) {
  const lib = LIBRARIES[library];
  return (
    <LibraryShell library={library} trail={[{ label: "Tips", href: `/${library}/tips` }]} description={description}>
      <PageHead title={title} answer={answer} />
      <div className="fk-lib-body">
        {lib.tips.map((t) => (
          <section key={t.id} id={t.id} className="fkp-prose fk-lib-sec">
            <h2 className="fk-t2">{t.title}</h2>
            <Paragraphs items={t.body} />
            <p className="fk-body-sm fk-lib-cite">
              Source: <a href={SOURCES[t.source].url} target="_blank" rel="noopener noreferrer">{SOURCES[t.source].label}</a>
              {t.more && (
                <>
                  <br />
                  Go deeper: <Link href={t.more.href}>{t.more.label}</Link>
                </>
              )}
            </p>
          </section>
        ))}
      </div>
      <section className="fkp-section">
        <h2 className="fk-t2">Put them to work</h2>
        <Rows
          items={[
            { href: `/${library}/guide`, title: `${lib.unit} user guide`, note: "Step by step help for each job." },
            { href: `/${library}/tutorials`, title: `Best ${lib.unit} tutorials`, note: "Videos and articles worth your time." },
            { href: lib.platform, title: `${lib.unit} settings for songs`, note: "Pick a song, and copy the settings." },
          ]}
        />
      </section>
    </LibraryShell>
  );
}

function TutorialItem({ t }: { t: Tutorial }) {
  return (
    <li className="fk-lib-tut">
      <h3 className="fk-t3">
        <a href={t.url} target="_blank" rel="noopener noreferrer">{t.title}</a>
      </h3>
      <p className="fk-caption">{[t.by, t.kind === "video" ? "Video" : "Article", t.length, t.year].filter(Boolean).join(" · ")}</p>
      <p className="fk-body">{t.learn}</p>
      <p className="fk-body-sm fk-lib-note">Best for: {t.suits}</p>
    </li>
  );
}

export function TutorialsView({ library, description, title, answer }: { library: LibraryId; description: string; title: string; answer: string }) {
  const lib = LIBRARIES[library];
  return (
    <LibraryShell library={library} trail={[{ label: "Tutorials", href: `/${library}/tutorials` }]} description={description} type="CollectionPage">
      <PageHead title={title} answer={answer} />
      {lib.tutorials.map((g) => (
        <section key={g.title} className="fkp-section" id={anchor(g.title)}>
          <div className="fk-lib-grouphead">
            <h2 className="fk-t2">{g.title}</h2>
            <p className="fk-body fk-muted">{g.blurb}</p>
          </div>
          <ul className="fk-lib-tuts">
            {g.items.map((t) => (
              <TutorialItem key={t.url} t={t} />
            ))}
          </ul>
        </section>
      ))}
      <section className="fkp-section">
        <h2 className="fk-t2">Rather read?</h2>
        <Rows
          items={[
            { href: `/${library}/guide`, title: `${lib.unit} user guide`, note: "The same jobs, in short written steps." },
            { href: `/${library}/tips`, title: `${lib.unit} tips`, note: "Small changes that make a clear difference." },
          ]}
        />
      </section>
    </LibraryShell>
  );
}

const MAX_RECIPES = 8;

export function ClassicView({ library, page }: { library: LibraryId; page: ClassicPage }) {
  const lib = LIBRARIES[library];
  const helix = library === "helix";
  const knobs = knobSummary(library, page);
  // Worship songs first: that's who the library is mostly for.
  const isWorship = (r: { tags?: string[] }) => Number(r.tags?.includes("worship") ?? false);
  const recipes = recipesUsing(library, page.match).sort((a, b) => isWorship(b) - isWorship(a));
  const others = lib.classics.filter((c) => c.slug !== page.slug);
  const at = lib.classics.findIndex((c) => c.slug === page.slug);
  const nearby = [...others.slice(at), ...others.slice(0, at)].slice(0, 4);
  const short = page.name.split(" and ")[0];
  return (
    <LibraryShell
      library={library}
      trail={[{ label: lib.models.title, href: lib.models.path }, { label: page.name, href: `${lib.models.path}/${page.slug}` }]}
      description={page.description}
    >
      <div className="fkp-profile fk-lib-profile">
        <PageHead title={helix ? page.name : `Katana ${page.name}`} answer={page.answer}>
          <dl className="fk-lib-facts">
            <div>
              <dt>{helix ? "Based on" : "Boss describes it as"}</dt>
              <dd>{page.original}</dd>
            </div>
            {page.gear && (
              <div>
                <dt>The real thing</dt>
                <dd>
                  <Link href={`/gear/${page.gear}`} className="fk-link">Songs that use the original</Link>
                </dd>
              </div>
            )}
          </dl>
        </PageHead>
        <div className="fkp-profile-art fkp-gear-art">
          <Gear {...page.art} title={short} height={240} label="" />
        </div>
      </div>

      <div className="fk-lib-body">
        <section className="fkp-prose fk-lib-sec">
          <h2 className="fk-t2">{helix ? "What the original is" : "How Boss describes it"}</h2>
          <Paragraphs items={page.about} />
        </section>
        <section className="fkp-prose fk-lib-sec">
          <h2 className="fk-t2">A short history</h2>
          <dl className="fk-lib-history">
            {page.history.map((h) => (
              <div key={h.when}>
                <dt>{h.when}</dt>
                <dd>
                  <Inline text={h.what} />
                </dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="fkp-prose fk-lib-sec">
          <h2 className="fk-t2">What it does well</h2>
          <Paragraphs items={page.does} />
        </section>
        <section className="fkp-prose fk-lib-sec">
          <h2 className="fk-t2">Where to start the knobs</h2>
          <Paragraphs items={page.start} />
          {knobs.length > 0 && (
            <>
              <DataTable
                caption={`${page.name} settings in our recipes`}
                head={["Knob", "Start here", "Usual range"]}
                rows={knobs.map((k) => [k.label, k.typical, k.range])}
              />
              <p className="fk-body-sm fk-lib-note">
                Taken from our song recipes. {knobs.some((k) => /ms|%/.test(k.typical)) ? "" : "Knobs run from 0 to 10."}
                {library === "katana" && knobs.some((k) => k.label === "Presence") ? " On a Katana-50, skip Presence, because the panel doesn't have that knob." : ""}
              </p>
            </>
          )}
        </section>
      </div>

      {recipes.length > 0 && (
        <section className="fkp-section">
          <div className="fkp-sectionhead">
            <h2 className="fk-t2">Songs that use it</h2>
            <Link href={lib.platform} className="fk-link fk-body-sm">All {lib.unit} settings</Link>
          </div>
          <div className="fk-card-grid">
            {recipes.slice(0, MAX_RECIPES).map((r) => (
              <ToneCard key={r.slug} recipe={r} />
            ))}
          </div>
        </section>
      )}

      <section className="fkp-section">
        <h2 className="fk-t2">{helix ? "More Helix models" : "Other Katana amp types"}</h2>
        <Rows items={nearby.map((c) => ({ href: `${lib.models.path}/${c.slug}`, title: c.name, note: c.original }))} />
        <p className="fk-body">
          <Link href={lib.models.path} className="fk-link">{helix ? "See every Helix model and what it's based on" : "Compare all the Katana amp types"}</Link>
        </p>
      </section>
      <Related slugs={page.related} />
      <Sources ids={page.sources} />
    </LibraryShell>
  );
}
