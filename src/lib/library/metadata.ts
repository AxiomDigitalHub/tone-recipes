import type { Metadata } from "next";
import { fitTitle } from "@/lib/seo-title";

export function libraryMetadata(title: string, description: string, path: string): Metadata {
  return {
    title: fitTitle([title]),
    description,
    alternates: { canonical: path },
    openGraph: { title, description, type: "article", url: path },
  };
}
