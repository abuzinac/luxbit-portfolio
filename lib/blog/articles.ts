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

export const BLOG_SLUGS = [
  "building-luxbit-slowly",
  "learning-csharp-as-an-adult",
  "security-from-the-first-line",
  "web-security-small-business",
] as const;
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
      caption: "Security is part of everyday development, not a final add-on.",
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
      text: "You do not need enterprise tooling on day one—you need clarity: know what you expose to the internet, reduce the blast radius, and fix high-impact issues first. That is the habit I am building into my own projects while I study security properly.",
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
      caption: "Sigurnost je dio svakodnevnog razvoja, a ne završni dodatak.",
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
      text: "Ne trebate odmah skup alat—trebate jasnoću: znati što izlažete internetu, smanjiti štetu ako nešto pođe po zlu i prvo riješiti stavke s velikim učinkom. To je navika koju gradim u vlastitim projektima dok sigurnost učim kako treba.",
    },
  ],
};


const buildingLuxbitSlowlyEn: BlogArticle = {
  metaTitle: "Building luxBit slowly, alongside work, study and family | luxBit",
  metaDescription:
    "Why I am building luxBit step by step alongside a job at HŽ Infra, part-time software engineering studies and family life in Petrijevci.",
  title: "Building luxBit slowly, alongside work, study and family",
  dateIso: "2026-12-26",
  excerpt:
    "luxBit is not an agency and I am not going to pretend it is. This is how one technician and part-time student is building a software practice without burning out.",
  blocks: [
    {
      type: "p",
      text: "My days start early. I live in Petrijevci, work in Osijek as a specialist technician at HŽ Infra, and I am a husband and father before I am anything else. On top of that, I study software engineering part-time in Virovitica. luxBit — the working name of the small software practice I want to build — has to fit into the space that remains, honestly and without stealing time from my family.",
    },
    {
      type: "p",
      text: "That constraint shapes every decision on this site. There are no invented clients here, no certificates I do not hold and no services I cannot yet deliver. What exists is real: earlier PHP projects, this bilingual portfolio, a private TypeScript project called luxbook, and a first year of study that I am working through exercise by exercise. If a project is private, it says so. If something is still learning, it says that too.",
    },
    { type: "h2", text: "Slow is a strategy, not an excuse" },
    {
      type: "p",
      text: "Building slowly does not mean building carelessly. It means choosing a pace I can sustain for years: finish the laboratory exercises, prepare for the February 2027 exams, keep shipping small improvements to real projects, and write about it here. A portfolio that grows honestly is worth more than a polished page full of claims I would have to defend in the first conversation.",
    },
    {
      type: "p",
      text: "The goal has not changed: web and software development first, then deeper cyber security knowledge, and one day a small company of my own. But the order matters. First the foundations and the exams, then structured security study, then bigger promises. If you follow this blog, you will see that order kept — including the weeks when family and work rightly come first.",
    },
  ],
};

