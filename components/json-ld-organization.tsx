import { getSiteUrl } from "@/lib/site";
import type { Locale } from "@/lib/i18n";

type Props = { locale: Locale };

export default function JsonLdOrganization({ locale }: Props) {
  const base = getSiteUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "luxbit",
    url: `${base}/${locale}`,
    description:
      locale === "hr"
        ? "Web, desktop i cyber sigurnost — siguran, skalabilan softver."
        : "Web, desktop & cyber security — secure, scalable software.",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
