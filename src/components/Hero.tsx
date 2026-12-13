"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Mail,
  Shield,
  Terminal,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { HTB_PROFILE, PROFILE } from "@/data/portfolio";

export function Hero() {
  const shouldReduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.07] bg-radial-emerald"
    >
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.07] px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="font-mono-code text-[11px] uppercase tracking-wider text-emerald-300">
                Cybersecurity · Systems · Linux · Networking
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-slate-50 sm:text-5xl sm:leading-[1.12]">
              {PROFILE.name}
            </h1>

            <p className="mt-3 text-lg font-medium text-emerald-300/90 sm:text-xl">
              {PROFILE.headline}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              {PROFILE.subheadline}
            </p>

            <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-emerald-400/80" aria-hidden="true" />
              <span>{PROFILE.location}</span>
              <span className="text-slate-600">·</span>
              <span className="font-mono-code text-slate-300">
                github.com/{PROFILE.handle}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-2" aria-label="Technical interests">
              {PROFILE.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-md border border-white/[0.08] bg-[#0e1216] px-2.5 py-1 font-mono-code text-xs text-slate-300"
                >
                  {interest}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/40 bg-emerald-400/15 px-4 py-2.5 text-sm font-medium text-emerald-200 transition-all hover:border-emerald-400/70 hover:bg-emerald-400/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
              >
                GitHub Profile
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="/Yug_Sharma_Resume.pdf"
                download="Yug_Sharma_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#0e1216] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-emerald-400/35 hover:text-emerald-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>

              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-transparent px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="rounded-xl border border-white/[0.09] bg-[#0e1216]/95 shadow-2xl shadow-black/60">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
                <div className="flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span className="font-mono-code text-xs text-slate-300">
                    operator@ubuntu-vm:~/telemetry
                  </span>
                </div>
                <span className="font-mono-code text-[11px] text-emerald-400/90">
                  VERIFIED
                </span>
              </div>

              <div className="space-y-4 p-5 font-mono-code text-xs">
                <div>
                  <p className="text-slate-500">$ cat ./focus.txt</p>
                  <p className="mt-1 text-slate-200 leading-relaxed">
                    Building low-level programs in C, security-conscious Python
                    CLI tooling, and offensive/defensive web lab workflows.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 border-y border-white/[0.06] py-3.5">
                  <div>
                    <div className="text-[11px] text-slate-500">PRIMARY WORK</div>
                    <div className="mt-0.5 text-slate-200">
                      webcheck-report
                    </div>
                    <div className="text-[11px] text-emerald-400">
                      61/61 tests passing
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500">SECURITY LABS</div>
                    <div className="mt-0.5 text-slate-200">cyber-lab</div>
                    <div className="text-[11px] text-emerald-400">
                      10 PortSwigger · 29 tests
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500">SYSTEMS (C)</div>
                    <div className="mt-0.5 text-slate-200">
                      toralize · arcfour
                    </div>
                    <div className="text-[11px] text-slate-400">
                      LD_PRELOAD · RC4
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500">HACK THE BOX</div>
                    <div className="mt-0.5 text-slate-200">
                      {HTB_PROFILE.rank} · Lvl {HTB_PROFILE.level}
                    </div>
                    <div className="text-[11px] text-emerald-400">
                      {HTB_PROFILE.totalXp.toLocaleString()} XP · 6 badges
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5 text-[11px] text-slate-400">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>Honest engineering scope — no inflated claims</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>Live GitHub repository explorer synchronized below</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
