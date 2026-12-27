import type { Metadata } from "next";
import { PublicPdfRoute } from "@/src/components/PublicPdfRoute";
import { getAcademySettings } from "@/src/lib/graphql";

export const metadata: Metadata = { title: "قصص النجاح", description: "قصص تطوير معتمدة من أكاديمية دايموند لكرة القدم.", alternates: { canonical: "/ar/stories", languages: { ar: "/ar/stories", en: "/stories" } } };

export default async function ArabicStoriesPage() {
  const settings = await getAcademySettings();
  return <PublicPdfRoute lang="ar" screen="stories" settings={settings} pathname="/ar/stories" />;
}
