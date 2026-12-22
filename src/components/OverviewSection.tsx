"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const FOCUS_AREAS = [
  "Applied AI & Retrieval",
  "Web & Mobile Interfaces",
  "Distributed Backend Systems",
  "Open-Source Engineering",
] as const;

export function OverviewSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reducedMotion) return;

      gsap.from(".overview-reveal", {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 86%",
          once: true,
        },
      });

      gsap.from(".overview-rule", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.9,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="overview"
      ref={sectionRef}
      className="arch-grid relative flex min-h-[100svh] items-center border-b border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--ink-primary)] transition-colors duration-500 lg:h-[100svh] lg:min-h-[680px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-10 lg:py-20 lg:pr-20">
        <p className="overview-reveal font-metric text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--ink-muted)]">
          02 — Profile
        </p>
        <h2 className="overview-reveal mt-2.5 text-[clamp(2.3rem,4.8vw,4.6rem)] font-semibold leading-[0.96] tracking-[-0.048em]">
          Software &amp; AI Engineer.
        </h2>

        <div className="overview-rule mt-7 h-px w-full bg-[var(--border-hairline)]" />

        <div className="mt-9 grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="overview-reveal lg:col-span-6">
            <p className="max-w-[44ch] text-xl font-medium leading-[1.38] tracking-[-0.02em] sm:text-2xl">
              Graduate Computer Science student at KIT Karlsruhe, turning
              information retrieval research and full-stack product experience
              into reliable software.
            </p>
            <p className="mt-5 max-w-[52ch] text-base leading-[1.68] text-[var(--ink-secondary)]">
              After earning my B.Sc. in Computer Engineering at Ege University
              and shipping web and mobile products at WIMS Teknoloji LTD. ŞTİ.,
              I focus on applied AI pipelines backed by honest benchmarks,
              clean APIs, and straightforward interfaces.
            </p>
          </div>

          <div className="overview-reveal lg:col-span-5 lg:col-start-8">
            <ul className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {FOCUS_AREAS.map((area, idx) => (
                <li
                  key={area}
                  className="flex items-center justify-between py-4 text-base font-medium tracking-[-0.015em]"
                >
                  <span>{area}</span>
                  <span className="font-metric text-xs text-[var(--ink-muted)]">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="overview-reveal mt-10 grid grid-cols-1 gap-4 border-t border-[var(--border-hairline)] pt-5 font-metric text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--ink-muted)] sm:grid-cols-3">
          <span>M.Sc. Computer Science</span>
          <span className="sm:text-center">KIT Karlsruhe</span>
          <span className="sm:text-right">Open to AI &amp; SWE Roles</span>
        </div>
      </div>
    </section>
  );
}
