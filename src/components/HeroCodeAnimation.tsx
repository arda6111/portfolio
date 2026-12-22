"use client";

import { useEffect, useState } from "react";
import type { ThemeMode } from "@/components/HeroSkyShader";

type TraceKey = "retrieve" | "eval" | "ci";

interface TraceLine {
  label: string;
  value: string;
  bar?: number;
}

interface TraceSpec {
  key: TraceKey;
  tab: string;
  command: string;
  caption: string;
  lines: TraceLine[];
  footer: string;
}

const TRACES: TraceSpec[] = [
  {
    key: "retrieve",
    tab: "retrieve.py",
    command: 'lecture-rag ask "How does DBSCAN identify outliers?"',
    caption: "Hybrid retrieval trace over 861 indexed lecture chunks",
    lines: [
      { label: "embed", value: "all-MiniLM-L6-v2 (384-d)" },
      { label: "faiss", value: "top-20 cosine (best 0.748)", bar: 74.8 },
      { label: "bm25", value: "okapi lexical fusion (RRF)" },
      { label: "gate", value: "0.748 >= 0.45 threshold — pass" },
      { label: "cite", value: "clustering-intro.pdf, page 20" },
    ],
    footer: "extractive mode · offline ready",
  },
  {
    key: "eval",
    tab: "eval.sh",
    command: "lecture-rag eval --compare --rerank",
    caption: "Committed corpus metrics (58 questions, k=5)",
    lines: [
      { label: "hit@5", value: "0.958", bar: 95.8 },
      { label: "mrr@5", value: "0.878", bar: 87.8 },
      { label: "hit@1", value: "0.812", bar: 81.2 },
      { label: "abstain", value: "0.983 acc (@ 0.45)", bar: 98.3 },
      { label: "inject", value: "4 / 4 blocked" },
    ],
    footer: "reproducible · eval/corpus/results.md",
  },
  {
    key: "ci",
    tab: "ci.yml",
    command: "pytest && ruff check && mypy src",
    caption: "Automated quality and security checks on every push",
    lines: [
      { label: "pytest", value: "26 suites passed", bar: 100 },
      { label: "ruff", value: "lint + format clean", bar: 100 },
      { label: "mypy", value: "type check clean", bar: 100 },
      { label: "bandit", value: "0 issues found" },
      { label: "gitleaks", value: "history clean" },
    ],
    footer: "github actions · dependabot enabled",
  },
];

