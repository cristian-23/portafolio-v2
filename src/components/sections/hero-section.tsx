import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { portfolioData } from "@/data/portfolio";
import { HeroAnimator } from "./hero-animator";

interface HeroSectionProps {
  locale: Locale;
  dict: Dictionary["hero"];
}

export function HeroSection({ locale, dict }: HeroSectionProps) {
  const { profile } = portfolioData;

  return (
    <section
      aria-labelledby="hero-role-heading"
      className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      <HeroAnimator locale={locale}>
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          {/* Top greeting with curved arrow pointing down to the avatar */}
          <div className="hero-greeting mb-1 flex items-center gap-1.5 pl-24 sm:pl-40">
            <svg
              width="56"
              height="44"
              viewBox="0 0 56 44"
              fill="none"
              aria-hidden="true"
              className="hidden translate-y-2 text-white/40 sm:block"
            >
              <path
                d="M52 10C30 4 14 14 10 38"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeDasharray="3 3"
              />
              <path
                d="M4 31L10 39L17 33"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="font-display text-xs text-muted-foreground sm:text-sm">
              {dict.greetingPrefix}
              <span className="text-accent">{profile.shortName}</span>
            </p>
          </div>

          {/* Avatar + Editorial tagline row */}
          <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:gap-10">
            <div className="relative shrink-0">
              {/* Soft charcoal/silver/subtle-blue atmospheric halo */}
              <div
                aria-hidden="true"
                className="halo-silver pointer-events-none absolute -inset-12 -z-10 rounded-full blur-2xl sm:-inset-16"
              />
              <div className="hero-avatar relative h-44 w-44 sm:h-56 sm:w-56 will-change-transform">
                <Image
                  src="/images/hero-avatar.webp"
                  alt={profile.name}
                  width={448}
                  height={448}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 640px) 176px, 224px"
                  className="mask-radial-soft h-full w-full object-contain"
                />
              </div>
            </div>

            <div className="max-w-lg space-y-2 font-display">
              <p className="hero-tagline text-sm font-normal text-muted-foreground underline decoration-white/25 underline-offset-4">
                {dict.taglineSmall}
              </p>
              <p className="hero-tagline text-3xl font-normal leading-[1.2] tracking-tight text-foreground sm:text-4xl lg:text-[42px]">
                {dict.taglineLine1}
                <br />
                {dict.taglineLine2Prefix}
                <span className="relative inline-block px-4 py-1 text-accent">
                  {dict.taglineHighlight}
                  <svg
                    viewBox="0 0 240 84"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-x-2 -inset-y-2 h-[calc(100%+16px)] w-[calc(100%+16px)] text-white/55"
                  >
                    <path
                      className="hero-oval-path"
                      d="M22 44C12 14 78 4 142 8C204 12 232 28 220 50C206 72 104 78 42 68C12 63 22 26 56 14"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                .
              </p>
              <p className="hero-tagline pt-1 text-xs leading-relaxed text-muted-foreground/90 sm:text-sm">
                {dict.taglineSub}
              </p>
            </div>
          </div>

          {/* Main Role & Concise Bio */}
          <div className="mt-16 max-w-2xl space-y-4 font-display sm:mt-24">
            <h1
              id="hero-role-heading"
              className="hero-role text-3xl font-normal tracking-tight text-foreground sm:text-4xl lg:text-[44px]"
            >
              {dict.roleHeading}
              <span
                aria-hidden="true"
                className="caret-blink ml-1.5 inline-block h-[0.82em] w-[2px] align-middle bg-accent"
              />
            </h1>

            <p className="hero-bio text-sm text-muted-foreground sm:text-base">
              {dict.companyPrefix}
              {dict.companyRole}
              <Link
                href={`/${locale}/projects/condaty`}
                className="font-medium text-accent transition-opacity hover:opacity-80"
              >
                {dict.companyLinkLabel}
              </Link>
              .
            </p>

            <p className="hero-bio max-w-xl pt-3 text-sm leading-relaxed text-muted-foreground/90 sm:text-[15px]">
              {dict.bio}
            </p>
          </div>
        </div>
      </HeroAnimator>
    </section>
  );
}
