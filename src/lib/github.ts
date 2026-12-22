export interface GitHubRepo {
  name: string;
  fullName: string;
  description: string;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  topics: string[];
  pushedAt: string;
  updatedAt: string;
  licenseName: string | null;
}

interface RawGitHubRepo {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  pushed_at: string;
  updated_at: string;
  license?: { spdx_id?: string | null; name?: string | null } | null;
}

export const EXCLUDED_REPOS = new Set(["portfolio", "arda-portfolio", "arda6111"]);

export const FALLBACK_FLAGSHIP: GitHubRepo = {
  name: "lecture-rag-assistant",
  fullName: "arda6111/lecture-rag-assistant",
  description:
    "Retrieval-augmented Q&A over lecture PDFs: FAISS, BM25 and hybrid search, optional cross-encoder rerank, eval harness and Streamlit demo.",
  htmlUrl: "https://github.com/arda6111/lecture-rag-assistant",
  homepage: "https://lecture-rag-assistant.streamlit.app/",
  language: "Python",
  stargazersCount: 0,
  forksCount: 0,
  topics: [
    "rag",
    "faiss",
    "bm25",
    "information-retrieval",
    "nlp",
    "python",
    "sentence-transformers",
    "evaluation",
    "streamlit",
  ],
  pushedAt: "2026-12-17T01:14:25Z",
  updatedAt: "2026-10-30T11:02:00Z",
  licenseName: "MIT",
};

function mapRepo(raw: RawGitHubRepo): GitHubRepo {
  const spdx = raw.license?.spdx_id;
  const licenseName =
    spdx && spdx !== "NOASSERTION" ? spdx : raw.license?.name ?? null;

  return {
    name: raw.name,
    fullName: raw.full_name,
    description: raw.description?.trim() || "Public open-source repository.",
    htmlUrl: raw.html_url,
    homepage: raw.homepage?.trim() || null,
    language: raw.language,
    stargazersCount: raw.stargazers_count,
    forksCount: raw.forks_count,
    topics: Array.isArray(raw.topics) ? raw.topics : [],
    pushedAt: raw.pushed_at,
    updatedAt: raw.updated_at,
    licenseName,
  };
}

export async function getPublicGitHubRepos(username = "arda6111"): Promise<{
  flagship: GitHubRepo;
  additional: GitHubRepo[];
  syncedLive: boolean;
}> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?type=public&sort=pushed&per_page=100`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "arda-portfolio",
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      return { flagship: FALLBACK_FLAGSHIP, additional: [], syncedLive: false };
    }

    const data = (await res.json()) as RawGitHubRepo[];
    if (!Array.isArray(data)) {
      return { flagship: FALLBACK_FLAGSHIP, additional: [], syncedLive: false };
    }

    const filtered = data
      .filter(
        (repo) =>
          !repo.fork &&
          !repo.archived &&
          !EXCLUDED_REPOS.has(repo.name.toLowerCase())
      )
      .map(mapRepo);

    const flagshipIndex = filtered.findIndex(
      (repo) => repo.name.toLowerCase() === "lecture-rag-assistant"
    );

    if (flagshipIndex === -1) {
      return {
        flagship: FALLBACK_FLAGSHIP,
        additional: filtered,
        syncedLive: true,
      };
    }

    const liveFlagship = filtered[flagshipIndex];
    const flagship: GitHubRepo = {
      ...FALLBACK_FLAGSHIP,
      ...liveFlagship,
      homepage: liveFlagship.homepage || FALLBACK_FLAGSHIP.homepage,
      licenseName: liveFlagship.licenseName || FALLBACK_FLAGSHIP.licenseName,
      topics:
        liveFlagship.topics.length > 0
          ? liveFlagship.topics
          : FALLBACK_FLAGSHIP.topics,
    };

    const additional = filtered.filter((_, idx) => idx !== flagshipIndex);
    return { flagship, additional, syncedLive: true };
  } catch {
    return { flagship: FALLBACK_FLAGSHIP, additional: [], syncedLive: false };
  }
}

export function formatRepoDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
  }).format(parsed);
}
