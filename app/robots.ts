import type { MetadataRoute } from "next";
import { getRuntimeEnvironmentValue } from "@/src/lib/runtime-env";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const configuredBaseUrl = await getRuntimeEnvironmentValue("PUBLIC_SITE_URL");
  const baseUrl = configuredBaseUrl?.replace(/\/$/, "") || "http://localhost:3000";
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
