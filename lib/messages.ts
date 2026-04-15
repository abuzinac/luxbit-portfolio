import type { Locale } from "./i18n";

export type Messages = typeof messagesEn;

const messagesEn = {
  meta: {
    title: "luxbit | Web, Desktop & Cyber Security",
    description:
      "Luxbit builds secure, scalable web and desktop software with a cyber security-first mindset.",
  },
  nav: {
    brand: "luxbit",
    about: "About",
    blog: "Blog",
    services: "Services",
    projects: "Projects",
    security: "Security",
    contact: "Contact",
    openMenuAria: "Open navigation menu",
    closeMenuAria: "Close navigation menu",
    menuLabel: "Menu",
    mobileNavPages: "Pages",
    mobileNavSections: "Home sections",
    mobileLanguageLabel: "Language",
  },
  hero: {
    kicker: "LUXBIT",
    headline: "Securing the Digital Frontier. Building the Future.",
    tagline: "Web | Desktop | Cyber Security",
    ctaPrimary: "Discuss Your Project",
    ctaSecondary: "Explore My Work",
  },
  terminal: {
    title: "AUTONOMOUS SECURITY SCAN",
    lines: [
      "Initializing Luxbit security engine...",
      "Checking vulnerabilities...",
      "Scanning dependency signatures...",
      "SSL verified",
      "Firewall active",
      "Penetration surface minimized",
      "Code audit passed",
      "Threat model synchronized",
      "Runtime guards enabled",
      "System integrity: stable",
    ],
  },
  services: {
    sectionTitle: "Services",
    learnMore: "Learn More",
    items: {
      "web-development": {
        title: "Web Development",
        focus: "Performance & SEO",
        description:
          "Modern frontends and APIs engineered for speed: Core Web Vitals, caching, and technical SEO so your product loads fast and ranks with intent.",
        placeholderBody:
          "This placeholder page will showcase Luxbit’s approach to performance budgets, rendering strategies, schema and metadata, and measurable SEO outcomes. Replace with case studies and live metrics when ready.",
      },
      "desktop-applications": {
        title: "Desktop Applications",
        focus: "Cross-platform (Windows / Mac) with Tauri",
        description:
          "Native-feeling desktop clients for Windows and macOS built with Tauri—small binaries, strong defaults, and UX that respects the OS.",
        placeholderBody:
          "This placeholder will outline Tauri-based delivery pipelines, code signing, auto-update strategy, and how Luxbit keeps desktop surfaces secure without sacrificing performance.",
      },
      "cyber-security": {
        title: "Cyber Security",
        focus: "Security audits & penetration testing",
        description:
          "Adversarial validation of your stack: scoped pen tests, threat modeling support, and pragmatic hardening so serious issues are found before attackers are.",
        placeholderBody:
          "This placeholder will summarize methodology, reporting format, remediation priorities, and how Luxbit combines audits with secure development practices.",
      },
    },
  },
  projects: {
    sectionTitle: "Projects",
    liveDemo: "Live Demo",
    github: "GitHub",
    items: [
      {
        title: "Aegis Commerce Platform",
        description:
          "A secure B2B platform built for high-volume transactions, hardened authentication, and resilient architecture.",
      },
      {
        title: "PulseDesk Command Center",
        description:
          "A desktop operations hub for real-time monitoring, encrypted local storage, and clean incident workflows.",
      },
      {
        title: "Sentinel Audit Engine",
        description:
          "An automated analysis service for CI pipelines that catches risky patterns before deployment.",
      },
    ],
  },
  security: {
    label: "SECURITY",
    heading: "Built with a security posture, not a checkbox",
    intro:
      "Whether it's a web app, desktop client, or a review of what you already run—security is part of delivery, not an afterthought.",
    practices: [
      {
        title: "Threat-aware reviews",
        text: "Architecture and code paths reviewed with abuse cases in mind—not only happy paths.",
      },
      {
        title: "Least privilege by default",
        text: "Secrets stay out of the client, access is scoped, and sensitive flows are explicit.",
      },
      {
        title: "Validation you can ship",
        text: "From dependency hygiene to auth flows—findings are prioritized so you fix what matters first.",
      },
    ],
    quote:
      "Every line of code I ship is considered for failure modes and misuse. Your data and your users deserve that rigor.",
    ctaReview: "Discuss a security review",
    ctaServices: "Cyber Security services",
  },
  contact: {
    title: "Contact",
    name: "Name",
    email: "Email",
    message: "Message",
    placeholderName: "Your name",
    placeholderEmail: "you@company.com",
    placeholderMessage: "Tell me about your project…",
    submit: "Send Message",
    sending: "Sending...",
    success: "Message sent. I'll get back to you shortly.",
    errors: {
      nameRequired: "Name is required.",
      emailRequired: "Email is required.",
      emailInvalid: "Enter a valid email address.",
      messageEmpty: "Message cannot be empty.",
      sendFailed:
        "We could not send your message. Please try again in a moment or email luxbitdev@gmail.com directly.",
    },
  },
  footer: {
    copyright: "© 2026 Luxbit",
    ariaGithub: "GitHub",
    ariaLinkedin: "LinkedIn",
    ariaYoutube: "YouTube",
  },
  aboutPage: {
    metaTitle: "About luxbit | Web, Desktop & Cyber Security",
    metaDescription:
      "Luxbit is a next-generation technology studio: design, AI-driven development, web, desktop, and cyber security—built with trust from day one.",
    pageTitle: "About Luxbit",
    whoTitle: "Who we are?",
    whoLead: "🛡️",
    whoParagraphs: [
      "Luxbit is a next-generation technology studio, founded in 2026 with a clear vision: combining flawless design with uncompromising security. We’re not just developers—we’re architects of digital trust.",
      "Our approach is rooted in AI-driven development, so we can build complex systems faster, smarter, and more securely than traditional agencies.",
    ],
    offerTitle: "What we offer?",
    offerLead: "💻",
    offerIntro:
      "We specialize in three pillars of modern business:",
    offerItems: [
      {
        label: "Web Development",
        text: "Ultra-fast, SEO-optimized sites and apps using Next.js and React.",
      },
      {
        label: "Desktop Applications",
        text: "Robust Windows and Mac applications with Tauri and Electron.",
      },
      {
        label: "Cyber Security",
        text: "Deep code analysis, penetration testing, and the highest security standards—from the first line of code.",
      },
    ],
    audienceTitle: "Who is Luxbit for?",
    audienceLead: "👥",
    audienceIntro:
      "Our ideal clients are visionaries and entrepreneurs who refuse to compromise. We work with:",
    audienceItems: [
      "Startups that need an MVP (Minimum Viable Product) ready for the market at speed.",
      "Companies for whom data security is the absolute priority.",
      "Individuals who want a digital presence that stands out from the competition with a premium aesthetic.",
    ],
    whyTitle: "Why Luxbit?",
    whyLead: "🚀",
    whyIntro:
      "We’re a new name on the market, but we bring a future-facing advantage:",
    whyItems: [
      {
        label: "AI efficiency",
        text: "With advanced AI tools like Cursor, we spend less time typing boilerplate and more time on innovation and solving your problems.",
      },
      {
        label: "Security first",
        text: "While others add security at the end, at Luxbit it’s woven into every commit.",
      },
      {
        label: "Transparency",
        text: "We believe in a “build in public” mindset: clients know exactly how their project is progressing, with education at every step.",
      },
    ],
    cta: "Discuss your project",
    ctaFooterHint: "Ready for the next step? Get in touch—we respond fast.",
  },
  servicePage: {
    backHome: "← Luxbit home",
    kicker: "LUXBIT · SERVICE",
    backServices: "← Back to Services",
  },
  notFound: {
    title: "Page not found",
    description: "That route does not exist.",
    back: "Return home",
  },
  languages: {
    en: "EN",
    hr: "HR",
  },
  blogIndex: {
    metaTitle: "Blog | luxbit",
    metaDescription:
      "Insights on web development, desktop apps, and cyber security for builders and business owners.",
    pageTitle: "Blog",
    pageSubtitle: "Practical notes on building secure software.",
    publishedLabel: "Published",
    readArticle: "Read article",
    backToBlog: "← All articles",
    empty: "No articles yet.",
    postFooterHint: "Need help hardening your web stack or codebase?",
    postFooterCta: "Contact",
  },
} as const;

