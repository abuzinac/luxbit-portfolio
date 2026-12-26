export type Service = {
  slug: string;
  title: string;
  /** Short positioning line shown on the card */
  focus: string;
  description: string;
  icon: "Globe" | "Laptop" | "ShieldCheck";
  /** Longer copy for the service detail page */
  placeholderBody: string;
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  demo?: string;
  github?: string;
};

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    focus: "Websites & web apps, built step by step",
    description:
      "I build websites and web applications with modern tools such as Next.js, React and TypeScript, and I am steadily adding the PHP and MySQL experience from my earlier projects.",
    icon: "Globe",
    placeholderBody:
      "luxBit is still being built, so I would rather show real work than promise agency-scale delivery. This portfolio, my earlier PHP projects and the private luxbook project show where I am today: practical web development, honest scope, and steady improvement with every project.",
  },
  {
    slug: "desktop-applications",
    title: "Desktop & C# Development",
    focus: "Learning C# through study and practice",
    description:
      "Alongside web development I am learning C# and desktop development through my software engineering studies, laboratory exercises and small practice projects.",
    icon: "Laptop",
    placeholderBody:
      "Desktop development is a direction I am actively learning, not a finished specialisation. My current focus is understanding C# properly — structures, classes, functions and clean program design — through coursework and exercises I can explain and defend.",
  },
  {
    slug: "cyber-security",
    title: "Security-Minded Development",
    focus: "Secure habits now, deeper security study next",
    description:
      "I build with security in mind from the first line: careful handling of secrets, least-privilege access and sensible defaults. A structured cyber security learning plan starts after my February 2027 exams.",
    icon: "ShieldCheck",
    placeholderBody:
      "I do not sell penetration testing or security audits as a finished service. What I can honestly offer today is security-minded development and transparency about my level. After the February 2027 exams, my plan is to study Linux, networks and web security in a structured way and document that progress here.",
  },
];

export const projects: Project[] = [
  {
    title: "luxbook",
    description:
      "A private TypeScript and Next.js project currently in development. The repository is not public yet, so there is no link — it is listed here because it is my main ongoing build.",
    tags: ["TypeScript", "Next.js", "In development"],
  },
  {
    title: "luxbit-portfolio",
    description:
      "This portfolio site: a bilingual Next.js and TypeScript website with a blog and contact form, deployed on Vercel and improved in the open.",
    tags: ["Next.js", "TypeScript", "Vercel"],
    demo: "https://luxbit-portfolio.vercel.app",
    github: "https://github.com/abuzinac/luxbit-portfolio",
  },
  {
    title: "musix_app",
    description:
      "A PHP music web application inspired by Deezer and Spotify — an earlier project where I practised building a full web app with user-facing pages and media content.",
    tags: ["PHP", "Web app"],
    github: "https://github.com/abuzinac/musix_app",
  },
  {
    title: "oaza_massage",
    description:
      "My final project from an earlier PHP course: a website for a massage studio built with PHP, MySQL and Bootstrap.",
    tags: ["PHP", "MySQL", "Bootstrap"],
    github: "https://github.com/abuzinac/oaza_massage",
  },
];
