import type { Metadata } from "next";
import { PublicPdfRoute } from "@/src/components/PublicPdfRoute";
import { getAcademySettings } from "@/src/lib/graphql";

export const metadata: Metadata = { title: "المباريات والبطولات", description: "تابع مباريات وبطولات أكاديمية دايموند.", alternates: { canonical: "/ar/matches", languages: { ar: "/ar/matches", en: "/matches" } } };

export default async function ArabicMatchesPage() {
  const settings = await getAcademySettings();
  return <PublicPdfRoute lang="ar" screen="matches" settings={settings} pathname="/ar/matches" />;
}
