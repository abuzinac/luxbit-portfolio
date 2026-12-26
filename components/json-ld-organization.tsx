import { getSiteUrl } from "@/lib/site";
import type { Locale } from "@/lib/i18n";

type Props = { locale: Locale };

export default function JsonLdOrganization({ locale }: Props) {
  const base = getSiteUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Andrija Buzinac",
    url: `${base}/${locale}`,
    sameAs: ["https://github.com/abuzinac"],
    description:
      locale === "hr"
        ? "Tehničar specijalist u HŽ Infri i izvanredni student programskog inženjerstva; gradi luxBit, web razvoj i softver s naglaskom na sigurnost."
        : "Specialist technician at HŽ Infra and part-time software engineering student building luxBit: web development and security-minded software.",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
