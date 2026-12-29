import { GuideIndexView } from "@/components/library/views";
import { libraryMetadata } from "@/lib/library/metadata";

const DESCRIPTION =
  "A plain-English Boss Katana user guide: first setup, Master and Power Control, saving sounds, Tone Studio, footswitches, recording, and resets.";

export const metadata = libraryMetadata("Boss Katana user guide in plain English", DESCRIPTION, "/katana/guide");

export default function Page() {
  return (
    <GuideIndexView
      library="katana"
      description={DESCRIPTION}
      answer="**This is the Katana manual sorted by what you're trying to do.** Each page covers one job in short steps and links to the Boss source it came from. If you read only one, make it [Master and Power Control](/katana/guide/master-and-power-control)."
    />
  );
}