const messagesHr = {
  meta: {
    title: "luxbit | Web, desktop i cyber sigurnost",
    description:
      "Luxbit gradi siguran, skalabilan web i desktop softver s naglaskom na cyber sigurnost od prvog dana.",
  },
  nav: {
    brand: "luxbit",
    about: "O Luxbitu",
    blog: "Blog",
    services: "Usluge",
    projects: "Projekti",
    security: "Sigurnost",
    contact: "Kontakt",
    openMenuAria: "Otvori izbornik navigacije",
    closeMenuAria: "Zatvori izbornik navigacije",
    menuLabel: "Izbornik",
    mobileNavPages: "Stranice",
    mobileNavSections: "Sekcije na početnoj",
    mobileLanguageLabel: "Jezik",
  },
  hero: {
    kicker: "LUXBIT",
    headline: "Štitimo digitalnu granicu. Gradimo budućnost.",
    tagline: "Web | Desktop | Cyber sigurnost",
    ctaPrimary: "Razgovarajmo o projektu",
    ctaSecondary: "Pogledaj radove",
  },
  terminal: {
    title: "AUTONOMNI SIGURNOSNI SKEN",
    lines: [
      "Pokretanje Luxbit sigurnosnog motora...",
      "Provjera ranjivosti...",
      "Skeniranje potpisa ovisnosti...",
      "SSL potvrđen",
      "Vatrozid aktivan",
      "Površina napada smanjena",
      "Revizija koda prošla",
      "Model prijetnji sinkroniziran",
      "Zaštita u izvođenju aktivna",
      "Integritet sustava: stabilan",
    ],
  },
  services: {
    sectionTitle: "Usluge",
    learnMore: "Saznaj više",
    items: {
      "web-development": {
        title: "Web razvoj",
        focus: "Performanse i SEO",
        description:
          "Moderni frontend i APIji optimizirani za brzinu: Core Web Vitals, predmemoriranje i tehnički SEO kako bi se proizvod brzo učitavao i rangirao s namjerom.",
        placeholderBody:
          "Ova stranica će kasnije prikazati pristup budžetima performansi, strategijama renderiranja, shemama i metapodacima te mjerljive SEO rezultate. Zamijeni studijama slučaja kad budu spremni.",
      },
      "desktop-applications": {
        title: "Desktop aplikacije",
        focus: "Više platformi (Windows / Mac) uz Tauri",
        description:
          "Desktop klijenti za Windows i macOS uz Tauri—mali binarni paketi, sigurni defaulti i UX koji poštuje sustav.",
        placeholderBody:
          "Ovdje će biti opis Tauri pipelinea, potpisivanja koda, auto-updatea i kako Luxbit drži desktop površine sigurnima bez gubitka performansi.",
      },
      "cyber-security": {
        title: "Cyber sigurnost",
        focus: "Sigurnosne revizije i penetration testiranje",
        description:
          "Neprijateljska provjera vašeg stacka: usmjereni pen testovi, podrška za threat modeling i pragmatično ojačavanje kako bi se ozbiljni problemi našli prije napadača.",
        placeholderBody:
          "Ovdje će biti sažetak metodologije, formata izvještaja, prioriteta otklanjanja i kako Luxbit spaja revizije sa sigurnim razvojem.",
      },
    },
  },
  projects: {
    sectionTitle: "Projekti",
    liveDemo: "Demo",
    github: "GitHub",
    items: [
      {
        title: "Aegis Commerce Platform",
        description:
          "Sigurna B2B platforma za velike transakcije, ojačanu autentifikaciju i otpornu arhitekturu.",
      },
      {
        title: "PulseDesk Command Center",
        description:
          "Desktop operativni centar za praćenje u stvarnom vremenu, šifrirano lokalno spremanje i jasne incident workflowe.",
      },
      {
        title: "Sentinel Audit Engine",
        description:
          "Automatizirana analiza za CI pipeline koji hvata rizične obrasce prije produkcije.",
      },
    ],
  },
  security: {
    label: "SIGURNOST",
    heading: "Sigurnost kao stav, ne kao kvačica",
    intro:
      "Bilo da je web aplikacija, desktop klijent ili pregled postojećeg sustava—sigurnost je dio isporuke, ne naknadni dodatak.",
    practices: [
      {
        title: "Revizije s prijetnjama na umu",
        text: "Arhitektura i kod pregledani uz scenarije zlouporabe—ne samo sretni put.",
      },
      {
        title: "Najmanje privilegija po defaultu",
        text: "Tajne ne žive u klijentu, pristup je ograničen, osjetljivi tokovi su eksplicitni.",
      },
      {
        title: "Validacija koju možete pustiti u produkciju",
        text: "Od higijene ovisnosti do autentifikacije—nalazi su prioritizirani da prvo popravite ono što najviše boli.",
      },
    ],
    quote:
      "Svaka linija koda koju isporučim razmatra kvar i zlouporabu. Vaši podaci i korisnici zaslužuju tu rigoroznost.",
    ctaReview: "Dogovorite sigurnosnu reviziju",
    ctaServices: "Cyber sigurnosne usluge",
  },
  contact: {
    title: "Kontakt",
    name: "Ime",
    email: "E-pošta",
    message: "Poruka",
    placeholderName: "Vaše ime",
    placeholderEmail: "vi@tvrtka.hr",
    placeholderMessage: "Opišite projekt ili upit…",
    submit: "Pošalji poruku",
    sending: "Slanje...",
    success: "Poruka je poslana. Javit ću vam se uskoro.",
    errors: {
      nameRequired: "Ime je obavezno.",
      emailRequired: "E-pošta je obavezna.",
      emailInvalid: "Unesite valjanu adresu e-pošte.",
      messageEmpty: "Poruka ne može biti prazna.",
      sendFailed:
        "Poruka nije poslana. Pokušajte ponovo za trenutak ili pišite izravno na luxbitdev@gmail.com.",
    },
  },
  footer: {
    copyright: "© 2026 Luxbit",
    ariaGithub: "GitHub",
    ariaLinkedin: "LinkedIn",
    ariaYoutube: "YouTube",
  },
  aboutPage: {
    metaTitle: "O luxbitu | Web, desktop i cyber sigurnost",
    metaDescription:
      "Luxbit je tehnološki studio nove generacije: dizajn, AI-driven razvoj, web, desktop i cyber sigurnost—izgrađeno na povjerenju od prvog dana.",
    pageTitle: "O Luxbitu",
    whoTitle: "Tko smo mi?",
    whoLead: "🛡️",
    whoParagraphs: [
      "Luxbit je tehnološki studio nove generacije, osnovan 2026. godine s jasnom vizijom: spajanje besprijekornog dizajna s neprobojnom sigurnošću. Mi nismo samo programeri; mi smo arhitekti digitalnog povjerenja.",
      "Naš pristup temelji se na AI-driven razvoju, što nam omogućuje da gradimo kompleksne sustave brže, pametnije i sigurnije od tradicionalnih agencija.",
    ],
    offerTitle: "Što nudimo?",
    offerLead: "💻",
    offerIntro: "Specijalizirani smo za tri ključna stupa modernog poslovanja:",
    offerItems: [
      {
        label: "Web Development",
        text: "Izrada ultrabrzih, SEO optimiziranih stranica koristeći Next.js i React.",
      },
      {
        label: "Desktop Applications",
        text: "Razvoj robusnih aplikacija za Windows i Mac pomoću Tauri i Electron tehnologija.",
      },
      {
        label: "Cyber Security",
        text: "Dubinska analiza koda, penetracijsko testiranje i implementacija najviših sigurnosnih standarda od prve linije koda.",
      },
    ],
    audienceTitle: "Kome je Luxbit namijenjen?",
    audienceLead: "👥",
    audienceIntro:
      "Naš idealan klijent su vizionari i poduzetnici koji ne pristaju na kompromise. Radimo s:",
    audienceItems: [
      "Startupima koji trebaju MVP (Minimum Viable Product) spreman za tržište u rekordnom roku.",
      "Tvrtkama kojima je sigurnost podataka apsolutni prioritet.",
      "Pojedincima koji žele digitalnu prisutnost koja odskače od konkurencije premium estetikom.",
    ],
    whyTitle: "Zašto baš Luxbit?",
    whyLead: "🚀",
    whyIntro:
      "Iako smo novo ime na tržištu, donosimo prednost budućnosti:",
    whyItems: [
      {
        label: "AI Efficiency",
        text: "Zahvaljujući naprednim AI alatima poput Cursora, trošimo manje vremena na kucanje koda, a više na inovacije i rješavanje tvojih problema.",
      },
      {
        label: "Security First",
        text: "Dok drugi dodaju sigurnost na kraju, u Luxbitu je ona utkana u svaki „commit“.",
      },
      {
        label: "Transparentnost",
        text: "Vjerujemo u Build in Public filozofiju. Naši klijenti točno znaju kako njihov projekt napreduje, uz edukaciju koju pružamo kroz svaki korak procesa.",
      },
    ],
    cta: "Razgovarajmo o projektu",
    ctaFooterHint:
      "Spremni za sljedeći korak? Javite se — odgovaramo brzo.",
  },
  servicePage: {
    backHome: "← Početna Luxbit",
    kicker: "LUXBIT · USLUGA",
    backServices: "← Natrag na usluge",
  },
  notFound: {
    title: "Stranica nije pronađena",
    description: "Ta adresa ne postoji.",
    back: "Povratak na početnu",
  },
  languages: {
    en: "EN",
    hr: "HR",
  },
  blogIndex: {
    metaTitle: "Blog | luxbit",
    metaDescription:
      "Uvidi o web razvoju, desktop aplikacijama i cyber sigurnosti za poduzetnike i timove.",
    pageTitle: "Blog",
    pageSubtitle: "Praktične napomene o sigurnom razvoju softvera.",
    publishedLabel: "Objavljeno",
    readArticle: "Čitaj članak",
    backToBlog: "← Svi članci",
    empty: "Još nema članaka.",
    postFooterHint: "Trebate pomoć oko sigurnosti weba ili koda?",
    postFooterCta: "Kontakt",
  },
} satisfies Record<keyof typeof messagesEn, unknown>;

export const messages: Record<Locale, Messages> = {
  en: messagesEn,
  hr: messagesHr as unknown as Messages,
};

export function getMessages(locale: Locale): Messages {
  return messages[locale] ?? messagesEn;
}
