"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Activity, Code2, FolderGit2, GitFork, Star, Users } from "lucide-react";
import type { GitHubSyncPayload } from "@/types/portfolio";

interface Props {
  data: GitHubSyncPayload | null;
  loading: boolean;
}

const LEVEL_COLOR: Record<number, string> = {
  0: "bg-[#12171d] border-white/[0.04]",
  1: "bg-emerald-950/90 border-emerald-800/50",
  2: "bg-emerald-800/80 border-emerald-600/50",
  3: "bg-emerald-600/85 border-emerald-400/50",
  4: "bg-emerald-400 border-emerald-300/70",
};

export function GitHubActivity({ data, loading }: Props) {
  const shouldReduce = useReducedMotion();

  // Group contribution days into weeks (columns of 7)
  const weeks: Array<Array<{ date: string; level: number }>> = [];
  if (data?.contributions.days.length) {
    const days = data.contributions.days;
    for (let i = 0; i < days.length; i += 7) {
      weeks.push(days.slice(i, i + 7));
    }
  }

  return (
    <section
      id="activity"
      className="border-b border-white/[0.07] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-emerald-400">
            <span>06 //</span>
            <span>GitHub Telemetry &amp; Activity</span>
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Live public repository metrics and contribution history.
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            All counts, language distributions, and contribution cells below are
            computed dynamically from live GitHub data—never fabricated.
          </p>

          {loading && !data ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-24 animate-pulse rounded-xl border border-white/[0.07] bg-[#0e1216]"
                />
              ))}
            </div>
          ) : data ? (
            <>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl border border-white/[0.08] bg-[#0e1216] p-4">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono-code">PUBLIC REPOS</span>
                    <FolderGit2 className="h-4 w-4 text-emerald-400" />
                  </div>
                  <div className="mt-2 text-2xl font-semibold text-slate-50">
                    {data.totals.publicRepos}
                  </div>
                  <div className="mt-1 font-mono-code text-[11px] text-slate-400">
                    {data.totals.originalRepos} original ·{" "}
                    {data.totals.forkedRepos} forks
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#0e1216] p-4">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono-code">STARS &amp; FORKS</span>
                    <Star className="h-4 w-4 text-emerald-400" />
                  </div>
                  <div className="mt-2 text-2xl font-semibold text-slate-50">
                    {data.totals.totalStars}
                  </div>
                  <div className="mt-1 font-mono-code text-[11px] text-slate-400">
                    {data.totals.totalForks} forks across public repos
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#0e1216] p-4">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono-code">CONTRIBUTIONS (1Y)</span>
                    <Activity className="h-4 w-4 text-emerald-400" />
                  </div>
                  <div className="mt-2 text-2xl font-semibold text-slate-50">
                    {data.contributions.totalLastYear ?? "—"}
                  </div>
                  <div className="mt-1 font-mono-code text-[11px] text-slate-400">
                    Synced from GitHub calendar
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#0e1216] p-4">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono-code">NETWORK</span>
                    <Users className="h-4 w-4 text-emerald-400" />
                  </div>
                  <div className="mt-2 text-2xl font-semibold text-slate-50">
                    {data.user.followers}
                    <span className="ml-1.5 text-xs font-normal text-slate-400">
                      followers
                    </span>
                  </div>
                  <div className="mt-1 font-mono-code text-[11px] text-slate-400">
                    {data.user.following} following
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-12">
                {/* Language Distribution */}
                <div className="rounded-xl border border-white/[0.08] bg-[#0e1216] p-5 lg:col-span-5">
                  <div className="flex items-center gap-2 border-b border-white/[0.06] pb-3">
                    <Code2 className="h-4 w-4 text-emerald-400" />
                    <h3 className="text-sm font-semibold text-slate-100">
                      Language Distribution (Original Repos)
                    </h3>
                  </div>

                  <div className="mt-4 flex h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    {data.languageStats.map((stat) => (
                      <div
                        key={stat.language}
                        style={{
                          width: `${Math.max(stat.percentage, 4)}%`,
                          backgroundColor: stat.color,
                        }}
                        title={`${stat.language}: ${stat.count} repo(s) (${stat.percentage}%)`}
                      />
                    ))}
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {data.languageStats.map((stat) => (
                      <li
                        key={stat.language}
                        className="flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: stat.color }}
                          />
                          <span className="text-slate-200">{stat.language}</span>
                        </div>
                        <span className="font-mono-code text-slate-400">
                          {stat.count} repo{stat.count === 1 ? "" : "s"} (
                          {stat.percentage}%)
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contribution Heatmap */}
                <div className="rounded-xl border border-white/[0.08] bg-[#0e1216] p-5 lg:col-span-7">
                  <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                    <div className="flex items-center gap-2">
                      <GitFork className="h-4 w-4 text-emerald-400" />
                      <h3 className="text-sm font-semibold text-slate-100">
                        Contribution Heatmap (Last 12 Months)
                      </h3>
                    </div>
                    {data.contributions.totalLastYear !== null && (
                      <span className="font-mono-code text-xs text-emerald-400">
                        {data.contributions.totalLastYear} total
                      </span>
                    )}
                  </div>

                  {weeks.length > 0 ? (
                    <div className="mt-4">
                      <div
                        className="flex gap-1 overflow-x-auto pb-2"
                        role="img"
                        aria-label={`GitHub contribution heatmap showing ${data.contributions.totalLastYear ?? 0} contributions over the last year`}
                      >
                        {weeks.map((week, wIdx) => (
                          <div key={wIdx} className="flex flex-col gap-1">
                            {week.map((day) => (
                              <div
                                key={day.date}
                                title={`${day.date} (activity level ${day.level}/4)`}
                                className={`h-2.5 w-2.5 rounded-[2px] border ${
                                  LEVEL_COLOR[day.level] ?? LEVEL_COLOR[0]
                                }`}
                              />
                            ))}
                          </div>
                        ))}
                      </div>
                      <div className="mt-2 flex items-center justify-between font-mono-code text-[10px] text-slate-500">
                        <span>{data.contributions.days[0]?.date}</span>
                        <div className="flex items-center gap-1">
                          <span>Less</span>
                          {[0, 1, 2, 3, 4].map((lvl) => (
                            <span
                              key={lvl}
                              className={`inline-block h-2.5 w-2.5 rounded-[2px] border ${LEVEL_COLOR[lvl]}`}
                            />
                          ))}
                          <span>More</span>
                        </div>
                        <span>
                          {
                            data.contributions.days[
                              data.contributions.days.length - 1
                            ]?.date
                          }
                        </span>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-4 text-xs text-slate-400">
                      Contribution calendar unavailable right now.
                    </p>
                  )}

                  {data.recentEvents.length > 0 && (
                    <div className="mt-5 border-t border-white/[0.06] pt-4">
                      <div className="font-mono-code text-[11px] uppercase tracking-wider text-slate-400">
                        Recent Public Events
                      </div>
                      <ul className="mt-2 space-y-1.5">
                        {data.recentEvents.slice(0, 4).map((ev) => (
                          <li
                            key={ev.id}
                            className="flex items-center justify-between gap-2 text-xs text-slate-300"
                          >
                            <span className="truncate">
                              <span className="font-mono-code text-emerald-400">
                                {ev.repoName.replace("yugs18/", "")}
                              </span>{" "}
                              — {ev.summary}
                            </span>
                            <span className="shrink-0 font-mono-code text-[10px] text-slate-500">
                              {ev.createdAt.slice(0, 10)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
