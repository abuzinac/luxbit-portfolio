export type Service = {
  slug: string;
  title: string;
  /** Short positioning line shown on the card */
  focus: string;
  description: string;
  icon: "Globe" | "Laptop" | "ShieldCheck";
  /** Extra copy for the placeholder detail page */
  placeholderBody: string;
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  demo: string;
  github: string;
};

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    focus: "Performance & SEO",
    description:
      "Modern frontends and APIs engineered for speed: Core Web Vitals, caching, and technical SEO so your product loads fast and ranks with intent.",
    icon: "Globe",
    placeholderBody:
      "This placeholder page will showcase Luxbit’s approach to performance budgets, rendering strategies, schema and metadata, and measurable SEO outcomes. Replace with case studies and live metrics when ready.",
  },
  {
    slug: "desktop-applications",
    title: "Desktop Applications",
    focus: "Cross-platform (Windows / Mac) with Tauri",
    description:
      "Native-feeling desktop clients for Windows and macOS built with Tauri—small binaries, strong defaults, and UX that respects the OS.",
    icon: "Laptop",
    placeholderBody:
      "This placeholder will outline Tauri-based delivery pipelines, code signing, auto-update strategy, and how Luxbit keeps desktop surfaces secure without sacrificing performance.",
  },
  {
    slug: "cyber-security",
    title: "Cyber Security",
    focus: "Security audits & penetration testing",
    description:
      "Adversarial validation of your stack: scoped pen tests, threat modeling support, and pragmatic hardening so serious issues are found before attackers are.",
    icon: "ShieldCheck",
    placeholderBody:
      "This placeholder will summarize methodology, reporting format, remediation priorities, and how Luxbit combines audits with secure development practices.",
  },
];

export const projects: Project[] = [
  {
    title: "Aegis Commerce Platform",
    description:
      "A secure B2B platform built for high-volume transactions, hardened authentication, and resilient architecture.",
    tags: ["Next.js", "PostgreSQL", "Redis"],
    demo: "#",
    github: "#",
  },
  {
    title: "PulseDesk Command Center",
    description:
      "A desktop operations hub for real-time monitoring, encrypted local storage, and clean incident workflows.",
    tags: ["Tauri", "Rust", "TypeScript"],
    demo: "#",
    github: "#",
  },
  {
    title: "Sentinel Audit Engine",
    description:
      "An automated analysis service for CI pipelines that catches risky patterns before deployment.",
    tags: ["Python", "FastAPI", "Docker"],
    demo: "#",
    github: "#",
  },
];
