"use client";

import { Briefcase, GraduationCap, ExternalLink } from "lucide-react";
import { EXPERIENCES, EDUCATION, PROFILE, type Locale } from "@/data/portfolio";

interface ExperienceSectionProps {
  locale: Locale;
}

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="border-b border-zinc-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            {locale === "en" ? "Experience & Education" : "Pengalaman & Pendidikan"}
          </h2>
          <p className="mt-2 text-sm text-zinc-600 sm:text-base">
            {locale === "en"
              ? "Hands-on engineering, mentoring, and structured machine learning programs."
              : "Pengalaman rekayasa sistem AI, mentoring, dan program machine learning terstruktur."}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Work & Programs Timeline */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
              <Briefcase className="h-4 w-4 text-blue-600" />
              <span>
                {locale === "en" ? "Work & Programs" : "Pekerjaan & Program"}
              </span>
            </div>

            <div className="space-y-4">
              {EXPERIENCES.map((exp) => (
                <article
                  key={exp.id}
                  className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-5 transition-colors duration-150 hover:border-zinc-300"
                >
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="text-base font-semibold text-zinc-950">
                        {exp.role[locale]}
                      </h3>
                      <p className="text-sm font-medium text-blue-600">
                        {exp.organization}
                      </p>
                    </div>
                    <div className="font-mono text-xs text-zinc-500 sm:text-right shrink-0">
                      <p>{exp.period[locale]}</p>
                      <p className="mt-0.5">{exp.location}</p>
                    </div>
                  </div>

                  {exp.metrics && exp.metrics.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {exp.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-xs font-medium text-blue-700"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  )}

                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-zinc-600">
                    {exp.highlights[locale].map((item, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 rounded-full bg-zinc-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.link && (
                    <div className="mt-3 pt-2 border-t border-zinc-200/70">
                      <a
                        href={exp.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-pointer inline-flex items-center gap-1.5 font-mono text-xs font-medium text-blue-600 transition-colors duration-150 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                      >
                        <span>{exp.link.label[locale]}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>

          {/* Education & Languages */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
              <GraduationCap className="h-4 w-4 text-blue-600" />
              <span>{locale === "en" ? "Education" : "Pendidikan"}</span>
            </div>

            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <article
                  key={edu.id}
                  className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-5"
                >
                  <p className="font-mono text-xs text-zinc-500">{edu.period}</p>
                  <h3 className="mt-1 text-base font-semibold text-zinc-950">
                    {edu.institution}
                  </h3>
                  <p className="text-sm font-medium text-zinc-700">
                    {edu.degree[locale]}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-zinc-600">
                    {edu.highlights[locale].map((item, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 rounded-full bg-zinc-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}

              <div className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-5">
                <h3 className="text-sm font-semibold text-zinc-950">
                  {locale === "en" ? "Languages" : "Bahasa"}
                </h3>
                <div className="mt-3 space-y-2">
                  {PROFILE.languages.map((lang) => (
                    <div
                      key={lang.name.en}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="font-medium text-zinc-800">
                        {lang.name[locale]}
                      </span>
                      <span className="font-mono text-xs text-zinc-500">
                        {lang.level[locale]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
