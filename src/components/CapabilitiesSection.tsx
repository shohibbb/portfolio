"use client";

import {
  Workflow,
  ShieldAlert,
  BrainCircuit,
  Eye,
  Database,
  Code2,
  GraduationCap,
  BookOpen,
  ArrowUpRight,
  Search,
  Compass,
  Wrench,
  CheckCircle2,
  Send,
} from "lucide-react";
import { EDUCATION, PROFILE, type Locale } from "@/data/portfolio";
import { ToolLogo, type ToolId } from "./ToolLogo";

interface CapabilitiesSectionProps {
  locale: Locale;
}

const CAPABILITIES = [
  {
    icon: Database,
    title: { en: "ETL & DATA PIPELINES", id: "ETL & PIPELINE DATA" },
    desc: {
      en: "Extracting, transforming, and loading structured datasets reliably as an ETL Specialist.",
      id: "Ekstraksi, transformasi, dan pemuatan dataset terstruktur secara andal sebagai ETL Specialist.",
    },
  },
  {
    icon: Workflow,
    title: { en: "AI WORKFLOW AUTOMATION", id: "OTOMASI ALUR KERJA AI" },
    desc: {
      en: "End-to-end n8n operational pipelines, GitLab ticketing automation, and Apps Script tools built during AI Engineering.",
      id: "Pipeline n8n end-to-end, otomasi tiket GitLab, dan perangkat Apps Script pada peran AI Engineer.",
    },
  },
  {
    icon: ShieldAlert,
    title: { en: "NLP & AI SECURITY", id: "NLP & KEAMANAN AI" },
    desc: {
      en: "Generative adversarial attacks on medical text, vulnerability analysis, and model robustness.",
      id: "Serangan adversarial generatif pada teks medis, analisis kerentanan, dan ketahanan model.",
    },
  },
  {
    icon: BrainCircuit,
    title: { en: "MACHINE LEARNING", id: "MACHINE LEARNING" },
    desc: {
      en: "Predictive modeling, XGBoost classification, PCA clustering, and hybrid recommender systems.",
      id: "Pemodelan prediktif, klasifikasi XGBoost, clustering PCA, dan sistem rekomendasi hibrida.",
    },
  },
  {
    icon: Eye,
    title: { en: "COMPUTER VISION", id: "COMPUTER VISION" },
    desc: {
      en: "CNN image classification pipelines with interactive web and Streamlit deployment.",
      id: "Pipeline klasifikasi citra CNN dengan deployment interaktif berbasis web dan Streamlit.",
    },
  },
  {
    icon: Code2,
    title: { en: "CODE REVIEW & MENTORING", id: "REVIEW KODE & MENTORING" },
    desc: {
      en: "Evaluating Python ML submissions and advising capstone teams at Dicoding Indonesia.",
      id: "Evaluasi proyek ML Python dan pembimbingan tim capstone di Dicoding Indonesia.",
    },
  },
];

const TOOLS: { id: ToolId; name: string }[] = [
  { id: "python", name: "Python" },
  { id: "pytorch", name: "PyTorch" },
  { id: "tensorflow", name: "TensorFlow" },
  { id: "n8n", name: "n8n Flow" },
  { id: "sql", name: "SQL / ETL" },
  { id: "scikitlearn", name: "Scikit-Learn" },
  { id: "streamlit", name: "Streamlit" },
  { id: "looker", name: "Looker" },
  { id: "nextjs", name: "Next.js" },
];

const PROCESS_STEPS = [
  {
    step: "01",
    icon: Search,
    title: { en: "DISCOVER", id: "EKSPLORASI" },
    desc: {
      en: "Clarify scope, system constraints, and stakeholder requirements.",
      id: "Memahami cakupan, batasan sistem, dan kebutuhan pemangku kepentingan.",
    },
  },
  {
    step: "02",
    icon: Compass,
    title: { en: "ARCHITECT", id: "ARSITEKTUR" },
    desc: {
      en: "Design modular schemas, workflows, or modeling strategies.",
      id: "Merancang skema data, alur kerja, atau strategi pemodelan modular.",
    },
  },
  {
    step: "03",
    icon: Wrench,
    title: { en: "BUILD", id: "IMPLEMENTASI" },
    desc: {
      en: "Implement clean pipelines, automation scripts, or ML models.",
      id: "Mengimplementasikan pipeline, skrip otomasi, atau model ML yang rapi.",
    },
  },
  {
    step: "04",
    icon: CheckCircle2,
    title: { en: "VALIDATE", id: "VALIDASI" },
    desc: {
      en: "Test reliability, edge cases, accuracy, and robustness.",
      id: "Menguji keandalan, kasus tepi, akurasi, dan ketahanan sistem.",
    },
  },
  {
    step: "05",
    icon: Send,
    title: { en: "DELIVER", id: "RILIS" },
    desc: {
      en: "Deploy, document, and monitor performance in production.",
      id: "Melakukan deployment, dokumentasi, dan pemantauan di produksi.",
    },
  },
];

