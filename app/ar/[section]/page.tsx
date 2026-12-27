import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GalleryGrid, type GalleryEntry } from "@/src/components/GalleryGrid";
import { SiteHeader } from "@/src/components/SiteHeader";
import { SiteFooter } from "@/src/components/SiteFooter";
import { getAcademySettings, getCoaches, getNews, getPage, getPrograms } from "@/src/lib/graphql";
import { plainText } from "@/src/lib/content";
import { isLanguage, messages } from "@/src/lib/translations";
import type { AcademyPage, GalleryItem, Language, NewsItem, ProgramCard } from "@/src/lib/types";
import { publicPath } from "@/src/lib/routes";

export const dynamic = "force-dynamic";

const slugMap: Record<string, string> = {
  about: "about-academy",
  programs: "programs",
  coaches: "coaches",
  gallery: "gallery",
  news: "news",
  contact: "contact",
  "player-registration": "player-registration",
};

const heroImages: Record<string, string> = {
  about: "/images/academy/team-group.jpg",
  programs: "/images/academy/player-at-net.jpg",
  coaches: "/images/programs/coach-team-campaign.jpg",
  gallery: "/images/academy/trophy-presentation.jpg",
  news: "/images/academy/trophy-presentation.jpg",
  contact: "/images/gallery/pitch-at-night.jpg",
  "player-registration": "/images/gallery/pitch-at-night.jpg",
};

function getPageCopy(page: AcademyPage, section: string, lang: Language) {
  const template = page.template;
  const localized = (ar?: string | null, en?: string | null) => lang === "ar" ? ar : en;

  if (section === "about") {
    const content = template?.aboutPageContent;
    return { title: localized(content?.pageTitleAr, content?.pageTitleEn), intro: localized(content?.introductionAr, content?.introductionEn) };
  }
  if (section === "programs") {
    const content = template?.programsPageContent;
    return { title: localized(content?.pageTitleAr, content?.pageTitleEn), intro: localized(content?.introductionAr, content?.introductionEn) };
  }
  if (section === "coaches") {
    const content = template?.coachesPageContent;
    return { title: localized(content?.pageTitleAr, content?.pageTitleEn), intro: localized(content?.introductionAr, content?.introductionEn) };
  }
  if (section === "gallery") {
    const content = template?.galleryPageContent;
    return { title: localized(content?.pageTitleAr, content?.pageTitleEn), intro: localized(content?.introductionAr, content?.introductionEn) };
  }
  if (section === "news") {
    const content = template?.newsPageContent;
    return { title: localized(content?.pageTitleAr, content?.pageTitleEn), intro: localized(content?.introductionAr, content?.introductionEn) };
  }
  if (section === "contact") {
    const content = template?.contactPageContent;
    return { title: localized(content?.pageTitleAr, content?.pageTitleEn), intro: localized(content?.introductionAr, content?.introductionEn) };
  }

  const content = template?.registrationPageContent;
  return { title: localized(content?.pageTitleAr, content?.pageTitleEn), intro: localized(content?.introductionAr, content?.introductionEn) };
}

function localGalleryEntries(lang: Language): GalleryEntry[] {
  const t = messages[lang];
  return [
    { src: "/images/academy/team-group.jpg", alt: t.teamGroupAlt, caption: t.galleryCaptions.team, category: "events" },
    { src: "/images/academy/trophy-presentation.jpg", alt: t.trophyAlt, caption: t.galleryCaptions.trophy, category: "events" },
    { src: "/images/academy/player-at-net.jpg", alt: t.playerAtNetAlt, caption: t.galleryCaptions.player, category: "spotlight" },
    { src: "/images/gallery/player-spotlight-poster.jpg", alt: t.campaignAlt, caption: t.galleryCaptions.spotlight, category: "spotlight" },
    { src: "/images/gallery/pitch-at-night.jpg", alt: t.pitchAlt, caption: t.galleryCaptions.pitch, category: "events" },
    { src: "/images/gallery/training-action-illustrative.jpg", alt: t.galleryCaptions.illustrative, caption: t.galleryCaptions.illustrative, category: "video" },
  ];
}

