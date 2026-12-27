import type { Metadata } from "next";
import { PublicPdfRoute } from "@/src/components/PublicPdfRoute";
import { getAcademySettings } from "@/src/lib/graphql";

export const metadata: Metadata = { title: "FAQ", description: "Answers to common questions about DIAMOND Football Academy.", alternates: { canonical: "/faq", languages: { en: "/faq", ar: "/ar/faq" } } };

export default async function FaqPage() {
  const settings = await getAcademySettings();
  return <PublicPdfRoute lang="en" screen="faq" settings={settings} pathname="/faq" />;
}