export function CapabilitiesSection({ locale }: CapabilitiesSectionProps) {
  return (
    <section
      id="capabilities"
      className="py-14 transition-colors duration-300 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[var(--border-subtle)] pb-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
            02 / {locale === "en" ? "CAPABILITIES & STACK" : "KEAHLIAN & TEKNOLOGI"}
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-bold uppercase tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {locale === "en" ? "CORE CAPABILITIES" : "KAPABILITAS UTAMA"}
          </h2>
        </div>

        {/* Split Grid: Capabilities vs Tools & Education */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Core Capabilities (2x3) */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.title.en}
                    className="group flex items-start gap-3.5 border-l border-[var(--border-subtle)] pl-4 transition-colors duration-200 hover:border-[var(--border-strong)]"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-200 group-hover:border-[var(--border-strong)] group-hover:bg-[var(--bg-elevated)]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                        {cap.title[locale]}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {cap.desc[locale]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Tools & Technologies Matrix + Education */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                {locale === "en"
                  ? "TOOLS & TECHNOLOGIES"
                  : "PERANGKAT & TEKNOLOGI"}
              </h3>
              <div className="mt-3 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--border-subtle)]">
                {TOOLS.map((tool) => (
                  <div
                    key={tool.id}
                    className="group flex items-center gap-2.5 bg-[var(--bg-surface)] px-3 py-3 transition-colors duration-200 hover:bg-[var(--bg-elevated)]"
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200 group-hover:border-[var(--border-strong)] group-hover:bg-[var(--pill-bg)] group-hover:text-[var(--pill-text)]">
                      <ToolLogo
                        id={tool.id}
                        className="h-4 w-4 transition-transform duration-200 group-hover:scale-105"
                      />
                    </span>
                    <span className="truncate text-[11px] font-medium text-[var(--text-secondary)] transition-colors duration-200 group-hover:text-[var(--text-primary)]">
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                {locale === "en" ? "EDUCATION" : "PENDIDIKAN"}
              </h3>
              <div className="mt-3 divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors duration-300">
                {EDUCATION.map((edu) => (
                  <div key={edu.id} className="flex items-start gap-3 px-4 py-3.5">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)]">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--text-primary)]">
                        {edu.degree[locale]}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
                        {edu.institution} · {edu.period}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                {locale === "en" ? "PUBLISHED RESEARCH" : "PUBLIKASI ILMIAH"}
              </h3>
              <a
                href={PROFILE.publication.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-3 flex items-start justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--accent-primary)]">
                    <BookOpen className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold leading-snug text-[var(--text-primary)]">
                      {PROFILE.publication.title}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-[var(--accent-primary)]">
                      {PROFILE.publication.venue[locale]}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* 5-Step Horizontal Workflow / Process Hairline Strip */}
        <div className="mt-14">
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)]">
            {locale === "en" ? "WORKFLOW & PROCESS" : "ALUR KERJA & PROSES"}
          </h3>

          <div className="mt-3 border-y border-[var(--border-subtle)] transition-colors duration-300">
            <div className="grid grid-cols-1 divide-y divide-[var(--border-subtle)] sm:grid-cols-2 sm:divide-x lg:grid-cols-5 lg:divide-y-0">
              {PROCESS_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="group flex flex-col justify-between px-4 py-5 transition-colors duration-200 hover:bg-[var(--bg-surface)]/70"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-editorial text-2xl font-bold tracking-tight text-[var(--text-secondary)] transition-colors duration-200 group-hover:text-[var(--text-primary)]">
                          {item.step}
                        </span>
                        <Icon className="h-4 w-4 text-[var(--text-secondary)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]" />
                      </div>
                      <h4 className="mt-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                        {item.title[locale]}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.desc[locale]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
