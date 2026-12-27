import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AcademySectionView } from "../ar/[section]/page";
import { getPage } from "@/src/lib/graphql";
import { plainText } from "@/src/lib/content";
import { isPublicSection } from "@/src/lib/routes";

const slugMap: Record<string, string> = {
  about: "about-academy",
  programs: "programs",
  coaches: "coaches",
  gallery: "gallery",
  news: "news",
  contact: "contact",
  "player-registration": "player-registration",
};

export function generateStaticParams() {
  return ["about", "programs", "coaches", "gallery", "news", "contact", "player-registration"].map((section) => ({ section }));
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params;
  if (!isPublicSection(section)) return {};
  const page = await getPage(slugMap[section]);
  if (!page) return {};
  const template = page.template;
  let title = "";
  let description = "";
  if (section === "about") { title = template?.aboutPageContent?.pageTitleEn || ""; description = template?.aboutPageContent?.introductionEn || ""; }
  else if (section === "programs") { title = template?.programsPageContent?.pageTitleEn || ""; description = template?.programsPageContent?.introductionEn || ""; }
  else if (section === "coaches") { title = template?.coachesPageContent?.pageTitleEn || ""; description = template?.coachesPageContent?.introductionEn || ""; }
  else if (section === "gallery") { title = template?.galleryPageContent?.pageTitleEn || ""; description = template?.galleryPageContent?.introductionEn || ""; }
  else if (section === "news") { title = template?.newsPageContent?.pageTitleEn || ""; description = template?.newsPageContent?.introductionEn || ""; }
  else if (section === "contact") { title = template?.contactPageContent?.pageTitleEn || ""; description = template?.contactPageContent?.introductionEn || ""; }
  else { title = template?.registrationPageContent?.pageTitleEn || ""; description = template?.registrationPageContent?.introductionEn || ""; }
  const metadata = page.pageMetadata;
  const pageTitle = plainText(metadata?.seoTitleEn || title);
  const pageDescription = plainText(metadata?.seoDescriptionEn || description);
  return {
    title: pageTitle,
    description: pageDescription,
    openGraph: {
      title: plainText(metadata?.ogTitleEn || pageTitle),
      description: plainText(metadata?.ogDescriptionEn || pageDescription),
      locale: "en_US",
      alternateLocale: ["ar_EG"],
    },
    alternates: { canonical: `/${section}`, languages: { en: `/${section}`, ar: `/ar/${section}` } },
  };
}

export default async function EnglishSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!isPublicSection(section)) notFound();
  return <AcademySectionView lang="en" section={section} />;
}
