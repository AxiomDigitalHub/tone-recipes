import { TipsView } from "@/components/library/views";
import { libraryMetadata } from "@/lib/library/metadata";

const DESCRIPTION =
  "Boss Katana tips backed by Boss's own guides: use Master with Power Control, find the hidden second bank, tame noise, and run a silent stage.";

export const metadata = libraryMetadata("Boss Katana tips, starting with the Master knob", DESCRIPTION, "/katana/tips");

export default function Page() {
  return (
    <TipsView
      library="katana"
      description={DESCRIPTION}
      title="Katana tips and best practices"
      answer="**If you try one thing on your Katana, turn Master up and Power Control down.** You get the fuller feel of an amp working hard at a volume you can live with. The rest of these tips are just as quick to try."
    />
  );
}
