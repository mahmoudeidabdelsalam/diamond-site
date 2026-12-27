import type { Metadata } from "next";
import { getAcademySettings, getPage } from "@/src/lib/graphql";
import { messages } from "@/src/lib/translations";
import { plainText } from "@/src/lib/content";
import { HomeView } from "./ar/page";

export async function generateMetadata(): Promise<Metadata> {
  const [page, settings] = await Promise.all([getPage("home"), getAcademySettings()]);
  const content = page?.template?.homepageContent;
  const metadata = page?.pageMetadata;
  const t = messages.en;
  const title = plainText(metadata?.seoTitleEn || content?.heroTitleEn || t.homeTitle);
  const description = plainText(metadata?.seoDescriptionEn || content?.heroIntroEn || t.homeIntro);
  return {
    title,
    description,
    openGraph: {
      title: plainText(metadata?.ogTitleEn || title),
      description: plainText(metadata?.ogDescriptionEn || description),
      locale: "en_US",
      alternateLocale: ["ar_EG"],
      siteName: settings?.academyNameEn || "Diamond Football Academy",
      images: [{ url: "/images/academy/player-at-net.jpg", alt: t.playerAtNetAlt }],
    },
    alternates: { canonical: "/", languages: { en: "/", ar: "/ar" } },
  };
}

export default function HomePage() {
  return <HomeView lang="en" />;
}
