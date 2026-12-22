"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, Check, Copy } from "lucide-react";
import { PROFILE } from "@/data/profile";

function formatKarlsruheTime(): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Berlin",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
}

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState<string>("");

  useEffect(() => {
    const tick = () => setLocalTime(formatKarlsruheTime());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PROFILE.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer
      id="contact"
      style={{
        background:
          "linear-gradient(to bottom, var(--footer-mist-top), var(--footer-mist-mid), var(--footer-mist-bottom))",
      }}
      className="dark-surface relative flex min-h-[92svh] flex-col justify-end overflow-hidden pb-6 pt-20 transition-colors duration-500 sm:px-6 sm:pb-6 lg:h-[100svh] lg:min-h-[680px] lg:px-8 lg:pt-20"
    >
      {/* Adaptive subtle oversized watermark */}
      <div
        aria-hidden="true"
        style={{ color: "var(--watermark-color)" }}
        className="pointer-events-none select-none overflow-hidden text-center text-[clamp(4.5rem,14vw,12rem)] font-semibold leading-[0.8] tracking-[-0.06em]"
      >
        Akgün
      </div>

      <div
        id="contact-card"
        className="relative z-10 mx-auto -mt-3 w-full max-w-[1440px] rounded-[28px] border border-white/10 bg-[#000000] px-6 pb-8 pt-11 text-[#F5F1E9] sm:-mt-6 sm:rounded-[36px] sm:px-10 sm:pt-12 lg:px-14"
      >
        <div className="max-w-3xl">
          <p className="font-metric text-[11px] font-bold uppercase tracking-[0.08em] text-[#DDE4C3]">
            07 — Contact
          </p>
          <h2 className="mt-3 text-[clamp(2.4rem,5.4vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.048em] text-[#F5F1E9]">
            Get in touch.
          </h2>
          <p className="mt-5 max-w-[46ch] text-base leading-[1.65] text-[#F5F1E9]/68 sm:text-lg">
            Available for working-student roles, internships, and conversations
            around applied AI and open-source software engineering.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex items-center gap-2.5 rounded-full border px-6 py-3 text-sm font-medium transition-colors ${
                copied
                  ? "border-[#DDE4C3] bg-[#DDE4C3] text-[#111111]"
                  : "wash-btn wash-btn-sage border-[#F5F1E9]/30 bg-transparent text-[#F5F1E9] hover:border-[#DDE4C3] hover:text-[#111111]"
              }`}
            >
              {copied ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span className={copied ? "" : "font-metric"}>
                {copied ? "Copied to clipboard" : PROFILE.email}
              </span>
            </button>

            <a
              href={`mailto:${PROFILE.email}`}
              className="text-sm font-medium text-[#F5F1E9]/82 underline underline-offset-4 transition-colors hover:text-[#DDE4C3]"
            >
              Send email
            </a>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#F5F1E9]/14 pt-6 font-metric text-xs sm:grid-cols-4">
          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.08em] text-[#F5F1E9]/45">
              Pages
            </p>
            <ul className="space-y-2 text-[#F5F1E9]/85">
              <li>
                <a href="#open-source" className="hover:text-[#DDE4C3]">
                  Open Source
                </a>
              </li>
              <li>
                <a href="#architecture" className="hover:text-[#DDE4C3]">
                  Architecture
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[#DDE4C3]">
                  Experience
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-[#DDE4C3]">
                  Capabilities
                </a>
              </li>
              <li>
                <Link href="/resume" className="hover:text-[#DDE4C3]">
                  Web Resume
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.08em] text-[#F5F1E9]/45">
              Links
            </p>
            <ul className="space-y-2 text-[#F5F1E9]/85">
              <li>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#DDE4C3]"
                >
                  GitHub (@{PROFILE.githubUsername})
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#DDE4C3]"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Faruk-Arda-Akgun-CV.pdf"
                  className="hover:text-[#DDE4C3]"
                >
                  Download CV
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.08em] text-[#F5F1E9]/45">
              Local Time
            </p>
            <p className="text-[#F5F1E9]">Karlsruhe, DE</p>
            <p className="mt-1 text-[#F5F1E9]/65">
              {localTime ? `${localTime} CET` : "Europe/Berlin"}
            </p>
          </div>

          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.08em] text-[#F5F1E9]/45">
              Status
            </p>
            <p className="inline-flex items-center gap-2 text-[#DDE4C3]">
              <span
                className="h-2 w-2 rounded-full bg-[#DDE4C3]"
                aria-hidden="true"
              />
              <span>{PROFILE.availability}</span>
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#F5F1E9]/14 pt-5 font-metric text-xs text-[#F5F1E9]/55 sm:flex-row sm:items-center">
          <span>© 2026 {PROFILE.name}</span>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 self-start text-[#F5F1E9]/82 transition-colors hover:text-[#DDE4C3] sm:self-auto"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
