import type {
  ContributionDay,
  GitHubRepoItem,
  GitHubSyncPayload,
  GitHubUserSummary,
  LanguageStat,
  RecentEventItem,
  RepoCategory,
} from "@/types/portfolio";

const GITHUB_USERNAME = "yugs18";
const CACHE_TTL_MS = 5 * 60 * 1000;

interface CacheEntry {
  data: GitHubSyncPayload;
  expiresAt: number;
}

let cachedPayload: CacheEntry | null = null;

const LANGUAGE_COLORS: Record<string, string> = {
  Python: "#3572A5",
  C: "#555555",
  "C++": "#f34b7d",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  CSS: "#563d7c",
  "Jupyter Notebook": "#DA5B0B",
  Markdown: "#083fa1",
  Shell: "#89e051",
};

export function categorizeRepo(
  name: string,
  description: string | null,
  fork: boolean,
  language: string | null
): RepoCategory {
  if (fork) return "Forks";
  const key = `${name} ${description ?? ""}`.toLowerCase();

  if (
    name === "webcheck-report" ||
    name === "cyber-lab" ||
    key.includes("security") ||
    key.includes("ssrf") ||
    key.includes("cyber")
  ) {
    return "Cybersecurity";
  }

  if (
    name === "c" ||
    name === "linux-notes" ||
    name === "Operating-System-Theory-notes" ||
    language === "C"
  ) {
    return "Systems & OS";
  }

  if (name === "cpp" || name === "yugs18" || key.includes("dsa")) {
    return "DSA & Notes";
  }

  return "Web & Academic";
}

function computeLanguageStats(repos: GitHubRepoItem[]): LanguageStat[] {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (repo.fork) continue; // Focus primary distribution on original work
    const lang = repo.language || "Markdown / Docs";
    counts.set(lang, (counts.get(lang) || 0) + 1);
  }
  const total = Array.from(counts.values()).reduce((a, b) => a + b, 0) || 1;
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([language, count]) => ({
      language,
      count,
      percentage: Math.round((count / total) * 100),
      color: LANGUAGE_COLORS[language] || "#34d399",
    }));
}

function buildAuthHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    "User-Agent": "yugs18-portfolio-sync/1.0",
    Accept: "application/vnd.github+json",
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function fetchContributionsCalendar(): Promise<{
  totalLastYear: number | null;
  days: ContributionDay[];
}> {
  try {
    const res = await fetch(
      `https://github.com/users/${GITHUB_USERNAME}/contributions`,
      {
        headers: { "User-Agent": "yugs18-portfolio-sync/1.0" },
        next: { revalidate: 300 },
        signal: AbortSignal.timeout(8000),
      }
    );
    if (!res.ok) {
      return { totalLastYear: null, days: [] };
    }
    const html = await res.text();
    const totalMatch = html.match(
      /(\d[\d,]*)\s+contributions?\s+in the last year/i
    );
    const totalLastYear = totalMatch
      ? parseInt(totalMatch[1].replace(/,/g, ""), 10)
      : null;

    const days: ContributionDay[] = [];
    const cellRegex =
      /data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="([0-4])"|data-level="([0-4])"[^>]*data-date="(\d{4}-\d{2}-\d{2})"/g;
    let match: RegExpExecArray | null;
    while ((match = cellRegex.exec(html)) !== null) {
      const date = match[1] || match[4];
      const level = Number(match[2] ?? match[3]) as 0 | 1 | 2 | 3 | 4;
      if (date) {
        days.push({ date, level });
      }
    }
    days.sort((a, b) => a.date.localeCompare(b.date));
    return { totalLastYear, days };
  } catch {
    return { totalLastYear: null, days: [] };
  }
}

interface RawGitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  location: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

interface RawGitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  topics?: string[];
  updated_at: string;
  pushed_at: string;
  created_at: string;
  default_branch: string;
  license?: { spdx_id?: string; name?: string } | null;
  size: number;
}

interface RawGitHubEvent {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  payload?: {
    commits?: Array<{ message?: string }>;
    action?: string;
    ref_type?: string;
    pull_request?: { title?: string };
  };
}

function summarizeEvent(ev: RawGitHubEvent): string {
  switch (ev.type) {
    case "PushEvent": {
      const count = ev.payload?.commits?.length ?? 0;
      const firstMsg = ev.payload?.commits?.[0]?.message?.split("\n")[0];
      if (firstMsg) return `Pushed ${count || 1} commit(s): ${firstMsg}`;
      return `Pushed ${count || 1} commit(s)`;
    }
    case "PullRequestEvent":
      return `${ev.payload?.action ?? "Updated"} PR${
        ev.payload?.pull_request?.title
          ? `: ${ev.payload.pull_request.title}`
          : ""
      }`;
    case "CreateEvent":
      return `Created ${ev.payload?.ref_type ?? "ref"}`;
    case "WatchEvent":
      return "Starred repository";
    case "ForkEvent":
      return "Forked repository";
    default:
      return ev.type.replace(/Event$/, "");
  }
}

