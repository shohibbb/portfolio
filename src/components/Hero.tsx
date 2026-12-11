"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  Download,
  Sparkles,
  Layers,
  Award,
  Briefcase,
} from "lucide-react";
import { PROFILE, type Locale } from "@/data/portfolio";

interface HeroProps {
  locale: Locale;
  onCopyEmail: () => void;
}

const METRICS = [
  {
    icon: Sparkles,
    value: "3+",
    label: { en: "YEARS IN AI & DATA", id: "TAHUN DI AI & DATA" },
  },
  {
    icon: Briefcase,
    value: "6",
    label: { en: "INDUSTRY & PROGRAM ROLES", id: "PERAN & PROGRAM" },
  },
  {
    icon: Layers,
    value: "6",
    label: { en: "AI & ML PROJECTS", id: "PROYEK AI & ML" },
  },
  {
    icon: Award,
    value: "8",
    label: { en: "VERIFIED CREDENTIALS", id: "KREDENSIAL TERVERIFIKASI" },
  },
];

export function Hero({ locale, onCopyEmail }: HeroProps) {
  return (
    <section
      id="about"
      className="relative overflow-hidden pt-10 pb-12 transition-colors duration-300 sm:pt-14 sm:pb-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Hero */}
        <div className="relative grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          {/* Left: Giant Condensed Headline + Intro + CTAs */}
          <div className="relative z-10 pb-2 lg:col-span-7">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              {PROFILE.name} · {PROFILE.location}
            </p>

            <h1 className="mt-4 font-editorial text-[3.4rem] font-bold uppercase leading-[0.9] tracking-tight text-[var(--text-primary)] sm:text-[5rem] lg:text-[6rem]">
              AI ENGINEER
              <br />
              <span className="text-[var(--text-secondary)]">&amp; ETL</span>{" "}
              SPECIALIST
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {locale === "en"
                ? "Experienced across two distinct tracks: building ML/NLP systems as an AI Engineer and managing reliable data pipelines as an ETL Specialist."
                : "Berpengalaman di dua jalur terpisah: membangun sistem ML/NLP sebagai AI Engineer serta mengelola pipeline data andal sebagai ETL Specialist."}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[var(--pill-bg)] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--pill-text)] transition-colors duration-300 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-strong)]"
              >
                <span>
                  {locale === "en" ? "VIEW MY WORK" : "LIHAT KARYA"}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={PROFILE.skillsetPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-strong)]"
              >
                <span>
                  {locale === "en" ? "DOWNLOAD RESUME" : "UNDUH RESUME"}
                </span>
                <Download className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Portrait with Orbital Arc + Availability Callout */}
          <div className="relative flex items-end justify-center lg:col-span-5 lg:justify-end">
            {/* Orbital Arc adapted to Dark & Light Mode */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 top-2 h-72 w-72 rounded-full border border-[var(--line-arc)] transition-colors duration-300 sm:h-80 sm:w-80"
            />
            <Sparkles
              aria-hidden="true"
              className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 text-[var(--text-secondary)]"
            />

            <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors duration-300">
                <Image
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 380px, 380px"
                  className="object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--bg-canvas)] via-[var(--bg-canvas)]/35 to-transparent" />
              </div>

              {/* Bottom-right Availability Status */}
              <button
                type="button"
                onClick={onCopyEmail}
                className="cursor-pointer group mt-3 flex w-full items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-left transition-colors duration-300 hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-strong)]"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                    {locale === "en" ? "AVAILABLE FOR" : "TERSEDIA UNTUK"}
                  </p>
                  <p className="font-editorial text-lg font-bold uppercase tracking-wide text-[var(--text-primary)]">
                    AI &amp; DATA ROLES
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]" />
              </button>
            </div>
          </div>
        </div>

        {/* 4-Column Metrics Bar */}
        <div className="mt-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors duration-300">
          <div className="grid grid-cols-2 divide-y divide-[var(--border-subtle)] lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {METRICS.map((metric) => {
              const Icon = metric.icon;
              return (
                <div
                  key={metric.label.en}
                  className="flex flex-col items-center justify-center px-4 py-6 text-center"
                >
                  <Icon className="h-4 w-4 text-[var(--text-secondary)]" />
                  <p className="mt-2 font-editorial text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                    {metric.label[locale]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
