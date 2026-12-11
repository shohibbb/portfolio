"use client";

import { useState } from "react";
import Image from "next/image";
import { FolderGit2, ExternalLink, Maximize2 } from "lucide-react";
import { PROJECTS, type Locale, type ProjectItem } from "@/data/portfolio";

interface ProjectsSectionProps {
  locale: Locale;
  onSelectProject: (project: ProjectItem) => void;
}

type FilterKey = "all" | ProjectItem["category"];

const FILTERS: { key: FilterKey; label: { en: string; id: string } }[] = [
  { key: "all", label: { en: "All Projects", id: "Semua Proyek" } },
  { key: "nlp-security", label: { en: "NLP & AI Security", id: "NLP & Keamanan AI" } },
  { key: "machine-learning", label: { en: "Machine Learning", id: "Machine Learning" } },
  { key: "web-mobile", label: { en: "Web & Mobile", id: "Web & Mobile" } },
];

export function ProjectsSection({ locale, onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="border-b border-zinc-200 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
              <FolderGit2 className="h-4 w-4 text-blue-600" />
              <span>{locale === "en" ? "Selected Work" : "Proyek Pilihan"}</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
              {locale === "en" ? "Projects & Research" : "Proyek & Riset"}
            </h2>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isSelected
                      ? "bg-zinc-900 text-white"
                      : "border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100"
                  }`}
                >
                  {filter.label[locale]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-sm"
            >
              <div>
                {project.image && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="cursor-pointer mb-4 block w-full overflow-hidden rounded-lg border border-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <div className="relative aspect-video w-full">
                      <Image
                        src={project.image}
                        alt={project.title[locale]}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  </button>
                )}

                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-blue-600">
                    {project.categoryLabel[locale]}
                  </span>
                  {project.metrics && project.metrics[0] && (
                    <span className="rounded bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-medium text-blue-700">
                      {project.metrics[0]}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-lg font-semibold text-zinc-950 leading-snug">
                  {project.title[locale]}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {project.objective[locale]}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techniques.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-zinc-100 pt-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 transition-colors duration-150 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>
                    {locale === "en" ? "View Details" : "Lihat Detail"}
                  </span>
                </button>

                <div className="flex items-center gap-3">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-pointer inline-flex items-center gap-1 font-mono text-xs font-medium text-blue-600 transition-colors duration-150 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                    >
                      <span>{link.label[locale]}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
