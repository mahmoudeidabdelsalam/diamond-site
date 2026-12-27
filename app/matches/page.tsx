import type { Metadata } from "next";
import { PublicPdfRoute } from "@/src/components/PublicPdfRoute";
import { getAcademySettings } from "@/src/lib/graphql";

export const metadata: Metadata = { title: "Matches & tournaments", description: "Follow DIAMOND fixtures and tournament updates.", alternates: { canonical: "/matches", languages: { en: "/matches", ar: "/ar/matches" } } };

export default async function MatchesPage() {
  const settings = await getAcademySettings();
  return <PublicPdfRoute lang="en" screen="matches" settings={settings} pathname="/matches" />;
}
