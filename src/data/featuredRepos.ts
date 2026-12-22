export type RetrievalModeKey = "dense" | "bm25" | "hybrid";

export interface ModeMetrics {
  hit5: number;
  mrr5: number;
  hit1: number;
}

export interface RetrievalModeData {
  label: string;
  shortLabel: string;
  off: ModeMetrics;
  on: ModeMetrics;
  note: string;
}

export interface PipelineStage {
  step: number;
  title: string;
  summary: string;
  detail: string;
}

export const FLAGSHIP_RAG = {
  repoName: "lecture-rag-assistant",
  title: "Lecture RAG Assistant",
  subtitle:
    "Retrieval-augmented Q&A over university lecture PDFs with page-level citations, cosine abstention, and reproducible retrieval benchmarks.",
  demoUrl: "https://lecture-rag-assistant.streamlit.app/",
  repoUrl: "https://github.com/arda6111/lecture-rag-assistant",
  screenshotSrc: "/images/lecture-rag-demo.png",
  screenshotAlt:
    "Lecture RAG Assistant Streamlit interface answering a DBSCAN clustering question with page-level citations and cosine similarity scores",
  screenshotCaption:
    "Live Streamlit demo querying the 163-page arXiv ML corpus on DBSCAN core points and outliers, returning extractive context with page numbers and cosine scores.",
  corpusStats: [
    { value: "6", label: "arXiv lecture PDFs" },
    { value: "163", label: "indexed pages" },
    { value: "861", label: "searchable chunks" },
    { value: "26", label: "pytest suites" },
  ],
  evalContext: "58 evaluation questions (48 answerable, 10 unanswerable) at k=5",
  benchmarks: {
    dense: {
      label: "Dense (FAISS)",
      shortLabel: "Dense",
      off: { hit5: 0.917, mrr5: 0.754, hit1: 0.625 },
      on: { hit5: 0.958, mrr5: 0.878, hit1: 0.812 },
      note: "FAISS flat inner-product cosine search over 384-d all-MiniLM-L6-v2 local embeddings.",
    },
    bm25: {
      label: "Sparse (BM25)",
      shortLabel: "BM25",
      off: { hit5: 0.958, mrr5: 0.837, hit1: 0.75 },
      on: { hit5: 0.958, mrr5: 0.878, hit1: 0.812 },
      note: "Sparse lexical Okapi BM25 ranking over the identical chunk index; strong on exact technical terminology.",
    },
    hybrid: {
      label: "Hybrid (RRF)",
      shortLabel: "Hybrid",
      off: { hit5: 0.938, mrr5: 0.819, hit1: 0.729 },
      on: { hit5: 0.958, mrr5: 0.878, hit1: 0.812 },
      note: "Reciprocal Rank Fusion (1 / (60 + rank)) blending dense and lexical candidates — hedges against paraphrased student queries.",
    },
  } satisfies Record<RetrievalModeKey, RetrievalModeData>,
  abstention: {
    defaultThreshold: "0.45",
    accuracy: "98.3%",
    answerableKept: "48 / 48",
    unanswerableRejected: "9 / 10",
    promptInjectionsBlocked: "4 / 4",
    explanation:
      "Abstention always checks first-stage dense cosine similarity before generation, declining out-of-corpus questions instead of hallucinating.",
  },
  pipelineStages: [
    {
      step: 1,
      title: "PDF ingestion and security gate",
      summary: "Strict validation before text extraction",
      detail:
        "Verifies %PDF- magic bytes, rejects symlinks and encrypted PDFs (including owner-password files), enforces file-size and page caps, and extracts page-numbered text via PyMuPDF.",
    },
    {
      step: 2,
      title: "Overlapping chunking",
      summary: "512-character windows with safe metadata",
      detail:
        "Splits lecture pages into 512-character chunks with 64-character overlap to preserve local context across boundaries, persisting metadata as documents.json instead of pickle.",
    },
    {
      step: 3,
      title: "Dual dense and lexical index",
      summary: "FAISS vectors alongside Okapi BM25",
      detail:
        "Encodes chunks locally with all-MiniLM-L6-v2 (384 dimensions) into a FAISS flat inner-product index alongside an Okapi BM25 lexical index built with rank-bm25.",
    },
    {
      step: 4,
      title: "Cosine abstention gate",
      summary: "Refuses unsupported or injected queries",
      detail:
        "Compares the best dense cosine similarity against the abstention threshold before any generation step runs, ensuring consistent rejection even when reranking is toggled on.",
    },
    {
      step: 5,
      title: "Fusion, rerank, and cited answer",
      summary: "RRF blending with optional cross-encoder",
      detail:
        "Combines dense and BM25 candidates via Reciprocal Rank Fusion, optionally reranks with cross-encoder/ms-marco-MiniLM-L-6-v2, and answers offline or via OpenAI, DeepSeek, Groq, OpenRouter, or Ollama with page citations.",
    },
  ] satisfies PipelineStage[],
  engineeringHighlights: [
    "Fully offline extractive mode alongside pluggable OpenAI, DeepSeek, Groq, OpenRouter, or local Ollama backends.",
    "26 pytest suites using deterministic offline hashing embeddings, verified with ruff and mypy in CI.",
    "Automated security checks on every push with bandit, pip-audit, gitleaks history scanning, and Dependabot.",
  ],
} as const;
