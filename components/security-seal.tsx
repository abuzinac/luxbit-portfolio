import Link from "next/link";
import { ArrowRight, Lock, ScanSearch, Shield, ShieldCheck } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";

const icons = [ScanSearch, Lock, ShieldCheck] as const;

type SecuritySealProps = {
  locale: Locale;
  security: Messages["security"];
};

export default function SecuritySeal({ locale, security }: SecuritySealProps) {
  return (
    <section id="security" className="relative py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />

      <div className="container-luxbit">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-cyan-300">{security.label}</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 md:text-3xl">
            {security.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-base">{security.intro}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,22rem)] lg:items-stretch lg:gap-8">
          <ul className="flex flex-col gap-4">
            {security.practices.map((item, index) => {
              const Icon = icons[index];
              return (
                <li
                  key={item.title}
                  className="glass flex gap-4 rounded-xl border-white/10 p-4 transition-colors duration-300 hover:border-cyan-400/25"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-400/20 bg-cyan-400/5">
                    <Icon className="h-5 w-5 text-cyan-300" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-medium text-zinc-100">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-400">{item.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <aside className="flex flex-col justify-between gap-6 rounded-2xl border border-cyan-400/25 bg-gradient-to-b from-white/[0.04] to-transparent p-6 md:p-8">
            <div>
              <Shield className="mb-4 h-10 w-10 text-cyan-300" aria-hidden />
              <blockquote className="text-base leading-relaxed text-zinc-200">
                {security.quote}
              </blockquote>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="#contact"
                className="cyan-glow inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg border border-cyan-300/70 bg-cyan-300/10 px-4 text-sm font-medium text-cyan-100 transition-all hover:bg-cyan-300/20"
              >
                {security.ctaReview}
              </Link>
              <Link
                href={`/${locale}/services/cyber-security`}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-lg border border-white/15 px-4 text-sm font-medium text-zinc-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
              >
                {security.ctaServices}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
