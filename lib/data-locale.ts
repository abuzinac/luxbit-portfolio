import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import { getMessages } from "@/lib/messages";
import { projects as projectsBase, services as servicesBase } from "@/lib/data";

type ServiceSlug = keyof Messages["services"]["items"];

export function getServicesForLocale(locale: Locale) {
  const t = getMessages(locale);
  return servicesBase.map((s) => {
    const copy = t.services.items[s.slug as ServiceSlug];
    return {
      ...s,
      title: copy.title,
      focus: copy.focus,
      description: copy.description,
      placeholderBody: copy.placeholderBody,
    };
  });
}

export function getProjectsForLocale(locale: Locale) {
  const t = getMessages(locale);
  return projectsBase.map((p, i) => ({
    ...p,
    title: t.projects.items[i].title,
    description: t.projects.items[i].description,
  }));
}
