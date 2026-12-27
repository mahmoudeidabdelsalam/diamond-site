import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { messages } from "@/src/lib/translations";
import { getAcademySettings, getPage } from "@/src/lib/graphql";
import { plainText } from "@/src/lib/content";
import { notFound } from "next/navigation";
import { publicPath } from "@/src/lib/routes";
import { pdfCopy } from "@/src/lib/pdf-copy";
import { SiteHeader } from "@/src/components/SiteHeader";
import { SiteFooter } from "@/src/components/SiteFooter";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const lang = "ar";

  const [page, settings] = await Promise.all([getPage("home"), getAcademySettings()]);
  if (!page) return {};
  const content = page.template?.homepageContent;
  const metadata = page.pageMetadata;
  const title = lang === "ar" ? metadata?.seoTitleAr : metadata?.seoTitleEn;
  const description = lang === "ar" ? metadata?.seoDescriptionAr : metadata?.seoDescriptionEn;
  const ogTitle = lang === "ar" ? metadata?.ogTitleAr : metadata?.ogTitleEn;
  const ogDescription = lang === "ar" ? metadata?.ogDescriptionAr : metadata?.ogDescriptionEn;
  const heroTitle = lang === "ar" ? content?.heroTitleAr : content?.heroTitleEn;
  const heroIntro = lang === "ar" ? content?.heroIntroAr : content?.heroIntroEn;
  const academyName = lang === "ar" ? settings?.academyNameAr : settings?.academyNameEn;
  const t = messages[lang];
  const pageTitle = plainText(title || heroTitle || t.homeTitle);
  const pageDescription = plainText(description || heroIntro || t.homeIntro);

  return {
    title: pageTitle,
    description: pageDescription,
    openGraph: {
      title: ogTitle || pageTitle,
      description: ogDescription || pageDescription,
      type: "website",
      locale: lang === "ar" ? "ar_EG" : "en_US",
      alternateLocale: lang === "ar" ? ["en_US"] : ["ar_EG"],
      siteName: academyName || "Diamond Football Academy",
      images: [{ url: "/images/academy/player-at-net.jpg", alt: t.playerAtNetAlt }],
    },
    alternates: { canonical: "/ar", languages: { ar: "/ar", en: "/" } },
  };
}

export default function HomePage() {
  return <HomeView lang="ar" />;
}

