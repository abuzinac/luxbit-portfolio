import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { luxbitBrand } from "@/lib/fonts";
import LuxbitChipMark from "@/components/luxbit-chip-mark";

type Props = {
  locale: Locale;
  label: string;
};

export default function LuxbitNavbarBrand({ locale, label }: Props) {
  return (
    <Link
      href={`/${locale}`}
      className="group relative flex items-center gap-2.5 sm:gap-3.5"
    >
      <span
        className="pointer-events-none absolute -inset-3 -z-10 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:-inset-4"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 50%, rgb(34 211 238 / 0.09), transparent 65%)",
        }}
        aria-hidden
      />
      <LuxbitChipMark className="h-[2.125rem] w-[2.125rem] shrink-0 text-cyan-300/85 transition-[color,transform] duration-300 group-hover:scale-[1.02] group-hover:text-cyan-200 sm:h-10 sm:w-10" />
      <span
        className={`${luxbitBrand.className} text-[1.125rem] font-semibold leading-none tracking-[-0.04em] text-cyan-200/95 transition-colors duration-300 group-hover:text-cyan-50 sm:text-[1.35rem]`}
      >
        {label}
      </span>
    </Link>
  );
}
