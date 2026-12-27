import type { Metadata } from "next";
import { PublicPdfRoute } from "@/src/components/PublicPdfRoute";
import { getAcademySettings } from "@/src/lib/graphql";

export const metadata: Metadata = { title: "الفئات العمرية", description: "اعثر على المسار المناسب للاعب حسب الفئة العمرية.", alternates: { canonical: "/ar/age-groups", languages: { ar: "/ar/age-groups", en: "/age-groups" } } };

export default async function ArabicAgeGroupsPage() {
  const settings = await getAcademySettings();
  return <PublicPdfRoute lang="ar" screen="age-groups" settings={settings} pathname="/ar/age-groups" />;
}
