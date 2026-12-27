import type { Metadata } from "next";
import { PublicPdfRoute } from "@/src/components/PublicPdfRoute";
import { getAcademySettings } from "@/src/lib/graphql";

export const metadata: Metadata = { title: "الأسئلة الشائعة", description: "إجابات لأكثر الأسئلة شيوعاً حول أكاديمية دايموند لكرة القدم.", alternates: { canonical: "/ar/faq", languages: { ar: "/ar/faq", en: "/faq" } } };

export default async function ArabicFaqPage() {
  const settings = await getAcademySettings();
  return <PublicPdfRoute lang="ar" screen="faq" settings={settings} pathname="/ar/faq" />;
}