function galleryEntriesFromWordPress(items: GalleryItem[] | null | undefined): GalleryEntry[] {
  return (items || []).flatMap((item) => {
    const sourceUrl = item.image?.node?.sourceUrl;
    if (!sourceUrl) return [];
    return [{
      src: sourceUrl,
      alt: item.image?.node?.altText || item.captionEn || item.captionAr || "",
      caption: item.captionEn || item.captionAr || "",
      category: "events" as const,
    }];
  });
}

function newsImage(item: NewsItem, index: number): string {
  const title = item.academyNewsContent?.titleEn?.toLowerCase() || "";
  if (title.includes("training")) return "/images/gallery/training-action-illustrative.jpg";
  if (title.includes("community")) return "/images/academy/team-group.jpg";
  if (title.includes("academy")) return "/images/academy/trophy-presentation.jpg";
  return item.featuredImage?.node?.sourceUrl || [
    "/images/academy/trophy-presentation.jpg",
    "/images/gallery/training-action-illustrative.jpg",
    "/images/academy/team-group.jpg",
  ][index % 3];
}

export function generateStaticParams() {
  return Object.keys(slugMap).map((section) => ({ section }));
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params;
  const lang = "ar";
  if (!slugMap[section]) return {};

  const page = await getPage(slugMap[section]);
  if (!page) return {};
  const copy = getPageCopy(page, section, lang);
  const metadata = page.pageMetadata;
  const title = lang === "ar" ? metadata?.seoTitleAr : metadata?.seoTitleEn;
  const description = lang === "ar" ? metadata?.seoDescriptionAr : metadata?.seoDescriptionEn;
  const ogTitle = lang === "ar" ? metadata?.ogTitleAr : metadata?.ogTitleEn;
  const ogDescription = lang === "ar" ? metadata?.ogDescriptionAr : metadata?.ogDescriptionEn;
  const pageTitle = plainText(title || copy.title || messages[lang].noContent);
  const pageDescription = plainText(description || copy.intro || messages[lang].noContent);

  return {
    title: pageTitle,
    description: pageDescription,
    openGraph: {
      title: ogTitle || pageTitle,
      description: ogDescription || pageDescription,
      type: "website",
      locale: lang === "ar" ? "ar_EG" : "en_US",
      alternateLocale: lang === "ar" ? ["en_US"] : ["ar_EG"],
      images: [{ url: heroImages[section] }],
    },
    alternates: {
      canonical: `/ar/${section}`,
      languages: { ar: `/ar/${section}`, en: `/${section}` },
    },
  };
}

export default async function AcademySectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!slugMap[section]) notFound();
  return <AcademySectionView lang="ar" section={section} />;
}

