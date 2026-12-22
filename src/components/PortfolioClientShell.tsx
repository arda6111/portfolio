"use client";

import { useEffect, useState } from "react";
import { Navigation } from "@/components/Navigation";
import { SectionPagination } from "@/components/SectionPagination";
import { HeroSection } from "@/components/HeroSection";
import { OverviewSection } from "@/components/OverviewSection";
import { OpenSourceSection } from "@/components/OpenSourceSection";
import { ArchitectureBand } from "@/components/ArchitectureBand";
import { ExperienceSection } from "@/components/ExperienceSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { ContactFooter } from "@/components/ContactFooter";
import type { ThemeMode } from "@/components/HeroSkyShader";
import type { GitHubRepo } from "@/lib/github";

export function PortfolioClientShell({
  flagship,
  additional,
  syncedLive,
}: {
  flagship: GitHubRepo;
  additional: GitHubRepo[];
  syncedLive: boolean;
}) {
  const [theme, setTheme] = useState<ThemeMode>("light");

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    const next: ThemeMode =
      saved === "light" || saved === "dark" ? saved : "light";
    document.documentElement.dataset.theme = next;
    if (next !== "light") {
      const id = window.requestAnimationFrame(() => setTheme(next));
      return () => window.cancelAnimationFrame(id);
    }
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      window.localStorage.setItem("portfolio-theme", next);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--ink-primary)] transition-colors duration-500">
      <Navigation theme={theme} onToggleTheme={handleToggleTheme} />
      <SectionPagination theme={theme} />
      <main>
        <HeroSection theme={theme} />
        <OverviewSection />
        <OpenSourceSection
          flagship={flagship}
          additional={additional}
          syncedLive={syncedLive}
        />
        <ArchitectureBand />
        <ExperienceSection />
        <CapabilitiesSection />
      </main>
      <ContactFooter />
    </div>
  );
}
