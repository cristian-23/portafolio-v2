"use client";

import * as React from "react";
import { gsap, MOTION_QUERY, useGSAP } from "@/lib/gsap";

interface GsapRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  staggerSelector?: string;
  stagger?: number;
}

export function GsapReveal({
  children,
  className,
  delay = 0,
  y = 22,
  staggerSelector,
  stagger = 0.08,
}: GsapRevealProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERY, () => {
        const targets = staggerSelector
          ? container.querySelectorAll(staggerSelector)
          : container;

        if (!targets || (targets instanceof NodeList && targets.length === 0)) {
          return;
        }

        gsap.from(targets, {
          y,
          opacity: 0,
          duration: 0.65,
          delay,
          stagger: staggerSelector ? stagger : 0,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: container,
            start: "top 86%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
