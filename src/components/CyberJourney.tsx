"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Award, Flame, Shield, Terminal } from "lucide-react";
import {
  HTB_PROFILE,
  JOURNEY_MILESTONES,
  PORTSWIGGER_LABS,
} from "@/data/portfolio";

export function CyberJourney() {
  const shouldReduce = useReducedMotion();

  return (
    <section
      id="journey"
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
            <span>05 //</span>
            <span>Cybersecurity Journey</span>
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Verified labs, practical milestones, and continuous learning.
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Documenting hands-on offensive and defensive study in authorized lab
            environments—focused on fundamentals rather than overstated titles.
          </p>

          {/* Hack The Box Verified Card */}
          <div className="mt-8 rounded-xl border border-emerald-400/25 bg-[#0e1216] p-6">
            <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] pb-5 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-emerald-400">
                  <Shield className="h-4 w-4" aria-hidden="true" />
                  <span>Hack The Box Profile</span>
                </div>
                <h3 className="mt-1.5 text-xl font-semibold text-slate-50">
                  {HTB_PROFILE.handle}{" "}
                  <span className="font-mono-code text-sm font-normal text-slate-400">
                    · {HTB_PROFILE.rank} (Level {HTB_PROFILE.level})
                  </span>
                </h3>
              </div>

              <a
                href={HTB_PROFILE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 self-start rounded-lg border border-emerald-400/35 bg-emerald-400/12 px-3.5 py-2 text-xs font-medium text-emerald-200 transition-colors hover:bg-emerald-400/20"
              >
                Verify HTB Profile
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-4">
              <div className="rounded-lg border border-white/[0.06] bg-[#080a0c] p-3.5">
                <div className="font-mono-code text-[11px] text-slate-500">
                  HTB RANK
                </div>
                <div className="mt-1 text-base font-semibold text-slate-100">
                  {HTB_PROFILE.rank}
                </div>
                <div className="font-mono-code text-[11px] text-emerald-400">
                  {HTB_PROFILE.grade}
                </div>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-[#080a0c] p-3.5">
                <div className="font-mono-code text-[11px] text-slate-500">
                  TOTAL XP
                </div>
                <div className="mt-1 text-base font-semibold text-slate-100">
                  {HTB_PROFILE.totalXp.toLocaleString()} XP
                </div>
                <div className="font-mono-code text-[11px] text-slate-400">
                  {HTB_PROFILE.lastYearXp.toLocaleString()} XP this year
                </div>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-[#080a0c] p-3.5">
                <div className="font-mono-code text-[11px] text-slate-500">
                  WEEKLY STREAK
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-base font-semibold text-slate-100">
                  <Flame className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  {HTB_PROFILE.weeklyStreak}
                </div>
                <div className="font-mono-code text-[11px] text-slate-400">
                  {HTB_PROFILE.activeWeeks}
                </div>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-[#080a0c] p-3.5">
                <div className="font-mono-code text-[11px] text-slate-500">
                  ACADEMY BADGES
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-base font-semibold text-slate-100">
                  <Award className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  {HTB_PROFILE.badges.length} Earned
                </div>
                <div className="font-mono-code text-[11px] text-slate-400">
                  Verified on HTB
                </div>
              </div>
            </div>

            <div className="mt-4">
              <div className="font-mono-code text-[11px] uppercase tracking-wider text-slate-400">
                Verified Hack The Box Badges
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {HTB_PROFILE.badges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-md border border-white/[0.08] bg-[#13181e] px-2.5 py-1 font-mono-code text-xs text-slate-200"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* PortSwigger Labs & Timeline */}
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-white/[0.08] bg-[#0e1216] p-6 lg:col-span-6">
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-slate-100">
                    PortSwigger Web Security Academy Labs
                  </h3>
                </div>
                <span className="font-mono-code text-xs text-emerald-400">
                  10 Documented
                </span>
              </div>

              <div className="mt-4 space-y-4">
                {PORTSWIGGER_LABS.map((group) => (
                  <div key={group.category}>
                    <div className="flex items-center justify-between font-mono-code text-xs text-slate-200">
                      <span>{group.category}</span>
                      <span className="text-emerald-400">
                        {group.count} labs
                      </span>
                    </div>
                    <ul className="mt-2 space-y-1.5">
                      {group.labs.map((lab) => (
                        <li
                          key={lab}
                          className="flex items-start gap-2 text-xs text-slate-400"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400/80" />
                          <span>{lab}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-5 border-t border-white/[0.06] pt-3">
                <a
                  href="https://github.com/yugs18/cyber-lab/tree/main/labs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono-code text-xs text-emerald-400 hover:underline"
                >
                  Inspect lab reports &amp; Burp evidence in cyber-lab
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#0e1216] p-6 lg:col-span-6">
              <div className="border-b border-white/[0.06] pb-3">
                <h3 className="text-base font-semibold text-slate-100">
                  2026 Practical Learning Timeline
                </h3>
              </div>

              <ol className="mt-5 space-y-5 border-l border-white/10 pl-5">
                {JOURNEY_MILESTONES.map((step) => (
                  <li key={step.title} className="relative">
                    <span
                      className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border border-emerald-400 bg-[#080a0c]"
                      aria-hidden="true"
                    />
                    <div className="font-mono-code text-[11px] text-emerald-400">
                      {step.period}
                    </div>
                    <h4 className="mt-0.5 text-sm font-semibold text-slate-100">
                      {step.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {step.detail}
                    </p>
                    <div className="mt-1.5 font-mono-code text-[10.5px] text-slate-500">
                      Source: {step.repo}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
