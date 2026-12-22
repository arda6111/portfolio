"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CHRONOLOGY } from "@/data/profile";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reducedMotion) return;

      gsap.from(".exp-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="arch-grid flex min-h-[100svh] items-center border-b border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--ink-primary)] transition-colors duration-500 lg:h-[100svh] lg:min-h-[680px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-10 lg:pb-10 lg:pr-20 lg:pt-24">
        <div className="exp-reveal mb-8 max-w-2xl">
          <p className="font-metric text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--ink-muted)]">
            05 — Background
          </p>
          <h2 className="mt-1.5 text-[clamp(2.2rem,4.2vw,3.7rem)] font-semibold leading-[0.98] tracking-[-0.048em]">
            Experience &amp; Education.
          </h2>
        </div>

        <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {CHRONOLOGY.map((entry, idx) => (
            <article
              key={`${entry.org}-${entry.period}-${idx}`}
              className="exp-reveal grid gap-3 py-4 transition-colors hover:bg-[var(--bg-subtle)] md:grid-cols-12 md:gap-8 md:px-3 lg:py-5"
            >
              <div className="md:col-span-3">
                <span className="font-metric block text-xs font-bold uppercase tracking-[0.06em]">
                  {entry.period}
                </span>
                <span className="mt-0.5 block font-metric text-[11px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                  {entry.kind}
                </span>
              </div>

              <div className="md:col-span-4">
                <h3 className="text-lg font-semibold tracking-[-0.025em] sm:text-xl">
                  {entry.title}
                </h3>
                <p className="mt-0.5 text-sm text-[var(--ink-muted)]">
                  {entry.org}, {entry.location}
                </p>
              </div>

              <ul className="space-y-1 text-sm leading-[1.58] text-[var(--ink-secondary)] md:col-span-5">
                {entry.highlights.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span
                      className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[var(--ink-primary)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
