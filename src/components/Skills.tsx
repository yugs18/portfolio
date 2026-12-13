"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import type { SkillProficiency } from "@/types/portfolio";

const LEVEL_STYLES: Record<SkillProficiency, string> = {
  Proficient:
    "border-emerald-400/35 bg-emerald-400/12 text-emerald-300",
  "Working Knowledge":
    "border-sky-400/30 bg-sky-400/10 text-sky-300",
  "Currently Learning":
    "border-amber-400/30 bg-amber-400/10 text-amber-300",
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const shouldReduce = useReducedMotion();

  const visibleCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="border-b border-white/[0.07] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-emerald-400">
                <span>02 //</span>
                <span>Technical Skills</span>
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
                Verified capabilities backed by repository evidence.
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">
                Every technology listed below maps directly to inspected source
                code, documentation, or lab artifacts—rated honestly without
                arbitrary percentages.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-code">
              <span className="rounded border border-emerald-400/35 bg-emerald-400/12 px-2 py-0.5 text-emerald-300">
                Proficient
              </span>
              <span className="rounded border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 text-sky-300">
                Working Knowledge
              </span>
              <span className="rounded border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-amber-300">
                Currently Learning
              </span>
            </div>
          </div>

          <div
            className="mt-6 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter skills by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === "all"
                  ? "border-emerald-400/45 bg-emerald-400/15 text-emerald-200"
                  : "border-white/[0.08] bg-[#0e1216] text-slate-400 hover:text-slate-200"
              }`}
            >
              All Categories ({SKILL_CATEGORIES.length})
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedCategory === cat.id
                    ? "border-emerald-400/45 bg-emerald-400/15 text-emerald-200"
                    : "border-white/[0.08] bg-[#0e1216] text-slate-400 hover:text-slate-200"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {visibleCategories.map((category) => (
              <div
                key={category.id}
                className="rounded-xl border border-white/[0.08] bg-[#0e1216] p-5"
              >
                <div className="border-b border-white/[0.06] pb-3">
                  <h3 className="text-base font-semibold text-slate-100">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {category.description}
                  </p>
                </div>

                <ul className="mt-4 space-y-3.5">
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="rounded-lg border border-white/[0.05] bg-[#13181e]/70 p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-medium text-slate-100">
                          {skill.name}
                        </span>
                        <span
                          className={`rounded border px-2 py-0.5 font-mono-code text-[11px] ${LEVEL_STYLES[skill.level]}`}
                        >
                          {skill.level}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                        {skill.evidence}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
