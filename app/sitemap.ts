import type { MetadataRoute } from "next";
import { BLOG_SLUGS } from "@/lib/blog/articles";
import { services } from "@/lib/data";
import { locales } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const modified = new Date();
  const out: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    out.push({
      url: `${base}/${locale}`,
      lastModified: modified,
      changeFrequency: "weekly",
      priority: 1,
    });
    out.push({
      url: `${base}/${locale}/about`,
      lastModified: modified,
      changeFrequency: "monthly",
      priority: 0.85,
    });
    out.push({
      url: `${base}/${locale}/blog`,
      lastModified: modified,
      changeFrequency: "weekly",
      priority: 0.8,
    });

    for (const slug of BLOG_SLUGS) {
      out.push({
        url: `${base}/${locale}/blog/${slug}`,
        lastModified: modified,
        changeFrequency: "monthly",
        priority: 0.75,
      });
    }

    for (const s of services) {
      out.push({
        url: `${base}/${locale}/services/${s.slug}`,
        lastModified: modified,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  return out;
}
