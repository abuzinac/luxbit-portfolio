import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { openGraphTwitterForPage } from "@/lib/seo-helpers";
import type { Metadata } from "next";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }
  const t = getMessages(locale);
  const l = locale as Locale;
  return {
    title: t.aboutPage.metaTitle,
    description: t.aboutPage.metaDescription,
    alternates: {
      canonical: `/${locale}/about`,
      languages: { en: "/en/about", hr: "/hr/about" },
    },
    ...openGraphTwitterForPage(
      l,
      `/${locale}/about`,
      t.aboutPage.metaTitle,
      t.aboutPage.metaDescription,
    ),
  };
}

function SectionTitle({
  emoji,
  children,
}: {
  emoji: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 md:gap-4">
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/5 text-lg shadow-[0_0_24px_-8px_rgba(0,255,255,0.35)] md:h-12 md:w-12 md:text-xl"
        aria-hidden
      >
        {emoji}
      </span>
      <h2 className="pt-1 text-xl font-semibold leading-snug tracking-tight text-zinc-50 md:text-2xl">
        {children}
      </h2>
    </div>
  );
}

export default async function AboutPage({ params }: Props) {
  const { locale: l } = await params;
  if (!isLocale(l)) {
    notFound();
  }

  const locale = l as Locale;
  const t = getMessages(locale);
  const a = t.aboutPage;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#111111] px-6 py-14 md:px-10 md:py-20">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="digital-grid absolute inset-0" />
      </div>

      <div className="container-luxbit relative max-w-4xl">
        <Link
          href={`/${locale}`}
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
        >
          <span aria-hidden>←</span> {locale === "hr" ? "Početna" : "Home"}
        </Link>

        <header className="glass relative overflow-hidden rounded-2xl border-cyan-400/20 p-6 md:p-10">
          <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-cyan-400/10 blur-3xl" />
          <p className="text-xs font-medium tracking-[0.22em] text-cyan-300">LUXBIT</p>
          <h1 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-zinc-50 md:text-4xl">
            {a.pageTitle}
          </h1>
          <div className="mt-4 h-px max-w-xs bg-gradient-to-r from-cyan-400/50 to-transparent" />
        </header>

        <article className="mt-8 flex flex-col gap-6 md:gap-8">
          <section className="glass rounded-2xl border border-white/10 p-6 transition-colors hover:border-cyan-400/20 md:p-8">
            <SectionTitle emoji={a.whoLead}>{a.whoTitle}</SectionTitle>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-zinc-300 md:text-base">
              {a.whoParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>

          <section className="glass rounded-2xl border border-white/10 p-6 md:p-8">
            <SectionTitle emoji={a.offerLead}>{a.offerTitle}</SectionTitle>
            <p className="mt-6 text-[15px] leading-relaxed text-zinc-400 md:text-base">
              {a.offerIntro}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {a.offerItems.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col rounded-xl border border-cyan-400/15 bg-[#141414] p-4 transition-all hover:border-cyan-400/35 hover:shadow-[0_0_28px_-12px_rgba(0,255,255,0.25)]"
                >
                  <span className="text-xs font-semibold uppercase tracking-wide text-cyan-300/90">
                    {item.label}
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="glass rounded-2xl border border-white/10 p-6 md:p-8">
            <SectionTitle emoji={a.audienceLead}>{a.audienceTitle}</SectionTitle>
            <p className="mt-6 text-[15px] leading-relaxed text-zinc-400 md:text-base">
              {a.audienceIntro}
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {a.audienceItems.map((item, i) => (
                <li
                  key={i}
                  className="flex gap-3 rounded-xl border border-white/8 bg-black/25 px-4 py-3 text-sm leading-relaxed text-zinc-300 md:text-[15px]"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80 shadow-[0_0_8px_rgba(0,255,255,0.5)]"
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="glass rounded-2xl border border-white/10 p-6 md:p-8">
            <SectionTitle emoji={a.whyLead}>{a.whyTitle}</SectionTitle>
            <p className="mt-6 text-[15px] leading-relaxed text-zinc-400 md:text-base">
              {a.whyIntro}
            </p>
            <ul className="mt-6 flex flex-col gap-4">
              {a.whyItems.map((item) => (
                <li
                  key={item.label}
                  className="rounded-xl border border-cyan-400/12 bg-gradient-to-br from-white/[0.04] to-transparent p-5 text-zinc-300 transition-colors hover:border-cyan-400/25"
                >
                  <span className="text-sm font-semibold text-cyan-200">{item.label}</span>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </article>

        <div className="glass cyan-glow mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border-cyan-400/25 p-6 sm:flex-row sm:items-center md:p-8">
          <p className="text-sm text-zinc-400">{a.ctaFooterHint}</p>
          <Link
            href={`/${locale}#contact`}
            className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center rounded-lg border border-cyan-300/70 bg-cyan-300/15 px-8 text-sm font-medium text-cyan-100 transition-all hover:bg-cyan-300/25 sm:w-auto"
          >
            {a.cta}
          </Link>
        </div>
      </div>
    </main>
  );
}
