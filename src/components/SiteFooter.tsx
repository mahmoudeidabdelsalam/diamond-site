import Link from "next/link";
import Image from "next/image";
import type { Language } from "@/src/lib/translations";
import { messages } from "@/src/lib/translations";
import type { AcademySettings } from "@/src/lib/types";
import { publicPath } from "@/src/lib/routes";

export function SiteFooter({ lang, settings }: { lang: Language; settings: AcademySettings | null }) {
  const t = messages[lang];
  const academyName = (lang === "ar" ? settings?.academyNameAr : settings?.academyNameEn) || t.academyName;

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <div className="brand footer-brand">
            <Image className="brand-mark" src="/images/brand/diamond-crest.jpg" alt="" width={48} height={48} />
            <span className="brand-copy"><strong>{academyName || "Diamond Football Academy"}</strong></span>
          </div>
        </div>
        <nav aria-label={t.footerLinks}>
          <Link href={publicPath(lang, "about")}>{t.about}</Link>
          <Link href={publicPath(lang, "programs")}>{t.programs}</Link>
          <Link href={publicPath(lang, "age-groups")}>{t.ageGroups}</Link>
          <Link href={publicPath(lang, "coaches")}>{t.coaches}</Link>
          <Link href={publicPath(lang, "news")}>{t.news}</Link>
        </nav>
        <nav aria-label={t.contactLinks}>
          <Link href={publicPath(lang, "gallery")}>{t.gallery}</Link>
          <Link href={publicPath(lang, "contact")}>{t.contact}</Link>
          <Link href={publicPath(lang, "player-registration")}>{t.registration}</Link>
        </nav>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {academyName}</span><Link href={publicPath(lang, "contact")}>{t.footerContact}</Link></div>
    </footer>
  );
}
