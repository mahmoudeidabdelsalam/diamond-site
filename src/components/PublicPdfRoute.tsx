import Image from "next/image";
import Link from "next/link";
import type { Language } from "@/src/lib/translations";
import type { AcademySettings } from "@/src/lib/types";
import { publicPath } from "@/src/lib/routes";
import { pdfCopy } from "@/src/lib/pdf-copy";
import { plainText } from "@/src/lib/content";
import { getFaqItems, getFacilities, getPublicMatches, getSuccessStories } from "@/src/lib/graphql";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export type PublicPdfScreen = "age-groups" | "facilities" | "matches" | "stories" | "faq";

const screenCopy = {
  en: {
    "age-groups": { eyebrow: "03 / AGE GROUPS", title: "A PLACE TO BELONG & GROW.", intro: "Explore the pathway and find the right environment for your player.", section: "AGE GROUPS", groupTitle: "FIND YOUR GROUP" },
    facilities: { eyebrow: "05 / FACILITIES", title: "THE SPACE TO IMPROVE.", intro: "Discover the training environment. Details and location are awaiting confirmation.", section: "OUR FIELDS", groupTitle: "MADE FOR THE WORK" },
    matches: { eyebrow: "08 / MATCH CENTRE", title: "THE GAME IS ON.", intro: "Follow fixtures, tournaments and results when they are published.", section: "MATCH CENTRE", groupTitle: "UPCOMING & RECENT" },
    stories: { eyebrow: "09 / PLAYER JOURNEYS", title: "PROGRESS IS PERSONAL.", intro: "Celebrating development, effort and the moments that matter.", section: "THE DEVELOPMENT JOURNEY", groupTitle: "Small steps. Real practice." },
    faq: { eyebrow: "11 / FAQ", title: "GOOD TO KNOW.", intro: "A starting point for questions about the academy.", section: "QUESTIONS & ANSWERS", groupTitle: "GOOD TO KNOW" },
  },
  ar: {
    "age-groups": { eyebrow: "03 / الفئات العمرية", title: "مكان ينتمي إليه لاعبك وينمو.", intro: "استكشف المسار واعثر على البيئة المناسبة للاعبك.", section: "الفئات العمرية", groupTitle: "اعثر على مجموعتك" },
    facilities: { eyebrow: "05 / المنشآت", title: "المكان الذي يتيح التحسن.", intro: "اكتشف بيئة التدريب. التفاصيل والموقع بانتظار التأكيد.", section: "ملاعبنا", groupTitle: "صُممت للعمل" },
    matches: { eyebrow: "08 / مركز المباريات", title: "المباراة جارية.", intro: "تابع المباريات والبطولات والنتائج عند نشرها.", section: "مركز المباريات", groupTitle: "القادمة والأحدث" },
    stories: { eyebrow: "09 / رحلات اللاعبين", title: "التطور شخصية.", intro: "نحتفل بالتطور والجهد واللحظات المهمة.", section: "رحلة التطوير", groupTitle: "خطوات صغيرة. ممارسة حقيقية." },
    faq: { eyebrow: "11 / الأسئلة الشائعة", title: "معلومات مفيدة.", intro: "نقطة انطلاق للأسئلة حول الأكاديمية.", section: "الأسئلة والأجوبة", groupTitle: "معرفة جيدة" },
  },
} as const;

