import Link from "next/link";
import { notFound } from "next/navigation";
import { listBlogArticles } from "@/lib/blog/articles";
import { isLocale, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { openGraphTwitterForPage } from "@/lib/seo-helpers";
import type { Metadata } from "next";

type Props = { params: Promise<{ locale: string }> };

function formatDate(iso: string, locale: Locale) {
  const d = new Date(`${iso}T12:00:00`);
  return d.toLocaleDateString(locale === "hr" ? "hr-HR" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }
  const t = getMessages(locale);
  const l = locale as Locale;
  return {
    title: t.blogIndex.metaTitle,
    description: t.blogIndex.metaDescription,
    alternates: {
      canonical: `/${locale}/blog`,
      languages: { en: "/en/blog", hr: "/hr/blog" },
    },
    ...openGraphTwitterForPage(
      l,
      `/${locale}/blog`,
      t.blogIndex.metaTitle,
      t.blogIndex.metaDescription,
    ),
  };
}

export default async function BlogIndexPage({ params }: Props) {
  const { locale: l } = await params;
  if (!isLocale(l)) {
    notFound();
  }

  const locale = l as Locale;
  const t = getMessages(locale);
  const posts = listBlogArticles(locale);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#111111] px-6 py-14 md:px-10 md:py-20">
      <div className="pointer-events-none absolute inset-0 opacity-25">
        <div className="digital-grid absolute inset-0" />
      </div>

      <div className="container-luxbit relative max-w-3xl">
        <Link
          href={`/${locale}`}
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
        >
          <span aria-hidden>←</span> {locale === "hr" ? "Početna" : "Home"}
        </Link>

        <header className="glass rounded-2xl border-cyan-400/20 p-6 md:p-10">
          <p className="text-xs font-medium tracking-[0.22em] text-cyan-300">LUXBIT · BLOG</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-50 md:text-4xl">
            {t.blogIndex.pageTitle}
          </h1>
          <p className="mt-3 max-w-xl text-zinc-400">{t.blogIndex.pageSubtitle}</p>
          <div className="mt-5 h-px max-w-xs bg-gradient-to-r from-cyan-400/50 to-transparent" />
        </header>

        <ul className="mt-10 flex flex-col gap-4">
          {posts.length === 0 ? (
            <li className="text-zinc-500">{t.blogIndex.empty}</li>
          ) : (
            posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/${locale}/blog/${post.slug}`}
                  className="group glass block rounded-2xl border border-white/10 p-6 transition-all hover:border-cyan-400/30 md:p-8"
                >
                  <time
                    dateTime={post.dateIso}
                    className="text-xs font-medium uppercase tracking-wide text-zinc-500"
                  >
                    {t.blogIndex.publishedLabel} · {formatDate(post.dateIso, locale)}
                  </time>
                  <h2 className="mt-3 text-xl font-semibold text-zinc-50 transition-colors group-hover:text-cyan-200 md:text-2xl">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-base">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 inline-block text-sm font-medium text-cyan-300 transition-colors group-hover:text-cyan-200">
                    {t.blogIndex.readArticle} →
                  </span>
                </Link>
              </li>
            ))
          )}
        </ul>
      </div>
    </main>
  );
}
