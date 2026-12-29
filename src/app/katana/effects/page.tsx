import LibraryShell from "@/components/library/LibraryShell";
import ModelFilter from "@/components/library/ModelFilter";
import { DataTable, PageHead, Related, Rows, Sources, anchor } from "@/components/library/parts";
import { KATANA_EFFECTS } from "@/lib/library/katana-effects";
import { libraryMetadata } from "@/lib/library/metadata";

const DESCRIPTION =
  "Boss Katana effects and the pedals they're modeled on, from the Tube Screamer to the Big Muff, with which ones are new in Katana Gen 3.";

export const metadata = libraryMetadata("Boss Katana effects and what they're based on", DESCRIPTION, "/katana/effects");

const GROUPS = [
  { id: "Booster", title: "Booster", note: "Boosts, overdrives, distortions, and fuzzes." },
  { id: "Mod and FX", title: "Mod and FX", note: "These two buttons share one list, so you can use any two at once." },
  { id: "Delay", title: "Delay", note: "Echoes. Set the time with the Tap button." },
  { id: "Reverb", title: "Reverb", note: "The sense of a space around your guitar." },
];

export default function KatanaEffectsPage() {
  return (
    <LibraryShell library="katana" trail={[{ label: "Effects", href: "/katana/effects" }]} description={DESCRIPTION} type="CollectionPage">
      <PageHead
        title="Katana effects and what they're based on"
        answer="**Many Katana effects are modeled on famous pedals, and Boss says which ones in the Tone Studio manual.** T-Scream is an Ibanez TS-808, Muff Fuzz is a Big Muff, and Centa OD, new in Gen 3, is a Klon Centaur."
      />
      <p className="fk-body fkp-measure fk-lib-foot">
        Your amp&apos;s buttons hold only three effects each. To load the others, connect it to Tone Studio, the free Boss app. This list covers MkII and Gen 3 amps on current software.
      </p>
      <ModelFilter target="katana-effects" placeholder="Search by pedal or effect" groups={GROUPS.map(({ id, title }) => ({ id, title }))} />
      <div id="katana-effects" className="fk-lib-models">
        {GROUPS.map((g) => {
          const rows = KATANA_EFFECTS.filter((e) => e.group === g.id);
          return (
            <section key={g.id} data-group={g.id} className="fkp-section" id={anchor(g.title)}>
              <div className="fk-lib-grouphead">
                <h2 className="fk-t2">{g.title}</h2>
                <p className="fk-body-sm fk-lib-note">{g.note}</p>
              </div>
              <DataTable
                caption={g.title}
                head={["Effect", "Based on, or what it does", "Katana"]}
                rowText={rows.map((e) => {
                  const text = `${e.name} ${e.basedOn ?? e.what}`.toLowerCase();
                  return `${text} ${text.replace(/-/g, "")}`;
                })}
                rows={rows.map((e) => [e.name, e.basedOn ?? e.what, e.gens.includes("mk2") ? "MkII and Gen 3" : "Gen 3 only"])}
              />
            </section>
          );
        })}
      </div>
      <section className="fkp-section">
        <h2 className="fk-t2">Use them</h2>
        <Rows
          items={[
            { href: "/katana/guide/effects-and-tone-studio", title: "Change the effects with Tone Studio", note: "Load, reorder, and save effects from your computer." },
            { href: "/katana/amps", title: "Katana amp types", note: "What sits behind the effects." },
          ]}
        />
      </section>
      <Related slugs={["boss-katana-hidden-settings", "tube-screamer-settings-guide", "big-muff-settings-guide"]} />
      <Sources ids={["bossGen3Bts", "bossMk2Bts"]} />
    </LibraryShell>
  );
}
