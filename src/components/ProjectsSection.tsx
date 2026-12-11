"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { PROJECTS, type Locale, type ProjectItem } from "@/data/portfolio";

interface ProjectsSectionProps {
  locale: Locale;
  onSelectProject: (project: ProjectItem) => void;
}

type FilterKey = "all" | ProjectItem["category"];

const FILTERS: { key: FilterKey; label: { en: string; id: string } }[] = [
  { key: "all", label: { en: "ALL", id: "SEMUA" } },
  { key: "nlp-security", label: { en: "NLP & SECURITY", id: "NLP & KEAMANAN" } },
  { key: "machine-learning", label: { en: "ML & DATA", id: "ML & DATA" } },
  { key: "web-mobile", label: { en: "WEB & APP", id: "WEB & APP" } },
];

export function ProjectsSection({
  locale,
  onSelectProject,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="py-10 transition-colors duration-300 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]">
              {locale === "en" ? "FEATURED WORK" : "KARYA PILIHAN"}
            </h2>
            <span className="font-mono text-[11px] text-[var(--text-secondary)]">
              ({filteredProjects.length})
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              className="flex flex-wrap gap-1.5"
              role="tablist"
              aria-label="Project categories"
            >
              {FILTERS.map((filter) => {
                const isSelected = activeFilter === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(filter.key)}
                    className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[10px] font-medium tracking-wider transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-strong)] ${
                      isSelected
                        ? "bg-[var(--pill-bg)] text-[var(--pill-text)]"
                        : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {filter.label[locale]}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className="cursor-pointer ml-2 hidden items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] md:inline-flex"
            >
              <span>{locale === "en" ? "EXPLORE ALL" : "LIHAT SEMUA"}</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group cursor-pointer relative flex min-h-[250px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-left transition-colors duration-300 hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-strong)]"
            >
              <div className="grid grid-cols-12 items-start gap-3">
                {/* Left: Title & Category / Tech Stack */}
                <div className="col-span-8 min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                    {project.categoryLabel[locale]}
                  </p>
                  <h3 className="mt-2 text-lg font-bold leading-snug text-[var(--text-primary)] line-clamp-2">
                    {project.title[locale]}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.techniques.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Visual Preview Thumbnail */}
                <div className="col-span-4">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title[locale]}
                        fill
                        sizes="(max-width: 768px) 30vw, 140px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-2 text-center font-mono text-[9px] uppercase tracking-wider text-[var(--text-secondary)]">
                        {project.techniques[0] ?? "ML"}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom: Summary & Circular Diagonal Arrow */}
              <div className="mt-5 flex items-end justify-between gap-3 pt-2">
                <p className="line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {project.objective[locale]}
                </p>

                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors duration-200 group-hover:bg-[var(--pill-bg)] group-hover:text-[var(--pill-text)]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
