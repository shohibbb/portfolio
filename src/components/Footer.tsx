"use client";

import { Mail, Copy, ExternalLink } from "lucide-react";
import { PROFILE, type Locale } from "@/data/portfolio";

interface FooterProps {
  locale: Locale;
  onCopyEmail: () => void;
}

export function Footer({ locale, onCopyEmail }: FooterProps) {
  return (
    <footer id="contact" className="bg-[#FAFAFA] py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-zinc-200 pb-10 md:flex-row md:items-center">
          <div className="max-w-lg">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-950">
              {locale === "en" ? "Get in Touch" : "Mari Terhubung"}
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              {locale === "en"
                ? "Open to discussions on AI Engineering, Data Science, ETL automation, and collaborative projects."
                : "Terbuka untuk diskusi seputar AI Engineering, Data Science, otomasi ETL, dan kolaborasi proyek."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onCopyEmail}
              className="cursor-pointer inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <Mail className="h-4 w-4 text-blue-400" />
              <span>{PROFILE.email}</span>
              <Copy className="h-3.5 w-3.5 text-zinc-400" />
            </button>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors duration-150 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5 text-zinc-500" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors duration-150 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5 text-zinc-500" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 font-mono text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© 2026 {PROFILE.name}</p>
          <p>
            {locale === "en"
              ? "Built with Next.js & Tailwind CSS"
              : "Dibangun dengan Next.js & Tailwind CSS"}
          </p>
        </div>
      </div>
    </footer>
  );
}
