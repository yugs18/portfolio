"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ABOUT_CONTENT, PROFILE } from "@/data/portfolio";

export function About() {
  const shouldReduce = useReducedMotion();

  return (
    <section
      id="about"
      className="border-b border-white/[0.07] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-emerald-400">
            <span>01 //</span>
            <span>About Me</span>
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Learning from first principles, verified in code.
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
            {ABOUT_CONTENT.summary}
          </p>

          <blockquote className="mt-6 border-l-2 border-emerald-400/60 bg-[#0e1216] px-4 py-3 font-mono-code text-xs text-emerald-200/90 sm:text-sm">
            “{PROFILE.philosophy}”
          </blockquote>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {ABOUT_CONTENT.pillars.map((pillar) => (
              <div
                key={pillar.label}
                className="rounded-xl border border-white/[0.08] bg-[#0e1216] p-5 transition-colors hover:border-emerald-400/30"
              >
                <div className="font-mono-code text-xs uppercase tracking-wider text-emerald-400">
                  {pillar.label}
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
