import type { Metadata } from "next";
import { PublicPdfRoute } from "@/src/components/PublicPdfRoute";
import { getAcademySettings } from "@/src/lib/graphql";

export const metadata: Metadata = { title: "Player success stories", description: "Approved development stories from DIAMOND Football Academy.", alternates: { canonical: "/stories", languages: { en: "/stories", ar: "/ar/stories" } } };

export default async function StoriesPage() {
  const settings = await getAcademySettings();
  return <PublicPdfRoute lang="en" screen="stories" settings={settings} pathname="/stories" />;
}
