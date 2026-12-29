import Link from "next/link";
import LibraryShell from "@/components/library/LibraryShell";
import ModelFilter from "@/components/library/ModelFilter";
import { DataTable, PageHead, Related, Sources, Tiles, anchor } from "@/components/library/parts";
import { LIBRARIES } from "@/lib/library";
import { HELIX_GROUPS, helixModelsIn, type HelixModel } from "@/lib/library/helix-models";
import { libraryMetadata } from "@/lib/library/metadata";

const DESCRIPTION =
  "Every Line 6 Helix amp, cab, and effect model with the real gear it's based on. Search by Helix name or by brand, from Marshall to Strymon.";

export const metadata = libraryMetadata("Helix model list: what every model is based on", DESCRIPTION, "/helix/models");

/** What the search box looks through. Hyphens go, so "ac30" finds "AC-30". */
const searchText = (m: HelixModel) => {
  const text = `${m.name} ${m.basedOn} ${m.type}`.toLowerCase();
  return `${text} ${text.replace(/-/g, "")}`;
};

export default function HelixModelsPage() {
  const groups = HELIX_GROUPS.map((g) => ({ ...g, rows: helixModelsIn(g.id) })).filter((g) => g.rows.length > 0);
  return (
    <LibraryShell library="helix" trail={[{ label: "Models", href: "/helix/models" }]} description={DESCRIPTION} type="CollectionPage">
      <PageHead
        title="Helix models and what they're based on"
        answer="**Line 6 gives its Helix models made-up names, but it does publish what each one is based on.** Type a brand you know, such as Marshall or Klon, or the Helix name you're curious about. This list follows Line 6's own for Helix 3.80."
      />
      <section className="fkp-section">
        <h2 className="fk-t2">The classics, in depth</h2>
        <p className="fk-body fkp-measure">These have their own pages, with the story of the original and a place to start the knobs.</p>
        <Tiles items={LIBRARIES.helix.classics.map((c) => ({ href: `/helix/models/${c.slug}`, title: c.name, note: c.original }))} />
      </section>
      <section className="fkp-section" aria-labelledby="all-models">
        <h2 id="all-models" className="fk-t2">The full list</h2>
        <ModelFilter
          target="helix-models"
          placeholder="Search by brand or model"
          groups={groups.map((g) => ({ id: g.id, title: g.title }))}
        />
      </section>
      <div id="helix-models" className="fk-lib-models">
        {groups.map((g) => (
          <section key={g.id} data-group={g.id} className="fkp-section" id={anchor(g.title)}>
            <div className="fk-lib-grouphead">
              <h3 className="fk-t3">{g.title}</h3>
              <p className="fk-body-sm fk-lib-note">{g.note}</p>
            </div>
            <DataTable
              caption={g.title}
              head={["Helix model", "Based on", "Type"]}
              rowText={g.rows.map(searchText)}
              rows={g.rows.map((m) => [
                m.slug ? <Link key="n" href={`/helix/models/${m.slug}`}>{m.name}</Link> : m.name,
                m.basedOn,
                m.type,
              ])}
            />
          </section>
        ))}
      </div>
      <Related slugs={["helix-amp-model-cheat-sheet", "helix-cab-models-decoded", "10-helix-amp-models-underrated"]} />
      <Sources ids={["l6Models", "l6Manuals"]} />
    </LibraryShell>
  );
}
