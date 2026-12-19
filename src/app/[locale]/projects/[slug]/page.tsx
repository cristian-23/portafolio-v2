import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Lock,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { isValidLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { portfolioData } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { GsapReveal } from "@/components/ui/gsap-reveal";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    portfolioData.projects.map((project) => ({
      locale,
      slug: project.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const project = portfolioData.projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: project.title[locale],
    description: project.tagline[locale],
    alternates: {
      canonical: `/${locale}/projects/${slug}`,
      languages: {
        es: `/es/projects/${slug}`,
        en: `/en/projects/${slug}`,
      },
    },
  };
}

async function ProjectCaseStudyContent({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const projectIndex = portfolioData.projects.findIndex((p) => p.slug === slug);
  if (projectIndex === -1) {
    notFound();
  }

  const project = portfolioData.projects[projectIndex];
  const nextProject =
    portfolioData.projects[(projectIndex + 1) % portfolioData.projects.length];
  const dict = getDictionary(locale);
  const { profile } = portfolioData;

  const previewSrc =
    project.slug === "condaty"
      ? "/images/condaty-showcase.webp"
      : project.image;

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <ScrollProgress />
      <Navbar
        locale={locale}
        shortName={profile.shortName}
        cvUrl={profile.cvUrl}
        navDict={dict.nav}
      />

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Link
            href={`/${locale}#projects`}
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{dict.caseStudy.backToProjects}</span>
          </Link>

          <header className="mt-8 space-y-5 border-b border-border pb-8">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">{project.role[locale]}</Badge>
              <span className="font-mono text-xs text-muted-foreground">
                {project.year}
              </span>
              {project.isPrivate ? (
                <Badge variant="default">
                  <Lock className="h-3 w-3" />
                  {dict.projects.ndaBadge}
                </Badge>
              ) : null}
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {project.title[locale]}
            </h1>

            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {project.tagline[locale]}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
                >
                  <span>{dict.projects.liveDemo}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : null}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:bg-surface-elevated"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>{dict.projects.sourceCode}</span>
                </a>
              ) : null}
            </div>
          </header>

          {previewSrc ? (
            <div className="my-10 overflow-hidden rounded-2xl border border-border bg-surface">
              <Image
                src={previewSrc}
                alt={project.title[locale]}
                width={1200}
                height={750}
                priority
                fetchPriority="high"
                sizes="(max-width: 896px) 100vw, 896px"
                className="h-auto w-full object-cover"
              />
            </div>
          ) : null}

          {project.isPrivate ? (
            <Card className="mb-8 border-accent-border/60 bg-accent-soft/40 p-5">
              <div className="flex items-start gap-3">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-foreground">
                    {dict.caseStudy.privateNoticeTitle}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {dict.caseStudy.privateNoticeBody}
                  </p>
                </div>
              </div>
            </Card>
          ) : null}

          <GsapReveal
            staggerSelector=".gsap-stagger-card"
            stagger={0.08}
            className="space-y-8"
          >
            <Card className="gsap-stagger-card p-6">
              <h2 className="mb-2 font-mono text-xs font-medium tracking-wider text-accent uppercase">
                {dict.caseStudy.overview}
              </h2>
              <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">
                {project.summary[locale]}
              </p>
            </Card>

            <div className="gsap-stagger-card grid gap-6 md:grid-cols-2">
              <Card className="p-6">
                <h2 className="mb-2 font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
                  {dict.caseStudy.problem}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {project.problem[locale]}
                </p>
              </Card>
              <Card className="p-6">
                <h2 className="mb-2 font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
                  {dict.caseStudy.solution}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {project.solution[locale]}
                </p>
              </Card>
            </div>

            <Card className="gsap-stagger-card p-6">
              <h2 className="mb-4 flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-accent uppercase">
                <Layers className="h-3.5 w-3.5" />
                {dict.caseStudy.architecture}
              </h2>
              <ul className="space-y-3">
                {project.architecture[locale].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <div className="gsap-stagger-card grid gap-6 md:grid-cols-2">
              <Card className="p-6">
                <h2 className="mb-4 font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
                  {dict.caseStudy.highlights}
                </h2>
                <ul className="space-y-2.5">
                  {project.highlights[locale].map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="flex flex-col justify-between p-6">
                <div>
                  <h2 className="mb-2 font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    {dict.caseStudy.impact}
                  </h2>
                  <p className="text-sm leading-relaxed text-foreground/90">
                    {project.impact[locale]}
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <p className="mb-2.5 font-mono text-[11px] font-medium text-muted-foreground uppercase">
                    {dict.caseStudy.stack}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <Badge key={tech} variant="default">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          </GsapReveal>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
            <Link
              href={`/${locale}#projects`}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {dict.caseStudy.allProjects}
            </Link>

            <Link
              href={`/${locale}/projects/${nextProject.slug}`}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent-border hover:bg-surface-elevated"
            >
              <span>
                {dict.caseStudy.nextProject}: {nextProject.title[locale]}
              </span>
              <ArrowRight className="h-4 w-4 text-accent" />
            </Link>
          </div>
        </div>
      </main>

      <Footer dict={dict.footer} />
    </div>
  );
}

export default function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-background" />}>
      <ProjectCaseStudyContent params={params} />
    </Suspense>
  );
}
