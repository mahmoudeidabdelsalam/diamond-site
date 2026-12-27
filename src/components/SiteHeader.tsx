import Link from "next/link";
import Image from "next/image";
import type { Language } from "@/src/lib/translations";
import { messages } from "@/src/lib/translations";
import type { AcademySettings } from "@/src/lib/types";
import { publicPath } from "@/src/lib/routes";

const navItems = [
  ["", "home"], ["about", "about"], ["programs", "programs"], ["age-groups", "ageGroups"],
  ["coaches", "coaches"], ["gallery", "gallery"], ["news", "news"], ["contact", "contact"],
] as const;

export function languageUrl(lang: Language, pathname: string): string {
  const hashIndex = pathname.indexOf("#");
  const hash = hashIndex >= 0 ? pathname.slice(hashIndex) : "";
  let path = pathname.split(/[?#]/)[0];

  if (path === "/" || path === "/en") path = "";
  else if (path.startsWith("/en/")) path = path.slice(4);
  else if (path === "/ar") path = "";
  else if (path.startsWith("/ar/")) path = path.slice(4);
  else if (path.startsWith("/")) path = path.slice(1);

  const validSections = ["about", "programs", "coaches", "gallery", "news", "contact", "player-registration", "age-groups", "facilities", "matches", "stories", "faq", "programs/development", "coaches/head-coach"];
  if (path && !validSections.includes(path)) path = "";

  return publicPath(lang, path || undefined, hash);
}

export function SiteHeader({ lang, settings, pathname = "" }: { lang: Language; settings: AcademySettings | null; pathname?: string }) {
  const t = messages[lang];
  const switchLang: Language = lang === "ar" ? "en" : "ar";
  const academyName = (lang === "ar" ? settings?.academyNameAr : settings?.academyNameEn) || t.academyName;
  const nav = navItems.map(([slug, key]) => (
    <Link key={key} href={publicPath(lang, slug || undefined)}>{t[key]}</Link>
  ));
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href={publicPath(lang)} aria-label={academyName}>
          <Image className="brand-mark" src="/images/brand/diamond-crest.jpg" alt="" width={48} height={48} priority />
          <span className="brand-copy">
            <strong>{academyName || "Diamond Football Academy"}</strong>
            <small>{t.brandSubtitle}</small>
          </span>
        </Link>
        <nav className="main-nav" aria-label={t.primaryNavigation}>
          {nav}
        </nav>
        <div className="header-actions">
          <Link className="language-switch" href={languageUrl(switchLang, pathname)}>{t.language}</Link>
          <Link className="header-cta" href={publicPath(lang, "player-registration")}>{t.registration}<span aria-hidden="true">↗</span></Link>
          <details className="mobile-menu">
            <summary aria-label={t.menu}><span>{t.menu}</span></summary>
            <nav aria-label={t.primaryNavigation}>
              {nav}
              <Link className="mobile-language-switch" href={languageUrl(switchLang, pathname)}>{t.language}</Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
