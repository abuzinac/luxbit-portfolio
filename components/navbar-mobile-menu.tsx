"use client";

import Link from "next/link";
import { ChevronRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n";
import LanguageSwitcher from "@/components/language-switcher";
import type { Messages } from "@/lib/messages";

export type NavbarMobileItem = {
  label: string;
  href: string;
};

type Props = {
  locale: Locale;
  nav: Messages["nav"];
  lang: Messages["languages"];
  pageItems: NavbarMobileItem[];
  sectionItems: NavbarMobileItem[];
};

function NavRow({
  href,
  label,
  isHash,
  onNavigate,
}: {
  href: string;
  label: string;
  isHash: boolean;
  onNavigate: () => void;
}) {
  const className =
    "group flex min-h-[3.25rem] w-full items-center justify-between gap-4 rounded-xl border border-white/12 bg-zinc-900/50 px-4 py-3 text-left text-lg font-medium leading-snug tracking-tight text-zinc-50 shadow-sm transition-colors active:bg-zinc-800/80 hover:border-cyan-400/35 hover:bg-zinc-800/60 hover:text-cyan-50";

  const inner = (
    <>
      <span>{label}</span>
      <ChevronRight
        className="h-5 w-5 shrink-0 text-zinc-500 transition-colors group-hover:text-cyan-300/90"
        strokeWidth={2}
        aria-hidden
      />
    </>
  );

  if (isHash) {
    return (
      <a href={href} className={className} onClick={onNavigate}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onNavigate}>
      {inner}
    </Link>
  );
}

export default function NavbarMobileMenu({
  locale,
  nav,
  lang,
  pageItems,
  sectionItems,
}: Props) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const panelId = useId();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  const overlay =
    open && mounted ? (
      <div
        id={panelId}
        role="dialog"
        aria-modal="true"
        aria-label={nav.menuLabel}
        className="fixed inset-0 z-[200] flex max-h-[100dvh] flex-col bg-[#0c0c0c] md:hidden"
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
          <span className="text-sm font-semibold tracking-wide text-cyan-200/90">{nav.brand}</span>
          <button
            type="button"
            className="flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-100 transition-colors hover:border-cyan-300/50 hover:bg-cyan-400/18"
            aria-label={nav.closeMenuAria}
            onClick={close}
          >
            <X className="h-6 w-6" strokeWidth={2.25} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-8 pt-5">
          <div className="space-y-6">
            <section aria-labelledby={`${panelId}-pages`}>
              <h2
                id={`${panelId}-pages`}
                className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500"
              >
                {nav.mobileNavPages}
              </h2>
              <ul className="flex flex-col gap-2.5">
                {pageItems.map((item) => (
                  <li key={item.href}>
                    <NavRow
                      href={item.href}
                      label={item.label}
                      isHash={item.href.includes("#")}
                      onNavigate={close}
                    />
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby={`${panelId}-sections`}>
              <h2
                id={`${panelId}-sections`}
                className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500"
              >
                {nav.mobileNavSections}
              </h2>
              <ul className="flex flex-col gap-2.5">
                {sectionItems.map((item) => (
                  <li key={item.href}>
                    <NavRow
                      href={item.href}
                      label={item.label}
                      isHash={item.href.includes("#")}
                      onNavigate={close}
                    />
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby={`${panelId}-lang`}
              className="rounded-xl border border-white/10 bg-zinc-900/40 p-4"
            >
              <h2
                id={`${panelId}-lang`}
                className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500"
              >
                {nav.mobileLanguageLabel}
              </h2>
              <LanguageSwitcher locale={locale} labels={lang} variant="comfortable" />
            </section>
          </div>
        </div>
      </div>
    ) : null;

  return (
    <div className="md:hidden">
      <button
        type="button"
        className="flex min-h-12 min-w-12 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-100 shadow-[0_0_20px_-6px_rgba(34,211,238,0.45)] transition-colors hover:border-cyan-300/50 hover:bg-cyan-400/18 hover:text-white"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? nav.closeMenuAria : nav.openMenuAria}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X className="h-6 w-6" strokeWidth={2.25} /> : <Menu className="h-6 w-6" strokeWidth={2.25} />}
      </button>

      {mounted && overlay ? createPortal(overlay, document.body) : null}
    </div>
  );
}
