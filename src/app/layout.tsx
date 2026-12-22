import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { LenisProvider } from "@/components/LenisProvider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-family",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "700"],
  variable: "--font-mono-family",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Faruk Arda Akgün — Applied AI & Software Engineer",
  description:
    "M.Sc. Computer Science student at KIT Karlsruhe building evaluated applied AI retrieval systems, open-source tooling, and production web & mobile software.",
  keywords: [
    "Faruk Arda Akgün",
    "Applied AI",
    "Software Engineer",
    "KIT Karlsruhe",
    "Open Source",
    "RAG",
    "FAISS",
    "BM25",
    "TypeScript",
    "Python",
  ],
  authors: [{ name: "Faruk Arda Akgün", url: "https://github.com/arda6111" }],
  openGraph: {
    title: "Faruk Arda Akgün — Applied AI & Software Engineer",
    description:
      "Open-source engineering portfolio featuring Lecture RAG Assistant, applied AI systems, and experience from Karlsruhe Institute of Technology (KIT).",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Faruk Arda Akgün — Applied AI & Software Engineer",
    description:
      "Applied AI, retrieval systems, and software engineering portfolio.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[var(--bg-page)] text-[var(--ink-primary)] antialiased selection:bg-[#DDE4C3] selection:text-[#111111]">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
