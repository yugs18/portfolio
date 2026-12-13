"use client";

import { useCallback, useEffect, useState } from "react";
import type { GitHubSyncPayload } from "@/types/portfolio";
import { Hero } from "./Hero";
import { About } from "./About";
import { Skills } from "./Skills";
import { FeaturedProjects } from "./FeaturedProjects";
import { RepositoryExplorer } from "./RepositoryExplorer";
import { CyberJourney } from "./CyberJourney";
import { GitHubActivity } from "./GitHubActivity";
import { Contact } from "./Contact";

interface Props {
  initialGitHubData: GitHubSyncPayload | null;
  initialError: string | null;
}

export function PortfolioClient({ initialGitHubData, initialError }: Props) {
  const [githubData, setGithubData] = useState<GitHubSyncPayload | null>(
    initialGitHubData
  );
  const [loading, setLoading] = useState<boolean>(
    !initialGitHubData && !initialError
  );
  const [error, setError] = useState<string | null>(initialError);

  const syncGitHub = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        forceRefresh ? "/api/github?refresh=1" : "/api/github",
        { cache: "no-store" }
      );
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(
          body.message || `GitHub sync returned status ${res.status}`
        );
      }
      const payload: GitHubSyncPayload = await res.json();
      setGithubData(payload);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to synchronize with GitHub."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (initialGitHubData) return;
    const controller = new AbortController();

    fetch("/api/github", { cache: "no-store", signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(
            body.message || `GitHub sync returned status ${res.status}`
          );
        }
        return (await res.json()) as GitHubSyncPayload;
      })
      .then((payload) => {
        setGithubData(payload);
        setError(null);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setError(
          err instanceof Error
            ? err.message
            : "Failed to synchronize with GitHub."
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [initialGitHubData]);

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <FeaturedProjects />
      <RepositoryExplorer
        data={githubData}
        loading={loading}
        error={error}
        onRefresh={() => syncGitHub(true)}
      />
      <CyberJourney />
      <GitHubActivity data={githubData} loading={loading} />
      <Contact />
    </>
  );
}
