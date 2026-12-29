import { GuideIndexView } from "@/components/library/views";
import { libraryMetadata } from "@/lib/library/metadata";

const DESCRIPTION =
  "A plain-English Line 6 Helix user guide: first setup, saving, snapshots, footswitches, the 4-cable method, cabs and IRs, updates, and resets.";

export const metadata = libraryMetadata("Helix user guide in plain English, by task", DESCRIPTION, "/helix/guide");

export default function Page() {
  return (
    <GuideIndexView
      library="helix"
      description={DESCRIPTION}
      answer="**This is the Helix manual sorted by what you're trying to do.** Each page covers one job in short steps, uses plain words, and links to the Line 6 source it came from. New to the unit? Read the first three in order."
    />
  );
}
