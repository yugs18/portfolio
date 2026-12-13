import { getGitHubPortfolioData } from "@/lib/github";
import { PortfolioClient } from "@/components/PortfolioClient";
import type { GitHubSyncPayload } from "@/types/portfolio";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let initialGitHubData: GitHubSyncPayload | null = null;
  let initialError: string | null = null;

  try {
    initialGitHubData = await getGitHubPortfolioData(false);
  } catch (err) {
    initialError =
      err instanceof Error
        ? err.message
        : "Unable to synchronize with GitHub.";
  }

  return (
    <PortfolioClient
      initialGitHubData={initialGitHubData}
      initialError={initialError}
    />
  );
}
