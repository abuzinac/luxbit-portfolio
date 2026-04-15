import { notFound } from "next/navigation";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import Projects from "@/components/projects";
import SecuritySeal from "@/components/security-seal";
import Services from "@/components/services";
import { getProjectsForLocale, getServicesForLocale } from "@/lib/data-locale";
import { isLocale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

type Props = { params: Promise<{ locale: string }> };

export default async function Home({ params }: Props) {
  const { locale: l } = await params;
  if (!isLocale(l)) {
    notFound();
  }

  const t = getMessages(l);
  const servicesList = getServicesForLocale(l);
  const projectsList = getProjectsForLocale(l);

  return (
    <main className="min-h-screen bg-[#111111]">
      <Navbar locale={l} nav={t.nav} lang={t.languages} />
      <Hero hero={t.hero} terminal={t.terminal} />
      <Services locale={l} section={t.services} services={servicesList} />
      <Projects section={t.projects} projects={projectsList} />
      <SecuritySeal locale={l} security={t.security} />
      <Contact locale={l} copy={t.contact} />
      <Footer footer={t.footer} />
    </main>
  );
}
