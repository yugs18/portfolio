"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  Archive,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  GitFork,
  RefreshCw,
  Search,
  Star,
} from "lucide-react";
import type { GitHubRepoItem, GitHubSyncPayload, RepoCategory } from "@/types/portfolio";

interface Props {
  data: GitHubSyncPayload | null;
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
}

const FEATURED_SLUGS = new Set(["webcheck-report", "cyber-lab", "c"]);

const CATEGORIES: Array<"All" | RepoCategory> = [
  "All",
  "Cybersecurity",
  "Systems & OS",
  "DSA & Notes",
  "Web & Academic",
  "Forks",
];

type OriginFilter = "all" | "original" | "fork" | "archived";
type SortBy = "updated" | "stars" | "name";

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function RepositoryExplorer({
  data,
  loading,
  error,
  onRefresh,
}: Props) {
  const shouldReduce = useReducedMotion();
  const [search, setSearch] = useState("");
  const [languageFilter, setLanguageFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState<"All" | RepoCategory>("All");
  const [originFilter, setOriginFilter] = useState<OriginFilter>("all");
  const [sortBy, setSortBy] = useState<SortBy>("updated");
  const [expandedRepo, setExpandedRepo] = useState<string | null>(null);

  const languages = useMemo(() => {
    if (!data) return ["All"];
    const set = new Set<string>();
    for (const r of data.repos) {
      set.add(r.language || "Markdown / Docs");
    }
    return ["All", ...Array.from(set).sort()];
  }, [data]);

  const filteredRepos = useMemo(() => {
    if (!data) return [];
    const q = search.trim().toLowerCase();

    const list = data.repos.filter((repo) => {
      if (q) {
        const hay = `${repo.name} ${repo.description ?? ""} ${repo.language ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (languageFilter !== "All") {
        const lang = repo.language || "Markdown / Docs";
        if (lang !== languageFilter) return false;
      }
      if (categoryFilter !== "All" && repo.category !== categoryFilter) {
        return false;
      }
      if (originFilter === "original" && repo.fork) return false;
      if (originFilter === "fork" && !repo.fork) return false;
      if (originFilter === "archived" && !repo.archived) return false;
      return true;
    });

    list.sort((a, b) => {
      if (sortBy === "stars") {
        if (b.stargazersCount !== a.stargazersCount) {
          return b.stargazersCount - a.stargazersCount;
        }
      }
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });

    return list;
  }, [data, search, languageFilter, categoryFilter, originFilter, sortBy]);

  return (
    <section
      id="repositories"
      className="border-b border-white/[0.07] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-emerald-400">
                <span>04 //</span>
                <span>Live Repository Explorer</span>
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
                Synchronized public GitHub index.
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">
                Retrieved dynamically from GitHub (never manually hardcoded),
                explicitly distinguishing original work from forks and archived
                repositories. Private repositories are excluded by visibility.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {data && (
                <span className="rounded-md border border-white/[0.08] bg-[#0e1216] px-2.5 py-1.5 font-mono-code text-[11px] text-slate-400">
                  {data.meta.syncSource === "github-rest-api"
                    ? "Sync: GitHub REST API"
                    : "Sync: GitHub Web (API rate-limited)"}
                </span>
              )}
              <button
                type="button"
                onClick={onRefresh}
                disabled={loading}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#0e1216] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-emerald-400/35 hover:text-emerald-300 disabled:opacity-50"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
                Refresh
              </button>
            </div>
          </div>

          {data?.meta.note && (
            <div className="mt-4 rounded-lg border border-amber-400/20 bg-amber-400/[0.05] px-4 py-2.5 text-xs text-amber-200/90">
              {data.meta.note}
            </div>
          )}

          {/* Controls */}
          <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#0e1216] p-4">
            <div className="grid gap-3 md:grid-cols-12">
              <div className="relative md:col-span-5">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search repositories by name or description..."
                  aria-label="Search repositories"
                  className="w-full rounded-lg border border-white/[0.09] bg-[#080a0c] py-2 pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/50 focus:outline-none"
                />
              </div>

              <div className="md:col-span-2">
                <select
                  value={languageFilter}
                  onChange={(e) => setLanguageFilter(e.target.value)}
                  aria-label="Filter by programming language"
                  className="w-full rounded-lg border border-white/[0.09] bg-[#080a0c] px-2.5 py-2 text-xs text-slate-200 focus:border-emerald-400/50 focus:outline-none"
                >
                  {languages.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang === "All" ? "All Languages" : lang}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3">
                <select
                  value={originFilter}
                  onChange={(e) =>
                    setOriginFilter(e.target.value as OriginFilter)
                  }
                  aria-label="Filter by repository origin"
                  className="w-full rounded-lg border border-white/[0.09] bg-[#080a0c] px-2.5 py-2 text-xs text-slate-200 focus:border-emerald-400/50 focus:outline-none"
                >
                  <option value="all">Origin: All Accessible</option>
                  <option value="original">Original Repositories Only</option>
                  <option value="fork">Forked Repositories Only</option>
                  <option value="archived">Archived Repositories Only</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortBy)}
                  aria-label="Sort repositories"
                  className="w-full rounded-lg border border-white/[0.09] bg-[#080a0c] px-2.5 py-2 text-xs text-slate-200 focus:border-emerald-400/50 focus:outline-none"
                >
                  <option value="updated">Sort: Recently Updated</option>
                  <option value="stars">Sort: Stars</option>
                  <option value="name">Sort: Name (A–Z)</option>
                </select>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`rounded border px-2.5 py-1 font-mono-code text-[11px] transition-colors ${
                      categoryFilter === cat
                        ? "border-emerald-400/45 bg-emerald-400/15 text-emerald-200"
                        : "border-white/[0.07] bg-[#080a0c] text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {data && (
                <span className="font-mono-code text-[11px] text-slate-400">
                  Showing {filteredRepos.length} of {data.repos.length} public
                  repos
                </span>
              )}
            </div>
          </div>

          {/* States */}
          {loading && !data && (
            <div
              className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
              aria-busy="true"
              aria-label="Loading repositories"
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-44 animate-pulse rounded-xl border border-white/[0.07] bg-[#0e1216] p-5"
                >
                  <div className="h-4 w-1/2 rounded bg-white/[0.07]" />
                  <div className="mt-3 h-3 w-full rounded bg-white/[0.05]" />
                  <div className="mt-2 h-3 w-4/5 rounded bg-white/[0.05]" />
                  <div className="mt-8 h-3 w-1/3 rounded bg-white/[0.05]" />
                </div>
              ))}
            </div>
          )}

          {error && !data && (
            <div
              role="alert"
              className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-red-400/30 bg-red-400/[0.06] p-5 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-300" />
                <div>
                  <h3 className="text-sm font-medium text-red-200">
                    Unable to load live GitHub repositories
                  </h3>
                  <p className="mt-1 text-xs text-red-200/80">{error}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onRefresh}
                className="rounded-md border border-red-300/30 bg-red-400/15 px-3 py-1.5 text-xs font-medium text-red-100 hover:bg-red-400/25"
              >
                Retry Sync
              </button>
            </div>
          )}

          {data && filteredRepos.length === 0 && (
            <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#0e1216] p-8 text-center">
              <p className="text-sm text-slate-300">
                No repositories match your current search or filter criteria.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setLanguageFilter("All");
                  setCategoryFilter("All");
                  setOriginFilter("all");
                }}
                className="mt-3 rounded-md border border-emerald-400/35 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300 hover:bg-emerald-400/20"
              >
                Reset Filters
              </button>
            </div>
          )}

          {data && filteredRepos.length > 0 && (
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredRepos.map((repo: GitHubRepoItem) => {
                const isExpanded = expandedRepo === repo.name;
                const hasDeepDive = FEATURED_SLUGS.has(repo.name);

                return (
                  <article
                    key={repo.name}
                    className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0e1216] p-5 transition-colors hover:border-emerald-400/30"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <a
                          href={repo.htmlUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-slate-100 hover:text-emerald-300"
                        >
                          <span className="break-all">{repo.name}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-colors group-hover:text-emerald-300"
                            aria-hidden="true"
                          />
                        </a>

                        <div className="flex shrink-0 items-center gap-1">
                          {repo.fork ? (
                            <span className="inline-flex items-center gap-1 rounded border border-amber-400/30 bg-amber-400/10 px-1.5 py-0.5 font-mono-code text-[10px] text-amber-300">
                              <GitFork className="h-2.5 w-2.5" aria-hidden="true" />
                              Fork
                            </span>
                          ) : (
                            <span className="rounded border border-emerald-400/25 bg-emerald-400/10 px-1.5 py-0.5 font-mono-code text-[10px] text-emerald-300">
                              Original
                            </span>
                          )}
                          {repo.archived && (
                            <span className="inline-flex items-center gap-1 rounded border border-slate-500/40 bg-slate-500/15 px-1.5 py-0.5 font-mono-code text-[10px] text-slate-300">
                              <Archive className="h-2.5 w-2.5" aria-hidden="true" />
                              Archived
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-slate-400">
                        {repo.description ||
                          (repo.fork
                            ? "Forked repository on GitHub."
                            : "No description provided in repository metadata.")}
                      </p>

                      {repo.fork && repo.forkedFrom && (
                        <p className="mt-1.5 font-mono-code text-[10px] text-slate-500">
                          Forked from {repo.forkedFrom}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 border-t border-white/[0.06] pt-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono-code text-[11px] text-slate-400">
                        <div className="flex items-center gap-3">
                          <span className="text-slate-300">
                            {repo.language || "Docs"}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3 w-3 text-slate-500" aria-hidden="true" />
                            {repo.stargazersCount}
                          </span>
                        </div>
                        <span>{formatDate(repo.updatedAt)}</span>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedRepo(isExpanded ? null : repo.name)
                          }
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1 font-mono-code text-[11px] text-slate-400 hover:text-emerald-300"
                        >
                          {isExpanded ? (
                            <>
                              Hide details
                              <ChevronUp className="h-3 w-3" />
                            </>
                          ) : (
                            <>
                              Repo details
                              <ChevronDown className="h-3 w-3" />
                            </>
                          )}
                        </button>

                        {hasDeepDive && (
                          <Link
                            href={`/projects/${repo.name}`}
                            className="font-mono-code text-[11px] text-emerald-400 hover:underline"
                          >
                            Deep-dive →
                          </Link>
                        )}
                      </div>

                      {isExpanded && (
                        <div className="mt-3 space-y-1.5 rounded-lg border border-white/[0.07] bg-[#080a0c] p-3 font-mono-code text-[11px] text-slate-400">
                          <div>Category: {repo.category}</div>
                          <div>Branch: {repo.defaultBranch}</div>
                          {repo.licenseName && (
                            <div>License: {repo.licenseName}</div>
                          )}
                          {repo.sizeKb > 0 && (
                            <div>Size: {repo.sizeKb} KB</div>
                          )}
                          <div>
                            Updated: {new Date(repo.updatedAt).toUTCString()}
                          </div>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
