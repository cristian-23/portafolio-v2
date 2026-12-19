"use client";

import * as React from "react";
import type { Locale } from "@/i18n/config";
import { gsap, MOTION_QUERY, SplitText, useGSAP } from "@/lib/gsap";

interface HeroAnimatorProps {
  locale: Locale;
  children: React.ReactNode;
}

export function HeroAnimator({ locale, children }: HeroAnimatorProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();

      mm.add(MOTION_QUERY, () => {
        const headline = container.querySelector(".hero-role");
        const split = headline
          ? SplitText.create(headline, { type: "words", mask: "words" })
          : null;

        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(container.querySelectorAll(".hero-greeting"), {
          y: 12,
          opacity: 0,
          duration: 0.45,
          clearProps: "transform,opacity",
        });

        tl.from(
          container.querySelectorAll(".hero-tagline"),
          {
            y: 18,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          "-=0.2"
        );

        const ovalPath =
          container.querySelector<SVGPathElement>(".hero-oval-path");
        if (ovalPath) {
          const length = ovalPath.getTotalLength();
          gsap.set(ovalPath, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          tl.to(
            ovalPath,
            {
              strokeDashoffset: 0,
              duration: 0.85,
              ease: "power2.out",
            },
            "-=0.25"
          );
        }

        if (split && split.words.length > 0) {
          tl.from(
            split.words,
            {
              yPercent: 100,
              opacity: 0,
              duration: 0.6,
              stagger: 0.04,
              clearProps: "transform,opacity",
            },
            "-=0.45"
          );
        }

        tl.from(
          container.querySelectorAll(".hero-bio"),
          {
            y: 16,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          "-=0.35"
        );

        return () => {
          split?.revert();
        };
      });

      mm.add(
        `${MOTION_QUERY} and (hover: hover) and (pointer: fine)`,
        () => {
          const avatar = container.querySelector<HTMLElement>(".hero-avatar");
          if (!avatar) return;

          gsap.set(avatar, { transformPerspective: 800 });
          const xTo = gsap.quickTo(avatar, "rotationY", {
            duration: 0.4,
            ease: "power2.out",
          });
          const yTo = gsap.quickTo(avatar, "rotationX", {
            duration: 0.4,
            ease: "power2.out",
          });

          const onMove = (e: PointerEvent) => {
            const rect = avatar.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            xTo(gsap.utils.clamp(-4, 4, nx * 8));
            yTo(gsap.utils.clamp(-4, 4, -ny * 8));
          };

          const onLeave = () => {
            xTo(0);
            yTo(0);
          };

          avatar.addEventListener("pointermove", onMove);
          avatar.addEventListener("pointerleave", onLeave);

          return () => {
            avatar.removeEventListener("pointermove", onMove);
            avatar.removeEventListener("pointerleave", onLeave);
          };
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [locale] }
  );

  return <div ref={containerRef}>{children}</div>;
}