export function HeroCodeAnimation({ theme }: { theme: ThemeMode }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [pinnedByUser, setPinnedByUser] = useState(false);
  const [typedLen, setTypedLen] = useState(0);
  const [visibleLines, setVisibleLines] = useState(0);

  const trace = TRACES[activeIndex];

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let charIdx = 0;
    let lineTimer: number | undefined;
    let advanceTimer: number | undefined;
    let typeTimer: number | undefined;

    const resetTimer = window.setTimeout(() => {
      if (reduced) {
        setTypedLen(trace.command.length);
        setVisibleLines(trace.lines.length);
        return;
      }

      setTypedLen(0);
      setVisibleLines(0);

      typeTimer = window.setInterval(() => {
        charIdx += 2;
        if (charIdx >= trace.command.length) {
          setTypedLen(trace.command.length);
          if (typeTimer) window.clearInterval(typeTimer);

          let step = 0;
          lineTimer = window.setInterval(() => {
            step += 1;
            setVisibleLines(step);
            if (step >= trace.lines.length) {
              if (lineTimer) window.clearInterval(lineTimer);
              if (!pinnedByUser) {
                advanceTimer = window.setTimeout(() => {
                  setActiveIndex((prev) => (prev + 1) % TRACES.length);
                }, 2600);
              }
            }
          }, 240);
        } else {
          setTypedLen(charIdx);
        }
      }, 28);
    }, 0);

    return () => {
      window.clearTimeout(resetTimer);
      if (typeTimer) window.clearInterval(typeTimer);
      if (lineTimer) window.clearInterval(lineTimer);
      if (advanceTimer) window.clearTimeout(advanceTimer);
    };
  }, [activeIndex, pinnedByUser, trace.command.length, trace.lines.length]);

  const handleSelectTab = (idx: number) => {
    setPinnedByUser(true);
    setActiveIndex(idx);
  };

  const isLight = theme === "light";
  const shellBg = isLight
    ? "bg-white/78 border-[#111111]/14 text-[#111111]"
    : "bg-[#111319]/82 border-[#F5F1E9]/14 text-[#F5F1E9]";
  const headerBg = isLight
    ? "border-[#111111]/10 bg-[#111111]/[0.03]"
    : "border-[#F5F1E9]/10 bg-white/[0.02]";
  const mutedText = isLight ? "text-[#525252]" : "text-[#9A9FA9]";
  const barTrack = isLight ? "bg-[#111111]/10" : "bg-white/12";
  const barFill = isLight ? "bg-[#111111]" : "bg-[#DDE4C3]";
  const lineDivider = isLight ? "border-[#111111]/8" : "border-white/8";

  const commandShown = trace.command.slice(0, typedLen);
  const doneTyping = typedLen >= trace.command.length;
  const doneLines = visibleLines >= trace.lines.length;

  return (
    <div
      className={`overflow-hidden rounded-2xl border backdrop-blur-md transition-colors duration-500 ${shellBg}`}
    >
      {/* Tab bar */}
      <div
        className={`flex items-center justify-between border-b px-3 pt-2.5 sm:px-4 ${headerBg}`}
      >
        <div role="tablist" aria-label="Live execution trace" className="flex items-center gap-1">
          {TRACES.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectTab(idx)}
                className={`border-b-2 px-3 pb-2 font-metric text-[11px] font-medium transition-colors ${
                  active
                    ? isLight
                      ? "border-[#111111] text-[#111111]"
                      : "border-[#DDE4C3] text-[#F5F1E9]"
                    : isLight
                      ? "border-transparent text-[#666666] hover:text-[#111111]"
                      : "border-transparent text-[#7C828D] hover:text-[#F5F1E9]"
                }`}
              >
                {item.tab}
              </button>
            );
          })}
        </div>

        <span
          className={`hidden pb-2 font-metric text-[10px] uppercase tracking-[0.08em] sm:inline ${mutedText}`}
        >
          {doneLines ? "done" : "running"}
        </span>
      </div>

      {/* Live trace viewport */}
      <div className="p-5 sm:p-6">
        {/* Typed command */}
        <div className="min-h-[2.75rem] font-metric text-xs leading-[1.6] sm:text-[12.5px]">
          <span className={mutedText}>$ </span>
          <span>{commandShown}</span>
          <span
            aria-hidden="true"
            className={`animate-caret ml-0.5 inline-block h-[1.1em] w-[0.55ch] align-middle ${
              isLight ? "bg-[#111111]" : "bg-[#DDE4C3]"
            } ${doneTyping && doneLines ? "opacity-40" : ""}`}
          />
        </div>

        <p className={`mt-2 text-[11px] ${mutedText}`}>{trace.caption}</p>

        {/* Streaming output rows */}
        <div className={`mt-4 min-h-[168px] divide-y border-t ${lineDivider}`}>
          {trace.lines.map((line, idx) => {
            const shown = idx < visibleLines;
            return (
              <div
                key={line.label}
                className={`grid grid-cols-[72px_1fr] items-center gap-3 py-2.5 font-metric text-[11.5px] transition-all duration-300 ${
                  shown
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-1.5 opacity-0"
                }`}
              >
                <span className={`uppercase tracking-[0.05em] ${mutedText}`}>
                  {line.label}
                </span>

                <div className="flex flex-col gap-1.5">
                  <span className="truncate">{line.value}</span>
                  {typeof line.bar === "number" && (
                    <div className={`h-[2px] w-full overflow-hidden ${barTrack}`}>
                      <div
                        className={`h-full transition-all duration-700 ease-out ${barFill}`}
                        style={{ width: shown ? `${line.bar}%` : "0%" }}
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Minimal footer bar */}
        <div
          className={`mt-3 flex items-center justify-between border-t pt-3 font-metric text-[10.5px] ${lineDivider} ${mutedText}`}
        >
          <span>{trace.footer}</span>
          <span>arda6111</span>
        </div>
      </div>
    </div>
  );
}
