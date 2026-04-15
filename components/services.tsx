import { Globe, Laptop, ShieldCheck } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { Service } from "@/lib/data";
import type { Messages } from "@/lib/messages";

const iconMap = {
  Globe,
  Laptop,
  ShieldCheck,
};

type ServicesProps = {
  locale: Locale;
  section: Messages["services"];
  services: Service[];
};

export default function Services({ locale, section, services: items }: ServicesProps) {
  return (
    <section id="services" className="py-20">
      <div className="container-luxbit">
        <h2 className="mb-10 text-2xl font-semibold md:text-3xl">{section.sectionTitle}</h2>

        <ul className="grid grid-cols-1 gap-px border border-zinc-700/40 bg-zinc-700/40 lg:grid-cols-3">
          {items.map((service) => {
            const Icon = iconMap[service.icon];
            const href = `/${locale}/services/${service.slug}`;

            return (
              <li key={service.slug} className="bg-[#111111] p-6 md:p-8">
                <Icon className="mb-4 h-6 w-6 text-zinc-300" />
                <h3 className="text-lg font-medium text-zinc-100">{service.title}</h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-cyan-300/90">
                  {service.focus}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{service.description}</p>
                <Link
                  href={href}
                  className="mt-5 inline-block text-sm text-zinc-300 underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-cyan-300 hover:decoration-cyan-300/60"
                >
                  {section.learnMore}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
