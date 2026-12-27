export type PublicLanguage = "en" | "ar";

export const publicSections = [
  "about",
  "programs",
  "coaches",
  "gallery",
  "news",
  "contact",
  "player-registration",
  "age-groups",
  "facilities",
  "matches",
  "stories",
  "faq",
  "programs/development",
  "coaches/head-coach",
] as const;

export type PublicSection = (typeof publicSections)[number];

export function publicPath(lang: PublicLanguage, section?: string, hash = "") {
  const base = lang === "ar" ? `/ar${section ? `/${section}` : ""}` : `/${section || ""}`;
  return `${base === "/" ? "/" : base.replace(/\/$/, "")}${hash}`;
}

export function alternatePublicPath(lang: PublicLanguage, currentPath: string) {
  let path = currentPath.split(/[?#]/)[0];
  let hash = "";
  const hashIndex = currentPath.indexOf("#");
  if (hashIndex >= 0) hash = currentPath.slice(hashIndex);

  if (path === "/en") path = "/";
  else if (path.startsWith("/en/")) path = path.slice(4);
  else if (path.startsWith("/ar/")) path = path.slice(4);
  else if (path === "/ar") path = "/";

  if (path && !path.startsWith("/")) path = `/${path}`;

  const section = path === "/" ? undefined : path.slice(1);
  if (section && !(publicSections as readonly string[]).includes(section) && !section.startsWith("en/") && !section.startsWith("ar/")) {
    return publicPath(lang);
  }

  return publicPath(lang, section, hash);
}

export function isPublicSection(value: string): value is PublicSection {
  return (publicSections as readonly string[]).includes(value);
}
