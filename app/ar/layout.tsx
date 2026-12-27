import type { Metadata } from "next";
import { SetDocumentLanguage } from "@/src/components/SetDocumentLanguage";

export function generateMetadata(): Metadata {
  return { other: { "content-language": "ar" } };
}

export default function ArabicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div lang="ar" dir="rtl" className="language-shell"><SetDocumentLanguage lang="ar" />{children}</div>;
}
