"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import {
  FLAGSHIP_RAG,
  type RetrievalModeKey,
} from "@/data/featuredRepos";
import { PROFILE } from "@/data/profile";
import { formatRepoDate, type GitHubRepo } from "@/lib/github";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const MODE_KEYS: RetrievalModeKey[] = ["dense", "bm25", "hybrid"];

function formatPct(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

export function OpenSourceSection({
  flagship,
  additional,
  syncedLive,
}: {
  flagship: GitHubRepo;
  additional: GitHubRepo[];
  syncedLive: boolean;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [mode, setMode] = useState<RetrievalModeKey>("dense");
  const [rerank, setRerank] = useState(false);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reducedMotion) return;

      gsap.from(".os-reveal", {
        y: 34,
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

      gsap.fromTo(
        ".rag-frame-inner",
        { y: -12 },
        {
          y: 12,
          ease: "none",
          scrollTrigger: {
            trigger: ".rag-frame-outer",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const modeData = FLAGSHIP_RAG.benchmarks[mode];
  const current = rerank ? modeData.on : modeData.off;
  const hit1DeltaPp = rerank
    ? ((modeData.on.hit1 - modeData.off.hit1) * 100).toFixed(1)
    : null;
  const updated = formatRepoDate(flagship.pushedAt);

  return (
    <section
      id="open-source"
      ref={sectionRef}
      className="arch-grid relative flex min-h-[100svh] items-center bg-[var(--bg-page)] text-[var(--ink-primary)] transition-colors duration-500 lg:min-h-[100svh]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-10 lg:pb-10 lg:pr-20 lg:pt-24">
        {/* Heading row */}
        <div className="os-reveal flex flex-col gap-4 border-b border-[var(--border-hairline)] pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-metric text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--ink-muted)]">
              03 — Public Repository
            </p>
            <h2 className="mt-1.5 text-[clamp(2.2rem,4.3vw,3.8rem)] font-semibold leading-[0.96] tracking-[-0.048em]">
              Open Source.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
            <span className="font-metric text-xs text-[var(--ink-muted)]">
              {flagship.fullName}
            </span>
            <a
              href={flagship.homepage || FLAGSHIP_RAG.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="wash-btn inline-flex items-center gap-1.5 rounded-full border border-[#111111] bg-[#DDE4C3] px-5 py-2 text-sm font-medium text-[#111111] transition-colors hover:text-[#FFFFFF]"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={flagship.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline underline-offset-4 transition-opacity hover:opacity-65"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Flagship feature split */}
        <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 6 cols: Unclipped screenshot + corpus stats */}
          <div className="os-reveal lg:col-span-6">
            <figure>
              <div className="rag-frame-outer overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
                <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-1.5 font-metric text-[11px] text-[var(--ink-muted)]">
                  <span>lecture-rag-assistant.streamlit.app</span>
                  <span>
                    {flagship.language}
                    {flagship.licenseName ? ` / ${flagship.licenseName}` : ""}
                  </span>
                </div>
                <div className="relative aspect-[16/10] max-h-[330px] w-full overflow-hidden bg-white">
                  <div className="rag-frame-inner absolute inset-0 flex items-center justify-center p-1">
                    <Image
                      src={FLAGSHIP_RAG.screenshotSrc}
                      alt={FLAGSHIP_RAG.screenshotAlt}
                      width={1200}
                      height={840}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="h-full w-full object-contain object-center"
                      priority
                    />
                  </div>
                </div>
              </div>
              <figcaption className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                {FLAGSHIP_RAG.screenshotCaption}
              </figcaption>
            </figure>

            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-[var(--border-hairline)] pt-4 sm:grid-cols-4">
              {FLAGSHIP_RAG.corpusStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-metric text-[10px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                    {stat.label}
                  </dt>
                  <dd className="font-metric mt-0.5 text-xl font-medium">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right 6 cols: Swiss editorial benchmark ledger */}
          <div className="os-reveal flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">
                  {FLAGSHIP_RAG.title}
                </h3>
                {updated && (
                  <span className="font-metric text-[11px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                    Updated {updated}
                  </span>
                )}
              </div>

              <p className="mt-2 max-w-[54ch] text-sm leading-[1.6] text-[var(--ink-secondary)]">
                {FLAGSHIP_RAG.subtitle}
              </p>

              {/* Mode switcher & rerank toggle */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-y border-[var(--border-hairline)] py-2.5">
                <div
                  role="tablist"
                  aria-label="Retrieval mode"
                  className="flex items-center gap-5"
                >
                  {MODE_KEYS.map((key) => {
                    const selected = mode === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setMode(key)}
                        className={`border-b-2 pb-1 font-metric text-xs font-bold uppercase tracking-[0.06em] transition-colors ${
                          selected
                            ? "border-[var(--ink-primary)] text-[var(--ink-primary)]"
                            : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                        }`}
                      >
                        {FLAGSHIP_RAG.benchmarks[key].shortLabel}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setRerank((prev) => !prev)}
                  aria-pressed={rerank}
                  className={`rounded-full border px-3.5 py-1 font-metric text-[11px] font-bold uppercase tracking-[0.06em] transition-colors ${
                    rerank
                      ? "border-[#DDE4C3] bg-[#DDE4C3] text-[#111111]"
                      : "border-[var(--border-hairline)] bg-transparent text-[var(--ink-primary)] hover:border-[var(--ink-primary)]"
                  }`}
                >
                  Rerank: {rerank ? "ON" : "OFF"}
                </button>
              </div>

              {/* Clean single-line CLI command */}
              <div className="mt-3 overflow-x-auto bg-[var(--bg-subtle)] px-4 py-2 font-metric text-xs text-[var(--ink-primary)]">
                <span className="text-[var(--ink-muted)]">$ </span>
                lecture-rag ask &quot;How does DBSCAN work?&quot; --retrieval{" "}
                <strong className="font-bold">{mode}</strong>
                {rerank ? " --rerank" : ""} --abstain-threshold 0.45
              </div>

              {/* Swiss metric rows */}
              <div className="mt-3 divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
                {[
                  { label: "Hit@5", value: current.hit5, delta: null },
                  { label: "MRR@5", value: current.mrr5, delta: null },
                  { label: "Hit@1", value: current.hit1, delta: hit1DeltaPp },
                ].map((metric) => (
                  <div key={metric.label} className="py-2.5">
                    <div className="mb-1.5 flex items-baseline justify-between">
                      <span className="font-metric text-xs font-bold uppercase tracking-[0.06em]">
                        {metric.label}
                      </span>
                      <div className="flex items-center gap-2.5">
                        {metric.delta && Number(metric.delta) > 0 && (
                          <span className="bg-[#DDE4C3] px-2 py-0.5 font-metric text-[11px] font-bold text-[#111111]">
                            +{metric.delta} pp
                          </span>
                        )}
                        <span className="font-metric text-sm font-medium">
                          {formatPct(metric.value)}
                        </span>
                      </div>
                    </div>
                    <div className="h-[3px] w-full bg-[var(--bar-track)]">
                      <div
                        className="h-full bg-[var(--bar-fill)] transition-all duration-500 ease-out"
                        style={{
                          width: `${Math.round(metric.value * 1000) / 10}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                {modeData.note} {FLAGSHIP_RAG.evalContext}.
              </p>
            </div>

            {/* Abstention Guardrail */}
            <div className="mt-4 grid grid-cols-2 gap-4 border-t border-[var(--border-hairline)] pt-3.5 sm:grid-cols-4">
              <div>
                <span className="block font-metric text-[10px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                  Abstain Acc
                </span>
                <span className="font-metric mt-0.5 block text-base font-bold">
                  {FLAGSHIP_RAG.abstention.accuracy}
                </span>
              </div>
              <div>
                <span className="block font-metric text-[10px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                  Threshold
                </span>
                <span className="font-metric mt-0.5 block text-base font-bold">
                  {FLAGSHIP_RAG.abstention.defaultThreshold}
                </span>
              </div>
              <div>
                <span className="block font-metric text-[10px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                  Answerable
                </span>
                <span className="font-metric mt-0.5 block text-base font-bold">
                  {FLAGSHIP_RAG.abstention.answerableKept}
                </span>
              </div>
              <div>
                <span className="block font-metric text-[10px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                  Injections
                </span>
                <span className="font-metric mt-0.5 block text-base font-bold">
                  {FLAGSHIP_RAG.abstention.promptInjectionsBlocked}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Additional live-synced repos list */}
        {additional.length > 0 ? (
          <div className="mt-20">
            <p className="mb-4 font-metric text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--ink-muted)]">
              More Public Repositories
            </p>
            <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {additional.map((repo) => (
                <a
                  key={repo.fullName}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-2 py-6 transition-colors hover:bg-[var(--bg-subtle)] md:grid-cols-12 md:items-center md:px-3"
                >
                  <span className="text-xl font-semibold tracking-[-0.025em] md:col-span-4">
                    {repo.name}
                  </span>
                  <span className="text-sm text-[var(--ink-secondary)] md:col-span-5">
                    {repo.description}
                  </span>
                  <span className="flex items-center justify-between font-metric text-xs text-[var(--ink-muted)] md:col-span-3 md:justify-end md:gap-4">
                    <span>{repo.language || "Code"}</span>
                    <span>{formatRepoDate(repo.pushedAt)}</span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--ink-primary)]" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-6 flex flex-col justify-between gap-3 border-t border-[var(--border-hairline)] pt-4 text-sm text-[var(--ink-secondary)] sm:flex-row sm:items-center">
            <p>
              Additional repositories from{" "}
              <span className="font-metric text-[var(--ink-primary)]">
                @{PROFILE.githubUsername}
              </span>{" "}
              {syncedLive
                ? "sync here automatically once made public."
                : "will appear here once made public."}
            </p>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 font-medium text-[var(--ink-primary)] underline underline-offset-4 hover:opacity-65"
            >
              <span>Browse GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
