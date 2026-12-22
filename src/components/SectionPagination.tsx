"use client";

import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { ThemeMode } from "@/components/HeroSkyShader";

const SECTIONS = [
  { id: "top", num: "01", label: "Intro" },
  { id: "overview", num: "02", label: "Profile" },
  { id: "open-source", num: "03", label: "Open Source" },
  { id: "architecture", num: "04", label: "Architecture" },
  { id: "experience", num: "05", label: "Experience" },
  { id: "capabilities", num: "06", label: "Stack" },
  { id: "contact", num: "07", label: "Contact" },
] as const;

export function SectionPagination({ theme }: { theme: ThemeMode }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [onDarkSurface, setOnDarkSurface] = useState(theme === "dark");

  useEffect(() => {
    const updateActive = () => {
      const midY = window.innerHeight * 0.45;
      let current = 0;

      for (let i = 0; i < SECTIONS.length; i++) {
        const el = document.getElementById(SECTIONS[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= midY) {
          current = i;
        }
      }

      setActiveIndex(current);
      const id = SECTIONS[current].id;
      setOnDarkSurface(
        theme === "dark" || id === "architecture" || id === "contact"
      );
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [theme]);

  const active = SECTIONS[activeIndex];
  const prevSection = activeIndex > 0 ? SECTIONS[activeIndex - 1] : null;
  const nextSection =
    activeIndex < SECTIONS.length - 1 ? SECTIONS[activeIndex + 1] : null;

  const ink = onDarkSurface ? "text-[#F5F1E9]" : "text-[#111111]";
  const tickActive = onDarkSurface ? "bg-[#DDE4C3]" : "bg-[#111111]";
  const tickIdle = onDarkSurface ? "bg-[#F5F1E9]/30" : "bg-[#111111]/22";
  const btnClass = onDarkSurface
    ? "border-[#F5F1E9]/20 hover:border-[#DDE4C3] hover:text-[#DDE4C3]"
    : "border-[#111111]/18 hover:border-[#111111]";

  return (
    <aside
      aria-label="Section pagination"
      className={`fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 transition-colors duration-300 lg:flex ${ink}`}
    >
      <a
        href={prevSection ? `#${prevSection.id}` : "#top"}
        aria-label="Previous section"
        aria-disabled={!prevSection}
        className={`inline-flex h-6 w-6 items-center justify-center rounded-full border transition-colors ${btnClass} ${
          prevSection ? "opacity-80" : "pointer-events-none opacity-25"
        }`}
      >
        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
      </a>

      <span className="font-metric text-[10px] font-bold tracking-[0.08em] opacity-80">
        {active.num} / 0{SECTIONS.length}
      </span>

      <nav className="flex flex-col items-end gap-2">
        {SECTIONS.map((section, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-label={`Jump to section ${section.num}: ${section.label}`}
              aria-current={isCurrent ? "location" : undefined}
              className="group flex items-center gap-2.5 py-0.5"
            >
              <span
                className="pointer-events-none translate-x-1 font-metric text-[10px] uppercase tracking-[0.06em] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-85"
              >
                {section.label}
              </span>
              <span
                className={`block h-[2px] rounded-full transition-all duration-300 ${
                  isCurrent
                    ? `w-7 ${tickActive}`
                    : `w-3 ${tickIdle} group-hover:w-5`
                }`}
              />
            </a>
          );
        })}
      </nav>

      <a
        href={nextSection ? `#${nextSection.id}` : "#contact"}
        aria-label="Next section"
        aria-disabled={!nextSection}
        className={`mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full border transition-colors ${btnClass} ${
          nextSection ? "opacity-80" : "pointer-events-none opacity-25"
        }`}
      >
        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </aside>
  );
}
