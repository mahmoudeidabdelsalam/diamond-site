import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import { getRuntimeEnvironmentValue } from "@/src/lib/runtime-env";

export async function generateMetadata(): Promise<Metadata> {
  const publicSiteUrl = await getRuntimeEnvironmentValue("PUBLIC_SITE_URL");
  return {
    ...(publicSiteUrl ? { metadataBase: new URL(publicSiteUrl) } : {}),
    title: "Diamond Football Academy",
    description: "Diamond Football Academy public website",
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const lang = (await headers()).get("x-diamond-language") === "ar" ? "ar" : "en";
  const dir = lang === "ar" ? "rtl" : "ltr";
  return <html lang={lang} dir={dir}><body>{children}</body></html>;
}