async function fetchViaRestApi(): Promise<GitHubSyncPayload> {
  const headers = buildAuthHeaders();
  const userRes = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}`,
    { headers, cache: "no-store", signal: AbortSignal.timeout(8000) }
  );

  if (userRes.status === 403 || userRes.status === 429) {
    throw new Error("RATE_LIMITED");
  }
  if (!userRes.ok) {
    throw new Error(`GitHub user API returned ${userRes.status}`);
  }

  const rawUser: RawGitHubUser = await userRes.json();

  // Paginated repository fetch (never stop at first 30)
  const allRawRepos: RawGitHubRepo[] = [];
  let page = 1;
  while (true) {
    const repoRes = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&page=${page}&type=all&sort=updated`,
      { headers, cache: "no-store" }
    );
    if (repoRes.status === 403 || repoRes.status === 429) {
      throw new Error("RATE_LIMITED");
    }
    if (!repoRes.ok) {
      throw new Error(`GitHub repos API returned ${repoRes.status}`);
    }
    const batch: RawGitHubRepo[] = await repoRes.json();
    if (!Array.isArray(batch) || batch.length === 0) break;
    allRawRepos.push(...batch);
    if (batch.length < 100) break;
    page += 1;
  }

  const repos: GitHubRepoItem[] = allRawRepos.map((r) => ({
    id: r.id,
    name: r.name,
    fullName: r.full_name,
    description: r.description,
    htmlUrl: r.html_url,
    homepage: r.homepage || null,
    language: r.language,
    stargazersCount: r.stargazers_count,
    forksCount: r.forks_count,
    fork: r.fork,
    archived: r.archived,
    topics: r.topics || [],
    updatedAt: r.updated_at,
    pushedAt: r.pushed_at,
    createdAt: r.created_at,
    defaultBranch: r.default_branch,
    licenseName: r.license?.spdx_id || r.license?.name || null,
    sizeKb: r.size,
    category: categorizeRepo(r.name, r.description, r.fork, r.language),
  }));

  const [contributions, eventsRes] = await Promise.all([
    fetchContributionsCalendar(),
    fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=30`,
      { headers, cache: "no-store" }
    ).catch(() => null),
  ]);

  let recentEvents: RecentEventItem[] = [];
  if (eventsRes && eventsRes.ok) {
    const rawEvents: RawGitHubEvent[] = await eventsRes.json();
    recentEvents = rawEvents.slice(0, 12).map((ev) => ({
      id: ev.id,
      type: ev.type,
      repoName: ev.repo.name,
      createdAt: ev.created_at,
      summary: summarizeEvent(ev),
    }));
  }

  const originalRepos = repos.filter((r) => !r.fork).length;
  const forkedRepos = repos.filter((r) => r.fork).length;
  const archivedRepos = repos.filter((r) => r.archived).length;
  const totalStars = repos.reduce((sum, r) => sum + r.stargazersCount, 0);
  const totalForks = repos.reduce((sum, r) => sum + r.forksCount, 0);

  return {
    user: {
      login: rawUser.login,
      name: rawUser.name || "Yug Sharma",
      bio: rawUser.bio,
      location: rawUser.location,
      avatarUrl: rawUser.avatar_url,
      htmlUrl: rawUser.html_url,
      publicRepos: rawUser.public_repos,
      followers: rawUser.followers,
      following: rawUser.following,
      createdAt: rawUser.created_at,
    },
    repos,
    languageStats: computeLanguageStats(repos),
    contributions,
    recentEvents,
    totals: {
      publicRepos: repos.length,
      originalRepos,
      forkedRepos,
      archivedRepos,
      totalStars,
      totalForks,
    },
    meta: {
      syncSource: "github-rest-api",
      fetchedAt: new Date().toISOString(),
      rateLimited: false,
    },
  };
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function stripTags(input: string): string {
  return decodeHtmlEntities(input.replace(/<[^>]+>/g, " "));
}

async function fetchViaWebSync(): Promise<GitHubSyncPayload> {
  const [profileRes, contributions] = await Promise.all([
    fetch(`https://github.com/${GITHUB_USERNAME}`, {
      headers: { "User-Agent": "yugs18-portfolio-sync/1.0" },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    }),
    fetchContributionsCalendar(),
  ]);

  if (!profileRes.ok) {
    throw new Error(`GitHub profile fetch failed (${profileRes.status})`);
  }

  const profileHtml = await profileRes.text();
  const followersMatch = profileHtml.match(
    /(\d+)\s*<\/span>\s*followers/i
  );
  const followingMatch = profileHtml.match(
    /(\d+)\s*<\/span>\s*following/i
  );
  const avatarMatch = profileHtml.match(
    /https:\/\/avatars\.githubusercontent\.com\/u\/\d+[^"'\s]*/
  );

  // Paginated live scrape of ?tab=repositories&page=N
  const repos: GitHubRepoItem[] = [];
  let page = 1;
  while (page <= 10) {
    const res = await fetch(
      `https://github.com/${GITHUB_USERNAME}?tab=repositories&page=${page}`,
      {
        headers: { "User-Agent": "yugs18-portfolio-sync/1.0" },
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      }
    );
    if (!res.ok) break;
    const html = await res.text();
    const listBlocks = html.split(/<li[^>]*itemprop="owns"[^>]*>/i).slice(1);
    if (listBlocks.length === 0) break;

    for (const block of listBlocks) {
      const nameMatch = block.match(
        /itemprop="name codeRepository"[^>]*>\s*([^<\s]+)\s*<\/a>/i
      );
      if (!nameMatch) continue;
      const name = decodeHtmlEntities(nameMatch[1]);
      const descMatch = block.match(
        /itemprop="description"[^>]*>([\s\S]*?)<\/p>/i
      );
      const description = descMatch ? stripTags(descMatch[1]) : null;
      const langMatch = block.match(
        /itemprop="programmingLanguage"[^>]*>([^<]+)<\/span>/i
      );
      const language = langMatch ? decodeHtmlEntities(langMatch[1]) : null;
      const starMatch = block.match(/\/stargazers"[^>]*>[\s\S]*?<\/svg>\s*([\d,]+)/i);
      const stargazersCount = starMatch
        ? parseInt(starMatch[1].replace(/,/g, ""), 10)
        : 0;
      const forkCountMatch = block.match(/\/forks"[^>]*>[\s\S]*?<\/svg>\s*([\d,]+)/i);
      const forksCount = forkCountMatch
        ? parseInt(forkCountMatch[1].replace(/,/g, ""), 10)
        : 0;
      const forkFromMatch = block.match(/Forked from\s*<a[^>]*>([^<]+)<\/a>/i);
      const fork = Boolean(forkFromMatch) || /Forked from/i.test(block);
      const archived = /Public archive/i.test(block);
      const timeMatch = block.match(/<relative-time[^>]*datetime="([^"]+)"/i);
      const updatedAt = timeMatch ? timeMatch[1] : new Date().toISOString();

      repos.push({
        id: repos.length + 1,
        name,
        fullName: `${GITHUB_USERNAME}/${name}`,
        description,
        htmlUrl: `https://github.com/${GITHUB_USERNAME}/${name}`,
        homepage: null,
        language,
        stargazersCount,
        forksCount,
        fork,
        archived,
        topics: [],
        updatedAt,
        pushedAt: updatedAt,
        createdAt: updatedAt,
        defaultBranch: "main",
        licenseName: null,
        sizeKb: 0,
        category: categorizeRepo(name, description, fork, language),
        forkedFrom: forkFromMatch ? decodeHtmlEntities(forkFromMatch[1]) : null,
      });
    }

    if (!/class="next_page"[^>]*href=/i.test(html)) {
      break;
    }
    page += 1;
  }

  const user: GitHubUserSummary = {
    login: GITHUB_USERNAME,
    name: "Yug Sharma",
    bio: "Learning...",
    location: "Kolkata, West Bengal, India",
    avatarUrl:
      avatarMatch?.[0] ||
      "https://avatars.githubusercontent.com/u/121329686?v=4",
    htmlUrl: `https://github.com/${GITHUB_USERNAME}`,
    publicRepos: repos.length,
    followers: followersMatch ? parseInt(followersMatch[1], 10) : 0,
    following: followingMatch ? parseInt(followingMatch[1], 10) : 0,
    createdAt: null,
  };

  return {
    user,
    repos,
    languageStats: computeLanguageStats(repos),
    contributions,
    recentEvents: [],
    totals: {
      publicRepos: repos.length,
      originalRepos: repos.filter((r) => !r.fork).length,
      forkedRepos: repos.filter((r) => r.fork).length,
      archivedRepos: repos.filter((r) => r.archived).length,
      totalStars: repos.reduce((s, r) => s + r.stargazersCount, 0),
      totalForks: repos.reduce((s, r) => s + r.forksCount, 0),
    },
    meta: {
      syncSource: "github-web-sync",
      fetchedAt: new Date().toISOString(),
      rateLimited: true,
      note: "Unauthenticated GitHub REST API quota reached; synced live directly from GitHub public repository pages. Add server-side GITHUB_TOKEN to enable full REST API events and size metadata.",
    },
  };
}

export async function getGitHubPortfolioData(
  forceRefresh = false
): Promise<GitHubSyncPayload> {
  if (!forceRefresh && cachedPayload && cachedPayload.expiresAt > Date.now()) {
    return cachedPayload.data;
  }

  let data: GitHubSyncPayload;
  try {
    data = await fetchViaRestApi();
  } catch (err) {
    const message = err instanceof Error ? err.message : "";
    if (message === "RATE_LIMITED") {
      data = await fetchViaWebSync();
    } else {
      // Try live web sync before failing so temporary REST issues degrade gracefully
      try {
        data = await fetchViaWebSync();
      } catch {
        throw err;
      }
    }
  }

  cachedPayload = {
    data,
    expiresAt: Date.now() + CACHE_TTL_MS,
  };

  return data;
}
