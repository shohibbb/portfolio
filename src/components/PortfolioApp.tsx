"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ExternalLink, Download } from "lucide-react";
import {
  PROFILE,
  type CertificateItem,
  type Locale,
  type ProjectItem,
} from "@/data/portfolio";
import { Navbar, type Theme } from "./Navbar";
import { Hero } from "./Hero";
import { ProjectsSection } from "./ProjectsSection";
import { CapabilitiesSection } from "./CapabilitiesSection";
import { ExperienceSection } from "./ExperienceSection";
import { CertificatesSection } from "./CertificatesSection";
import { Footer } from "./Footer";
import { Modal } from "./Modal";
import { Toast } from "./Toast";

const SECTION_IDS = [
  "about",
  "projects",
  "capabilities",
  "experience",
  "certificates",
  "contact",
];

export function PortfolioApp() {
  const [locale, setLocale] = useState<Locale>("en");
  const [theme, setTheme] = useState<Theme>("dark");
  const [activeSection, setActiveSection] = useState<string>("about");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificateItem | null>(null);
  const [activePdfIndex, setActivePdfIndex] = useState(0);

  const applyThemeToDom = (nextTheme: Theme) => {
    const root = document.documentElement;
    root.setAttribute("data-theme", nextTheme);
    if (nextTheme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
    }
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") {
        applyThemeToDom(saved);
        if (saved !== "dark") {
          window.requestAnimationFrame(() => setTheme(saved));
        }
        return;
      }
    } catch {
      // Ignore storage access errors
    }
    applyThemeToDom("dark");
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );

    for (const id of SECTION_IDS) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const handleToggleLocale = () => {
    setLocale((prev) => (prev === "en" ? "id" : "en"));
  };

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      applyThemeToDom(next);
      try {
        localStorage.setItem("theme", next);
      } catch {
        // Ignore storage access errors
      }
      return next;
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setToastMessage(
        locale === "en"
          ? "Email copied to clipboard"
          : "Email berhasil disalin"
      );
    } catch {
      setToastMessage(PROFILE.email);
    }

    window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        locale={locale}
        onToggleLocale={handleToggleLocale}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        activeSection={activeSection}
      />

      <main className="flex-1">
        <Hero locale={locale} onCopyEmail={handleCopyEmail} />
        <ProjectsSection
          locale={locale}
          onSelectProject={setSelectedProject}
        />
        <CapabilitiesSection
          locale={locale}
          onSelectCertificate={(cert) => {
            setActivePdfIndex(0);
            setSelectedCertificate(cert);
          }}
        />
        <ExperienceSection locale={locale} />
        <CertificatesSection
          locale={locale}
          onSelectCertificate={(cert) => {
            setActivePdfIndex(0);
            setSelectedCertificate(cert);
          }}
        />
      </main>

      <Footer locale={locale} onCopyEmail={handleCopyEmail} />

      {/* Project Detail Modal */}
      <Modal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject ? selectedProject.title[locale] : ""}
        subtitle={
          selectedProject ? selectedProject.categoryLabel[locale] : undefined
        }
      >
        {selectedProject && (
          <div className="space-y-5">
            {selectedProject.gallery && selectedProject.gallery.length > 0 && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {selectedProject.gallery.map((imgSrc) => (
                  <div
                    key={imgSrc}
                    className="relative aspect-video w-full overflow-hidden rounded-xl border border-[var(--border-subtle)]"
                  >
                    <Image
                      src={imgSrc}
                      alt={selectedProject.title[locale]}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}

            {selectedProject.embedUrl && (
              <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                <iframe
                  src={selectedProject.embedUrl}
                  title={selectedProject.title[locale]}
                  className="h-[460px] w-full"
                  allow="autoplay"
                />
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {locale === "en" ? "Objective" : "Tujuan"}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                  {selectedProject.objective[locale]}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {locale === "en"
                    ? "Modeling & Architecture"
                    : "Pemodelan & Arsitektur"}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                  {selectedProject.modeling[locale]}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {locale === "en" ? "Key Outcome" : "Hasil Utama"}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                {selectedProject.achievement[locale]}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.techniques.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {selectedProject.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-blue-700"
                  >
                    <span>{link.label[locale]}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Certificate / Document Lightbox Modal */}
      <Modal
        isOpen={Boolean(selectedCertificate)}
        onClose={() => setSelectedCertificate(null)}
        title={selectedCertificate ? selectedCertificate.title[locale] : ""}
        subtitle={
          selectedCertificate
            ? `${selectedCertificate.issuer} · ${selectedCertificate.year}`
            : undefined
        }
      >
        {selectedCertificate && (
          <div className="space-y-4">
            {selectedCertificate.gallery &&
            selectedCertificate.gallery.length > 1 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {selectedCertificate.gallery.map((imgSrc) => (
                  <div
                    key={imgSrc}
                    className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                  >
                    <Image
                      src={imgSrc}
                      alt={selectedCertificate.title[locale]}
                      fill
                      sizes="(max-width: 640px) 100vw, 440px"
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
            ) : (
              selectedCertificate.previewImage && (
                <div className="relative aspect-[4/3] max-h-[65vh] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                  <Image
                    src={selectedCertificate.previewImage}
                    alt={selectedCertificate.title[locale]}
                    fill
                    sizes="(max-width: 1024px) 100vw, 896px"
                    className="object-contain"
                  />
                </div>
              )
            )}

            {selectedCertificate.pdfUrls &&
              selectedCertificate.pdfUrls.length > 0 && (
                <div className="space-y-3">
                  {selectedCertificate.pdfUrls.length > 1 && (
                    <div className="flex flex-wrap gap-2">
                      {selectedCertificate.pdfUrls.map((pdf, idx) => (
                        <button
                          key={pdf.url}
                          type="button"
                          onClick={() => setActivePdfIndex(idx)}
                          className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                            activePdfIndex === idx
                              ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950"
                              : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          {pdf.label[locale]}
                        </button>
                      ))}
                    </div>
                  )}
                  <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                    <iframe
                      src={
                        selectedCertificate.pdfUrls[activePdfIndex]?.url ??
                        selectedCertificate.pdfUrls[0].url
                      }
                      title={selectedCertificate.title[locale]}
                      className="h-[520px] w-full"
                    />
                  </div>
                  <div className="flex justify-end">
                    <a
                      href={
                        selectedCertificate.pdfUrls[activePdfIndex]?.url ??
                        selectedCertificate.pdfUrls[0].url
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-blue-700"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>
                        {locale === "en"
                          ? "Open / Download PDF"
                          : "Buka / Unduh PDF"}
                      </span>
                    </a>
                  </div>
                </div>
              )}

            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {selectedCertificate.description[locale]}
            </p>
          </div>
        )}
      </Modal>

      <Toast message={toastMessage} />
    </div>
  );
}
