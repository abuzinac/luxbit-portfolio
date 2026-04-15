import Link from "next/link";
import { notFound } from "next/navigation";
import BlogArticleBody from "@/components/blog-article-body";
import {
  BLOG_SLUGS,
  getBlogArticle,
  isBlogSlug,
  type BlogSlug,
} from "@/lib/blog/articles";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { openGraphTwitterForPage } from "@/lib/seo-helpers";
import type { Metadata } from "next";

type Props = { params: Promise<{ locale: string; slug: string }> };

function formatDate(iso: string, locale: Locale) {
  const d = new Date(`${iso}T12:00:00`);
  return d.toLocaleDateString(locale === "hr" ? "hr-HR" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export async function generateStaticParams() {
  const out: { locale: Locale; slug: BlogSlug }[] = [];
  for (const locale of locales) {
    for (const slug of BLOG_SLUGS) {
      out.push({ locale, slug });
    }
  }
  return out;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isBlogSlug(slug)) {
    return {};
  }
  const article = getBlogArticle(slug, locale);
  if (!article) {
    return {};
  }
  const l = locale as Locale;
  return {
    title: article.metaTitle,
    description: article.metaDescription,
    alternates: {
      canonical: `/${locale}/blog/${slug}`,
      languages: { en: `/en/blog/${slug}`, hr: `/hr/blog/${slug}` },
    },
    ...openGraphTwitterForPage(
      l,
      `/${locale}/blog/${slug}`,
      article.metaTitle,
      article.metaDescription,
    ),
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { locale: l, slug } = await params;
  if (!isLocale(l) || !isBlogSlug(slug)) {
    notFound();
  }

  const locale = l as Locale;
  const article = getBlogArticle(slug, locale);
  if (!article) {
    notFound();
  }

  const t = getMessages(locale);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#111111] px-6 py-14 md:px-10 md:py-20">
      <div className="pointer-events-none absolute inset-0 opacity-25">
        <div className="digital-grid absolute inset-0" />
      </div>

      <article className="container-luxbit relative max-w-3xl">
        <nav className="mb-8 flex flex-wrap gap-4 text-sm">
          <Link
            href={`/${locale}`}
            className="font-medium text-cyan-300 transition-colors hover:text-cyan-200"
          >
            ← {locale === "hr" ? "Početna" : "Home"}
          </Link>
          <Link
            href={`/${locale}/blog`}
            className="font-medium text-zinc-500 transition-colors hover:text-cyan-300"
          >
            {t.blogIndex.backToBlog}
          </Link>
        </nav>

        <header className="glass rounded-2xl border-cyan-400/20 p-6 md:p-10">
          <p className="text-xs font-medium tracking-[0.22em] text-cyan-300">LUXBIT · BLOG</p>
          <time
            dateTime={article.dateIso}
            className="mt-4 block text-sm text-zinc-500"
          >
            {t.blogIndex.publishedLabel} · {formatDate(article.dateIso, locale)}
          </time>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-50 md:text-4xl">
            {article.title}
          </h1>
          <p className="mt-4 text-lg text-zinc-400">{article.excerpt}</p>
        </header>

        <div className="glass mt-8 rounded-2xl border border-white/10 p-6 md:p-10">
          <BlogArticleBody blocks={article.blocks} />
        </div>

        <div className="glass cyan-glow mt-8 flex flex-col gap-4 rounded-2xl border-cyan-400/25 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
          <p className="text-sm text-zinc-400">{t.blogIndex.postFooterHint}</p>
          <Link
            href={`/${locale}#contact`}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg border border-cyan-300/70 bg-cyan-300/10 px-6 text-sm font-medium text-cyan-100 transition-colors hover:bg-cyan-300/20"
          >
            {t.blogIndex.postFooterCta}
          </Link>
        </div>
      </article>
    </main>
  );
}
