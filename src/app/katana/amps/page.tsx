import Link from "next/link";
import LibraryShell from "@/components/library/LibraryShell";
import { DataTable, PageHead, Related, Rows, Sources } from "@/components/library/parts";
import { LIBRARIES } from "@/lib/library";
import { libraryMetadata } from "@/lib/library/metadata";

const DESCRIPTION =
  "Boss Katana amp types compared: Acoustic, Clean, Pushed, Crunch, Lead, and Brown. What each one is for, and which generations have it.";

export const metadata = libraryMetadata("Boss Katana amp types explained: which one to use", DESCRIPTION, "/katana/amps");

const GENERATIONS = [
  ["Original", "2016", "Acoustic, Clean, Crunch, Lead, Brown", "No", "3"],
  ["MkII", "2019", "Acoustic, Clean, Crunch, Lead, Brown", "Yes", "5"],
  ["Gen 3", "2024", "Acoustic, Clean, Pushed, Crunch, Lead, Brown", "Yes", "5"],
];

export default function KatanaAmpsPage() {
  const amps = LIBRARIES.katana.classics;
  const order = ["acoustic", "clean", "pushed", "crunch", "lead", "brown"];
  const byDial = order.flatMap((s) => amps.find((a) => a.slug === s) ?? []);
  return (
    <LibraryShell library="katana" trail={[{ label: "Amp types", href: "/katana/amps" }]} description={DESCRIPTION} type="CollectionPage">
      <PageHead
        title="Katana amp types, and which one to use"
        answer="**Use Clean for pedals, Crunch for rhythm, Lead for solos, and Brown for hard rock and metal.** Gen 3 adds Pushed, which sits between Clean and Crunch, and every Katana has Acoustic for plugging in an acoustic guitar."
      />
      <section className="fkp-section">
        <h2 className="fk-t2">In order of gain</h2>
        <Rows items={byDial.map((a) => ({ href: `/katana/amps/${a.slug}`, title: a.name, note: a.original }))} />
      </section>
      <div className="fk-lib-body">
        <section className="fkp-prose fk-lib-sec">
          <h2 className="fk-t2">What real amps are they based on?</h2>
          <p>
            Boss doesn&apos;t give a list. Its manual says every Katana amp type is an original design. Its articles come closest with <Link href="/katana/amps/brown">Brown</Link>, which was inspired by Eddie Van Halen&apos;s modded tube amp, and <Link href="/katana/amps/clean">Clean</Link>, which they compare to the Roland Jazz Chorus.
          </p>
          <p>
            The effects are different. Boss says which pedals many of them are modeled on, and we list them on the <Link href="/katana/effects">effects page</Link>.
          </p>
        </section>
        <section className="fkp-prose fk-lib-sec">
          <h2 className="fk-t2">Which Katana do you have?</h2>
          <p>Look at the amp type knob. If it says Pushed, you have a Gen 3. If it doesn&apos;t, look for a Variation button, which arrived with the MkII.</p>
          <DataTable caption="Katana generations" head={["Generation", "Year", "Amp types", "Variations", "Effects at once"]} rows={GENERATIONS} />
          <p>A variation is a second version of the same amp type. Press the button next to the knob to switch, and trust your ears on which suits your guitar.</p>
        </section>
      </div>
      <Related slugs={["boss-katana-settings-guide-every-genre", "best-katana-settings-tube-amp", "worship-guitar-tone-boss-katana"]} />
      <Sources ids={["bossGen3Ref", "bossMk2", "bossMk1", "bossAdvanced", "bossStory"]} />
    </LibraryShell>
  );
}
