import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAcademySettings, getPrograms } from "@/src/lib/graphql";
import { plainText } from "@/src/lib/content";
import { SiteHeader } from "@/src/components/SiteHeader";
import { SiteFooter } from "@/src/components/SiteFooter";

export const metadata: Metadata = { title: "Development Program", description: "DIAMOND Football Academy development program overview.", alternates: { canonical: "/programs/development", languages: { en: "/programs/development", ar: "/ar/programs/development" } } };

export default async function ProgramDetailPage() {
  const [settings, programs] = await Promise.all([getAcademySettings(), getPrograms()]);
  const program = programs.find((item) => item.slug === "demo-development-program") || programs[0];
  return <><SiteHeader lang="en" settings={settings} pathname="/programs/development" /><main><section className="page-hero pdf-public-hero" style={{backgroundImage:"linear-gradient(90deg, rgba(5,6,6,.94), rgba(5,6,6,.25)), url('/images/pdf-stage5/program-detail-campaign.jpeg')"}}><div className="page-hero-content"><p className="eyebrow">PROGRAM / PLACEHOLDER</p><h1>{plainText(program?.programContent?.nameEn) || "DEVELOPMENT PROGRAM"}</h1><p className="page-lead">{plainText(program?.programContent?.summaryEn) || "A flexible template for verified program information. All details below are awaiting confirmation."}</p><Link className="button button-primary" href="/player-registration">Register interest ↗</Link></div></section><section className="section section-dark pdf-public-screen"><div className="content-container"><div className="pdf-program-layout"><article><p className="eyebrow">OVERVIEW</p><h2>TRAIN WITH INTENTION</h2><p>{plainText(program?.programContent?.overviewEn) || "Training objectives and a full description to be supplied by the academy."}</p></article><dl className="pdf-program-meta"><div><dt>Age range</dt><dd>{plainText(program?.programContent?.ageRangeEn) || "To be confirmed"}</dd></div><div><dt>Skill level</dt><dd>{plainText(program?.programContent?.levelEn) || "To be confirmed"}</dd></div><div><dt>Duration</dt><dd>{plainText(program?.programContent?.durationEn) || "To be confirmed"}</dd></div><div><dt>Schedule</dt><dd>{plainText(program?.programContent?.scheduleEn) || "To be confirmed"}</dd></div><div><dt>Assigned coach</dt><dd>To be confirmed</dd></div><div><dt>Available places</dt><dd>{plainText(program?.programContent?.availablePlacesEn) || "To be confirmed"}</dd></div></dl><Image src="/images/pdf-stage5/program-detail-campaign.jpeg" alt="Supplied program campaign artwork" width={900} height={1200} /></div></div></section></main><SiteFooter lang="en" settings={settings} /></>;
}
