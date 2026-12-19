import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Lock } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { GsapReveal } from "@/components/ui/gsap-reveal";

interface ProjectsSectionProps {
  locale: Locale;
  dict: Dictionary["projects"];
  projects: ProjectItem[];
}

export function ProjectsSection({
  locale,
  dict,
  projects,
}: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      aria-label="Featured projects"
      className="relative scroll-mt-20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl space-y-24 px-5 sm:space-y-32 sm:px-8">
        {projects.map((project, index) => {
          const isReversed = index % 2 === 1;
          const previewSrc =
            project.slug === "condaty"
              ? "/images/condaty-showcase.webp"
              : project.image;

          return (
            <GsapReveal key={project.slug} y={28}>
              <article className="relative grid items-center gap-6 lg:grid-cols-12 lg:gap-0">
                {/* Ambient glow behind mockup */}
                <div
                  aria-hidden="true"
                  className={`halo-accent pointer-events-none absolute top-1/2 -z-10 h-80 w-96 -translate-y-1/2 rounded-full blur-3xl opacity-75 ${
                    isReversed ? "left-0" : "right-0"
                  }`}
                />

                {/* Text + Overlapping glass description card */}
                <div
                  className={`relative z-20 space-y-4 lg:col-span-6 ${
                    isReversed
                      ? "lg:order-2 lg:text-right"
                      : "lg:order-1 lg:text-left"
                  }`}
                >
                  <div
                    className={`flex flex-wrap items-center gap-2 ${
                      isReversed ? "lg:justify-end" : "lg:justify-start"
                    }`}
                  >
                    <p className="font-nav text-xs font-semibold tracking-wider text-accent">
                      {project.featured
                        ? dict.featuredLabel
                        : dict.personalLabel}
                    </p>
                    {project.isPrivate ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                        <Lock className="h-2.5 w-2.5" />
                        {dict.ndaBadge}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    <Link
                      href={`/${locale}/projects/${project.slug}`}
                      className="transition-colors hover:text-accent"
                    >
                      {project.title[locale]}
                    </Link>
                  </h3>

                  <div
                    className={`glass-card rounded-2xl p-5 sm:p-6 ${
                      isReversed ? "lg:-ml-16" : "lg:-mr-16"
                    }`}
                  >
                    <p className="text-sm leading-relaxed text-foreground/85 sm:text-[15px]">
                      {project.summary[locale]}
                    </p>
                  </div>

                  <div
                    className={`flex flex-wrap items-center gap-4 pt-1 ${
                      isReversed ? "lg:justify-end" : "lg:justify-start"
                    }`}
                  >
                    <Link
                      href={`/${locale}/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors hover:text-accent"
                    >
                      <span>{dict.viewCaseStudy}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${dict.liveDemo} - ${project.title[locale]}`}
                        className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>{dict.liveDemo}</span>
                      </a>
                    ) : null}

                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${dict.sourceCode} - ${project.title[locale]}`}
                        className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>{dict.sourceCode}</span>
                      </a>
                    ) : null}
                  </div>
                </div>

                {/* Mockup / Showcase Image */}
                <div
                  className={`relative z-10 lg:col-span-6 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Link
                    href={`/${locale}/projects/${project.slug}`}
                    className="group block overflow-hidden rounded-2xl border border-white/10 bg-[#101013] shadow-2xl"
                  >
                    {previewSrc ? (
                      <Image
                        src={previewSrc}
                        alt={project.title[locale]}
                        width={1000}
                        height={625}
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className={`aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                          project.slug === "condaty"
                            ? "object-center"
                            : "object-top"
                        }`}
                      />
                    ) : null}
                  </Link>
                </div>
              </article>
            </GsapReveal>
          );
        })}
      </div>
    </section>
  );
}
