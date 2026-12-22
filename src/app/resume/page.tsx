import type { Metadata } from "next";
import { ResumeToolbar } from "@/components/ResumeToolbar";
import { PROFILE, SPOKEN_LANGUAGES } from "@/data/profile";
import { FLAGSHIP_RAG } from "@/data/featuredRepos";

export const metadata: Metadata = {
  title: "Resume — Faruk Arda Akgün",
  description:
    "ATS-friendly public CV for Faruk Arda Akgün — Applied AI & Software Engineering, M.Sc. Computer Science at KIT Karlsruhe.",
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#EEF2F6] pb-14 text-[#0F1D32] print:min-h-0 print:bg-white print:pb-0">
      <ResumeToolbar />

      <article className="resume-sheet mx-auto max-w-[794px] rounded-xl border border-[#CBD5E1] bg-white px-9 py-9 text-[#0F1D32] shadow-sm sm:px-12 sm:py-10">
        {/* Header */}
        <header className="border-b border-[#0F1D32]/20 pb-3.5 text-center">
          <h1 className="font-display text-[28px] font-bold tracking-[-0.025em] text-[#0F1D32]">
            {PROFILE.name}
          </h1>
          <p className="mt-0.5 text-[13.5px] font-medium text-[#30425A]">
            {PROFILE.role}
          </p>
          <p className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 text-[11px] text-[#4B5E78]">
            <span>{PROFILE.resumeLocation}</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-[#0F1D32] hover:underline"
            >
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0F1D32] hover:underline"
            >
              github.com/{PROFILE.githubUsername}
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0F1D32] hover:underline"
            >
              {PROFILE.linkedinLabel}
            </a>
          </p>
        </header>

        {/* Profile */}
        <section className="mt-4">
          <h2 className="border-b border-[#0F1D32]/15 pb-1 font-display text-[13px] font-bold tracking-[-0.01em] text-[#0F1D32]">
            Profile
          </h2>
          <p className="mt-1.5 font-sans text-[12px] leading-[1.52] text-[#1F2F46]">
            {PROFILE.resumeSummary}
          </p>
        </section>

        {/* Tech Stack */}
        <section className="mt-4">
          <h2 className="border-b border-[#0F1D32]/15 pb-1 font-display text-[13px] font-bold tracking-[-0.01em] text-[#0F1D32]">
            Tech stack
          </h2>
          <div className="mt-1.5 space-y-1 text-[11.5px] leading-[1.45] text-[#1F2F46]">
            <p>
              <strong className="font-semibold text-[#0F1D32]">
                Languages:{" "}
              </strong>
              Python, Java, TypeScript, C#, Kotlin
            </p>
            <p>
              <strong className="font-semibold text-[#0F1D32]">
                Applied AI &amp; Retrieval:{" "}
              </strong>
              PyTorch, TensorFlow, Keras, FAISS, BM25 / RRF,
              Sentence-Transformers, CNN, Transfer Learning, XGBoost, LSTM,
              Ensemble Learning
            </p>
            <p>
              <strong className="font-semibold text-[#0F1D32]">
                Tools &amp; Backend:{" "}
              </strong>
              Spring Boot, React, Next.js, Expo, React Native, Docker,
              Microservices, Kafka, PostgreSQL, MongoDB, Redis
            </p>
          </div>
        </section>

        {/* Experience */}
        <section className="mt-4">
          <h2 className="border-b border-[#0F1D32]/15 pb-1 font-display text-[13px] font-bold tracking-[-0.01em] text-[#0F1D32]">
            Experience
          </h2>

          <div className="mt-2 space-y-3 text-[11.5px] leading-[1.45]">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-semibold text-[#0F1D32]">
                  Software Engineer
                </h3>
                <span className="font-metric text-[10.5px] text-[#4B5E78]">
                  01/2025 – 10/2025
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 text-[11px] italic text-[#4B5E78]">
                <span>WIMS Teknoloji LTD. ŞTİ.</span>
                <span>Izmir, Turkey</span>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[#1F2F46]">
                <li>
                  Built product admin dashboards on the web with React and
                  TypeScript.
                </li>
                <li>
                  Designed and implemented the mobile UI with Expo (TypeScript)
                  for the product app.
                </li>
                <li>
                  Connected frontends to existing backend APIs and iterated on
                  product features.
                </li>
              </ul>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-semibold text-[#0F1D32]">
                  Mandatory Internship (Software Development)
                </h3>
                <span className="font-metric text-[10.5px] text-[#4B5E78]">
                  07/2024 – 08/2024
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 text-[11px] italic text-[#4B5E78]">
                <span>WIMS Teknoloji LTD. ŞTİ.</span>
                <span>Izmir, Turkey</span>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[#1F2F46]">
                <li>
                  Implemented the Android UI in Kotlin according to the planned
                  backend architecture for the project scope.
                </li>
                <li>
                  Connected the app to backend APIs and created matching data
                  classes for data exchange.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Open Source */}
        <section className="mt-4">
          <h2 className="border-b border-[#0F1D32]/15 pb-1 font-display text-[13px] font-bold tracking-[-0.01em] text-[#0F1D32]">
            Open source
          </h2>
          <div className="mt-2 text-[11.5px] leading-[1.45]">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-semibold text-[#0F1D32]">
                {FLAGSHIP_RAG.title}{" "}
                <span className="font-normal italic text-[#4B5E78]">
                  | Python, FAISS, BM25, RRF, Streamlit
                </span>
              </h3>
              <a
                href={FLAGSHIP_RAG.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-metric shrink-0 text-[10px] text-[#1847E8] hover:underline"
              >
                github.com/arda6111/lecture-rag-assistant
              </a>
            </div>
            <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[#1F2F46]">
              <li>
                Built a retrieval-augmented Q&amp;A system over lecture PDFs
                with page-level citations, local all-MiniLM-L6-v2 embeddings,
                offline extractive mode, and pluggable OpenAI, DeepSeek, Groq,
                OpenRouter, or Ollama LLM backends.
              </li>
              <li>
                Implemented dense (FAISS), lexical (Okapi BM25), and hybrid
                Reciprocal Rank Fusion search with optional cross-encoder
                reranking; achieved 0.958 Hit@5, 0.878 MRR@5, and 0.812 Hit@1 on
                a 163-page arXiv ML corpus (861 chunks, 58 eval questions).
              </li>
              <li>
                Added first-stage dense cosine abstention (98.3% accuracy at
                0.45 threshold, 48/48 answerable kept, 4/4 prompt-injection
                inputs blocked), PDF security checks, 26 pytest suites, and CI
                scanning (ruff, mypy, bandit, pip-audit, gitleaks).
              </li>
            </ul>
            <p className="mt-1 text-[10.5px] text-[#4B5E78]">
              Live demo:{" "}
              <a
                href={FLAGSHIP_RAG.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-metric text-[#1847E8] hover:underline"
              >
                lecture-rag-assistant.streamlit.app
              </a>
            </p>
          </div>
        </section>

        {/* Education */}
        <section className="mt-4">
          <h2 className="border-b border-[#0F1D32]/15 pb-1 font-display text-[13px] font-bold tracking-[-0.01em] text-[#0F1D32]">
            Education
          </h2>
          <div className="mt-2 space-y-2 text-[11.5px] leading-[1.45]">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <h3 className="font-semibold text-[#0F1D32]">
                  M.Sc. Computer Science
                </h3>
                <p className="text-[11px] italic text-[#4B5E78]">
                  Karlsruhe Institute of Technology (KIT)
                </p>
              </div>
              <div className="text-right">
                <span className="block font-metric text-[10.5px] text-[#4B5E78]">
                  Since 10/2025
                </span>
                <span className="block text-[11px] italic text-[#4B5E78]">
                  Karlsruhe, Germany
                </span>
              </div>
            </div>

            <div className="flex items-baseline justify-between gap-4">
              <div>
                <h3 className="font-semibold text-[#0F1D32]">
                  Bachelor Computer Engineering
                </h3>
                <p className="text-[11px] italic text-[#4B5E78]">
                  Ege University
                </p>
              </div>
              <div className="text-right">
                <span className="block font-metric text-[10.5px] text-[#4B5E78]">
                  09/2021 – 07/2025
                </span>
                <span className="block text-[11px] italic text-[#4B5E78]">
                  Izmir, Turkey
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Languages */}
        <section className="mt-4">
          <h2 className="border-b border-[#0F1D32]/15 pb-1 font-display text-[13px] font-bold tracking-[-0.01em] text-[#0F1D32]">
            Languages
          </h2>
          <p className="mt-1.5 flex flex-wrap gap-x-6 text-[11.5px] text-[#1F2F46]">
            {SPOKEN_LANGUAGES.map((entry) => (
              <span key={entry.language}>
                <strong className="font-semibold text-[#0F1D32]">
                  {entry.language}:
                </strong>{" "}
                {entry.level}
              </span>
            ))}
          </p>
        </section>
      </article>
    </div>
  );
}
