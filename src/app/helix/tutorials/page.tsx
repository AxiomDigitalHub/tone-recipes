import { TutorialsView } from "@/components/library/views";
import { libraryMetadata } from "@/lib/library/metadata";

const DESCRIPTION =
  "The best Line 6 Helix and HX Stomp tutorials, sorted by what you want to learn, with who made each one, how long it is, and who it suits.";

export const metadata = libraryMetadata("Best Line 6 Helix tutorials: videos worth your time", DESCRIPTION, "/helix/tutorials");

export default function Page() {
  return (
    <TutorialsView
      library="helix"
      description={DESCRIPTION}
      title="The best Helix tutorials"
      answer="**Start with the short Line 6 videos to learn the controls, then watch Jason Sadites to learn how to build a tone.** We sorted the rest by job, with the length and the player each one suits, so you can pick one for tonight."
    />
  );
}
