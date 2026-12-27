"use client";

import { useEffect } from "react";
import type { Language } from "@/src/lib/translations";

export function SetDocumentLanguage({ lang }: { lang: Language }) {
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  return null;
}
