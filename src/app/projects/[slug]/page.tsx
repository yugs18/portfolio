import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  FileCode2,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/portfolio";
import { ProjectArchitectureDiagram } from "@/components/ProjectArchitectureDiagram";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return FEATURED_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.name} — Yug Sharma (yugs18)`,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1.5 font-mono-code text-xs text-slate-400 transition-colors hover:text-emerald-300"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to Featured Projects
      </Link>

      <header className="mt-6 border-b border-white/[0.08] pb-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono-code text-[11px] text-emerald-300">
            {project.classification}
          </span>
          <span className="font-mono-code text-xs text-slate-400">
            {project.status}
          </span>
        </div>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
          {project.name}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-400/15 px-4 py-2 text-xs font-medium text-emerald-200 transition-colors hover:bg-emerald-400/25"
          >
            View Source on GitHub
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <span className="rounded-lg border border-white/[0.08] bg-[#0e1216] px-3.5 py-2 font-mono-code text-xs text-slate-400">
            {project.liveDemoNote}
          </span>
        </div>
      </header>

      {/* Architecture Diagram */}
      <section className="mt-10">
        <div className="mb-3">
          <h2 className="font-mono-code text-xs uppercase tracking-wider text-emerald-400">
            {project.diagramTitle}
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            {project.diagramSubtitle}
          </p>
        </div>
        <ProjectArchitectureDiagram slug={project.slug} />
      </section>

      {/* Problem & Tech */}
      <section className="mt-10 grid gap-6 md:grid-cols-12">
        <div className="rounded-xl border border-white/[0.08] bg-[#0e1216] p-6 md:col-span-7">
          <h2 className="font-mono-code text-xs uppercase tracking-wider text-emerald-400">
            Problem It Solves
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            {project.problemSolved}
          </p>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#0e1216] p-6 md:col-span-5">
          <h2 className="font-mono-code text-xs uppercase tracking-wider text-emerald-400">
            Technologies Used
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[0.08] bg-[#13181e] px-2.5 py-1 font-mono-code text-xs text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features & What I Implemented */}
      <section className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-white/[0.08] bg-[#0e1216] p-6">
          <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-emerald-400">
            <Cpu className="h-4 w-4" aria-hidden="true" />
            <span>Important Technical Features</span>
          </div>
          <ul className="mt-4 space-y-2.5">
            {project.technicalFeatures.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#0e1216] p-6">
          <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-emerald-400">
            <Wrench className="h-4 w-4" aria-hidden="true" />
            <span>What I Implemented</span>
          </div>
          <ul className="mt-4 space-y-2.5">
            {project.whatIImplemented.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Modules */}
      <section className="mt-8">
        <h2 className="font-mono-code text-xs uppercase tracking-wider text-emerald-400">
          Inspected Modules &amp; Repository Structure
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {project.modules.map((mod) => (
            <div
              key={mod.name}
              className="rounded-xl border border-white/[0.08] bg-[#0e1216] p-5"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
                <FileCode2
                  className="h-4 w-4 text-emerald-400"
                  aria-hidden="true"
                />
                <span>{mod.name}</span>
              </div>
              <div className="mt-1 font-mono-code text-[11px] text-slate-500">
                {mod.path}
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                {mod.summary}
              </p>
              <div className="mt-3 border-t border-white/[0.06] pt-2.5 font-mono-code text-[11px] text-emerald-400">
                {mod.verification}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Challenges & Learnings */}
      <section className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-white/[0.08] bg-[#0e1216] p-6">
          <h2 className="font-mono-code text-xs uppercase tracking-wider text-emerald-400">
            Technical Challenges
          </h2>
          <ul className="mt-4 space-y-2.5">
            {project.technicalChallenges.map((c) => (
              <li
                key={c}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#0e1216] p-6">
          <h2 className="font-mono-code text-xs uppercase tracking-wider text-emerald-400">
            What I Learned
          </h2>
          <ul className="mt-4 space-y-2.5">
            {project.whatILearned.map((l) => (
              <li
                key={l}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Verification & Honest Limitations */}
      <section className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-400/25 bg-emerald-400/[0.05] p-6">
          <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-emerald-300">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Verified Test / Build Evidence</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-200">
            {project.verificationSummary}
          </p>
        </div>

        <div className="rounded-xl border border-amber-400/25 bg-amber-400/[0.04] p-6">
          <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-amber-300">
            <ShieldAlert className="h-4 w-4" aria-hidden="true" />
            <span>Honest Limitations &amp; Scope</span>
          </div>
          <ul className="mt-3 space-y-2">
            {project.honestLimitations.map((lim) => (
              <li
                key={lim}
                className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
              >
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-300" />
                <span>{lim}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
