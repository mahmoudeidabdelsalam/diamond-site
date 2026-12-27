import type { Metadata } from "next";
import { PublicPdfRoute } from "@/src/components/PublicPdfRoute";
import { getAcademySettings } from "@/src/lib/graphql";

export const metadata: Metadata = { title: "Age Groups", description: "Find the right development pathway by age group.", alternates: { canonical: "/age-groups", languages: { en: "/age-groups", ar: "/ar/age-groups" } } };

export default async function AgeGroupsPage() {
  const settings = await getAcademySettings();
  return <PublicPdfRoute lang="en" screen="age-groups" settings={settings} pathname="/age-groups" />;
}
