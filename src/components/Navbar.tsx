"use client";

import { useState } from "react";
import { Menu, X, Globe, Sun, Moon, ArrowUpRight } from "lucide-react";
import type { Locale } from "@/data/portfolio";

export type Theme = "dark" | "light";

interface NavbarProps {
  locale: Locale;
  onToggleLocale: () => void;
  theme: Theme;
  onToggleTheme: () => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: "projects", label: { en: "WORK", id: "KARYA" } },
  { id: "capabilities", label: { en: "CAPABILITIES", id: "KEAHLIAN" } },
  { id: "experience", label: { en: "EXPERIENCE", id: "PENGALAMAN" } },
  { id: "certificates", label: { en: "CREDENTIALS", id: "SERTIFIKAT" } },
  { id: "contact", label: { en: "CONTACT", id: "KONTAK" } },
];

export function Navbar({
  locale,
  onToggleLocale,
  theme,
  onToggleTheme,
  activeSection,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-nav)] backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Monochrome Initials */}
        <a
          href="#about"
          className="cursor-pointer inline-flex items-baseline gap-1 rounded font-editorial text-2xl font-bold tracking-tight text-[var(--text-primary)] transition-opacity duration-150 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-strong)]"
        >
          <span>AS</span>
          <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-[var(--text-muted)]">
            .M
          </span>
        </a>

        {/* Center Navigation */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`group relative cursor-pointer rounded py-1 font-mono text-[11px] font-medium tracking-[0.14em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-strong)] ${
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label[locale]}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-[var(--text-primary)] transition-transform duration-200 ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="cursor-pointer inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-strong)]"
          >
            {theme === "dark" ? (
              <Sun className="h-3.5 w-3.5 transition-transform duration-300 hover:rotate-45" />
            ) : (
              <Moon className="h-3.5 w-3.5 transition-transform duration-300 hover:-rotate-12" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleLocale}
            aria-label="Switch language"
            className="cursor-pointer inline-flex h-8 items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 font-mono text-[11px] font-medium text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-strong)]"
          >
            <Globe className="h-3 w-3 text-[var(--text-secondary)]" />
            <span>{locale === "en" ? "EN" : "ID"}</span>
          </button>

          <a
            href="#contact"
            className="group cursor-pointer hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[var(--pill-bg)] px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--pill-text)] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-strong)]"
          >
            <span>{locale === "en" ? "LET'S TALK" : "HUBUNGI"}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            className="cursor-pointer inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-strong)] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 transition-colors duration-300 md:hidden"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`cursor-pointer rounded-lg px-3 py-2 font-mono text-xs tracking-wider transition-colors duration-150 ${
                    isActive
                      ? "bg-[var(--pill-bg)] font-semibold text-[var(--pill-text)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]"
                  }`}
                >
                  {item.label[locale]}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