export async function AcademySectionView({ lang, section }: { lang: Language; section: string }) {
  if (!isLanguage(lang) || !slugMap[section]) notFound();

  const [page, settings, coaches, news, programs] = await Promise.all([
    getPage(slugMap[section]),
    getAcademySettings(),
    section === "coaches" ? getCoaches() : Promise.resolve([]),
    section === "news" ? getNews() : Promise.resolve([]),
    section === "programs" ? getPrograms() : Promise.resolve([]),
  ]);
  if (!page) notFound();
  const template = page.template;
  const copy = getPageCopy(page, section, lang);
  const title = plainText(copy.title || messages[lang].noContent);
  const intro = plainText(copy.intro || "");
  const t = messages[lang];
  const pathname = publicPath(lang, section);

  let body: React.ReactNode = null;

  if (section === "about") {
    const content = template?.aboutPageContent;
    const story = lang === "ar" ? content?.storyAr : content?.storyEn;
    const mission = lang === "ar" ? content?.missionAr : content?.missionEn;
    const vision = lang === "ar" ? content?.visionAr : content?.visionEn;
    const storyImage = content?.storyImage?.node?.sourceUrl || "/images/academy/team-group.jpg";
    body = (
      <div className="story-grid">
        <Image className="story-image" src={storyImage} alt={content?.storyImage?.node?.altText || t.teamGroupAlt} width={1126} height={854} unoptimized />
        <div className="story-copy">
          <p className="eyebrow">{t.aboutFoundation}</p>
          <h2>{t.aboutStory}</h2>
          <p className="story-pending">{plainText(story)}</p>
          <div className="purpose-grid">
            <article className="content-card">
              <p className="eyebrow">{t.aboutPurpose}</p>
              <h3>{t.aboutPurposeTitle}</h3>
              <div className="wysiwyg" dangerouslySetInnerHTML={{ __html: mission || "" }} />
            </article>
            <article className="content-card">
              <p className="eyebrow">{t.aboutVision}</p>
              <div className="wysiwyg" dangerouslySetInnerHTML={{ __html: vision || "" }} />
            </article>
          </div>
          <div className="about-methodology">
            <p className="eyebrow">{lang === "ar" ? "منهجيتنا" : "OUR APPROACH"}</p>
            <h2>{lang === "ar" ? "تعلم. تدرب. نمواً." : "LEARN. PRACTISE. GROW."}</h2>
            <div className="approach-grid">
              {[
                ["01", lang === "ar" ? "الانضباط" : "Discipline", lang === "ar" ? "سيتم تأكيد وصف قيمة الأكاديمية." : "Academy value description to be confirmed."],
                ["02", lang === "ar" ? "الثقة" : "Confidence", lang === "ar" ? "سيتم تأكيد وصف قيمة الأكاديمية." : "Academy value description to be confirmed."],
                ["03", lang === "ar" ? "الطموح" : "Ambition", lang === "ar" ? "سيتم تأكيد وصف قيمة الأكاديمية." : "Academy value description to be confirmed."],
              ].map(([number, label, description]) => <article key={number}><span>{number}</span><h3>{label}</h3><p>{description}</p></article>)}
            </div>
          </div>
          <div className="about-crosslinks">
            <p className="eyebrow">{lang === "ar" ? "حول الأكاديمية" : "AROUND THE ACADEMY"}</p>
            {[ ["coaches", lang === "ar" ? "المدربون" : "Coaching staff"], ["facilities", lang === "ar" ? "المرافق والملاعب" : "Facilities and fields"], ["matches", lang === "ar" ? "المباريات والبطولات" : "Matches & tournaments"], ["news", lang === "ar" ? "أحدث الأخبار" : "Latest news"] ].map(([section, label]) => <Link key={section} href={publicPath(lang, section)}>{label} ↗</Link>)}
          </div>
        </div>
      </div>
    );
  } else if (section === "programs") {
    const cards = template?.programsPageContent?.programCards || [];
    const cmsPrograms = programs;
    body = (
      <>
        <div className="campaign-strip">
          <Image src="/images/programs/captain-campaign.jpg" alt={t.campaignAlt} width={1254} height={1254} />
          <Image src={lang === "ar" ? "/images/programs/player-campaign-ar.jpg" : "/images/programs/player-campaign-en.jpg"} alt={t.campaignAlt} width={896} height={1200} />
          <Image src="/images/programs/player-campaign-en.jpg" alt={t.campaignAlt} width={896} height={1200} />
        </div>
        <div className="section-heading content-container">
          <p className="eyebrow">{t.programsEyebrow}</p>
          <h2>{t.programsSectionTitle}</h2>
        </div>
        {cmsPrograms.length ? (
          <div className="card-grid">
            {cmsPrograms.map((program, index) => (
              <article className="feature-card" key={program.databaseId}>
                <p className="card-index">0{index + 1}</p>
                <h3>{plainText(lang === "ar" ? program.programContent?.nameAr : program.programContent?.nameEn)}</h3>
                <p>{plainText(lang === "ar" ? program.programContent?.summaryAr : program.programContent?.summaryEn)}</p>
                <small>{lang === "ar" ? program.programContent?.ageRangeAr : program.programContent?.ageRangeEn}</small>
                <Link href={publicPath(lang, `programs/${program.slug}`)}>{t.viewGallery} ↗</Link>
              </article>
            ))}
          </div>
        ) : cards.length ? (
          <div className="card-grid">
            {cards.map((card: ProgramCard, index: number) => (
              <article className="feature-card" key={`${card.nameEn || card.nameAr}-${index}`}>
                <p className="card-index">0{index + 1}</p>
                <h3>{plainText(lang === "ar" ? card.nameAr : card.nameEn)}</h3>
                <p>{plainText(lang === "ar" ? card.descriptionAr : card.descriptionEn)}</p>
              </article>
            ))}
          </div>
        ) : <p className="empty-state">{t.noPrograms}</p>}
        <section className="age-groups-panel" id="age-groups">
          <p className="eyebrow">{t.ageGroups}</p>
          <h2>{t.ageGroupsTitle}</h2>
          <p>{t.ageGroupsPending}</p>
        </section>
      </>
    );
  } else if (section === "coaches") {
    const content = template?.coachesPageContent;
    const publicCoaches = coaches.filter((coach) => !coach.title.startsWith("[DEMO/TEST]"));
    body = (
      <>
        <div className="coach-feature">
          <Image src="/images/programs/coach-team-campaign.jpg" alt={t.campaignAlt} width={1536} height={1024} />
          <div>
            <p className="eyebrow">{t.coachNamePending}</p>
            <h2>{plainText(lang === "ar" ? content?.sectionTitleAr : content?.sectionTitleEn)}</h2>
            <p>{t.coachesPending}</p>
          </div>
        </div>
        {publicCoaches.length ? (
          <div className="coach-grid">
            {publicCoaches.map((coach) => (
              <article className="coach-card" key={coach.databaseId}>
                {coach.featuredImage?.node?.sourceUrl ? (
                  <Image src={coach.featuredImage.node.sourceUrl} alt={coach.featuredImage.node.altText || ""} width={640} height={480} unoptimized />
                ) : <div className="coach-avatar" aria-hidden="true" />}
                <p className="eyebrow">{plainText(lang === "ar" ? coach.coachInformation?.positionAr : coach.coachInformation?.positionEn)}</p>
                <h3>{plainText(lang === "ar" ? coach.coachInformation?.nameAr : coach.coachInformation?.nameEn)}</h3>
                <p>{plainText(lang === "ar" ? coach.coachInformation?.biographyAr : coach.coachInformation?.biographyEn)}</p>
              </article>
            ))}
          </div>
        ) : null}
      </>
    );
  } else if (section === "gallery") {
    const items = template?.galleryPageContent?.items;
    const entries = galleryEntriesFromWordPress(items);
    body = (
      <>
        <p className="eyebrow">{t.galleryLabel}</p>
        <GalleryGrid
          entries={entries.length ? entries : localGalleryEntries(lang)}
          filterLabels={t.galleryFilters}
          closeLabel={t.close}
        />
      </>
    );
  } else if (section === "news") {
    body = news.length ? (
      <div className="news-grid">
        {news.slice(0, 3).map((item, index) => (
          <article className="news-card" key={item.databaseId}>
            <Image className="news-image" src={newsImage(item, index)} alt="" width={900} height={650} unoptimized />
            <div className="news-card-copy">
              <p className="eyebrow">{t.articlePlaceholder}</p>
              <h2>{plainText(lang === "ar" ? item.academyNewsContent?.titleAr : item.academyNewsContent?.titleEn)}</h2>
              <p>{plainText(lang === "ar" ? item.academyNewsContent?.summaryAr : item.academyNewsContent?.summaryEn)}</p>
              <span className="text-link">{t.readArticle}<span aria-hidden="true">↗</span></span>
            </div>
          </article>
        ))}
      </div>
    ) : <p className="empty-state">{t.noNews}</p>;
  } else if (section === "contact") {
    const content = template?.contactPageContent;
    const address = lang === "ar" ? settings?.addressAr : settings?.addressEn;
    const phone = settings?.phone;
    const email = settings?.email;
    body = (
      <div className="contact-grid">
        <aside className="contact-panel">
          <p className="eyebrow">{t.contactInformation}</p>
          <h2>{t.contactPanelTitle}</h2>
          <ul className="contact-details">
            <li>{address || t.contactAddressPending}</li>
            <li>{phone || t.contactPhonePending}</li>
            <li>{email || t.contactEmailPending}</li>
            <li>{settings?.facebookUrl ? <a href={settings.facebookUrl} rel="noreferrer">{t.contactFacebook}</a> : t.contactFacebook}</li>
          </ul>
          <p className="form-status">{lang === "ar" ? content?.formNoticeAr : content?.formNoticeEn}</p>
        </aside>
        <div className="contact-form" aria-describedby="form-status">
          <fieldset disabled>
            <label>{t.name}<input name="name" autoComplete="name" placeholder={t.namePlaceholder} /></label>
            <label>{t.email}<input name="email" type="email" autoComplete="email" placeholder={t.emailPlaceholder} /></label>
            <label>{t.message}<textarea name="message" rows={5} placeholder={t.messagePlaceholder} /></label>
            <button type="button" disabled>{t.send}</button>
          </fieldset>
          <p id="form-status" className="form-status">{t.submitPending}</p>
        </div>
      </div>
    );
  } else {
    const content = template?.registrationPageContent;
    const requirements = lang === "ar" ? content?.requirementsAr : content?.requirementsEn;
    body = (
      <div className="registration-layout">
        <article className="registration-faq">
          <p className="eyebrow">{t.faqEyebrow}</p>
          <h2>{intro}</h2>
          <div className="faq-list" dangerouslySetInnerHTML={{ __html: requirements || "" }} />
        </article>
        <aside className="notice-card">
          <p className="eyebrow">{t.registration}</p>
          <h2>{t.registrationPending}</h2>
          <p>{lang === "ar" ? content?.formNoticeAr : content?.formNoticeEn}</p>
          <Link className="button button-secondary" href={publicPath(lang, "contact")}>{t.contact}</Link>
        </aside>
      </div>
    );
  }

  return (
    <>
      <SiteHeader lang={lang} settings={settings} pathname={pathname} />
      <main>
        <section className="page-hero" style={{ backgroundImage: `linear-gradient(${lang === "ar" ? "270deg" : "90deg"}, rgba(7, 8, 7, .94) 0%, rgba(7, 8, 7, .76) 48%, rgba(7, 8, 7, .25) 100%), url('${heroImages[section]}')` }}>
          <div className="page-hero-content">
            <p className="eyebrow">{section === "about" ? t.aboutEyebrow : section === "programs" ? t.programsEyebrow : section === "coaches" ? t.coachesEyebrow : section === "gallery" ? t.galleryEyebrow : section === "news" ? t.newsEyebrow : section === "contact" ? t.contactEyebrow : t.registration}</p>
            <h1>{title}</h1>
            {intro ? <p className="page-lead">{intro}</p> : null}
            {section !== "player-registration" ? <Link className="button button-primary" href={publicPath(lang, "player-registration")}>{t.registration}<span aria-hidden="true">↗</span></Link> : null}
          </div>
        </section>
        <section className={`section section-dark section-${section}`}>
          <div className="content-container">{body}</div>
        </section>
      </main>
      <SiteFooter lang={lang} settings={settings} />
    </>
  );
}
