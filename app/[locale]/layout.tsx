import JsonLdOrganization from "@/components/json-ld-organization";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { openGraphTwitterForPage } from "@/lib/seo-helpers";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }
  const m = getMessages(locale);
  const l = locale as Locale;
  return {
    title: m.meta.title,
    description: m.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        hr: "/hr",
      },
    },
    ...openGraphTwitterForPage(l, `/${locale}`, m.meta.title, m.meta.description),
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  return (
    <>
      <JsonLdOrganization locale={locale as Locale} />
      {children}
    </>
  );
}
