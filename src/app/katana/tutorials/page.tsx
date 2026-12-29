import { TutorialsView } from "@/components/library/views";
import { libraryMetadata } from "@/lib/library/metadata";

const DESCRIPTION =
  "The best Boss Katana tutorials, sorted by what you want to learn: setup, Master and Volume, Tone Studio, amp types, pedals, and recording.";

export const metadata = libraryMetadata("Best Boss Katana tutorials: videos and articles", DESCRIPTION, "/katana/tutorials");

export default function Page() {
  return (
    <TutorialsView
      library="katana"
      description={DESCRIPTION}
      title="The best Katana tutorials"
      answer="**Read Boss's own setup article first, then watch The Studio Rats compare Volume and Master.** Those two will do more for your sound than an hour of scrolling. The rest are sorted by what you want to learn."
    />
  );
}
