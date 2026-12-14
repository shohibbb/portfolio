"use client";

import { ExternalLink } from "lucide-react";
import { EXPERIENCES, type Locale } from "@/data/portfolio";

interface ExperienceSectionProps {
  locale: Locale;
}

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="py-10 transition-colors duration-300 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]">
            {locale === "en"
              ? "EXPERIENCE & PROGRAMS"
              : "PENGALAMAN & PROGRAM"}
          </h2>
          <p className="font-mono text-[11px] text-[var(--text-secondary)]">
            {locale === "en"
              ? "SEPARATE ROLES · ETL · AI ENGINEERING · MENTORING"
              : "PERAN TERPISAH · ETL · AI ENGINEERING · MENTORING"}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-[var(--card-shadow-hover)] sm:p-6"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      {exp.role[locale]}
                    </h3>
                    <p className="font-mono text-xs text-[var(--text-secondary)]">
                      {exp.organization}
                    </p>
                  </div>
                  <div className="font-mono text-[11px] text-[var(--text-secondary)] sm:text-right">
                    <p>{exp.period[locale]}</p>
                    <p>{exp.location}</p>
                  </div>
                </div>

                {exp.metrics && exp.metrics.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {exp.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--text-primary)]"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                )}

                <ul className="mt-3.5 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {exp.highlights[locale].map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--text-secondary)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {exp.link && (
                <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                  <a
                    href={exp.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link cursor-pointer inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--text-primary)] transition-opacity hover:opacity-80"
                  >
                    <span>{exp.link.label[locale]}</span>
                    <ExternalLink className="h-3 w-3 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
