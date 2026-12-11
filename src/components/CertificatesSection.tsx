"use client";

import Image from "next/image";
import { Award, FileText, ZoomIn, ExternalLink } from "lucide-react";
import { CERTIFICATES, type CertificateItem, type Locale } from "@/data/portfolio";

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
      className="border-b border-zinc-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
            <Award className="h-4 w-4 text-blue-600" />
            <span>
              {locale === "en"
                ? "Certificates & Documentation"
                : "Sertifikat & Dokumentasi"}
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            {locale === "en"
              ? "Verified Credentials & Activity"
              : "Kredensial & Dokumentasi Kegiatan"}
          </h2>
          <p className="mt-2 text-sm text-zinc-600 sm:text-base">
            {locale === "en"
              ? "Click any certificate or document to inspect it in full view."
              : "Klik kartu sertifikat atau dokumen untuk melihat tampilan penuh."}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATES.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => onSelectCertificate(cert)}
              className="group cursor-pointer flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-[#FAFAFA] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-zinc-200 bg-zinc-100">
                {cert.previewImage ? (
                  <>
                    <Image
                      src={cert.previewImage}
                      alt={cert.title[locale]}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-md bg-zinc-950/75 px-2 py-1 font-mono text-[11px] text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                      <ZoomIn className="h-3 w-3" />
                      <span>{locale === "en" ? "Preview" : "Lihat"}</span>
                    </span>
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-zinc-100 p-4 text-zinc-600">
                    <FileText className="h-10 w-10 text-blue-600" />
                    <span className="rounded bg-white px-2.5 py-1 font-mono text-xs font-medium text-zinc-700 border border-zinc-200">
                      PDF Document
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-zinc-500">
                    <span>{cert.issuer}</span>
                    <span>{cert.year}</span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-semibold text-zinc-950 leading-snug">
                    {cert.title[locale]}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                    {cert.description[locale]}
                  </p>
                </div>

                <div className="mt-3 flex items-center gap-1 font-mono text-xs font-medium text-blue-600">
                  {cert.pdfUrls && cert.pdfUrls.length > 0 ? (
                    <>
                      <span>
                        {locale === "en"
                          ? `Open ${cert.pdfUrls.length} PDFs`
                          : `Buka ${cert.pdfUrls.length} PDF`}
                      </span>
                      <ExternalLink className="h-3 w-3" />
                    </>
                  ) : cert.gallery && cert.gallery.length > 1 ? (
                    <>
                      <span>
                        {locale === "en"
                          ? `Inspect (${cert.gallery.length} images)`
                          : `Lihat (${cert.gallery.length} gambar)`}
                      </span>
                      <ZoomIn className="h-3 w-3" />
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
