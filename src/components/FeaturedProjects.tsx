"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  ShieldAlert,
} from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/portfolio";

export function FeaturedProjects() {
  const shouldReduce = useReducedMotion();

  return (
    <section
      id="projects"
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
            <span>03 //</span>
            <span>Featured Engineering Work</span>
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Selected cybersecurity and systems repositories.
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Focused on depth over volume: these three repositories best
            demonstrate my systems programming, networking, and application
            security work. Every project links directly to its dedicated
            architectural breakdown and source code.
          </p>

          <div className="mt-10 space-y-6">
            {FEATURED_PROJECTS.map((project, index) => (
              <article
                key={project.slug}
                className="group rounded-xl border border-white/[0.08] bg-[#0e1216] p-6 transition-all hover:border-emerald-400/35 sm:p-7"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-white/[0.06] pb-5 lg:flex-row lg:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono-code text-xs text-emerald-400">
                        0{index + 1}
                      </span>
                      <span className="rounded border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono-code text-[11px] text-emerald-300">
                        {project.classification}
                      </span>
                      <span className="font-mono-code text-[11px] text-slate-400">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mt-2.5 flex items-center gap-2 text-xl font-semibold text-slate-50 sm:text-2xl">
                      <FolderGit2
                        className="h-5 w-5 text-emerald-400"
                        aria-hidden="true"
                      />
                      {project.name}
                    </h3>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:text-white"
                    >
                      GitHub Repo
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-400/12 px-3.5 py-2 text-xs font-medium text-emerald-200 transition-colors hover:bg-emerald-400/20"
                    >
                      Inspect Architecture
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="mt-5 grid gap-6 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-7">
                    <div>
                      <div className="font-mono-code text-[11px] uppercase tracking-wider text-slate-400">
                        Problem &amp; Engineering Context
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {project.problemSolved}
                      </p>
                    </div>

                    <div>
                      <div className="font-mono-code text-[11px] uppercase tracking-wider text-slate-400">
                        What I Implemented
                      </div>
                      <ul className="mt-2 space-y-1.5">
                        {project.whatIImplemented.slice(0, 3).map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-4 lg:col-span-5">
                    <div>
                      <div className="font-mono-code text-[11px] uppercase tracking-wider text-slate-400">
                        Technologies
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-white/[0.08] bg-[#13181e] px-2 py-0.5 font-mono-code text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-lg border border-emerald-400/20 bg-emerald-400/[0.05] p-3">
                      <div className="flex items-center gap-1.5 font-mono-code text-[11px] text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Verification Status</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        {project.verificationSummary}
                      </p>
                    </div>

                    <div className="rounded-lg border border-white/[0.07] bg-[#13181e]/60 p-3">
                      <div className="flex items-center gap-1.5 font-mono-code text-[11px] text-amber-300">
                        <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Scope &amp; Honest Limitation</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {project.honestLimitations[0]}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
