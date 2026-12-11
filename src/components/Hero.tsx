"use client";

import Image from "next/image";
import { Copy, FileText, ArrowDownRight, MapPin, BookOpen } from "lucide-react";
import { PROFILE, SKILL_GROUPS, type Locale } from "@/data/portfolio";

interface HeroProps {
  locale: Locale;
  onCopyEmail: () => void;
}

export function Hero({ locale, onCopyEmail }: HeroProps) {
  return (
    <section
      id="about"
      className="border-b border-zinc-200 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Identity & Copy */}
          <div className="min-w-0 lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 font-mono text-xs text-zinc-700">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              <span>{PROFILE.roleTag[locale]}</span>
            </div>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl sm:leading-[1.1]">
              {PROFILE.name}
            </h1>

            <p className="mt-4 max-w-2xl text-lg font-medium text-zinc-800 sm:text-xl leading-relaxed">
              {PROFILE.headline[locale]}
            </p>

            <div className="mt-5 space-y-3 max-w-2xl text-base leading-relaxed text-zinc-600">
              {PROFILE.about[locale].map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500">
              <MapPin className="h-3.5 w-3.5 text-zinc-400" />
              <span>{PROFILE.location}</span>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="cursor-pointer inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <span>
                  {locale === "en" ? "Explore Projects" : "Lihat Proyek"}
                </span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.skillsetPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors duration-150 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <FileText className="h-4 w-4 text-zinc-600" />
                <span>
                  {locale === "en" ? "AI Engineer Skillset (PDF)" : "Skillset AI Engineer (PDF)"}
                </span>
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-100 px-4 py-2.5 font-mono text-xs font-medium text-zinc-800 transition-colors duration-150 hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <Copy className="h-3.5 w-3.5 text-zinc-600" />
                <span>{PROFILE.email}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Portrait & Publication Card */}
          <div className="min-w-0 lg:col-span-4 space-y-5">
            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white p-2 shadow-xs">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg">
                <Image
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <a
              href={PROFILE.publication.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer block rounded-xl border border-zinc-200 bg-white p-4 transition-colors duration-150 hover:border-blue-600/40 hover:bg-blue-50/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div className="flex items-center gap-2 font-mono text-xs font-medium text-blue-600">
                <BookOpen className="h-3.5 w-3.5" />
                <span>{locale === "en" ? "Publication" : "Publikasi"}</span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-zinc-900 leading-snug">
                {PROFILE.publication.title}
              </p>
              <p className="mt-1 font-mono text-xs text-zinc-500">
                {PROFILE.publication.venue[locale]}
              </p>
            </a>
          </div>
        </div>

        {/* Technical Skill Groups */}
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="rounded-xl border border-zinc-200 bg-white p-5"
            >
              <h2 className="text-sm font-semibold text-zinc-950">
                {group.title[locale]}
              </h2>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
