import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import { GsapReveal } from "@/components/ui/gsap-reveal";

interface ExperienceSectionProps {
  dict: Dictionary["experience"];
}

export function ExperienceSection({ dict }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative scroll-mt-20 py-20 sm:py-24"
    >
      {/* Centered soft radial backdrop glow */}
      <div
        aria-hidden="true"
        className="halo-accent pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[30rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-75"
      />

      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2
            id="experience-heading"
            className="font-display text-2xl font-normal tracking-tight text-foreground sm:text-3xl"
          >
            {dict.title}
          </h2>
          <p className="font-mono text-xs text-muted-foreground">
            {dict.subtitle}
          </p>
        </div>

        <GsapReveal
          staggerSelector=".exp-grid-item"
          stagger={0.08}
          className="grid gap-5 md:grid-cols-2"
        >
          {dict.pillars.map((pillar) => (
            <div key={pillar.id} className="exp-grid-item h-full">
              <div className="exp-card group flex h-full items-center gap-5 rounded-2xl p-5 transition-colors duration-200 sm:p-6">
                <div className="relative h-20 w-20 shrink-0 sm:h-24 sm:w-24">
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    width={192}
                    height={192}
                    loading="lazy"
                    sizes="96px"
                    className="mask-radial-soft h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="min-w-0 space-y-2">
                  <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                    {pillar.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                    {pillar.description}
                  </p>
                  <div className="pt-1">
                    <Link
                      href={pillar.href}
                      className="inline-flex h-7 items-center rounded-md border border-white/15 bg-white/[0.04] px-3 font-nav text-[10px] font-medium tracking-wider text-foreground transition-colors hover:border-accent/50 hover:bg-accent/15 hover:text-accent"
                    >
                      {dict.ctaLabel}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </GsapReveal>
      </div>
    </section>
  );
}
