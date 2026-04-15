import type { Locale } from "@/lib/i18n";

/** Swap /en ↔ /hr while keeping the rest of the path. */
export function replaceLocaleInPath(pathname: string, newLocale: Locale): string {
  const pathWithoutLocale = pathname.replace(/^\/(en|hr)(?=\/|$)/i, "") || "/";
  if (pathWithoutLocale === "/") {
    return `/${newLocale}`;
  }
  return `/${newLocale}${pathWithoutLocale}`;
}
