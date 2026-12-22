"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const PAGE_SECTION_IDS = [
  "top",
  "overview",
  "open-source",
  "architecture",
  "experience",
  "capabilities",
  "contact",
] as const;

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/resume") return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    if (reducedMotionQuery.matches) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
    });

    const handleScroll = () => {
      ScrollTrigger.update();
    };

    lenis.on("scroll", handleScroll);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    let isPaging = false;
    let cooldownUntil = 0;
    let unlockTimer: number | undefined;

    const getSections = (): HTMLElement[] =>
      PAGE_SECTION_IDS.map((id) => document.getElementById(id)).filter(
        (el): el is HTMLElement => el instanceof HTMLElement
      );

    const isDesktopPagingEnabled = () =>
      window.innerWidth >= 1024 && window.innerHeight >= 660;

    const getNearestSectionIndex = (sections: HTMLElement[]): number => {
      const y = window.scrollY;
      let bestIdx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < sections.length; i++) {
        const dist = Math.abs(sections[i].offsetTop - y);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }
      return bestIdx;
    };

    const scrollToSectionIndex = (index: number) => {
      const sections = getSections();
      if (sections.length === 0) return;

      const clamped = Math.max(0, Math.min(sections.length - 1, index));
      const target = sections[clamped];

      isPaging = true;
      cooldownUntil = performance.now() + 920;
      if (unlockTimer) window.clearTimeout(unlockTimer);

      unlockTimer = window.setTimeout(() => {
        isPaging = false;
      }, 960);

      lenis.scrollTo(clamped === 0 ? 0 : target, {
        offset: 0,
        duration: 0.85,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        force: true,
        onComplete: () => {
          isPaging = false;
          cooldownUntil = Math.max(cooldownUntil, performance.now() + 180);
          ScrollTrigger.update();
        },
      });
    };

    const onWheel = (event: WheelEvent) => {
      if (!isDesktopPagingEnabled()) return;
      if (event.ctrlKey || event.metaKey) return;
      if (document.getElementById("floating-menu-card")) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

      const now = performance.now();
      const absDelta = Math.abs(event.deltaY);

      if (isPaging || now < cooldownUntil) {
        event.preventDefault();
        event.stopImmediatePropagation();
        // Keep trailing trackpad inertia from triggering a second page jump
        if (absDelta > 0 && absDelta < 45 && now < cooldownUntil + 220) {
          cooldownUntil = Math.max(cooldownUntil, now + 180);
        }
        return;
      }

      if (absDelta < 6) return;

      const sections = getSections();
      if (sections.length === 0) return;

      const currentIdx = getNearestSectionIndex(sections);
      const currentEl = sections[currentIdx];

      // Safety valve: if a section is taller than viewport, let user finish reading it first
      if (currentEl.scrollHeight > window.innerHeight + 24) {
        const atBottom =
          window.scrollY + window.innerHeight >=
          currentEl.offsetTop + currentEl.offsetHeight - 10;
        const atTop = window.scrollY <= currentEl.offsetTop + 10;
        if (event.deltaY > 0 && !atBottom) return;
        if (event.deltaY < 0 && !atTop) return;
      }

      const direction = event.deltaY > 0 ? 1 : -1;
      const nextIdx = currentIdx + direction;
      if (nextIdx < 0 || nextIdx >= sections.length) return;

      event.preventDefault();
      event.stopImmediatePropagation();
      scrollToSectionIndex(nextIdx);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (!isDesktopPagingEnabled()) return;
      if (document.getElementById("floating-menu-card")) return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
      ) {
        return;
      }

      const sections = getSections();
      if (sections.length === 0) return;
      const currentIdx = getNearestSectionIndex(sections);

      if (event.key === "ArrowDown" || event.key === "PageDown") {
        if (currentIdx < sections.length - 1) {
          event.preventDefault();
          scrollToSectionIndex(currentIdx + 1);
        }
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        if (currentIdx > 0) {
          event.preventDefault();
          scrollToSectionIndex(currentIdx - 1);
        }
      } else if (event.key === "Home") {
        event.preventDefault();
        scrollToSectionIndex(0);
      } else if (event.key === "End") {
        event.preventDefault();
        scrollToSectionIndex(sections.length - 1);
      }
    };

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const id = hash.slice(1);
      const sectionIdx = PAGE_SECTION_IDS.indexOf(
        id as (typeof PAGE_SECTION_IDS)[number]
      );
      if (sectionIdx !== -1) {
        event.preventDefault();
        scrollToSectionIndex(sectionIdx);
        return;
      }
      const el = document.querySelector(hash);
      if (el instanceof HTMLElement) {
        event.preventDefault();
        lenis.scrollTo(el, { offset: 0, duration: 0.85 });
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", handleAnchorClick);

    const onResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);

    let active = true;
    document.fonts.ready.then(() => {
      if (active) ScrollTrigger.refresh();
    });

    return () => {
      active = false;
      if (unlockTimer) window.clearTimeout(unlockTimer);
      window.removeEventListener("wheel", onWheel, true);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("click", handleAnchorClick);
      lenis.off("scroll", handleScroll);
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
    };
  }, [pathname]);

  return <>{children}</>;
}
