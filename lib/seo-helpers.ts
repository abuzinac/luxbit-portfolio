import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";

/** Relative path starting with / — resolved with metadataBase. */
export function openGraphTwitterForPage(
  locale: Locale,
  path: string,
  title: string,
  description: string,
): Pick<Metadata, "openGraph" | "twitter"> {
  const ogLocale = locale === "hr" ? "hr_HR" : "en_US";
  const altLocale = locale === "hr" ? "en_US" : "hr_HR";
  return {
    openGraph: {
      title,
      description,
      url: path,
      siteName: "luxbit",
      type: "website",
      locale: ogLocale,
      alternateLocale: [altLocale],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
