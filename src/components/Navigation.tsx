"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Moon, Sun, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import type { ThemeMode } from "@/components/HeroSkyShader";

const MENU_LINKS = [
  { href: "#top", label: "Home" },
  { href: "#overview", label: "Profile" },
  { href: "#open-source", label: "Open Source" },
  { href: "#architecture", label: "Architecture" },
  { href: "#experience", label: "Experience" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#contact", label: "Contact" },
] as const;

export function Navigation({
  theme,
  onToggleTheme,
}: {
  theme: ThemeMode;
  onToggleTheme: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [overDark, setOverDark] = useState(theme === "dark");
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const evaluateTone = () => {
      const probeY = 40;
      const heroEl = document.getElementById("top");
      const archEl = document.getElementById("architecture");
      const contactCardEl = document.getElementById("contact-card");

      if (heroEl) {
        const r = heroEl.getBoundingClientRect();
        setScrolledPastHero(r.bottom <= probeY + 20);
        if (r.top <= probeY && r.bottom > probeY) {
          setOverDark(theme === "dark");
          return;
        }
      }

      if (archEl) {
        const r = archEl.getBoundingClientRect();
        if (r.top <= probeY && r.bottom > probeY) {
          setOverDark(true);
          return;
        }
      }

      if (contactCardEl) {
        const r = contactCardEl.getBoundingClientRect();
        if (r.top <= probeY && r.bottom > probeY) {
          setOverDark(true);
          return;
        }
      }

      setOverDark(theme === "dark");
    };

    evaluateTone();
    window.addEventListener("scroll", evaluateTone, { passive: true });
    window.addEventListener("resize", evaluateTone);
    return () => {
      window.removeEventListener("scroll", evaluateTone);
      window.removeEventListener("resize", evaluateTone);
    };
  }, [theme]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const inkClass = overDark ? "text-[#F5F1E9]" : "text-[#111111]";
  const borderClass = overDark
    ? "border-[#F5F1E9]/25 hover:border-[#F5F1E9]"
    : "border-[#111111]/20 hover:border-[#111111]";
  const frostBg = scrolledPastHero
    ? overDark
      ? "bg-[#0C0D10]/82 backdrop-blur-md"
      : "bg-white/84 backdrop-blur-md"
    : "bg-transparent";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className={`relative z-[60] w-full transition-colors duration-300 ${frostBg}`}>
        <div
          className={`mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 transition-colors duration-500 sm:h-20 sm:px-8 lg:px-10 ${inkClass}`}
        >
          {/* Left: minimal geometric monogram */}
          <a
            href="#top"
            aria-label="Faruk Arda Akgün — Home"
            className="pointer-events-auto inline-flex items-center gap-2 transition-opacity hover:opacity-70"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="2"
                y="2"
                width="24"
                height="24"
                rx="6"
                stroke="currentColor"
                strokeWidth="1.75"
              />
              <path
                d="M8.5 19V9h7M8.5 14h5.5M18 19l2-10"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          {/* Center wordmark */}
          <a
            href="#top"
            className="pointer-events-auto text-[15px] font-semibold tracking-[-0.03em] transition-opacity hover:opacity-70 sm:text-base"
          >
            {PROFILE.name}
          </a>

          {/* Right controls: Theme Toggle + Resume + Menu */}
          <div className="pointer-events-auto flex items-center gap-2.5 sm:gap-3.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === "light"
                  ? "Switch to dark mode"
                  : "Switch to light mode"
              }
              aria-pressed={theme === "dark"}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-metric text-[11px] font-bold uppercase tracking-[0.06em] backdrop-blur-sm transition-colors ${borderClass}`}
            >
              {theme === "light" ? (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Light</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              download="Faruk-Arda-Akgun-CV.pdf"
              className="hidden font-metric text-[11px] font-bold uppercase tracking-[0.08em] transition-opacity hover:opacity-70 md:inline"
            >
              Resume
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="floating-menu-card"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-metric text-[11px] font-bold uppercase tracking-[0.08em] backdrop-blur-sm transition-colors ${borderClass}`}
            >
              {menuOpen ? (
                <>
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Close</span>
                </>
              ) : (
                <span>Menu</span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Compact top-right #111111 floating menu card */}
      {menuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
            className="pointer-events-auto fixed inset-0 z-[45] bg-black/20 backdrop-blur-[1px]"
          />
          <nav
            id="floating-menu-card"
            aria-label="Site navigation"
            className="dark-surface pointer-events-auto fixed right-5 top-16 z-[70] w-[min(310px,calc(100vw-2.5rem))] rounded-[22px] border border-[#F5F1E9]/14 bg-[#111111] p-6 text-[#F5F1E9] shadow-[0_24px_70px_rgba(0,0,0,0.45)] sm:right-8 sm:top-20"
          >
            <ul className="divide-y divide-[#F5F1E9]/12">
              {MENU_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-2.5 text-lg font-medium tracking-[-0.025em] text-[#F5F1E9] transition-colors hover:text-[#DDE4C3]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className="h-4 w-4 opacity-50"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-4 border-t border-[#F5F1E9]/14 pt-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="block font-metric text-xs text-[#F5F1E9]/85 transition-colors hover:text-[#DDE4C3]"
              >
                {PROFILE.email}
              </a>

              <div className="mt-3.5 flex flex-wrap gap-x-4 gap-y-2 font-metric text-[11px] uppercase tracking-[0.06em] text-[#F5F1E9]/65">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F5F1E9]"
                >
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F5F1E9]"
                >
                  LinkedIn
                </a>
                <Link
                  href="/resume"
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-[#DDE4C3]"
                >
                  Web CV
                </Link>
              </div>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
