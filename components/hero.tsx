import dynamic from "next/dynamic";
import type { Messages } from "@/lib/messages";

const SecurityScanTerminal = dynamic(
  () => import("@/components/security-scan-terminal"),
  {
    ssr: true,
    loading: () => (
      <div
        className="glass h-64 w-full max-w-xl animate-pulse rounded-2xl border-cyan-300/20 bg-white/[0.03]"
        aria-hidden
      />
    ),
  },
);

type HeroProps = {
  hero: Messages["hero"];
  terminal: Messages["terminal"];
};

export default function Hero({ hero, terminal }: HeroProps) {
  return (
    <section className="relative overflow-hidden py-28 md:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="digital-grid absolute inset-0 opacity-35" />
        <div className="node-orb left-[8%] top-14 h-36 w-36 bg-cyan-300/40" />
        <div className="node-orb right-[12%] top-24 h-48 w-48 bg-cyan-300/20 [animation-delay:1.3s]" />
      </div>

      <div className="container-luxbit relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="mb-4 text-sm tracking-[0.22em] text-cyan-300">{hero.kicker}</p>
            <h1 className="max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
              {hero.headline}
            </h1>
            <p className="mt-6 text-lg text-zinc-300">{hero.tagline}</p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="cyan-glow rounded-md border border-cyan-300/70 bg-cyan-300/10 px-6 py-3 text-sm font-medium text-cyan-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-300/20"
              >
                {hero.ctaPrimary}
              </a>
              <a
                href="#projects"
                className="rounded-md border border-white/20 px-6 py-3 text-sm font-medium text-zinc-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/70 hover:text-cyan-200"
              >
                {hero.ctaSecondary}
              </a>
            </div>
          </div>

          <SecurityScanTerminal title={terminal.title} lines={[...terminal.lines]} />
        </div>
      </div>
    </section>
  );
}
