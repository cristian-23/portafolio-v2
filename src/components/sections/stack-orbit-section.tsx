"use client";

import * as React from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { gsap, MOTION_QUERY, useGSAP } from "@/lib/gsap";

interface StackOrbitSectionProps {
  dict: Dictionary["stackOrbit"];
}

const topRowTech = [
  "TypeScript",
  "JavaScript",
  "Next.js",
  "React",
  "React Native",
  "Node.js",
];

const bottomRowTech = [
  "PostgreSQL",
  "Tailwind CSS",
  "Cloudinary",
  "Express",
  "Git",
  "Figma",
];

export function StackOrbitSection({ dict }: StackOrbitSectionProps) {
  const containerRef = React.useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERY, () => {
        gsap.from(container.querySelectorAll(".orbit-reveal"), {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: container,
            start: "top 80%",
            once: true,
          },
        });

        const ring = container.querySelector(".orbit-ring-spin");
        if (ring) {
          gsap.to(ring, {
            rotation: 360,
            duration: 38,
            repeat: -1,
            ease: "none",
          });
        }

        const ringReverse = container.querySelector(".orbit-ring-spin-reverse");
        if (ringReverse) {
          gsap.to(ringReverse, {
            rotation: -360,
            duration: 52,
            repeat: -1,
            ease: "none",
          });
        }
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      aria-label="Technical stack"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="orbit-reveal font-display text-lg font-normal tracking-tight text-foreground sm:text-xl">
          {dict.headlinePrefix}
          <span className="text-accent">{dict.headlineHighlight}</span>
          {dict.headlineSuffix}
        </p>
        <p className="orbit-reveal mx-auto mt-1.5 max-w-lg font-display text-sm text-muted-foreground">
          {dict.subline}
        </p>

        {/* Compact dual-row tech badges */}
        <div className="orbit-reveal mt-10 flex flex-col items-center gap-3">
          <div className="flex flex-wrap justify-center gap-2.5">
            {topRowTech.map((tech) => (
              <span
                key={tech}
                className="inline-flex h-10 items-center rounded-full border border-white/10 bg-[#121215] px-4 font-mono text-xs font-medium text-foreground/90 transition-colors hover:border-accent/40 hover:text-accent"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-2.5">
            {bottomRowTech.map((tech) => (
              <span
                key={tech}
                className="inline-flex h-9 items-center rounded-full border border-white/[0.08] bg-[#0e0e11] px-3.5 font-mono text-[11px] font-medium text-muted-foreground transition-colors hover:border-white/20 hover:text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Converging vector lines down to the CB monogram */}
        <div className="relative mx-auto -mt-1 flex flex-col items-center">
          <svg
            viewBox="0 0 600 130"
            fill="none"
            aria-hidden="true"
            className="h-24 w-full max-w-lg text-white/15 sm:h-28"
          >
            <path
              d="M90 0 C90 70, 260 60, 300 130"
              stroke="url(#convGrad)"
              strokeWidth="1"
            />
            <path
              d="M175 0 C175 68, 275 62, 300 130"
              stroke="url(#convGrad)"
              strokeWidth="1"
            />
            <path
              d="M255 0 C255 62, 288 68, 300 130"
              stroke="url(#convGrad)"
              strokeWidth="1"
            />
            <path
              d="M345 0 C345 62, 312 68, 300 130"
              stroke="url(#convGrad)"
              strokeWidth="1"
            />
            <path
              d="M425 0 C425 68, 325 62, 300 130"
              stroke="url(#convGrad)"
              strokeWidth="1"
            />
            <path
              d="M510 0 C510 70, 340 60, 300 130"
              stroke="url(#convGrad)"
              strokeWidth="1"
            />
            <defs>
              <linearGradient
                id="convGrad"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
                <stop offset="100%" stopColor="rgba(59,130,246,0.55)" />
              </linearGradient>
            </defs>
          </svg>

          {/* Orbital rings + glowing CB core */}
          <div className="relative -mt-6 flex h-48 w-full max-w-2xl items-center justify-center sm:h-56">
            <div
              aria-hidden="true"
              className="halo-silver pointer-events-none absolute h-56 w-72 rounded-full blur-3xl opacity-80"
            />

            {/* Perspective ellipse wrapper */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center [transform:rotateX(70deg)]"
            >
              <div className="orbit-ring-spin absolute h-[260px] w-[260px] rounded-full border border-white/12 sm:h-[340px] sm:w-[340px]">
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-accent/80 shadow-[0_0_12px_#3b82f6]" />
                <span className="absolute right-4 bottom-8 h-2 w-2 rounded-full bg-white/50" />
              </div>
              <div className="orbit-ring-spin-reverse absolute h-[340px] w-[340px] rounded-full border border-dashed border-white/[0.08] sm:h-[440px] sm:w-[440px]">
                <span className="absolute top-12 -left-1 h-2 w-2 rounded-full bg-white/40" />
                <span className="absolute right-10 -bottom-1 h-2.5 w-2.5 rounded-full bg-white/30" />
              </div>
            </div>

            {/* Central glowing CB emblem */}
            <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-white/20 bg-linear-to-b from-[#1e293b]/90 to-[#0d0d11] shadow-[0_0_55px_rgba(59,130,246,0.28),inset_0_1px_0_rgba(255,255,255,0.2)] sm:h-28 sm:w-28">
              <span className="font-mono text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                CB
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