export async function PublicPdfRoute({ lang, screen, settings, pathname }: { lang: Language; screen: PublicPdfScreen; settings: AcademySettings | null; pathname: string }) {
  const copy = screenCopy[lang][screen];
  const p = pdfCopy[lang];
  const [facilities, matches, stories, faqs] = await Promise.all([
    screen === "facilities" ? getFacilities() : Promise.resolve([]),
    screen === "matches" ? getPublicMatches() : Promise.resolve([]),
    screen === "stories" ? getSuccessStories() : Promise.resolve([]),
    screen === "faq" ? getFaqItems() : Promise.resolve([]),
  ]);

  let body: React.ReactNode = null;
  if (screen === "age-groups") {
    const groups = [
      ["/images/pdf-stage5/age-group-foundations.jpeg", p.foundations],
      ["/images/pdf-stage5/age-group-campaign.jpeg", p.youthDevelopment],
      ["/images/pdf-stage5/age-group-arabic-campaign.jpeg", p.advancedYouth],
    ] as const;
    body = (
      <>
        <div className="public-section-heading"><p className="eyebrow">{copy.section}</p><h2>{copy.groupTitle}</h2><p>{p.agePending}</p></div>
        <div className="pdf-card-grid">
          {groups.map(([image, title]) => <article className="pdf-media-card" key={title}><Image src={image} alt={title} width={700} height={700} /><div><span>{p.tbd}</span><h3>{title}</h3><p>{lang === "en" ? "Training focus, eligibility and schedule to be confirmed." : "محور التدريب والأهلية والجدول بانتظار التأكيد."}</p><Link href={publicPath(lang, "programs")}>{p.viewProgram} ↗</Link></div></article>)}
        </div>
      </>
    );
  } else if (screen === "facilities") {
    const facility = facilities[0];
    const facilityName = lang === "ar" ? facility?.facilityContent?.nameAr : facility?.facilityContent?.nameEn;
    const facilityDescription = lang === "ar" ? facility?.facilityContent?.descriptionAr : facility?.facilityContent?.descriptionEn;
    const facilityAddress = lang === "ar" ? facility?.facilityContent?.addressAr : facility?.facilityContent?.addressEn;
    const facilityImage = facility?.facilityContent?.facilityImage?.node?.sourceUrl || facility?.featuredImage?.node?.sourceUrl || "/images/pdf-stage5/contact-pitch.jpeg";
    body = (
      <>
        <div className="pdf-facility-layout"><Image src={facilityImage} alt={plainText(facilityName) || p.whereTrain} width={1200} height={800} unoptimized /><article><p className="eyebrow">{copy.section}</p><h2>{plainText(facilityName) || copy.groupTitle}</h2><p>{plainText(facilityDescription) || (lang === "en" ? "Facility description, amenities, accessibility and address to be confirmed." : "وصف المنشأة والمرافق وإمكانية الوصول والعنوان بانتظار التأكيد.")}</p>{plainText(facilityAddress) ? <p>{plainText(facilityAddress)}</p> : null}<Link className="button button-secondary" href={publicPath(lang, "contact")}>{lang === "en" ? "Contact us" : "تواصل معنا"}</Link></article></div>
      </>
    );
  } else if (screen === "matches") {
    body = (
      <div className="pdf-empty-panel"><p className="eyebrow">{copy.section}</p><h2>{copy.groupTitle}</h2>{matches.length ? <div className="pdf-match-grid">{matches.map((match) => <article key={match.databaseId}><p>{lang === "ar" ? match.statusAr : match.statusEn}</p><h3>{plainText(lang === "ar" ? match.titleAr : match.titleEn)}</h3><span>{plainText(lang === "ar" ? match.venueAr : match.venueEn) || (lang === "en" ? "Venue to be confirmed" : "المكان بانتظار التأكيد")}</span><strong>{match.homeScore ?? "—"} — {match.awayScore ?? "—"}</strong></article>)}</div> : <div className="pdf-empty-state"><strong>{lang === "en" ? "NO FIXTURES PUBLISHED" : "لا توجد مباريات منشورة"}</strong><p>{lang === "en" ? "Check back for updates. Match, venue and tournament details will be added when confirmed." : "تحقق لاحقاً من التحديثات. تفاصيل المباراة والمكان والبطولة ستُضاف عند التأكيد."}</p><Link href={publicPath(lang, "contact")}>{lang === "en" ? "Contact us" : "تواصل معنا"} ↗</Link></div>}</div>
    );
  } else if (screen === "stories") {
    const story = stories[0];
    const storyTitle = lang === "ar" ? story?.successStoryContent?.titleAr : story?.successStoryContent?.titleEn;
    const storySummary = lang === "ar" ? story?.successStoryContent?.summaryAr : story?.successStoryContent?.summaryEn;
    const storyImage = story?.featuredImage?.node?.sourceUrl || "/images/academy/player-at-net.jpg";
    body = (
      <>
        <div className="pdf-story-layout"><Image src={storyImage} alt={lang === "en" ? "Supplied academy player image" : "صورة لاعب من أكاديمية دايموند"} width={1000} height={1200} unoptimized /><article><p className="eyebrow">PLAYER STORIES / 01</p><h2>{plainText(storyTitle) || (lang === "en" ? "BEHIND THE NET." : "خلف المرمى.")}</h2><p>{plainText(storySummary) || (lang === "en" ? "A closer look at the habits that make a young footballer: showing up, practicing with focus and growing in confidence." : "نظرة أقرب إلى العادات التي تصنع لاعب كرة قدم شاباً: الحضور والممارسة والتركيز والنمو بثقة.")}</p><small>{lang === "en" ? "PHOTO SOURCE: SUPPLIED ACADEMY IMAGE. NO PRIVATE PROFILE OR PERFORMANCE RECORD IS SHARED." : "مصدر الصورة: صورة أكاديمية مقدمة. لا يتم مشاركة ملف خاص أو سجل أداء."}</small></article></div>
        <div className="pdf-story-steps"><p className="eyebrow">{copy.section}</p><h2>{copy.groupTitle}</h2>{[
          ["01", lang === "en" ? "Show up" : "الحضور", lang === "en" ? "Building a routine is the first step to developing as a player." : "بناء الروتين هو الخطوة الأولى للتطور كلاعب."],
          ["02", lang === "en" ? "Find your touch" : "إتقان اللمسة", lang === "en" ? "Regular ball work makes space for confidence and better decisions." : "العمل المنتظم بالكرة يفتح المجال بثقة واتخاذ قرارات أفضل."],
          ["03", lang === "en" ? "Reflect and repeat" : "التأمل والتكرار", lang === "en" ? "Coach feedback turns each session into a clear next step." : "تحول ملاحظات المدرب كل حصة إلى خطوة واضحة تالية."],
        ].map(([number, title, description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
      </>
    );
  } else {
    const faqsStatic = lang === "en" ? [
      ["How do I book a trial?", "Use the registration form to submit your interest. The academy will confirm available sessions."],
      ["Which age group is right for my child?", "Age bands and eligibility will be confirmed by the academy."],
      ["What should players bring?", "The academy will share the appropriate equipment and preparation details."],
      ["Where do sessions take place?", "The training location is awaiting confirmation."],
      ["How do I contact the academy?", "Contact details will be added once verified."],
    ] : [
      ["كيف أحجز تجربة تدريبية؟", "استخدم نموذج التسجيل لإبداء اهتمامك. ستؤكد الأكاديمية الجلسات المتاحة."],
      ["ما الفئة العمرية المناسبة لطفلي؟", "الفئات العمرية وشروط الأهلية بانتظار تأكيد الأكاديمية."],
      ["ما الذي ينبغي على اللاعبين إحضاره؟", "ستشارك الأكاديمية تفاصيل المعدات والاستعداد المناسبة."],
      ["أين تتم الجلسات؟", "موقع التدريب بانتظار التأكيد."],
      ["كيف أتواصل مع الأكاديمية؟", "سيتم إضافة معلومات التواصل بعد التحقق."],
    ];
    const dynamicFaqs = faqs.map((item) => ({
      question: plainText(lang === "ar" ? item.faqContent?.questionAr : item.faqContent?.questionEn),
      answer: plainText(lang === "ar" ? item.faqContent?.answerAr : item.faqContent?.answerEn),
    })).filter((item) => item.question);
    body = <div className="pdf-faq-list">{dynamicFaqs.length ? dynamicFaqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>) : faqsStatic.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>;
  }

  return (
    <>
      <SiteHeader lang={lang} settings={settings} pathname={pathname} />
      <main>
        <section className="page-hero pdf-public-hero" style={{ backgroundImage: "linear-gradient(90deg, rgba(5,6,6,.94), rgba(5,6,6,.25)), url('/images/pdf-stage5/contact-pitch.jpeg')" }}>
          <div className="page-hero-content"><p className="eyebrow">{copy.eyebrow}</p><h1>{copy.title}</h1><p className="page-lead">{copy.intro}</p>{screen !== "faq" ? <Link className="button button-primary" href={publicPath(lang, "player-registration")}>{p.registerInterest} ↗</Link> : <Link className="button button-primary" href={publicPath(lang, "player-registration")}>{p.startRegistration} ↗</Link>}</div>
        </section>
        <section className="section section-dark pdf-public-screen"><div className="content-container">{body}</div></section>
      </main>
      <SiteFooter lang={lang} settings={settings} />
    </>
  );
}
