"use client";

import Image from "next/image";
import { FileText, ZoomIn, ExternalLink } from "lucide-react";
import {
  CERTIFICATES,
  type CertificateItem,
  type Locale,
} from "@/data/portfolio";

interface CertificatesSectionProps {
  locale: Locale;
  onSelectCertificate: (cert: CertificateItem) => void;
}

export function CertificatesSection({
  locale,
  onSelectCertificate,
}: CertificatesSectionProps) {
  return (
    <section
      id="certificates"
      className="py-14 transition-colors duration-300 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
              04 / {locale === "en" ? "CREDENTIALS & DOCS" : "KREDENSIAL & DOKUMEN"}
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold uppercase tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {locale === "en"
                ? "VERIFIED CREDENTIALS"
                : "KREDENSIAL & SERTIFIKAT"}
            </h2>
          </div>
          <p className="font-mono text-[11px] text-[var(--text-secondary)]">
            {locale === "en" ? "CLICK TO INSPECT" : "KLIK UNTUK DETAIL"}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATES.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => onSelectCertificate(cert)}
              className="group cursor-pointer flex h-full w-full flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[var(--card-shadow-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-strong)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                {cert.previewImage ? (
                  <>
                    <Image
                      src={cert.previewImage}
                      alt={cert.title[locale]}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 font-mono text-[10px] text-white opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
                      <ZoomIn className="h-3 w-3" />
                      <span>{locale === "en" ? "Inspect" : "Lihat"}</span>
                    </span>
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-[var(--text-secondary)]">
                    <FileText className="h-8 w-8" />
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-0.5 font-mono text-[10px] font-medium text-[var(--text-primary)]">
                      PDF DOCUMENT
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                    <span>{cert.issuer}</span>
                    <span>{cert.year}</span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-semibold leading-snug text-[var(--text-primary)]">
                    {cert.title[locale]}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {cert.description[locale]}
                  </p>
                </div>

                <div className="mt-3 flex items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--text-primary)]">
                  {cert.pdfUrls && cert.pdfUrls.length > 0 ? (
                    <>
                      <span>
                        {locale === "en"
                          ? `Inspect + PDF (${cert.pdfUrls.length})`
                          : `Lihat + PDF (${cert.pdfUrls.length})`}
                      </span>
                      <ExternalLink className="h-3 w-3" />
                    </>
                  ) : (
                    <>
                      <span>{locale === "en" ? "Inspect" : "Perbesar"}</span>
                      <ZoomIn className="h-3 w-3" />
                    </>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
