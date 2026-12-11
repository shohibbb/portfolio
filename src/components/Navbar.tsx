"use client";

import { useState } from "react";
import { Menu, X, Globe } from "lucide-react";
import type { Locale } from "@/data/portfolio";

interface NavbarProps {
  locale: Locale;
  onToggleLocale: () => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: "about", label: { en: "About", id: "Tentang" } },
  { id: "experience", label: { en: "Experience", id: "Pengalaman" } },
  { id: "projects", label: { en: "Projects", id: "Proyek" } },
  { id: "certificates", label: { en: "Credentials", id: "Sertifikat" } },
  { id: "contact", label: { en: "Contact", id: "Kontak" } },
];

export function Navbar({ locale, onToggleLocale, activeSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-[#FAFAFA]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#about"
          className="cursor-pointer font-mono text-sm font-bold tracking-tight text-zinc-950 transition-colors duration-150 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          akmal.shohib
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isActive
                    ? "bg-zinc-900 text-white"
                    : "text-zinc-600 hover:bg-zinc-200/60 hover:text-zinc-950"
                }`}
              >
                {item.label[locale]}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label="Switch language"
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 font-mono text-xs font-medium text-zinc-700 transition-colors duration-150 hover:border-zinc-300 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <Globe className="h-3.5 w-3.5 text-blue-600" />
            <span>{locale === "en" ? "EN / ID" : "ID / EN"}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            className="cursor-pointer rounded-md border border-zinc-200 bg-white p-2 text-zinc-700 transition-colors duration-150 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <nav
          className="border-t border-zinc-200 bg-white px-4 py-3 md:hidden"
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
                  className={`cursor-pointer rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? "bg-zinc-900 text-white"
                      : "text-zinc-700 hover:bg-zinc-100"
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
