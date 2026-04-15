import Link from "next/link";
import { notFound } from "next/navigation";
import { getServicesForLocale } from "@/lib/data-locale";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { services } from "@/lib/data";
import { openGraphTwitterForPage } from "@/lib/seo-helpers";
import type { Metadata } from "next";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  const out: { locale: Locale; slug: string }[] = [];
  for (const locale of locales) {
    for (const s of services) {
      out.push({ locale, slug: s.slug });
    }
  }
  return out;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    return {};
  }
  const list = getServicesForLocale(locale);
  const service = list.find((s) => s.slug === slug);
  if (!service) {
    return { title: "Service" };
  }
  const l = locale as Locale;
  const title = `${service.title} | luxbit`;
  return {
    title,
    description: service.description,
    alternates: {
      canonical: `/${locale}/services/${slug}`,
      languages: {
        en: `/en/services/${slug}`,
        hr: `/hr/services/${slug}`,
      },
    },
    ...openGraphTwitterForPage(l, `/${locale}/services/${slug}`, title, service.description),
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const list = getServicesForLocale(locale);
  const service = list.find((s) => s.slug === slug);
  if (!service) {
    notFound();
  }

  const t = getMessages(locale);

  return (
    <main className="min-h-screen bg-[#111111] px-6 py-16 md:px-10">
      <div className="container-luxbit">
        <Link
          href={`/${locale}`}
          className="mb-10 inline-block text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
        >
          {t.servicePage.backHome}
        </Link>

        <p className="text-xs tracking-[0.2em] text-cyan-300">{t.servicePage.kicker}</p>
        <h1 className="mt-3 text-3xl font-semibold md:text-4xl">{service.title}</h1>
        <p className="mt-2 text-sm text-zinc-400">{service.focus}</p>
        <p className="mt-8 max-w-2xl leading-relaxed text-zinc-300">{service.description}</p>
        <p className="mt-6 max-w-2xl leading-relaxed text-zinc-400">{service.placeholderBody}</p>

        <Link
          href={`/${locale}#services`}
          className="mt-10 inline-block text-sm text-cyan-300 transition-colors hover:text-cyan-200"
        >
          {t.servicePage.backServices}
        </Link>
      </div>
    </main>
  );
}
