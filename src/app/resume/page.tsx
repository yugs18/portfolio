"use client";

import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";
import {
  FEATURED_PROJECTS,
  HTB_PROFILE,
  PORTSWIGGER_LABS,
  PROFILE,
  SKILL_CATEGORIES,
} from "@/data/portfolio";

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono-code text-xs text-slate-400 hover:text-emerald-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Portfolio
        </Link>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#0e1216] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-emerald-400/35 hover:text-emerald-300"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            Print / Save PDF
          </button>
          <a
            href="/Yug_Sharma_Resume.pdf"
            download="Yug_Sharma_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-400/15 px-3.5 py-2 text-xs font-medium text-emerald-200 hover:bg-emerald-400/25"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download PDF
          </a>
        </div>
      </div>

      <article className="rounded-xl border border-white/10 bg-[#0e1216] p-8 print:border-0 print:bg-white print:p-0 print:text-slate-900">
        <header className="border-b border-white/10 pb-5 print:border-slate-300">
          <h1 className="text-2xl font-bold text-slate-50 print:text-slate-900">
            {PROFILE.name}
          </h1>
          <p className="mt-1 text-sm font-medium text-emerald-400 print:text-emerald-700">
            Cybersecurity | Systems Programming | Linux | Networking
          </p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono-code text-xs text-slate-400 print:text-slate-600">
            <span>{PROFILE.location}</span>
            <span>{PROFILE.email}</span>
            <span>github.com/{PROFILE.handle}</span>
            <span>Hack The Box: {HTB_PROFILE.handle}</span>
          </div>
        </header>

        <section className="mt-5">
          <h2 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-emerald-400 print:text-slate-800">
            Summary
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-300 print:text-slate-700">
            Early-career systems and cybersecurity learner focused on building
            strong fundamentals in C, Python, Linux, TCP/IP networking, and web
            application security. Demonstrated experience writing security-conscious
            CLI tooling with automated test suites, low-level socket and
            LD_PRELOAD programs in C, and documented offensive/defensive web lab
            reports.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-emerald-400 print:text-slate-800">
            Selected Technical Projects
          </h2>
          <div className="mt-3 space-y-4">
            {FEATURED_PROJECTS.map((proj) => (
              <div key={proj.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-100 print:text-slate-900">
                    {proj.name}
                  </h3>
                  <span className="font-mono-code text-[11px] text-slate-400 print:text-slate-600">
                    {proj.repoUrl.replace("https://", "")}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-300 print:text-slate-700">
                  {proj.tagline}
                </p>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-slate-400 print:text-slate-700">
                  {proj.whatIImplemented.slice(0, 2).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                  <li>{proj.verificationSummary}</li>
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-emerald-400 print:text-slate-800">
            Practical Security Labs &amp; Platforms
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-300 print:text-slate-700">
            <li>
              <strong>Hack The Box ({HTB_PROFILE.handle}):</strong>{" "}
              {HTB_PROFILE.rank} Rank (Level {HTB_PROFILE.level}),{" "}
              {HTB_PROFILE.totalXp.toLocaleString()} Total XP,{" "}
              {HTB_PROFILE.weeklyStreak} streak, {HTB_PROFILE.badges.length}{" "}
              Academy badges earned.
            </li>
            <li>
              <strong>PortSwigger Web Security Academy (10 documented labs):</strong>{" "}
              {PORTSWIGGER_LABS.map((g) => `${g.count} ${g.category}`).join(", ")}{" "}
              using Burp Suite Proxy, Repeater, and Intruder.
            </li>
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-emerald-400 print:text-slate-800">
            Verified Technical Skills
          </h2>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.id} className="text-xs text-slate-300 print:text-slate-700">
                <span className="font-semibold text-slate-100 print:text-slate-900">
                  {cat.title}:{" "}
                </span>
                {cat.items.map((i) => `${i.name} (${i.level})`).join(", ")}
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
