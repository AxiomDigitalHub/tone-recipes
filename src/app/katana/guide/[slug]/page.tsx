import { notFound } from "next/navigation";
import { GuideView } from "@/components/library/views";
import { LIBRARIES, getGuide } from "@/lib/library";
import { libraryMetadata } from "@/lib/library/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LIBRARIES.katana.guide.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide("katana", slug);
  return guide ? libraryMetadata(guide.seoTitle, guide.description, `/katana/guide/${slug}`) : {};
}

export default async function Page({ params }: Props) {
  const guide = getGuide("katana", (await params).slug);
  if (!guide) notFound();
  return <GuideView library="katana" guide={guide} />;
}
