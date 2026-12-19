import { Suspense } from "react";
import { notFound } from "next/navigation";
import { isValidLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { portfolioData } from "@/data/portfolio";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { HeroSection } from "@/components/sections/hero-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { StackOrbitSection } from "@/components/sections/stack-orbit-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ContactSection } from "@/components/sections/contact-section";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

async function LocaleHomeContent({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const { profile, projects } = portfolioData;

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <ScrollProgress />
      <Navbar
        locale={locale}
        shortName={profile.shortName}
        cvUrl={profile.cvUrl}
        navDict={dict.nav}
      />

      <main className="flex-1">
        <HeroSection locale={locale} dict={dict.hero} />
        <ExperienceSection dict={dict.experience} />
        <StackOrbitSection dict={dict.stackOrbit} />
        <ProjectsSection
          locale={locale}
          dict={dict.projects}
          projects={projects}
        />
        <ContactSection dict={dict.contact} />
      </main>

      <Footer dict={dict.footer} />
    </div>
  );
}

export default function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-background" />}>
      <LocaleHomeContent params={params} />
    </Suspense>
  );
}
