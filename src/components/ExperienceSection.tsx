"use client";

import { ExternalLink } from "lucide-react";
import { EXPERIENCES, type ExperienceItem, type Locale } from "@/data/portfolio";

interface ExperienceSectionProps {
  locale: Locale;
}

function getTrackLabel(exp: ExperienceItem, locale: Locale): string {
  if (exp.id === "dot-etl") return "ETL TRACK";
  if (exp.id === "dot-ai-intern") return "AI TRACK";
  if (exp.id.startsWith("dicoding")) {
    return locale === "en" ? "MENTORING & REVIEW" : "MENTORING & REVIEW";
  }
  if (exp.type === "program") return "PROGRAM";
  if (exp.type === "leadership") {
    return locale === "en" ? "LEADERSHIP" : "KEPEMIMPINAN";
  }
  return "WORK";
}

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="py-14 transition-colors duration-300 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
              03 /{" "}
              {locale === "en"
                ? "SEPARATE ROLES · ETL · AI ENGINEERING · MENTORING"
                : "PERAN TERPISAH · ETL · AI ENGINEERING · MENTORING"}
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold uppercase tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {locale === "en"
                ? "EXPERIENCE & PROGRAMS"
                : "PENGALAMAN & PROGRAM"}
            </h2>
          </div>
        </div>

        <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="group grid grid-cols-1 gap-4 py-6 transition-colors duration-200 hover:bg-[var(--bg-surface)]/50 sm:px-3 lg:grid-cols-12 lg:gap-8"
            >
              {/* Left Column: Period, Organization & Location */}
              <div className="lg:col-span-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                    {getTrackLabel(exp, locale)}
                  </span>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                    {exp.period[locale]}
                  </p>
                </div>
                <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
                  {exp.organization}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                  {exp.location}
                </p>
              </div>

              {/* Right Column: Role, Metrics, Highlights & Link */}
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
                    {exp.role[locale]}
                  </h3>

                  {exp.link && (
                    <a
                      href={exp.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link cursor-pointer inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--accent-primary)] transition-opacity hover:opacity-80"
                    >
                      <span>{exp.link.label[locale]}</span>
                      <ExternalLink className="h-3 w-3 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </a>
                  )}
                </div>

                {exp.metrics && exp.metrics.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {exp.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--text-primary)]"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                )}

                <ul className="mt-3.5 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {exp.highlights[locale].map((item, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--text-secondary)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
