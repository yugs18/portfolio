"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, Shield, Terminal } from "lucide-react";
import { CONTACT_LINKS } from "@/data/portfolio";

export function Contact() {
  const shouldReduce = useReducedMotion();
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback not needed beyond mailto link
    }
  }

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-emerald-400">
            <span>07 //</span>
            <span>Contact</span>
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Direct channels.
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Open to entry-level security engineering, systems programming
            internships, technical feedback, and collaborative learning.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {/* Gmail */}
            <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0e1216] p-5 transition-colors hover:border-emerald-400/35">
              <div>
                <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-emerald-400">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Gmail</span>
                </div>
                <p className="mt-2.5 break-all font-mono-code text-sm text-slate-100">
                  {CONTACT_LINKS.email}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <a
                  href={`mailto:${CONTACT_LINKS.email}`}
                  className="inline-flex items-center gap-1 rounded-md border border-emerald-400/35 bg-emerald-400/12 px-3 py-1.5 text-xs font-medium text-emerald-200 hover:bg-emerald-400/20"
                >
                  Send Email
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* GitHub */}
            <a
              href={CONTACT_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0e1216] p-5 transition-colors hover:border-emerald-400/35"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-emerald-400">
                    <Terminal className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-500 transition-colors group-hover:text-emerald-300"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2.5 font-mono-code text-sm text-slate-100">
                  github.com/yugs18
                </p>
              </div>
              <p className="mt-4 text-xs text-slate-400">
                Inspect source code, tests, notes, and commit history.
              </p>
            </a>

            {/* Hack The Box */}
            <a
              href={CONTACT_LINKS.hackTheBox}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0e1216] p-5 transition-colors hover:border-emerald-400/35"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-emerald-400">
                    <Shield className="h-4 w-4" aria-hidden="true" />
                    <span>Hack The Box</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-500 transition-colors group-hover:text-emerald-300"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2.5 font-mono-code text-sm text-slate-100">
                  @ShadowKiller000 · Apprentice
                </p>
              </div>
              <p className="mt-4 text-xs text-slate-400">
                View verified XP, streak, and Hack The Box badges.
              </p>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