const buildingLuxbitSlowlyHr: BlogArticle = {
  metaTitle: "Gradnja luxBita polako, uz posao, studij i obitelj | luxBit",
  metaDescription:
    "Zašto luxBit gradim korak po korak uz posao u HŽ Infri, izvanredni studij programskog inženjerstva i obiteljski život u Petrijevcima.",
  title: "Gradnja luxBita polako, uz posao, studij i obitelj",
  dateIso: "2026-12-26",
  excerpt:
    "luxBit nije agencija i neću se pretvarati da jest. Evo kako jedan tehničar i izvanredni student gradi softversku praksu bez izgaranja.",
  blocks: [
    {
      type: "p",
      text: "Moji dani počinju rano. Živim u Petrijevcima, radim u Osijeku kao tehničar specijalist u HŽ Infri i prije svega sam suprug i otac. Povrh toga izvanredno studiram programsko inženjerstvo u Virovitici. luxBit — radno ime male softverske prakse koju želim izgraditi — mora stati u prostor koji preostane, pošteno i bez krađe vremena obitelji.",
    },
    {
      type: "p",
      text: "To ograničenje oblikuje svaku odluku na ovoj stranici. Ovdje nema izmišljenih klijenata, certifikata koje nemam ni usluga koje još ne mogu isporučiti. Ono što postoji stvarno je: raniji projekti u PHP-u, ovaj dvojezični portfolio, privatni projekt luxbook u TypeScriptu i prva godina studija koju prolazim vježbu po vježbu. Ako je projekt privatan, tako i piše. Ako je nešto još učenje, piše i to.",
    },
    { type: "h2", text: "Polako je strategija, a ne izgovor" },
    {
      type: "p",
      text: "Graditi polako ne znači graditi nemarno. Znači odabrati tempo koji mogu održati godinama: završiti laboratorijske vježbe, pripremiti ispite u veljači 2027., stalno objavljivati mala poboljšanja stvarnih projekata i pisati o tome ovdje. Portfolio koji raste pošteno vrijedi više od uglađene stranice pune tvrdnji koje bih morao braniti već u prvom razgovoru.",
    },
    {
      type: "p",
      text: "Cilj se nije promijenio: prvo web i softverski razvoj, zatim dublje znanje cyber sigurnosti i jednoga dana vlastita mala tvrtka. No redoslijed je važan. Prvo temelji i ispiti, zatim strukturirano učenje sigurnosti, pa tek onda veća obećanja. Ako pratite ovaj blog, vidjet ćete da se taj redoslijed drži — uključujući tjedne u kojima obitelj i posao s pravom dolaze prvi. To nije slabost plana, nego njegov temelj: posao koji se gradi na račun obitelji ne bi bio posao koji želim imati.",
    },
  ],
};

const learningCsharpEn: BlogArticle = {
  metaTitle: "Learning C# as an adult, one lab exercise at a time | luxBit",
  metaDescription:
    "What it is like to learn C# and programming fundamentals as a working adult: laboratory exercises, syntax you cannot yet write from memory, and exams in February 2027.",
  title: "Learning C# as an adult, one lab exercise at a time",
  dateIso: "2026-12-20",
  excerpt:
    "I am not a complete beginner, but I am also not finished. Notes on learning C# through coursework while working full-time and raising a family.",
  blocks: [
    {
      type: "p",
      text: "I did not start programming from zero. Years ago I built PHP projects — a music app, a social network experiment, a massage studio website as a final course project. But there is a difference between making things work and understanding them properly. That is why I enrolled in software engineering studies in Virovitica as a part-time student, and why C# is now the language I wrestle with most evenings.",
    },
    {
      type: "p",
      text: "The laboratory exercises are where honesty lives. Structures, classes, functions, lists, files, JSON — each exercise looks small until you have to write it yourself, explain every line, and change it on request during the defence. I have learned that recognising correct code in a quiz is not the same as writing syntax from memory. Functions were my weak point; the cure is not copying solutions, it is writing more small programs and being able to say why each line is there.",
    },
    { type: "h2", text: "February is the deadline that organises everything" },
    {
      type: "p",
      text: "My goal is to pass three exams in February 2027: Programming Fundamentals, Mathematics, and Introduction to ICT Technologies. That date decides what I study each week. It also means luxBit grows in the margins right now — a portfolio improvement here, a blog post there — while the real work is foundations. I would rather pass honestly than look busy.",
    },
    {
      type: "p",
      text: "If you are learning programming as an adult, my experience so far is simple: hints beat copied code, small finished exercises beat big unfinished plans, and explaining your code out loud exposes every gap. I am still in the middle of that process. This blog will show whether February rewards it.",
    },
  ],
};

