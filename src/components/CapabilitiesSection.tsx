"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { CAPABILITY_QUAD, PROFILE } from "@/data/profile";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function CapabilitiesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reducedMotion) return;

      gsap.from(".cap-reveal", {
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
      id="capabilities"
      ref={sectionRef}
      className="arch-grid flex min-h-[100svh] items-center bg-[var(--bg-page)] text-[var(--ink-primary)] transition-colors duration-500 lg:h-[100svh] lg:min-h-[680px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-10 lg:pb-12 lg:pr-20 lg:pt-24">
        <div className="cap-reveal mb-9 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-metric text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--ink-muted)]">
              06 — Toolkit
            </p>
            <h2 className="mt-2 text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.048em]">
              Technical Stack.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              download="Faruk-Arda-Akgun-CV.pdf"
              className="wash-btn inline-flex items-center gap-2 rounded-full border border-[#111111] bg-[#DDE4C3] px-6 py-2.5 text-sm font-medium text-[#111111] transition-colors hover:text-[#FFFFFF]"
            >
              <span>Download CV (PDF)</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <Link
              href="/resume"
              className="text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-65"
            >
              Web resume
            </Link>
          </div>
        </div>

        {/* 2x2 architectural hairline grid */}
        <div className="grid grid-cols-1 border-t border-[var(--border-hairline)] md:grid-cols-2">
          {CAPABILITY_QUAD.map((block, idx) => (
            <div
              key={block.title}
              className={`cap-reveal border-b border-[var(--border-hairline)] py-7 md:px-6 lg:py-8 ${
                idx % 2 === 0 ? "md:border-r md:pl-0" : "md:pr-0"
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-metric text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  {block.sublabel}
                </span>
                <span className="font-metric text-xs text-[var(--ink-muted)]">
                  {block.index}
                </span>
              </div>

              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                {block.title}
              </h3>

              <p className="mt-4 max-w-[46ch] text-base leading-[1.7] text-[var(--ink-secondary)]">
                {block.items.join(", ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
