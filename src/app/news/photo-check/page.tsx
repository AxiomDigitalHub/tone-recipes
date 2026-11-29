import type { Metadata } from "next";
import data from "@/data/news-photos.json";
import PhotoCheckGrid from "./PhotoCheckGrid";

// Temporary QA page: loads every news photo and lists any that fail.
export const metadata: Metadata = { title: "Photo check", robots: { index: false, follow: false } };

export default function PhotoCheckPage() {
  const rows = Object.entries(data as Record<string, { src: string; credit: string }>).map(([slug, p]) => ({ slug, ...p }));
  return <PhotoCheckGrid rows={rows} />;
}
