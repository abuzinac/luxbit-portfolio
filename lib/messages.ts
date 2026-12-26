import type { Locale } from "./i18n";

export type Messages = typeof messagesEn;

const messagesEn = {
  meta: {
    title: "luxBit | Andrija Buzinac — Web Development & Security-Minded Software",
    description:
      "Andrija Buzinac is building luxBit from Petrijevci and Osijek: web development, C# learning and security-minded software, step by step alongside work, study and family.",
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
    kicker: "ANDRIJA BUZINAC · PETRIJEVCI / OSIJEK",
    headline: "Building luxBit, one honest step at a time.",
    tagline: "Web development | C# | Security-minded software",
    ctaPrimary: "See My Projects",
    ctaSecondary: "Get in Touch",
  },
  terminal: {
    title: "BUILD LOG",
    lines: [
      "whoami: Andrija Buzinac",
      "day job: specialist technician, HŽ Infra",
      "studying: software engineering, Virovitica",
      "now: lab exercises and exam prep",
      "exams: February 2027",
      "building: luxBit, slowly and honestly",
      "projects: web apps, PHP, TypeScript",
      "learning: C# through coursework",
      "next: cyber security study after exams",
      "status: work in progress",
    ],
  },
  services: {
    sectionTitle: "What I Do",
    learnMore: "Learn More",
    items: {
      "web-development": {
        title: "Web Development",
        focus: "Websites & web apps, built step by step",
        description:
          "I build websites and web applications with modern tools such as Next.js, React and TypeScript, and I am steadily adding the PHP and MySQL experience from my earlier projects.",
        placeholderBody:
          "luxBit is still being built, so I would rather show real work than promise agency-scale delivery. This portfolio, my earlier PHP projects and the private luxbook project show where I am today: practical web development, honest scope, and steady improvement with every project.",
      },
      "desktop-applications": {
        title: "Desktop & C# Development",
        focus: "Learning C# through study and practice",
        description:
          "Alongside web development I am learning C# and desktop development through my software engineering studies, laboratory exercises and small practice projects.",
        placeholderBody:
          "Desktop development is a direction I am actively learning, not a finished specialisation. My current focus is understanding C# properly — structures, classes, functions and clean program design — through coursework and exercises I can explain and defend.",
      },
      "cyber-security": {
        title: "Security-Minded Development",
        focus: "Secure habits now, deeper security study next",
        description:
          "I build with security in mind from the first line: careful handling of secrets, least-privilege access and sensible defaults. A structured cyber security learning plan starts after my February 2027 exams.",
        placeholderBody:
          "I do not sell penetration testing or security audits as a finished service. What I can honestly offer today is security-minded development and transparency about my level. After the February 2027 exams, my plan is to study Linux, networks and web security in a structured way and document that progress here.",
      },
    },
  },
  projects: {
    sectionTitle: "Projects",
    liveDemo: "Live Demo",
    github: "GitHub",
    privateRepo: "Private repository — in development",
    items: [
      {
        title: "luxbook",
        description:
          "A private TypeScript and Next.js project currently in development. The repository is not public yet, so there is no link — it is listed here because it is my main ongoing build.",
      },
      {
        title: "luxbit-portfolio",
        description:
          "This portfolio site: a bilingual Next.js and TypeScript website with a blog and contact form, deployed on Vercel and improved in the open.",
      },
      {
        title: "musix_app",
        description:
          "A PHP music web application inspired by Deezer and Spotify — an earlier project where I practised building a full web app with user-facing pages and media content.",
      },
      {
        title: "oaza_massage",
        description:
          "My final project from an earlier PHP course: a website for a massage studio built with PHP, MySQL and Bootstrap.",
      },
    ],
  },
  security: {
    label: "APPROACH",
    heading: "Security as a habit, not a sales claim",
    intro:
      "I am not a finished security expert, and this site will not pretend otherwise. Security is a direction I am studying seriously, and a habit I apply in the code I write today.",
    practices: [
      {
        title: "Think about misuse early",
        text: "Even in small projects I ask how a feature could be misused, not only how it should work on a good day.",
      },
      {
        title: "Least privilege by default",
        text: "Secrets stay out of the code and out of the client, access is scoped, and sensitive flows are explicit.",
      },
      {
        title: "Honest about my level",
        text: "No invented clients, certificates or results. What I know, what I am learning and what comes next is written here plainly.",
      },
    ],
    quote:
      "I would rather grow slowly and honestly — work, family, study, then luxBit — than sell expertise I have not earned yet.",
    ctaReview: "Get in touch",
    ctaServices: "My security learning path",
  },
  contact: {
    title: "Contact",
    name: "Name",
    email: "Email",
    message: "Message",
    placeholderName: "Your name",
    placeholderEmail: "you@company.com",
    placeholderMessage: "Tell me about your project or idea…",
    submit: "Send Message",
    sending: "Sending...",
    success: "Message sent. I will reply as soon as work and study allow.",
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
    copyright: "© 2026 Andrija Buzinac · luxBit (working name)",
    ariaGithub: "GitHub profile",
  },
  aboutPage: {
    metaTitle: "About Andrija Buzinac | luxBit",
    metaDescription:
      "Andrija Buzinac from Petrijevci and Osijek: specialist technician at HŽ Infra, part-time software engineering student, building luxBit slowly alongside work and family.",
    pageTitle: "About me and luxBit",
    whoTitle: "Who am I?",
    whoLead: "🛡️",
    whoParagraphs: [
      "My name is Andrija Buzinac. I live in Petrijevci, work in Osijek as a specialist technician at HŽ Infra, and study software engineering part-time in Virovitica. luxBit is the working name of the small software practice I am building slowly, alongside my job and my family.",
      "There is no team and no agency behind this site — it is one person learning in public. What you see here is real: my projects, my studies, and the direction I am growing in.",
    ],
    offerTitle: "What I do",
    offerLead: "💻",
    offerIntro:
      "Three directions, at an honest level:",
    offerItems: [
      {
        label: "Web Development",
        text: "Websites and web apps with Next.js, React and TypeScript, building on earlier PHP and MySQL projects.",
      },
      {
        label: "Desktop & C#",
        text: "Learning C# and desktop development through coursework, laboratory exercises and practice projects.",
      },
      {
        label: "Security-Minded Development",
        text: "Secure habits in everyday code today; a structured cyber security study plan after the February 2027 exams.",
      },
    ],
    audienceTitle: "Who is this for?",
    audienceLead: "👥",
    audienceIntro:
      "At this stage luxBit is a portfolio and a learning path, open to small, well-scoped collaborations:",
    audienceItems: [
      "Small businesses that need a clear, honest website without agency overhead.",
      "People who value transparency about what is finished, what is learning, and what comes next.",
      "Anyone following the journey from technician and student toward software developer.",
    ],
    whyTitle: "How I work",
    whyLead: "🚀",
    whyIntro:
      "Slowly, steadily and in the open:",
    whyItems: [
      {
        label: "Real projects only",
        text: "Every project on this site exists. Private work is marked private, learning projects are marked as learning.",
      },
      {
        label: "Security-minded",
        text: "Secrets out of code, least-privilege access and sensible defaults — habits I apply now while I study security properly.",
      },
      {
        label: "Build in public",
        text: "The blog documents the study, the exams and the building of luxBit as it actually happens.",
      },
    ],
    cta: "Get in touch",
    ctaFooterHint: "Questions, ideas or a small project in mind? Write to me — I reply as work and study allow.",
  },
  servicePage: {
    backHome: "← Luxbit home",
    kicker: "LUXBIT · WHAT I DO",
    backServices: "← Back to What I Do",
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
      "Notes from building luxBit alongside a job, part-time software engineering studies and family life in Slavonia.",
    pageTitle: "Blog",
    pageSubtitle: "Honest notes on studying, building and learning security.",
    publishedLabel: "Published",
    readArticle: "Read article",
    backToBlog: "← All articles",
    empty: "No articles yet.",
    postFooterHint: "Following the journey or have a question?",
    postFooterCta: "Contact",
  },
} as const;

