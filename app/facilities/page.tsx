import type { Metadata } from "next";
import { PublicPdfRoute } from "@/src/components/PublicPdfRoute";
import { getAcademySettings } from "@/src/lib/graphql";

export const metadata: Metadata = { title: "Facilities", description: "Discover the DIAMOND training environment.", alternates: { canonical: "/facilities", languages: { en: "/facilities", ar: "/ar/facilities" } } };

export default async function FacilitiesPage() {
  const settings = await getAcademySettings();
  return <PublicPdfRoute lang="en" screen="facilities" settings={settings} pathname="/facilities" />;
}
