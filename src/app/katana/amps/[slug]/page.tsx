import { notFound } from "next/navigation";
import { ClassicView } from "@/components/library/views";
import { LIBRARIES, getClassic } from "@/lib/library";
import { libraryMetadata } from "@/lib/library/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LIBRARIES.katana.classics.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = getClassic("katana", slug);
  return page ? libraryMetadata(page.seoTitle, page.description, `/katana/amps/${slug}`) : {};
}

export default async function Page({ params }: Props) {
  const page = getClassic("katana", (await params).slug);
  if (!page) notFound();
  return <ClassicView library="katana" page={page} />;
}
