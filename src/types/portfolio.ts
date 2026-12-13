export type RepoCategory =
  | "Cybersecurity"
  | "Systems & OS"
  | "DSA & Notes"
  | "Web & Academic"
  | "Forks";

export interface GitHubRepoItem {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  fork: boolean;
  archived: boolean;
  topics: string[];
  updatedAt: string;
  pushedAt: string;
  createdAt: string;
  defaultBranch: string;
  licenseName: string | null;
  sizeKb: number;
  category: RepoCategory;
  forkedFrom?: string | null;
}

export interface GitHubUserSummary {
  login: string;
  name: string;
  bio: string | null;
  location: string | null;
  avatarUrl: string;
  htmlUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  createdAt: string | null;
}

export interface LanguageStat {
  language: string;
  count: number;
  percentage: number;
  color: string;
}

export interface ContributionDay {
  date: string;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface RecentEventItem {
  id: string;
  type: string;
  repoName: string;
  createdAt: string;
  summary: string;
}

export interface GitHubSyncPayload {
  user: GitHubUserSummary;
  repos: GitHubRepoItem[];
  languageStats: LanguageStat[];
  contributions: {
    totalLastYear: number | null;
    days: ContributionDay[];
  };
  recentEvents: RecentEventItem[];
  totals: {
    publicRepos: number;
    originalRepos: number;
    forkedRepos: number;
    archivedRepos: number;
    totalStars: number;
    totalForks: number;
  };
  meta: {
    syncSource: "github-rest-api" | "github-web-sync";
    fetchedAt: string;
    rateLimited: boolean;
    note?: string;
  };
}

export type SkillProficiency =
  | "Proficient"
  | "Working Knowledge"
  | "Currently Learning";

export interface SkillItem {
  name: string;
  level: SkillProficiency;
  evidence: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export interface FeaturedProjectModule {
  name: string;
  path: string;
  summary: string;
  verification: string;
}

export interface FeaturedProject {
  slug: "webcheck-report" | "cyber-lab" | "c";
  name: string;
  tagline: string;
  status: string;
  classification: string;
  repoUrl: string;
  description: string;
  problemSolved: string;
  technologies: string[];
  technicalFeatures: string[];
  whatIImplemented: string[];
  technicalChallenges: string[];
  whatILearned: string[];
  verificationSummary: string;
  honestLimitations: string[];
  liveDemoNote: string;
  modules: FeaturedProjectModule[];
  diagramTitle: string;
  diagramSubtitle: string;
}
