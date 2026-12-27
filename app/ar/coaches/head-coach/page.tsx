import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAcademySettings, getCoaches } from "@/src/lib/graphql";
import { plainText } from "@/src/lib/content";
import { SiteHeader } from "@/src/components/SiteHeader";
import { SiteFooter } from "@/src/components/SiteFooter";

export const metadata: Metadata = { title: "المدرب الرئيسي", description: "ملف المدرب الرئيسي لأكاديمية دايموند لكرة القدم.", alternates: { canonical: "/ar/coaches/head-coach", languages: { ar: "/ar/coaches/head-coach", en: "/coaches/head-coach" } } };

export default async function ArabicHeadCoachPage() {
  const [settings, coaches] = await Promise.all([getAcademySettings(), getCoaches()]);
  const coach = coaches.find((item) => item.title.startsWith("[DEMO/TEST]")) || coaches[0];
  const coachName = plainText(coach?.coachInformation?.nameAr);
  const coachPosition = plainText(coach?.coachInformation?.positionAr);
  const coachBio = plainText(coach?.coachInformation?.biographyAr);
  const coachExperience = plainText(coach?.coachInformation?.experienceAr);
  const coachSpecialization = plainText(coach?.coachInformation?.specializationAr);
  const qualifications = coach?.coachInformation?.qualifications?.map((item) => `${plainText(item.qualificationAr)}${item.year ? ` · ${item.year}` : ""}`).filter(Boolean).join("; ");
  return <><SiteHeader lang="ar" settings={settings} pathname="/ar/coaches/head-coach" /><main><section className="page-hero pdf-public-hero" style={{backgroundImage:"linear-gradient(270deg, rgba(5,6,6,.94), rgba(5,6,6,.25)), url('/images/academy/team-group.jpg')"}}><div className="page-hero-content"><p className="eyebrow">طاقم التدريب / الملف الشخصي</p><h1>{coachName || "المدرب الرئيسي"}</h1><p className="page-lead">{coachPosition || "تفاصيل الاسم والدور بانتظار التأكيد."}</p><Link className="button button-primary" href="/ar/player-registration">احجز تجربة تدريبية ↗</Link></div></section><section className="section section-dark pdf-public-screen"><div className="content-container"><div className="pdf-coach-layout"><div><p className="eyebrow">السيرة الذاتية</p><h2>نهج يضع اللاعب أولاً</h2><p>{coachBio || "ستُضاف السيرة الذاتية من الأكاديمية."}</p></div><dl className="pdf-coach-meta"><div><dt>المؤهلات</dt><dd>{qualifications || "بانتظار التأكيد"}</dd></div><div><dt>الخبرة</dt><dd>{coachExperience || "بانتظار التأكيد"}</dd></div><div><dt>التخصص</dt><dd>{coachSpecialization || "بانتظار التأكيد"}</dd></div><div><dt>الفرق المعينة</dt><dd>بانتظار التأكيد</dd></div></dl><figure><Image src="/images/academy/team-group.jpg" alt="صورة فريق وليست صورة للمدرب الرئيسي" width={1126} height={854} /><figcaption>صورة الفريق · ليست صورة للمدرب الرئيسي</figcaption></figure></div></div></section></main><SiteFooter lang="ar" settings={settings} /></>;
}