const learningCsharpHr: BlogArticle = {
  metaTitle: "Učenje C#-a u odrasloj dobi, vježbu po vježbu | luxBit",
  metaDescription:
    "Kako je učiti C# i temelje programiranja kao zaposlena odrasla osoba: laboratorijske vježbe, sintaksa koja se još ne piše napamet i ispiti u veljači 2027.",
  title: "Učenje C#-a u odrasloj dobi, vježbu po vježbu",
  dateIso: "2026-12-20",
  excerpt:
    "Nisam potpuni početnik, ali nisam ni gotov. Bilješke o učenju C#-a kroz nastavu, uz puno radno vrijeme i obitelj.",
  blocks: [
    {
      type: "p",
      text: "Programiranje nisam počeo od nule. Prije više godina gradio sam projekte u PHP-u — glazbenu aplikaciju, pokušaj društvene mreže i stranicu studija za masažu kao završni rad na tečaju. No postoji razlika između toga da nešto proradi i da se doista razumije. Zato sam upisao izvanredni studij programskog inženjerstva u Virovitici i zato je C# sada jezik s kojim se borim većinu večeri.",
    },
    {
      type: "p",
      text: "Laboratorijske vježbe mjesto su na kojem živi poštenje. Strukture, klase, funkcije, liste, datoteke, JSON — svaka vježba izgleda mala dok je ne morate napisati sami, objasniti svaki redak i izmijeniti je na zahtjev tijekom obrane. Naučio sam da prepoznavanje točnog koda u kvizu nije isto što i pisanje sintakse napamet. Funkcije su mi bile slaba točka; lijek nije kopiranje rješenja, nego pisanje više malih programa uz sposobnost da kažem zašto je svaki redak ondje.",
    },
    { type: "h2", text: "Veljača je rok koji sve organizira" },
    {
      type: "p",
      text: "Cilj mi je u veljači 2027. položiti tri ispita: Osnove programiranja, Matematiku i Uvod u ICT tehnologije. Taj datum odlučuje što učim svaki tjedan. To znači i da luxBit trenutačno raste na marginama — poboljšanje portfolija ovdje, objava na blogu ondje — dok je pravi posao na temeljima. Radije ću položiti pošteno nego izgledati zauzeto.",
    },
    {
      type: "p",
      text: "Ako programiranje učite kao odrasla osoba, moje je iskustvo zasad jednostavno: natuknice vrijede više od kopiranog koda, male završene vježbe više od velikih nezavršenih planova, a objašnjavanje vlastitog koda naglas otkriva svaku rupu. Još sam usred tog procesa. Ovaj će blog pokazati hoće li ga veljača nagraditi. Ako i ne bude sve položeno od prve, znat ću točno što još moram naučiti i zašto.",
    },
  ],
};

const securityFirstLineEn: BlogArticle = {
  metaTitle: "Security from the first line — and a learning plan after the exams | luxBit",
  metaDescription:
    "Why I build with security habits now, why I do not sell penetration testing yet, and how I plan to study cyber security after the February 2027 exams.",
  title: "Security from the first line — and a learning plan after the exams",
  dateIso: "2026-12-13",
  excerpt:
    "Security-minded development today, structured cyber security study tomorrow. An honest line between habits I already apply and expertise I still have to earn.",
  blocks: [
    {
      type: "p",
      text: "Cyber security is the direction that pulls me most, and also the one where pretending would be easiest. A dark design, a terminal animation and the words penetration testing can make any portfolio look expert. I removed those claims from this site because they were not true yet. What is true is smaller and, I think, worth more: I build with security habits now, and I have a plan to study the field properly.",
    },
    {
      type: "p",
      text: "The habits are unglamorous. Secrets and API keys stay out of code and out of the repository. Access is limited to what is actually needed. Forms validate input, errors do not leak internals, and dependencies get updated. None of that makes me a security professional. All of it makes the software I write today safer than software written without thinking about misuse.",
    },
    { type: "h2", text: "The plan starts after February" },
    {
      type: "p",
      text: "Until the February 2027 exams are done, study time belongs to programming fundamentals, mathematics and ICT. After that, the plan is structured and deliberately unhurried: Linux, networks and Windows fundamentals first, then web security through guided labs, and only later the tools and methods of penetration testing — practised legally, in labs built for learning. Three focused sessions a week beat occasional all-night enthusiasm.",
    },
    {
      type: "p",
      text: "When I can explain a vulnerability class, reproduce it in a lab and fix it in code, I will write about it here. Until then, this page keeps the honest line: security-minded development today, security expertise as a goal I am working toward — not a service I am selling.",
    },
  ],
};

