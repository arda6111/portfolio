"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Minus, Plus } from "lucide-react";
import { FLAGSHIP_RAG } from "@/data/featuredRepos";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function ArchitectureBand() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [openStep, setOpenStep] = useState<number>(1);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reducedMotion) return;

      gsap.from(".arch-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.78,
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
      id="architecture"
      ref={sectionRef}
      className="dark-surface flex min-h-[100svh] items-center border-y border-[var(--border-contrast)] bg-[var(--bg-contrast)] text-[var(--ink-on-contrast)] transition-colors duration-500 lg:h-[100svh] lg:min-h-[680px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-10 lg:pb-12 lg:pr-20 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="arch-reveal lg:col-span-5">
            <p className="font-metric text-[11px] font-bold uppercase tracking-[0.08em] text-[#DDE4C3]">
              04 — System Design
            </p>
            <h2 className="mt-3 text-[clamp(2.4rem,4.8vw,4.3rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[#F5F1E9]">
              Under the hood.
            </h2>
            <p className="mt-6 max-w-[42ch] text-base leading-[1.68] text-[var(--ink-on-contrast-muted)]">
              How Lecture RAG Assistant stays fast, verifiable, and safe on
              real course material — from strict PDF ingestion to cosine
              abstention and page-level citations.
            </p>

            <ul className="mt-8 space-y-3 border-t border-[var(--border-contrast)] pt-6 text-sm leading-relaxed text-[#F5F1E9]/80">
              {FLAGSHIP_RAG.engineeringHighlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DDE4C3]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="arch-reveal lg:col-span-7">
            <div className="divide-y divide-[var(--border-contrast)] border-y border-[var(--border-contrast)]">
              {FLAGSHIP_RAG.pipelineStages.map((stage) => {
                const isOpen = openStep === stage.step;
                return (
                  <div key={stage.step}>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenStep((prev) =>
                          prev === stage.step ? 0 : stage.step
                        )
                      }
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 py-4 text-left transition-colors hover:text-[#DDE4C3] lg:py-4.5"
                    >
                      <div className="flex items-baseline gap-5">
                        <span
                          className={`font-metric text-xs font-bold ${
                            isOpen ? "text-[#DDE4C3]" : "text-[#F5F1E9]/45"
                          }`}
                        >
                          0{stage.step}
                        </span>
                        <span className="text-xl font-medium tracking-[-0.025em] sm:text-2xl">
                          {stage.title}
                        </span>
                      </div>

                      <span className="shrink-0 text-[#F5F1E9]/65">
                        {isOpen ? (
                          <Minus className="h-4.5 w-4.5" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4.5 w-4.5" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pb-4 pl-9 pr-4 sm:pl-10">
                        <p className="font-metric text-xs uppercase tracking-[0.06em] text-[#DDE4C3]">
                          {stage.summary}
                        </p>
                        <p className="mt-2.5 max-w-[60ch] text-sm leading-[1.7] text-[#F5F1E9]/76 sm:text-base">
                          {stage.detail}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
