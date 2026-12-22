export interface ChronologyEntry {
  period: string;
  yearAnchor: string;
  kind: "education" | "experience";
  title: string;
  org: string;
  location: string;
  highlights: string[];
}

export interface CapabilityBlock {
  index: string;
  title: string;
  sublabel: string;
  items: string[];
}

export interface SpokenLanguage {
  language: string;
  level: string;
}

export const PROFILE = {
  name: "Faruk Arda Akgün",
  shortName: "Arda Akgün",
  role: "Applied AI & Software Engineer",
  affiliation: "M.Sc. Computer Science at Karlsruhe Institute of Technology (KIT)",
  location: "Karlsruhe, Germany",
  resumeLocation: "Bretten / Karlsruhe, Germany",
  email: "ardasecureal@gmail.com",
  githubUsername: "arda6111",
  githubUrl: "https://github.com/arda6111",
  linkedinUrl: "https://www.linkedin.com/in/arda-akg%C3%BCn-696a582ba",
  linkedinLabel: "linkedin.com/in/arda-akgün-696a582ba",
  cvPath: "/Faruk-Arda-Akgun-CV.pdf",
  summary:
    "M.Sc. Computer Science student at KIT Karlsruhe building evaluated retrieval systems, open-source tooling, and production web & mobile software.",
  resumeSummary:
    "M.Sc. Computer Science student at Karlsruhe Institute of Technology (KIT) since October 2025, following a B.Sc. in Computer Engineering from Ege University. Seeking working-student and engineering roles in applied AI and product-oriented software development, combining Python, PyTorch/TensorFlow, and retrieval systems with full-stack web and mobile delivery.",
  availability: "Open to working-student & SWE roles",
} as const;

export const CHRONOLOGY: ChronologyEntry[] = [
  {
    period: "Oct 2025 – Present",
    yearAnchor: "2025",
    kind: "education",
    title: "M.Sc. Computer Science",
    org: "Karlsruhe Institute of Technology (KIT)",
    location: "Karlsruhe, Germany",
    highlights: [
      "Graduate studies focusing on applied AI, information retrieval, and software systems.",
    ],
  },
  {
    period: "Jan 2025 – Oct 2025",
    yearAnchor: "2025",
    kind: "experience",
    title: "Software Engineer",
    org: "WIMS Teknoloji LTD. ŞTİ.",
    location: "Izmir, Turkey",
    highlights: [
      "Built product administration dashboards on the web with React and TypeScript.",
      "Designed and implemented the mobile user interface for the product app with Expo and TypeScript.",
      "Integrated frontend clients with existing backend APIs and iterated directly on product features.",
    ],
  },
  {
    period: "Jul 2024 – Aug 2024",
    yearAnchor: "2024",
    kind: "experience",
    title: "Software Development Intern",
    org: "WIMS Teknoloji LTD. ŞTİ.",
    location: "Izmir, Turkey",
    highlights: [
      "Implemented Android UI flows in Kotlin aligned with the planned backend architecture.",
      "Connected mobile screens to backend APIs and authored matching data classes for reliable data exchange.",
    ],
  },
  {
    period: "Sep 2021 – Jul 2025",
    yearAnchor: "2021",
    kind: "education",
    title: "B.Sc. Computer Engineering",
    org: "Ege University",
    location: "Izmir, Turkey",
    highlights: [
      "Four-year engineering foundation across algorithms, distributed systems, databases, and machine learning.",
    ],
  },
];

export const CAPABILITY_QUAD: CapabilityBlock[] = [
  {
    index: "01",
    title: "Applied AI & Retrieval",
    sublabel: "SEARCH, MODELS, EVALUATION",
    items: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "FAISS",
      "BM25 / RRF",
      "Sentence-Transformers",
      "CNN & Transfer Learning",
      "XGBoost",
      "LSTM",
      "Ensemble Learning",
    ],
  },
  {
    index: "02",
    title: "Web & Mobile Frontend",
    sublabel: "PRODUCTION INTERFACES",
    items: ["TypeScript", "React", "Next.js", "React Native", "Expo", "Kotlin"],
  },
  {
    index: "03",
    title: "Backend & Systems",
    sublabel: "APIS, DATA, INFRASTRUCTURE",
    items: [
      "Python",
      "Java",
      "C#",
      "Spring Boot",
      "Microservices",
      "Kafka",
      "Docker",
      "PostgreSQL",
      "MongoDB",
      "Redis",
    ],
  },
  {
    index: "04",
    title: "Languages & Base",
    sublabel: "KARLSRUHE, GERMANY",
    items: [
      "Turkish — Native",
      "English — C1",
      "German — A2",
      "Bretten / Karlsruhe",
    ],
  },
];

export const SPOKEN_LANGUAGES: SpokenLanguage[] = [
  { language: "Turkish", level: "Native" },
  { language: "English", level: "C1" },
  { language: "German", level: "A2" },
];