export async function HomeView({ lang }: { lang: "ar" | "en" }) {
  if (lang !== "ar" && lang !== "en") notFound();

  const [page, settings] = await Promise.all([getPage("home"), getAcademySettings()]);
  if (!page) notFound();
  const content = page.template?.homepageContent;
  const t = messages[lang];
  const heroTitle = plainText((lang === "ar" ? content?.heroTitleAr : content?.heroTitleEn) || t.homeTitle);
  const heroIntro = plainText((lang === "ar" ? content?.heroIntroAr : content?.heroIntroEn) || t.homeIntro);
  const sectionTitle = plainText((lang === "ar" ? content?.academyIntroAr : content?.academyIntroEn) || t.homeSectionTitle);
  const storyTitle = plainText(lang === "ar" ? content?.playerStoryTitleAr : content?.playerStoryTitleEn);
  const storyHeadline = plainText(lang === "ar" ? content?.playerStoryHeadlineAr : content?.playerStoryHeadlineEn);
  const storyIntro = plainText(lang === "ar" ? content?.playerStoryIntroAr : content?.playerStoryIntroEn);

  return (
    <>
      <SiteHeader lang={lang} settings={settings} pathname={publicPath(lang)} />
      <main>
        <section className="hero-section">
          <div className="hero-image" style={{ backgroundImage: "url('/images/academy/team-group.jpg')" }} />
          <div className="hero-player" style={{ backgroundImage: "url('/images/academy/player-at-net.jpg')" }} aria-hidden="true" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow">{t.homeEyebrow}</p>
            <h1>{heroTitle}</h1>
            <p className="hero-lead">{heroIntro}</p>
            <div className="hero-actions">
              <Link className="button button-primary" href={publicPath(lang, "player-registration")}>{t.registration}<span aria-hidden="true">↗</span></Link>
              <Link className="button button-secondary" href={publicPath(lang, "programs")}>{t.explorePrograms}</Link>
            </div>
            <div className="hero-links">
              <Link href={publicPath(lang, "gallery")}>{t.visualGallery} <span aria-hidden="true">↗</span></Link>
              <Link href="#player-story">{t.playerStory} <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </section>

        <section className="section section-editorial" id="life-on-pitch">
          <div className="editorial-grid">
            <div className="editorial-copy">
              <p className="eyebrow dark">{t.galleryLabel}</p>
              <h2>{sectionTitle}</h2>
              <Link className="text-link" href={publicPath(lang, "gallery")}>{t.viewGallery}<span aria-hidden="true">↗</span></Link>
            </div>
            <div className="editorial-images">
              <figure className="editorial-image editorial-image-wide">
                <Image src="/images/academy/team-group.jpg" alt={t.teamGroupAlt} width={1126} height={854} />
                <figcaption>{t.galleryCaptions.team}</figcaption>
              </figure>
              <figure className="editorial-image editorial-image-tall">
                <Image src="/images/academy/trophy-presentation.jpg" alt={t.trophyAlt} width={2048} height={1366} />
                <figcaption>{t.galleryCaptions.trophy}</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="player-story-section" id="player-story">
          <Image src="/images/academy/player-at-net.jpg" alt={t.playerAtNetAlt} width={1200} height={1600} />
          <div className="player-story-copy">
            <p className="eyebrow">{t.homePlayerStoryEyebrow}</p>
            <h2>{storyTitle}</h2>
            <h3>{storyHeadline}</h3>
            <p>{storyIntro}</p>
          </div>
        </section>

        <section className="academy-intro-section section-offwhite">
          <div className="academy-intro-grid">
            <div>
              <p className="eyebrow dark">01 / {lang === "ar" ? "أكاديمية دايموند" : "OUR ACADEMY"}</p>
              <h2>{pdfCopy[lang].moreThanGame}</h2>
              <p>{pdfCopy[lang].academyIntro}</p>
              <small>{pdfCopy[lang].academyStoryPending}</small>
            </div>
            <div className="academy-stats">
              <p className="eyebrow dark">{pdfCopy[lang].academyGlance}</p>
              {[
                ["—", pdfCopy[lang].players],
                ["—", pdfCopy[lang].teams],
                ["—", pdfCopy[lang].coaches],
                ["—", pdfCopy[lang].years],
              ].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span><small>{pdfCopy[lang].tbd}</small></div>)}
            </div>
          </div>
        </section>

        <section className="pathway-section">
          <p className="eyebrow">02 / {lang === "ar" ? "مسار التطوير" : "THE PATHWAY"}</p>
          <h2>{pdfCopy[lang].trainPurpose}</h2>
          <p className="pathway-lead">{pdfCopy[lang].pathwayIntro}</p>
          <div className="pathway-grid">
            {[
              ["01", pdfCopy[lang].foundations, pdfCopy[lang].foundationsDescription],
              ["02", pdfCopy[lang].development, pdfCopy[lang].developmentDescription],
              ["03", pdfCopy[lang].performance, pdfCopy[lang].performanceDescription],
            ].map(([number, title, description]) => (
              <article className="pathway-card" key={number}>
                <span>{number}</span><h3>{title}</h3><p>{description}</p>
                <Link href={publicPath(lang, "programs")}>{pdfCopy[lang].viewProgram} ↗</Link>
              </article>
            ))}
          </div>
        </section>

        <section className="age-preview-section section-offwhite">
          <p className="eyebrow dark">03 / {lang === "ar" ? "الفئات العمرية" : "FIND YOUR PLACE"}</p>
          <h2>{pdfCopy[lang].findPlace}</h2>
          <p>{pdfCopy[lang].agePending}</p>
          <div className="age-preview-grid">
            {[
              ["/images/pdf-stage5/age-group-foundations.jpeg", pdfCopy[lang].foundations],
              ["/images/pdf-stage5/age-group-campaign.jpeg", pdfCopy[lang].youthDevelopment],
              ["/images/pdf-stage5/age-group-arabic-campaign.jpeg", pdfCopy[lang].advancedYouth],
            ].map(([image, title]) => (
              <article key={title}>
                <Image src={image} alt={title} width={600} height={600} />
                <div><span>{pdfCopy[lang].tbd}</span><h3>{title}</h3><small>{pdfCopy[lang].agePending}</small><Link href={publicPath(lang, "programs")}>{pdfCopy[lang].seeAgeGroups} ↗</Link></div>
              </article>
            ))}
          </div>
        </section>

        <section className="team-preview-section">
          <div>
            <p className="eyebrow">04 / {lang === "ar" ? "طاقم التدريب" : "MEET THE TEAM"}</p>
            <h2>{pdfCopy[lang].meetTeam}</h2>
          </div>
          <Image src="/images/academy/team-group.jpg" alt={pdfCopy[lang].teamCoachPending} width={1126} height={854} />
          <div className="team-preview-copy">
            <p>{pdfCopy[lang].headCoachProfile}</p>
            <h3>{pdfCopy[lang].coachProfilePending}</h3>
            <Link href={publicPath(lang, "coaches")}>{pdfCopy[lang].meetHeadCoach} ↗</Link>
          </div>
        </section>

        <section className="facilities-preview-section">
          <div>
            <p className="eyebrow">05 / {lang === "ar" ? "المنشآت" : "WHERE WE TRAIN"}</p>
            <h2>{pdfCopy[lang].whereTrain}</h2>
            <p>{pdfCopy[lang].facilitiesPending}</p>
          </div>
          <div className="facility-preview-media">
            <Image src="/images/pdf-stage5/contact-pitch.jpeg" alt={pdfCopy[lang].whereTrain} width={1200} height={800} />
            <article><p>{pdfCopy[lang].facilitiesDetailsPending}</p><h3>{pdfCopy[lang].facilitiesDescription}</h3><Link href={publicPath(lang, "facilities")}>{t.explorePrograms} ↗</Link></article>
          </div>
        </section>

        <section className="beyond-section section-offwhite">
          <p className="eyebrow dark">06 / {pdfCopy[lang].beyondTraining}</p>
          <h2>{pdfCopy[lang].momentsMove}</h2>
          <p>{pdfCopy[lang].followAcademy}</p>
          <div className="beyond-grid">
            <Link href={publicPath(lang, "matches")}><span>{pdfCopy[lang].matchCenter}</span><h3>{pdfCopy[lang].matchesTitle}</h3><p>{pdfCopy[lang].matchesPending}</p></Link>
            <Link href={publicPath(lang, "stories")}><span>{pdfCopy[lang].playerJourneys}</span><h3>{pdfCopy[lang].successStories}</h3><p>{pdfCopy[lang].successPending}</p></Link>
            <Link href={publicPath(lang, "gallery")}><span>{pdfCopy[lang].academyLife}</span><h3>{t.gallery}</h3><p>{pdfCopy[lang].galleryDescription}</p></Link>
          </div>
        </section>

        <section className="home-news-faq-section">
          <div className="home-news-preview"><p className="eyebrow">07 / {pdfCopy[lang].latestUpdates}</p><h2>{pdfCopy[lang].newsPending}</h2><Link href={publicPath(lang, "news")}>{t.news} ↗</Link></div>
          <div className="home-faq-preview"><p className="eyebrow">08 / {pdfCopy[lang].goodToKnow}</p><h2>{pdfCopy[lang].faqPending}</h2><Link href={publicPath(lang, "faq")}>{t.viewGallery} ↗</Link></div>
        </section>

        <section className="home-cta-section">
          <div>
            <p className="eyebrow">{t.programsEyebrow}</p>
            <h2>{t.programsSectionTitle}</h2>
          </div>
          <Link className="button button-primary" href={publicPath(lang, "programs")}>{t.explorePrograms}<span aria-hidden="true">↗</span></Link>
        </section>
      </main>
      <SiteFooter lang={lang} settings={settings} />
    </>
  );
}
