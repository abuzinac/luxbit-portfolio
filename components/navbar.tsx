import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import LuxbitNavbarBrand from "@/components/luxbit-navbar-brand";
import LanguageSwitcher from "@/components/language-switcher";
import NavbarMobileMenu from "@/components/navbar-mobile-menu";

type NavbarProps = {
  locale: Locale;
  nav: Messages["nav"];
  lang: Messages["languages"];
};

export default function Navbar({ locale, nav, lang }: NavbarProps) {
  const hashLinks = [
    { label: nav.services, href: `/${locale}#services` },
    { label: nav.projects, href: `/${locale}#projects` },
    { label: nav.security, href: `/${locale}#security` },
    { label: nav.contact, href: `/${locale}#contact` },
  ];

  const mobilePageItems = [
    { label: nav.about, href: `/${locale}/about` },
    { label: nav.blog, href: `/${locale}/blog` },
  ];

  const linkClass =
    "transition-colors duration-300 hover:text-cyan-300 whitespace-nowrap";

  return (
    <header className="sticky top-0 z-[70] border-b border-white/10 bg-[#111111]/70 backdrop-blur-xl">
      <nav className="container-luxbit flex min-h-14 items-center justify-between gap-3 py-3 sm:min-h-16 sm:py-0">
        <LuxbitNavbarBrand locale={locale} label={nav.brand} />

        <ul className="hidden min-w-0 flex-1 items-center justify-end gap-5 text-sm text-zinc-300 md:flex lg:gap-6">
          <li>
            <Link href={`/${locale}/about`} className={linkClass}>
              {nav.about}
            </Link>
          </li>
          <li>
            <Link href={`/${locale}/blog`} className={linkClass}>
              {nav.blog}
            </Link>
          </li>
          {hashLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={linkClass}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden md:block">
            <LanguageSwitcher locale={locale} labels={lang} />
          </div>
          <NavbarMobileMenu
            locale={locale}
            nav={nav}
            lang={lang}
            pageItems={mobilePageItems}
            sectionItems={hashLinks}
          />
        </div>
      </nav>
    </header>
  );
}
