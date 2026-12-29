import { TipsView } from "@/components/library/views";
import { libraryMetadata } from "@/lib/library/metadata";

const DESCRIPTION =
  "Practical Line 6 Helix tips on Master, mic position, output levels, stereo effects, snapshots, and global EQ, each with the source behind it.";

export const metadata = libraryMetadata("Helix tips that fix common tone problems", DESCRIPTION, "/helix/tips");

export default function Page() {
  return (
    <TipsView
      library="helix"
      description={DESCRIPTION}
      title="Helix tips and best practices"
      answer="**Most Helix tone problems come from three places: the output level, the cab, and the Master setting.** Check those before you rebuild a preset. Every tip here names the source behind it, so you can read further."
    />
  );
}
