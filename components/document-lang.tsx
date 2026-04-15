"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { defaultLocale, isLocale } from "@/lib/i18n";

/** Syncs <html lang> with the first path segment (en | hr). */
export default function DocumentLang() {
  const pathname = usePathname();
  const seg = pathname.split("/").filter(Boolean)[0];
  const locale = isLocale(seg) ? seg : defaultLocale;

  useEffect(() => {
    document.documentElement.lang = locale === "hr" ? "hr" : "en";
  }, [locale]);

  return null;
}