const securityFirstLineHr: BlogArticle = {
  metaTitle: "Sigurnost od prve linije — i plan učenja poslije ispita | luxBit",
  metaDescription:
    "Zašto danas gradim sa sigurnosnim navikama, zašto još ne prodajem penetracijsko testiranje i kako planiram učiti cyber sigurnost poslije ispita u veljači 2027.",
  title: "Sigurnost od prve linije — i plan učenja poslije ispita",
  dateIso: "2026-12-13",
  excerpt:
    "Razvoj s naglaskom na sigurnost danas, strukturirano učenje cyber sigurnosti sutra. Poštena granica između navika koje već primjenjujem i stručnosti koju tek moram zaraditi.",
  blocks: [
    {
      type: "p",
      text: "Cyber sigurnost smjer je koji me najviše vuče, ali i onaj u kojem bi pretvaranje bilo najlakše. Tamni dizajn, animacija terminala i riječi penetracijsko testiranje mogu svaki portfolio učiniti stručnim naizgled. Te sam tvrdnje uklonio s ove stranice jer još nisu bile istinite. Ono što jest istinito manje je i, mislim, vrijedi više: danas gradim sa sigurnosnim navikama i imam plan da područje naučim kako treba.",
    },
    {
      type: "p",
      text: "Navike nisu glamurozne. Tajne i API ključevi ostaju izvan koda i izvan repozitorija. Pristup je ograničen na ono što je doista potrebno. Obrasci provjeravaju unos, pogreške ne otkrivaju unutrašnjost sustava, a ovisnosti se ažuriraju. Ništa od toga ne čini me stručnjakom za sigurnost. Sve to čini softver koji danas pišem sigurnijim od softvera pisanog bez razmišljanja o zlouporabi.",
    },
    { type: "h2", text: "Plan kreće poslije veljače" },
    {
      type: "p",
      text: "Dok ispiti u veljači 2027. ne budu gotovi, vrijeme za učenje pripada osnovama programiranja, matematici i ICT-u. Poslije toga plan je strukturiran i namjerno bez žurbe: prvo temelji Linuxa, mreža i Windowsa, zatim sigurnost weba kroz vođene laboratorije i tek kasnije alati i metode penetracijskog testiranja — vježbani legalno, u laboratorijima napravljenima za učenje. Tri usredotočena termina tjedno vrijede više od povremenog cjelonoćnog oduševljenja.",
    },
    {
      type: "p",
      text: "Kad budem mogao objasniti vrstu ranjivosti, reproducirati je u laboratoriju i popraviti u kodu, pisat ću o tome ovdje. Dotad ova stranica drži poštenu granicu: razvoj s naglaskom na sigurnost danas, stručnost u sigurnosti kao cilj prema kojem radim — a ne usluga koju prodajem. Ta razlika možda ne zvuči impresivno, ali je upravo ono što ovaj portfolio čini mojim i istinitim.",
    },
  ],
};

const bySlug = {
  "building-luxbit-slowly": {
    en: buildingLuxbitSlowlyEn,
    hr: buildingLuxbitSlowlyHr,
  },
  "learning-csharp-as-an-adult": {
    en: learningCsharpEn,
    hr: learningCsharpHr,
  },
  "security-from-the-first-line": {
    en: securityFirstLineEn,
    hr: securityFirstLineHr,
  },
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
