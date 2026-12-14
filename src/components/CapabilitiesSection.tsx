"use client";

import {
  Workflow,
  ShieldAlert,
  BrainCircuit,
  Eye,
  Database,
  Code2,
  Award,
  GraduationCap,
  Search,
  Compass,
  Wrench,
  CheckCircle2,
  Send,
  ArrowUpRight,
} from "lucide-react";
import {
  CERTIFICATES,
  EDUCATION,
  type CertificateItem,
  type Locale,
} from "@/data/portfolio";

interface CapabilitiesSectionProps {
  locale: Locale;
  onSelectCertificate: (cert: CertificateItem) => void;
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

const TOOLS = [
  { code: "Py", name: "Python" },
  { code: "PT", name: "PyTorch" },
  { code: "TF", name: "TensorFlow" },
  { code: "n8n", name: "n8n Flow" },
  { code: "SQL", name: "SQL / ETL" },
  { code: "SK", name: "Scikit-Learn" },
  { code: "ST", name: "Streamlit" },
  { code: "LK", name: "Looker" },
  { code: "NX", name: "Next.js" },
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

export function CapabilitiesSection({
  locale,
  onSelectCertificate,
}: CapabilitiesSectionProps) {
  const featuredCerts = CERTIFICATES.slice(0, 2);

  return (
    <section
      id="capabilities"
      className="py-10 transition-colors duration-300 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Split Grid: Capabilities vs Tools & Certifications */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Core Capabilities (2x3) */}
          <div className="lg:col-span-7">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]">
              {locale === "en" ? "CORE CAPABILITIES" : "KAPABILITAS UTAMA"}
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.title.en}
                    className="group flex items-start gap-3.5 rounded-xl p-2 -m-2 transition-colors duration-200 hover:bg-[var(--bg-surface)]/70"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-[var(--border-strong)] group-hover:bg-[var(--bg-elevated)]">
                      <Icon className="h-4 w-4 transition-transform duration-200 group-hover:scale-105" />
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

          {/* Right: Tools & Technologies + Certifications & Education */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]">
                {locale === "en"
                  ? "TOOLS & TECHNOLOGIES"
                  : "PERANGKAT & TEKNOLOGI"}
              </h2>
              <div className="mt-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors duration-300">
                <div className="grid grid-cols-3 gap-2.5">
                  {TOOLS.map((tool) => (
                    <div
                      key={tool.name}
                      className="group flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)]"
                    >
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-mono text-[10px] font-bold text-[var(--text-primary)] transition-colors duration-200 group-hover:border-[var(--border-strong)] group-hover:bg-[var(--pill-bg)] group-hover:text-[var(--pill-text)]">
                        {tool.code}
                      </span>
                      <span className="truncate text-[11px] font-medium text-[var(--text-secondary)] transition-colors duration-200 group-hover:text-[var(--text-primary)]">
                        {tool.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]">
                {locale === "en"
                  ? "CERTIFICATIONS & EDUCATION"
                  : "SERTIFIKASI & PENDIDIKAN"}
              </h2>
              <div className="mt-4 divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors duration-300">
                {featuredCerts.map((cert) => (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => onSelectCertificate(cert)}
                    className="group cursor-pointer flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors duration-200 hover:bg-[var(--bg-elevated)]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors duration-200 group-hover:border-[var(--border-strong)]">
                        <Award className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                          {cert.title[locale]}
                        </p>
                        <p className="truncate font-mono text-[10px] text-[var(--text-secondary)]">
                          {cert.issuer} · {cert.year}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)] group-hover:opacity-100" />
                  </button>
                ))}

                {EDUCATION.map((edu) => (
                  <div key={edu.id} className="flex items-center gap-3 px-4 py-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)]">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                        {edu.degree[locale]}
                      </p>
                      <p className="truncate font-mono text-[10px] text-[var(--text-secondary)]">
                        {edu.institution} · {edu.period}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 5-Step Horizontal Workflow / Process Bar */}
        <div className="mt-12">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]">
            {locale === "en" ? "WORKFLOW & PROCESS" : "ALUR KERJA & PROSES"}
          </h2>

          <div className="mt-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors duration-300 sm:p-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {PROCESS_STEPS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="group relative -m-2 flex flex-col justify-between rounded-xl p-2 transition-colors duration-200 hover:bg-[var(--bg-elevated)]/60"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] shrink-0">
                          <span className="text-[var(--text-secondary)] transition-colors duration-200 group-hover:text-[var(--text-primary)]">
                            {item.step}
                          </span>
                          <span>{item.title[locale]}</span>
                        </div>
                        {idx < PROCESS_STEPS.length - 1 && (
                          <div
                            aria-hidden="true"
                            className="hidden h-px flex-1 border-b border-dashed border-[var(--line-arc)] lg:block"
                          />
                        )}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.desc[locale]}
                      </p>
                    </div>

                    <div className="mt-4 pt-2">
                      <Icon className="h-4 w-4 text-[var(--text-secondary)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]" />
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
