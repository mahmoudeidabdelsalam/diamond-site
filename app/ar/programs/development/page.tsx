import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAcademySettings, getPrograms } from "@/src/lib/graphql";
import { plainText } from "@/src/lib/content";
import { SiteHeader } from "@/src/components/SiteHeader";
import { SiteFooter } from "@/src/components/SiteFooter";

export const metadata: Metadata = { title: "برنامج التطوير", description: "نظرة عامة على برنامج التطوير في أكاديمية دايموند لكرة القدم.", alternates: { canonical: "/ar/programs/development", languages: { ar: "/ar/programs/development", en: "/programs/development" } } };

export default async function ArabicProgramDetailPage() {
  const [settings, programs] = await Promise.all([getAcademySettings(), getPrograms()]);
  const program = programs.find((item) => item.slug === "demo-development-program") || programs[0];
  return <><SiteHeader lang="ar" settings={settings} pathname="/ar/programs/development" /><main><section className="page-hero pdf-public-hero" style={{backgroundImage:"linear-gradient(270deg, rgba(5,6,6,.94), rgba(5,6,6,.25)), url('/images/pdf-stage5/program-detail-campaign.jpeg')"}}><div className="page-hero-content"><p className="eyebrow">البرنامج / نموذج</p><h1>{plainText(program?.programContent?.nameAr) || "برنامج التطوير"}</h1><p className="page-lead">{plainText(program?.programContent?.summaryAr) || "قالب مرن لمعلومات برنامج معتمدة. كل التفاصيل أدناه بانتظار التأكيد."}</p><Link className="button button-primary" href="/ar/player-registration">سجل اهتمامك ↗</Link></div></section><section className="section section-dark pdf-public-screen"><div className="content-container"><div className="pdf-program-layout"><article><p className="eyebrow">نظرة عامة</p><h2>تدرب بهدف</h2><p>{plainText(program?.programContent?.overviewAr) || "ستُضاف أهداف التدريب والوصف الكامل من الأكاديمية."}</p></article><dl className="pdf-program-meta"><div><dt>الفئة العمرية</dt><dd>{plainText(program?.programContent?.ageRangeAr) || "بانتظار التأكيد"}</dd></div><div><dt>مستوى المهارة</dt><dd>{plainText(program?.programContent?.levelAr) || "بانتظار التأكيد"}</dd></div><div><dt>المدة</dt><dd>{plainText(program?.programContent?.durationAr) || "بانتظار التأكيد"}</dd></div><div><dt>الجدول</dt><dd>{plainText(program?.programContent?.scheduleAr) || "بانتظار التأكيد"}</dd></div><div><dt>المدرب المعين</dt><dd>بانتظار التأكيد</dd></div><div><dt>الأماكن المتاحة</dt><dd>{plainText(program?.programContent?.availablePlacesAr) || "بانتظار التأكيد"}</dd></div></dl><Image src="/images/pdf-stage5/program-detail-campaign.jpeg" alt="عمل فني مقدم لبرنامج الأكاديمية" width={900} height={1200} /></div></div></section></main><SiteFooter lang="ar" settings={settings} /></>;
}
