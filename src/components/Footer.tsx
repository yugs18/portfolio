import Link from "next/link";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="no-print border-t border-white/[0.07] bg-[#07090b] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6">
        <div className="font-mono-code">
          {PROFILE.name} (@{PROFILE.handle}) · {PROFILE.location}
        </div>
        <div className="flex flex-wrap items-center gap-4 font-mono-code">
          <Link href="/resume" className="hover:text-emerald-300">
            Resume
          </Link>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-300"
          >
            GitHub
          </a>
          <a
            href={PROFILE.htbProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-300"
          >
            Hack The Box
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-emerald-300"
          >
            {PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
