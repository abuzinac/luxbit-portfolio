"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { locales } from "@/lib/i18n";
import { replaceLocaleInPath } from "@/lib/paths";
import type { Messages } from "@/lib/messages";

type Props = {
  locale: Locale;
  labels: Messages["languages"];
  /** `comfortable` — veće tipke za mobilni izbornik. */
  variant?: "compact" | "comfortable";
};

export default function LanguageSwitcher({ locale, labels, variant = "compact" }: Props) {
  const pathname = usePathname();

  if (variant === "comfortable") {
    return (
      <div
        className="flex w-full max-w-full items-center justify-stretch gap-1 rounded-lg border border-white/12 bg-white/[0.06] p-1"
        role="navigation"
        aria-label="Language"
      >
        {locales.map((l) => (
          <Link
            key={l}
            href={replaceLocaleInPath(pathname, l)}
            className={`min-h-11 flex-1 rounded-md px-3 py-2.5 text-center text-sm font-semibold uppercase tracking-wider transition-colors ${
              locale === l
                ? "bg-cyan-400/20 text-cyan-100"
                : "text-zinc-400 hover:bg-white/5 hover:text-zinc-100"
            }`}
            hrefLang={l}
          >
            {labels[l]}
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div
      className="flex items-center gap-0.5 rounded-md border border-white/10 bg-white/[0.04] px-1 py-0.5 text-[11px] font-semibold uppercase tracking-wider"
      role="navigation"
      aria-label="Language"
    >
      {locales.map((l) => (
        <Link
          key={l}
          href={replaceLocaleInPath(pathname, l)}
          className={`rounded px-2 py-1 transition-colors ${
            locale === l
              ? "bg-cyan-400/15 text-cyan-300"
              : "text-zinc-500 hover:text-zinc-300"
          }`}
          hrefLang={l}
        >
          {labels[l]}
        </Link>
      ))}
    </div>
  );
}
