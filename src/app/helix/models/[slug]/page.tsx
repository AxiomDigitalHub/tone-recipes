import { notFound } from "next/navigation";
import { ClassicView } from "@/components/library/views";
import { LIBRARIES, getClassic } from "@/lib/library";
import { libraryMetadata } from "@/lib/library/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LIBRARIES.helix.classics.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = getClassic("helix", slug);
  return page ? libraryMetadata(page.seoTitle, page.description, `/helix/models/${slug}`) : {};
}

export default async function Page({ params }: Props) {
  const page = getClassic("helix", (await params).slug);
  if (!page) notFound();
  return <ClassicView library="helix" page={page} />;
}
