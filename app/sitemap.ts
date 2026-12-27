import type { MetadataRoute } from "next";
import { getRuntimeEnvironmentValue } from "@/src/lib/runtime-env";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const configuredBaseUrl = await getRuntimeEnvironmentValue("PUBLIC_SITE_URL");
  const baseUrl = configuredBaseUrl?.replace(/\/$/, "") || "http://localhost:3000";
  const sections = ["", "about", "programs", "age-groups", "coaches", "facilities", "gallery", "matches", "stories", "news", "faq", "contact", "player-registration", "programs/development", "coaches/head-coach"];
  return sections.map((section) => {
    const enPath = section ? `/${section}` : "/";
    const arPath = section ? `/ar/${section}` : "/ar";
    return {
      url: `${baseUrl}${enPath}`,
      changeFrequency: "weekly" as const,
      priority: section ? 0.7 : 1,
      alternates: {
        languages: {
          en: `${baseUrl}${enPath}`,
          ar: `${baseUrl}${arPath}`,
        },
      },
    };
  }).concat(sections.filter(Boolean).map((section) => ({
    url: `${baseUrl}/ar/${section}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
    alternates: {
      languages: {
        en: `${baseUrl}/${section}`,
        ar: `${baseUrl}/ar/${section}`,
      },
    },
  })));
}
