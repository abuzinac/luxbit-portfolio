import type { Locale } from "@/lib/i18n";

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "img"; src: string; alt: string; caption?: string };

export type BlogArticle = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  dateIso: string;
  excerpt: string;
  blocks: ArticleBlock[];
};

export const BLOG_SLUGS = ["web-security-small-business"] as const;
export type BlogSlug = (typeof BLOG_SLUGS)[number];

export function isBlogSlug(value: string): value is BlogSlug {
  return BLOG_SLUGS.includes(value as BlogSlug);
}

const webSecuritySmallBusinessEn: BlogArticle = {
  metaTitle: "Why web security matters for small businesses | luxbit",
  metaDescription:
    "Small companies are prime targets for automated attacks. Here is why web security is business continuity—not an IT luxury.",
  title: "Why web security matters for small businesses",
  dateIso: "2026-04-15",
  excerpt:
    "A brochure site still handles contact forms, cookies, and trust. Here is how attackers see small businesses—and what to do first.",
  blocks: [
    {
      type: "p",
      text: "Many small business owners assume cyber attacks only hit banks and global brands. In reality, automated scanners probe every public website, and smaller teams are often easier to breach because there is no dedicated security staff. Your website is not “just marketing”—it is part of your risk surface.",
    },
    {
      type: "img",
      src: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80",
      alt: "Abstract digital security and padlock concept on a screen",
      caption: "Placeholder image — replace with your own asset later.",
    },
    {
      type: "h2",
      text: "Trust and reputation",
    },
    {
      type: "p",
      text: "If your site is defaced, serves malware, or leaks customer data, the damage is immediate: lost trust, chargebacks, and hours spent on recovery instead of sales. For a small brand, reputation is a large part of the value you sell—security protects that asset.",
    },
    {
      type: "h2",
      text: "Legal and compliance pressure",
    },
    {
      type: "p",
      text: "Collecting emails, running analytics, or processing EU visitors brings expectations under GDPR and similar rules. You do not need a giant compliance programme on day one, but you do need sensible defaults: clear consent, data minimisation, and secure handling of anything that identifies a person.",
    },
    {
      type: "h2",
      text: "Business continuity",
    },
    {
      type: "p",
      text: "Ransomware, credential stuffing, and simple misconfigurations can take a site offline for days. For a small company, that can mean missed leads and stalled operations. Prevention and backups are cheaper than emergency recovery.",
    },
    {
      type: "h2",
      text: "Practical first steps",
    },
    {
      type: "ul",
      items: [
        "Keep software and dependencies updated; turn on automatic security patches where safe.",
        "Use HTTPS everywhere and enforce strong authentication for any admin surface.",
        "Separate production secrets from code; never commit API keys to a repository.",
        "Limit who has access to hosting and DNS; revoke ex-employee access promptly.",
        "Run periodic backups and test a restore—an untested backup is a gamble.",
      ],
    },
    {
      type: "p",
      text: "You do not need enterprise tooling on day one—you need clarity: know what you expose to the internet, reduce the blast radius, and fix high-impact issues first. When you are ready, a focused security review can turn “we hope it is fine” into a concrete checklist.",
    },
  ],
};

const webSecuritySmallBusinessHr: BlogArticle = {
  metaTitle: "Zašto je sigurnost weba važna malim poduzetnicima | luxbit",
  metaDescription:
    "Mala tvrtka nije premala za napad. Zašto je sigurnost weba dio poslovnog kontinuiteta i što napraviti prvo.",
  title: "Zašto je sigurnost weba važna malim poduzetnicima",
  dateIso: "2026-04-15",
  excerpt:
    "Čak i jednostavna stranica obrađuje upite, kolačiće i povjerenje posjetitelja. Evo kako napadači vide male tvrtke i što prvo poduzeti.",
  blocks: [
    {
      type: "p",
      text: "Mnogi vlasnici malih tvrtki misle da cyber napadi pogađaju samo banke i velike brendove. U praksi, automatizirani skeneri isprobavaju svaku javnu stranicu, a manji timovi često nemaju posvećenu osobu za sigurnost—što ih čini lakšim ciljem. Web nije „samo marketing“: dio je površine koju treba štititi.",
    },
    {
      type: "img",
      src: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80",
      alt: "Apstraktni prikaz digitalne sigurnosti i lokota na ekranu",
      caption: "Privremena slika — kasnije zamijenite vlastitom.",
    },
    {
      type: "h2",
      text: "Povjerenje i reputacija",
    },
    {
      type: "p",
      text: "Ako se stranica defacea, širi zlonamjerni softver ili procuri podatak o korisniku, šteta je odmah vidljiva: gubitak povjerenja, povrati plaćanja i sati provedeni na sanaciji umjesto u prodaji. Za mali brend reputacija je velik dio vrijednosti—sigurnost štiti taj kapital.",
    },
    {
      type: "h2",
      text: "Zakonski okvir i očekivanja",
    },
    {
      type: "p",
      text: "Prikupljanje e-pošte, analitike ili podataka posjetitelja iz EU-a povlači očekivanja u skladu s GDPR-om i sličnim pravilima. Ne treba vam odmah enterprise usklađenost, ali trebaju razumni defaulti: jasna privola, što manje podataka i sigurno rukovanje svega što može identificirati osobu.",
    },
    {
      type: "h2",
      text: "Poslovni kontinuitet",
    },
    {
      type: "p",
      text: "Ransomware, pokušaji prijave s ukradenim lozinkama i jednostavne pogreške u konfiguraciji mogu stranicu držati nedostupnom danima. Za malu tvrtku to znači propuštene upite i zaustavljen posao. Prevencija i sigurnosne kopije jeftinije su od hitnog oporavka.",
    },
    {
      type: "h2",
      text: "Što možete napraviti prvi dan",
    },
    {
      type: "ul",
      items: [
        "Redovito ažurirajte softver i ovisnosti; gdje je sigurno, uključite automatske sigurnosne zakrpe.",
        "Koristite HTTPS posvuda i jaku autentifikaciju za administraciju.",
        "Tajne (API ključevi) držite izvan koda i repozitorija.",
        "Ograničite tko ima pristup hostingu i DNS-u; uklonite pristup bivšim suradnicima.",
        "Radi sigurnosne kopije i barem jednom isprobajte obnovu—neprovjerena kopija je kocka.",
      ],
    },
    {
      type: "p",
      text: "Ne trebate odmah skup alat—trebate jasnoću: znati što izlažete internetu, smanjiti štetu ako nešto pođe po zlu i prvo riješiti stavke s velikim učinkom. Kad budete spremni, fokusirana sigurnosna revizija pretvara „nadamo se da je u redu“ u konkretan popis zadataka.",
    },
  ],
};

const bySlug = {
  "web-security-small-business": {
    en: webSecuritySmallBusinessEn,
    hr: webSecuritySmallBusinessHr,
  },
} as const;

export function getBlogArticle(slug: string, locale: Locale): BlogArticle | null {
  const entry = bySlug[slug as BlogSlug];
  if (!entry) {
    return null;
  }
  return entry[locale] ?? entry.en;
}

export function listBlogArticles(locale: Locale): {
  slug: BlogSlug;
  title: string;
  excerpt: string;
  dateIso: string;
}[] {
  return BLOG_SLUGS.map((slug) => {
    const article = bySlug[slug][locale] ?? bySlug[slug].en;
    return {
      slug,
      title: article.title,
      excerpt: article.excerpt,
      dateIso: article.dateIso,
    };
  });
}