const messagesHr = {
  meta: {
    title: "luxBit | Andrija Buzinac — web razvoj i softver s naglaskom na sigurnost",
    description:
      "Andrija Buzinac iz Petrijevaca i Osijeka gradi luxBit: web razvoj, učenje C#-a i softver s naglaskom na sigurnost, korak po korak uz posao, studij i obitelj.",
  },
  nav: {
    brand: "luxbit",
    about: "O meni",
    blog: "Blog",
    services: "Što radim",
    projects: "Projekti",
    security: "Pristup",
    contact: "Kontakt",
    openMenuAria: "Otvori izbornik navigacije",
    closeMenuAria: "Zatvori izbornik navigacije",
    menuLabel: "Izbornik",
    mobileNavPages: "Stranice",
    mobileNavSections: "Sekcije na početnoj",
    mobileLanguageLabel: "Jezik",
  },
  hero: {
    kicker: "ANDRIJA BUZINAC · PETRIJEVCI / OSIJEK",
    headline: "Gradim luxBit, korak po korak i pošteno.",
    tagline: "Web razvoj | C# | Softver s naglaskom na sigurnost",
    ctaPrimary: "Pogledajte projekte",
    ctaSecondary: "Javite se",
  },
  terminal: {
    title: "DNEVNIK GRADNJE",
    lines: [
      "whoami: Andrija Buzinac",
      "posao: tehničar specijalist, HŽ Infra",
      "studij: programsko inženjerstvo, Virovitica",
      "sada: laboratorijske vježbe i priprema ispita",
      "ispiti: veljača 2027.",
      "gradim: luxBit, polako i pošteno",
      "projekti: web aplikacije, PHP, TypeScript",
      "učim: C# kroz nastavu i vježbe",
      "sljedeće: cyber sigurnost poslije ispita",
      "stanje: rad u tijeku",
    ],
  },
  services: {
    sectionTitle: "Što radim",
    learnMore: "Saznajte više",
    items: {
      "web-development": {
        title: "Web razvoj",
        focus: "Stranice i web aplikacije, korak po korak",
        description:
          "Gradim internetske stranice i web aplikacije modernim alatima kao što su Next.js, React i TypeScript, nadograđujući iskustvo s PHP-om i MySQL-om iz ranijih projekata.",
        placeholderBody:
          "luxBit se još gradi, pa radije pokazujem stvaran rad nego što obećavam isporuku na razini agencije. Ovaj portfolio, moji raniji PHP projekti i privatni projekt luxbook pokazuju gdje sam danas: praktičan web razvoj, pošten opseg i stalan napredak sa svakim projektom.",
      },
      "desktop-applications": {
        title: "Desktop i C# razvoj",
        focus: "Učenje C#-a kroz studij i vježbu",
        description:
          "Uz web razvoj učim C# i desktop razvoj kroz studij programskog inženjerstva, laboratorijske vježbe i male projekte za vježbu.",
        placeholderBody:
          "Desktop razvoj smjer je koji aktivno učim, a ne završena specijalizacija. Trenutačno mi je cilj dobro razumjeti C# — strukture, klase, funkcije i čist dizajn programa — kroz nastavu i vježbe koje mogu objasniti i obraniti.",
      },
      "cyber-security": {
        title: "Razvoj s naglaskom na sigurnost",
        focus: "Sigurne navike danas, dublje učenje sigurnosti sljedeće",
        description:
          "Gradim imajući sigurnost na umu od prve linije: pažljivo rukovanje tajnama, pristup s najmanje privilegija i razumne zadane postavke. Strukturiran plan učenja cyber sigurnosti kreće poslije ispita u veljači 2027.",
        placeholderBody:
          "Ne prodajem penetracijsko testiranje ni sigurnosne revizije kao gotovu uslugu. Ono što danas pošteno mogu ponuditi jest razvoj s naglaskom na sigurnost i transparentnost o svojoj razini. Poslije ispita u veljači 2027. planiram strukturirano učiti Linux, mreže i sigurnost weba te taj napredak dokumentirati ovdje.",
      },
    },
  },
  projects: {
    sectionTitle: "Projekti",
    liveDemo: "Demo",
    github: "GitHub",
    privateRepo: "Privatni repozitorij — u razvoju",
    items: [
      {
        title: "luxbook",
        description:
          "Privatni projekt u TypeScriptu i Next.jsu koji je trenutačno u razvoju. Repozitorij još nije javan pa nema poveznice — naveden je ovdje jer je to moj glavni projekt u tijeku.",
      },
      {
        title: "luxbit-portfolio",
        description:
          "Ova portfolio stranica: dvojezična stranica u Next.jsu i TypeScriptu s blogom i kontaktnim obrascem, objavljena na Vercelu i poboljšavana javno.",
      },
      {
        title: "musix_app",
        description:
          "Glazbena web aplikacija u PHP-u nadahnuta Deezerom i Spotifyjem — raniji projekt u kojem sam vježbao izradu cjelovite web aplikacije sa stranicama za korisnike i medijskim sadržajem.",
      },
      {
        title: "oaza_massage",
        description:
          "Moj završni rad s ranijeg tečaja PHP-a: stranica za studio za masažu izrađena u PHP-u, MySQL-u i Bootstrapu.",
      },
    ],
  },
  security: {
    label: "PRISTUP",
    heading: "Sigurnost kao navika, ne kao prodajna tvrdnja",
    intro:
      "Nisam završen stručnjak za sigurnost i ova stranica to neće glumiti. Sigurnost je smjer koji ozbiljno učim i navika koju primjenjujem u kodu koji danas pišem.",
    practices: [
      {
        title: "Razmišljati o zlouporabi rano",
        text: "I u malim projektima pitam se kako bi se funkcija mogla zloupotrijebiti, a ne samo kako treba raditi na dobar dan.",
      },
      {
        title: "Najmanje privilegija prema zadanim postavkama",
        text: "Tajne ne žive u kodu ni u klijentu, pristup je ograničen, a osjetljivi tokovi su izričiti.",
      },
      {
        title: "Pošteno o vlastitoj razini",
        text: "Bez izmišljenih klijenata, certifikata i rezultata. Što znam, što učim i što slijedi ovdje je napisano jasno.",
      },
    ],
    quote:
      "Radije rastem polako i pošteno — posao, obitelj, studij, pa luxBit — nego da prodajem stručnost koju još nisam zaradio.",
    ctaReview: "Javite se",
    ctaServices: "Moj plan učenja sigurnosti",
  },
  contact: {
    title: "Kontakt",
    name: "Ime",
    email: "E-pošta",
    message: "Poruka",
    placeholderName: "Vaše ime",
    placeholderEmail: "vi@tvrtka.hr",
    placeholderMessage: "Opišite projekt ili ideju…",
    submit: "Pošalji poruku",
    sending: "Slanje...",
    success: "Poruka je poslana. Odgovorit ću čim posao i studij dopuste.",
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
    copyright: "© 2026 Andrija Buzinac · luxBit (radno ime)",
    ariaGithub: "GitHub profil",
  },
  aboutPage: {
    metaTitle: "O Andriji Buzincu | luxBit",
    metaDescription:
      "Andrija Buzinac iz Petrijevaca i Osijeka: tehničar specijalist u HŽ Infri, izvanredni student programskog inženjerstva, gradi luxBit polako uz posao i obitelj.",
    pageTitle: "O meni i luxBitu",
    whoTitle: "Tko sam ja?",
    whoLead: "🛡️",
    whoParagraphs: [
      "Zovem se Andrija Buzinac. Živim u Petrijevcima, radim u Osijeku kao tehničar specijalist u HŽ Infri i izvanredno studiram programsko inženjerstvo u Virovitici. luxBit je radno ime male softverske prakse koju gradim polako, uz posao i obitelj.",
      "Iza ove stranice ne stoji tim ni agencija — jedna osoba koja uči javno. Ono što ovdje vidite stvarno je: moji projekti, moj studij i smjer u kojem rastem.",
    ],
    offerTitle: "Što radim",
    offerLead: "💻",
    offerIntro: "Tri smjera, na poštenoj razini:",
    offerItems: [
      {
        label: "Web razvoj",
        text: "Stranice i web aplikacije u Next.jsu, Reactu i TypeScriptu, nadograđujući ranije projekte u PHP-u i MySQL-u.",
      },
      {
        label: "Desktop i C#",
        text: "Učenje C#-a i desktop razvoja kroz nastavu, laboratorijske vježbe i projekte za vježbu.",
      },
      {
        label: "Razvoj s naglaskom na sigurnost",
        text: "Sigurne navike u svakodnevnom kodu danas; strukturiran plan učenja cyber sigurnosti poslije ispita u veljači 2027.",
      },
    ],
    audienceTitle: "Kome je ovo namijenjeno?",
    audienceLead: "👥",
    audienceIntro:
      "U ovoj fazi luxBit je portfolio i put učenja, otvoren za male suradnje jasnog opsega:",
    audienceItems: [
      "Malim poduzetnicima kojima treba jasna i poštena stranica bez agencijskih troškova.",
      "Ljudima koji cijene transparentnost o tome što je završeno, što se uči i što slijedi.",
      "Svima koji prate put od tehničara i studenta prema programeru.",
    ],
    whyTitle: "Kako radim",
    whyLead: "🚀",
    whyIntro:
      "Polako, ustrajno i javno:",
    whyItems: [
      {
        label: "Samo stvarni projekti",
        text: "Svaki projekt na ovoj stranici postoji. Privatni rad označen je kao privatan, a projekti za učenje kao učenje.",
      },
      {
        label: "S naglaskom na sigurnost",
        text: "Tajne izvan koda, pristup s najmanje privilegija i razumne zadane postavke — navike koje primjenjujem sada, dok sigurnost učim kako treba.",
      },
      {
        label: "Gradnja u javnosti",
        text: "Blog dokumentira studij, ispite i gradnju luxBita onako kako se stvarno događaju.",
      },
    ],
    cta: "Javite se",
    ctaFooterHint:
      "Pitanja, ideje ili mali projekt na umu? Pišite mi — odgovaram čim posao i studij dopuste.",
  },
  servicePage: {
    backHome: "← Početna Luxbit",
    kicker: "LUXBIT · ŠTO RADIM",
    backServices: "← Natrag na Što radim",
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
      "Bilješke o gradnji luxBita uz posao, izvanredni studij programskog inženjerstva i obiteljski život u Slavoniji.",
    pageTitle: "Blog",
    pageSubtitle: "Poštene bilješke o studiranju, gradnji i učenju sigurnosti.",
    publishedLabel: "Objavljeno",
    readArticle: "Čitaj članak",
    backToBlog: "← Svi članci",
    empty: "Još nema članaka.",
    postFooterHint: "Pratite put ili imate pitanje?",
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
