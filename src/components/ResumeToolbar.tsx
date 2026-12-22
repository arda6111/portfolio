"use client";

import Link from "next/link";
import { ArrowLeft, FileDown, Printer } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function ResumeToolbar() {
  return (
    <div className="no-print mx-auto mb-6 flex max-w-[794px] flex-wrap items-center justify-between gap-3 px-4 pt-6 sm:px-0">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] transition-colors hover:text-[#0F1D32]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to portfolio</span>
      </Link>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-medium text-[#0F1D32] transition-colors hover:border-[#0F1D32]"
        >
          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Print</span>
        </button>

        <a
          href={PROFILE.cvPath}
          target="_blank"
          rel="noopener noreferrer"
          download="Faruk-Arda-Akgun-CV.pdf"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#1847E8] px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Download PDF</span>
        </a>
      </div>
    </div>
  );
}
