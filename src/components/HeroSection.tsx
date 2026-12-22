"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { HeroSkyShader, type ThemeMode } from "@/components/HeroSkyShader";
import { HeroCodeAnimation } from "@/components/HeroCodeAnimation";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function HeroSection({ theme }: { theme: ThemeMode }) {
  const heroRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-mask-line", {
        yPercent: 108,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        clearProps: "transform,opacity",
      }).from(
        ".hero-meta-item",
        {
          y: 20,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          clearProps: "transform,opacity",
        },
        "-=0.45"
      );

      gsap.to(".hero-scroll-drift", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.55,
        },
      });
    },
    { scope: heroRef }
  );

  const isLight = theme === "light";
  const inkMain = isLight ? "text-[#111111]" : "text-[#F5F1E9]";
  const inkSub = isLight ? "text-[#2A2A28]/82" : "text-[#F5F1E9]/74";
  const borderBar = isLight ? "border-[#111111]/12" : "border-[#F5F1E9]/14";

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip lg:h-[100svh] lg:min-h-[680px]"
    >
      <HeroSkyShader theme={theme} />

      <div className="hero-scroll-drift relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-10 px-5 pb-8 pt-24 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:pr-20">
        {/* Left 6 cols: headline and direct actions */}
        <div className="lg:col-span-6">
          <h1
            className={`text-[clamp(2.65rem,6.1vw,5.4rem)] font-semibold leading-[0.96] tracking-[-0.048em] transition-colors duration-500 ${inkMain}`}
          >
            <span className="block overflow-hidden pb-1">
              <span className="hero-mask-line block">Applied AI.</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="hero-mask-line block">
                Software Engineering.
              </span>
            </span>
          </h1>

          <p
            className={`hero-meta-item mt-6 max-w-[44ch] text-base leading-[1.6] transition-colors duration-500 sm:text-lg ${inkSub}`}
          >
            {PROFILE.summary}
          </p>

          <div className="hero-meta-item mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#open-source"
              className={`wash-btn inline-flex items-center gap-2 rounded-full border px-6 py-2.5 text-sm font-medium transition-colors duration-300 ${
                isLight
                  ? "border-[#111111] bg-[#111111] text-[#FFFFFF] hover:text-[#FFFFFF]"
                  : "wash-btn-sage border-[#F5F1E9] bg-[#F5F1E9] text-[#111111] hover:border-[#DDE4C3] hover:text-[#111111]"
              }`}
            >
              <span>Open Source</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              download="Faruk-Arda-Akgun-CV.pdf"
              className={`inline-flex items-center gap-1.5 text-sm font-medium underline underline-offset-4 transition-colors duration-500 hover:opacity-70 ${inkMain}`}
            >
              <span>Download CV</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right 6 cols: Live coding & retrieval execution animation */}
        <div className="hero-meta-item lg:col-span-6 lg:pl-4">
          <HeroCodeAnimation theme={theme} />
        </div>
      </div>

      {/* Clean bottom metadata bar (theme toggle moved to Header) */}
      <div
        className={`relative z-10 border-t transition-colors duration-500 ${borderBar}`}
      >
        <div
          className={`mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-3 px-5 py-5 font-metric text-[11px] font-medium uppercase tracking-[0.08em] sm:grid-cols-3 sm:px-8 lg:px-10 lg:pr-20 ${inkSub}`}
        >
          <span>{PROFILE.location}</span>
          <span className="sm:text-center">M.Sc. Computer Science — KIT</span>
          <span className="sm:text-right">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70"
            >
              github.com/{PROFILE.githubUsername}
            </a>
          </span>
        </div>
      </div>
    </section>
  );
}
