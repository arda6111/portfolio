import { PortfolioClientShell } from "@/components/PortfolioClientShell";
import { getPublicGitHubRepos } from "@/lib/github";
import { PROFILE } from "@/data/profile";

export default async function HomePage() {
  const { flagship, additional, syncedLive } = await getPublicGitHubRepos(
    PROFILE.githubUsername
  );

  return (
    <PortfolioClientShell
      flagship={flagship}
      additional={additional}
      syncedLive={syncedLive}
    />
  );
}
