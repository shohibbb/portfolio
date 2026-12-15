"use client";

import { Mail, MapPin, Globe, ArrowUpRight, Download } from "lucide-react";
import { PROFILE, type Locale } from "@/data/portfolio";

interface FooterProps {
  locale: Locale;
  onCopyEmail: () => void;
}

export function Footer({ locale, onCopyEmail }: FooterProps) {
  return (
    <footer
      id="contact"
      className="pt-8 pb-12 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          style={{ backgroundImage: "var(--cta-spotlight)" }}
          className="relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors duration-300 sm:p-10"
        >
          {/* Subtle architectural dot-matrix accent on right side of CTA banner */}
          <div
            aria-hidden="true"
            className="bg-editorial-dots pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_60%_80%_at_85%_50%,black_10%,transparent_75%)]"
          />
          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Big Display Statement */}
            <div className="lg:col-span-5">
              <h2 className="font-editorial text-4xl font-bold uppercase leading-[0.9] tracking-tight text-[var(--text-primary)] sm:text-5xl">
                {locale === "en" ? (
                  <>
                    OPEN FOR
                    <br />
                    COLLABORATION
                    <br />
                    &amp; ROLES
                  </>
                ) : (
                  <>
                    TERBUKA UNTUK
                    <br />
                    KOLABORASI
                    <br />
                    &amp; PERAN BARU
                  </>
                )}
              </h2>
            </div>

            {/* Center Pitch + Pill CTA */}
            <div className="space-y-4 lg:col-span-4">
              <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {locale === "en"
                  ? "Available for AI Engineering, Data Science, and ETL pipeline work."
                  : "Tersedia untuk peran AI Engineering, Data Science, dan pipeline ETL."}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="group cursor-pointer inline-flex items-center gap-2 rounded-full bg-[var(--pill-bg)] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--pill-text)] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-strong)]"
                >
                  <span>
                    {locale === "en"
                      ? "START A CONVERSATION"
                      : "MULAI DISKUSI"}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <a
                  href={PROFILE.skillsetPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group cursor-pointer inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-strong)]"
                >
                  <span>
                    {locale === "en" ? "DOWNLOAD CV" : "UNDUH CV"}
                  </span>
                  <Download className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
                </a>
              </div>
            </div>

            {/* Right Contact Details */}
            <div className="space-y-2.5 font-mono text-xs text-[var(--text-secondary)] lg:col-span-3">
              <button
                type="button"
                onClick={onCopyEmail}
                className="cursor-pointer flex items-center gap-2.5 text-left transition-colors hover:text-[var(--text-primary)]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)]" />
                <span className="truncate">{PROFILE.email}</span>
              </button>

              <div className="flex items-center gap-2.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)]" />
                <span>{PROFILE.location}</span>
              </div>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer flex items-center gap-2.5 transition-colors hover:text-[var(--text-primary)]"
              >
                <Globe className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)]" />
                <span>linkedin.com/in/akmshbm</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 font-mono text-[11px] text-[var(--text-secondary)] sm:flex-row sm:items-center">
          <p>© 2026 {PROFILE.name}. All Rights Reserved.</p>

          <div className="flex items-center gap-3">
            <span className="uppercase tracking-wider">
              {locale === "en" ? "LET'S CONNECT" : "TERHUBUNG"}
            </span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--border-strong)]"
            >
              in
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--border-strong)]"
            >
              gh
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
