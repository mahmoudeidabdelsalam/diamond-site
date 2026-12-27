import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAcademySettings, getCoaches } from "@/src/lib/graphql";
import { plainText } from "@/src/lib/content";
import { SiteHeader } from "@/src/components/SiteHeader";
import { SiteFooter } from "@/src/components/SiteFooter";

export const metadata: Metadata = { title: "Head Coach", description: "DIAMOND Football Academy head-coach profile.", alternates: { canonical: "/coaches/head-coach", languages: { en: "/coaches/head-coach", ar: "/ar/coaches/head-coach" } } };

export default async function HeadCoachPage() {
  const [settings, coaches] = await Promise.all([getAcademySettings(), getCoaches()]);
  const coach = coaches.find((item) => item.title.startsWith("[DEMO/TEST]")) || coaches[0];
  const coachName = plainText(coach?.coachInformation?.nameEn);
  const coachPosition = plainText(coach?.coachInformation?.positionEn);
  const coachBio = plainText(coach?.coachInformation?.biographyEn);
  const coachExperience = plainText(coach?.coachInformation?.experienceEn);
  const coachSpecialization = plainText(coach?.coachInformation?.specializationEn);
  const qualifications = coach?.coachInformation?.qualifications?.map((item) => `${plainText(item.qualificationEn)}${item.year ? ` · ${item.year}` : ""}`).filter(Boolean).join("; ");
  return <><SiteHeader lang="en" settings={settings} pathname="/coaches/head-coach" /><main><section className="page-hero pdf-public-hero" style={{backgroundImage:"linear-gradient(90deg, rgba(5,6,6,.94), rgba(5,6,6,.25)), url('/images/academy/team-group.jpg')"}}><div className="page-hero-content"><p className="eyebrow">COACHING STAFF / PROFILE</p><h1>{coachName || "HEAD COACH"}</h1><p className="page-lead">{coachPosition || "Name and role details to be confirmed."}</p><Link className="button button-primary" href="/player-registration">Book a trial ↗</Link></div></section><section className="section section-dark pdf-public-screen"><div className="content-container"><div className="pdf-coach-layout"><div><p className="eyebrow">BIOGRAPHY</p><h2>A PLAYER-FIRST APPROACH</h2><p>{coachBio || "Biography to be supplied by the academy."}</p></div><dl className="pdf-coach-meta"><div><dt>Qualifications</dt><dd>{qualifications || "To be confirmed"}</dd></div><div><dt>Experience</dt><dd>{coachExperience || "To be confirmed"}</dd></div><div><dt>Specialization</dt><dd>{coachSpecialization || "To be confirmed"}</dd></div><div><dt>Assigned teams</dt><dd>To be confirmed</dd></div></dl><figure><Image src="/images/academy/team-group.jpg" alt="Team photograph — not a head-coach portrait" width={1126} height={854} /><figcaption>TEAM PHOTOGRAPH · NOT A HEAD COACH PORTRAIT</figcaption></figure></div></div></section></main><SiteFooter lang="en" settings={settings} /></>;
}
