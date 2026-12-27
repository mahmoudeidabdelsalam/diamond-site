import type { Metadata } from "next";
import { PublicPdfRoute } from "@/src/components/PublicPdfRoute";
import { getAcademySettings } from "@/src/lib/graphql";

export const metadata: Metadata = { title: "المنشآت", description: "اكتشف بيئة تدريب أكاديمية دايموند.", alternates: { canonical: "/ar/facilities", languages: { ar: "/ar/facilities", en: "/facilities" } } };

export default async function ArabicFacilitiesPage() {
  const settings = await getAcademySettings();
  return <PublicPdfRoute lang="ar" screen="facilities" settings={settings} pathname="/ar/facilities" />;
}
