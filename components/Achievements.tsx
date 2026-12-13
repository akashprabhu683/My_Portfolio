"use client";

import { useState, useEffect, useCallback, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { portfolioData, Achievement, SECTION_NUMBERS } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import {
  Trophy,
  FileText,
  X,
  Eye,
  ExternalLink,
  ShieldCheck,
  Download,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Printer,
  Award,
  CheckCircle2,
  FileSpreadsheet,
  ChevronDown,
} from "lucide-react";

function subscribeMounted() {
  return () => {};
}
function getMountedSnapshot() {
  return true;
}
function getMountedServerSnapshot() {
  return false;
}

export function Achievements({ hideHeader = false }: { hideHeader?: boolean } = {}) {
  const { achievements } = portfolioData;
  const [selectedCert, setSelectedCert] = useState<Achievement | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [rotation, setRotation] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<"interactive" | "enhanced" | "scorecard">("enhanced");
  const [actionsMenuOpen, setActionsMenuOpen] = useState(false);
  const actionsMenuRef = useRef<HTMLDivElement>(null);
  const mounted = useSyncExternalStore(subscribeMounted, getMountedSnapshot, getMountedServerSnapshot);

  const openCertificate = (item: Achievement) => {
    setSelectedCert(item);
    setZoomLevel(1);
    setRotation(0);
    setActiveTab("enhanced");
    setActionsMenuOpen(false);
  };

  const closeCertificate = useCallback(() => {
    setSelectedCert(null);
    setZoomLevel(1);
    setRotation(0);
    setActionsMenuOpen(false);
  }, []);

  useEffect(() => {
    if (!actionsMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (actionsMenuRef.current && !actionsMenuRef.current.contains(e.target as Node)) {
        setActionsMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActionsMenuOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [actionsMenuOpen]);

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    if (!selectedCert) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeCertificate();
      } else if (e.key === "+" || e.key === "=") {
        setZoomLevel((z) => Math.min(Number((z + 0.25).toFixed(2)), 2.5));
      } else if (e.key === "-") {
        setZoomLevel((z) => Math.max(Number((z - 0.25).toFixed(2)), 0.5));
      } else if (e.key === "0") {
        setZoomLevel(1);
        setRotation(0);
      } else if (e.key === "r" || e.key === "R") {
        setRotation((r) => (r + 90) % 360);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCert, closeCertificate]);

  const handlePrint = () => {
    if (!selectedCert || !selectedCert.pdfUrl) return;
    const printWindow = window.open(selectedCert.pdfUrl, "_blank");
    if (printWindow) {
      printWindow.focus();
      try {
        printWindow.print();
      } catch {
        // Fallback for browsers blocking script-triggered print
      }
    }
  };

  return (
    <div className="w-full relative">
      {!hideHeader && (
        <SectionHeader
          number={SECTION_NUMBERS.achievements}
          title="Certifications & Achievements"
          subtitle="Hackathon Honors · Technical Credentials · Paper Presentations"
        />
      )}

      {/* ── Editorial Grid of Credentials ──────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
        {achievements.map((item, idx) => {
          const isFeatured = item.featured; // DEFY'26 First Place

          return (
            <article
              key={item.title}
              className={`group relative flex flex-col justify-between border select-none overflow-hidden p-6 sm:p-7 transition-all duration-300 hover:shadow-lg ${
                isFeatured
                  ? "border-amber-500/50 bg-gradient-to-br from-amber-500/[0.06] via-surface to-background hover:border-amber-500 shadow-sm"
                  : "border-border bg-surface hover:border-accent/50 hover:bg-muted/10"
              }`}
            >
              {/* Top Accent Strip (Gold for DEFY'26, subtle accent for others) */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 transition-colors duration-300 ${
                  isFeatured ? "bg-amber-500" : "bg-transparent group-hover:bg-accent"
                }`}
                aria-hidden="true"
              />

              {/* Subtle Animated PDF Scan Line on Hover (Reduced-motion respected) */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500 motion-reduce:hidden">
                <div
                  className={`w-full h-20 bg-gradient-to-b from-transparent ${
                    isFeatured ? "via-amber-500/10" : "via-accent/10"
                  } to-transparent group-hover:animate-pdf-scan`}
                />
              </div>

              {/* Card Header & Metadata */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    {/* Format Tag */}
                    {item.pdfUrl ? (
                      <span className="flex items-center gap-1.5 px-2.5 py-0.5 bg-rose-500/10 border border-rose-500/30 text-rose-500 dark:text-rose-400 font-mono text-[10px] font-semibold tracking-wider uppercase">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" aria-hidden="true" />
                        PDF
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 px-2.5 py-0.5 bg-accent/10 border border-accent/30 text-accent font-mono text-[10px] font-semibold tracking-wider uppercase">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
                        {item.externalUrl ? "Credly Badge" : "Certificate Document"}
                      </span>
                    )}

                    <span className="font-mono text-[11px] text-muted-foreground">
                      {item.fileSize ? `${item.fileSize}` : (item.certificateId ? `ID: ${item.certificateId}` : "Badge")}
                    </span>
                  </div>

                  {/* Year / Featured Badge */}
                  <div>
                    {isFeatured ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider font-bold border border-amber-500/60 bg-amber-500/15 text-amber-500 dark:text-amber-400 shadow-sm">
                        <Trophy className="w-3 h-3 text-amber-500" aria-hidden="true" />
                        First Place Award
                      </span>
                    ) : (
                      <span className="font-mono text-[11px] text-muted-foreground border border-border px-2 py-0.5 bg-background">
                        {item.year}
                      </span>
                    )}
                  </div>
                </div>

                {/* Title & Detail */}
                <div className="space-y-1.5 mb-5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xs text-muted-foreground font-semibold tabular-nums">
                      0{idx + 1}.
                    </span>
                    {hideHeader ? (
                      <h2
                        className={`text-lg sm:text-xl font-bold tracking-tight transition-colors duration-200 ${
                          isFeatured ? "text-foreground group-hover:text-amber-500" : "text-foreground group-hover:text-accent"
                        }`}
                      >
                        {item.title}
                      </h2>
                    ) : (
                      <h3
                        className={`text-lg sm:text-xl font-bold tracking-tight transition-colors duration-200 ${
                          isFeatured ? "text-foreground group-hover:text-amber-500" : "text-foreground group-hover:text-accent"
                        }`}
                      >
                        {item.title}
                      </h3>
                    )}
                  </div>

                  <p className="text-sm font-semibold text-foreground/90 leading-snug">
                    {item.detail}
                  </p>

                  {item.description && (
                    <p className="text-xs text-foreground/75 leading-relaxed pt-0.5">
                      {item.description}
                    </p>
                  )}

                  <p className="text-xs font-mono text-muted-foreground pt-1 flex items-center gap-1.5">
                    <span className={isFeatured ? "text-amber-500" : "text-accent"}>●</span> {item.issuer}
                  </p>
                </div>
              </div>

              {/* Embedded Document Preview Foil */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => openCertificate(item)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openCertificate(item);
                  }
                }}
                aria-label={`Inspect ${item.title} certificate — ${item.detail}`}
                className={`relative my-2 w-full h-44 sm:h-48 border bg-muted/20 overflow-hidden text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-300 ${
                  isFeatured
                    ? "border-amber-500/30 group-hover:border-amber-500/60"
                    : "border-border group-hover:border-accent/40"
                }`}
              >
                {/* Background Blueprint Grid */}
                <div className="absolute inset-0 bg-[radial-gradient(currentColor_1px,transparent_1px)] [background-size:12px_12px] opacity-10 text-foreground" />

                {/* Certificate Preview Asset */}
                {item.certificateImage ? (
                  <div className="relative w-full h-full p-2.5 flex items-center justify-center">
                    <div className="relative w-full h-full shadow-md transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transform-none">
                      <Image
                        src={item.certificateImage}
                        alt={`Preview of ${item.title} Certificate`}
                        fill
                        sizes="(max-width: 768px) 100vw, 500px"
                        className="object-contain"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="relative w-full h-full p-6 flex flex-col items-center justify-center text-center">
                    <Award className="w-10 h-10 text-accent/80 mb-2" aria-hidden="true" />
                    <span className="font-mono text-xs uppercase tracking-wider text-foreground font-semibold">
                      {item.title}
                    </span>
                    <span className="text-xs text-muted-foreground font-mono mt-1 max-w-[240px] truncate">
                      {item.detail}
                    </span>
                  </div>
                )}

                {/* Corner Type Ribbon */}
                <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 bg-background/90 backdrop-blur-sm border border-border text-[10px] font-mono text-muted-foreground">
                  {item.pdfUrl ? (
                    <>
                      <FileText className="w-3 h-3 text-rose-500" aria-hidden="true" />
                      <span>PDF DOCUMENT</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-3 h-3 text-accent" aria-hidden="true" />
                      <span>{item.externalUrl ? "Issuer Verified" : "Certificate Document Available"}</span>
                    </>
                  )}
                </div>

                {/* Hover Quick Action Overlay */}
                <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider shadow-lg ${
                      isFeatured ? "bg-amber-500 text-black font-bold" : "bg-foreground text-background"
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Inspect Credential</span>
                  </span>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="flex items-center justify-between gap-3 pt-4 border-t border-border font-mono text-xs mt-3">
                <span className="text-muted-foreground flex items-center gap-1.5 text-[11px]">
                  <CheckCircle2 className={`w-3.5 h-3.5 ${isFeatured ? "text-amber-500" : "text-accent"}`} aria-hidden="true" />
                  <span>
                    {selectedCert?.externalUrl
                      ? "Issuer Verified"
                      : "Certificate Document Available"}
                  </span>
                </span>

                <div className="flex items-center gap-2">
                  {item.pdfUrl && (
                    <a
                      href={item.pdfUrl}
                      download
                      className="p-1.5 text-muted-foreground hover:text-foreground border border-transparent hover:border-border transition-colors duration-200"
                      title={`Download ${item.title} PDF`}
                      aria-label={`Download ${item.title} official PDF`}
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {item.pdfUrl ? (
                    <a
                      href={item.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-foreground/80 hover:text-foreground border border-border hover:border-foreground transition-colors duration-200 font-mono text-[11px]"
                      title={`Open ${item.title} in new tab`}
                    >
                      <span>PDF</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  ) : item.externalUrl ? (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-accent hover:text-accent-foreground bg-accent/10 hover:bg-accent border border-accent/30 transition-colors duration-200 font-mono text-[11px] font-semibold"
                      title={`Verify ${item.title} on Credly`}
                    >
                      <span>Credly</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* ── Direct Portal Rendered Credential Viewer Modal ─────────── */}
      {mounted &&
        selectedCert &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCert.title} Document Viewer`}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 md:p-8 bg-black/85 backdrop-blur-md transition-opacity duration-300"
            onClick={closeCertificate}
          >
            <div
              className="relative max-w-5xl w-full h-[92vh] max-h-[880px] bg-background border border-border flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header & Toolbar */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-border bg-muted/30 shrink-0">
                {/* Document Identity */}
                <div className="flex items-center gap-3 min-w-0 flex-1 overflow-hidden">
                  <div className="px-2 py-1 bg-rose-500/10 border border-rose-500/30 text-rose-500 dark:text-rose-400 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shrink-0">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" aria-hidden="true" />
                    {selectedCert.pdfUrl
                      ? "PDF"
                      : selectedCert.externalUrl
                      ? "Credly Badge"
                      : "Certificate"}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm sm:text-base font-bold text-foreground truncate">
                      {selectedCert.title}
                    </h4>
                    <p className="text-xs font-mono text-muted-foreground truncate">
                      {selectedCert.issuer} • {selectedCert.year}
                      {selectedCert.fileSize ? ` · ${selectedCert.fileSize}` : ""}
                      {selectedCert.certificateId ? ` · ID: ${selectedCert.certificateId}` : ""}
                    </p>
                  </div>
                </div>

                {/* Reader Controls Toolbar */}
                <div className="flex items-center flex-wrap gap-2 shrink-0">
                  {/* Single Consolidated Dropdown (Certificate / Scorecard / Direct PDF / Download PDF) */}
                  <div ref={actionsMenuRef} className="relative">
                    <button
                      type="button"
                      onClick={() => setActionsMenuOpen((prev) => !prev)}
                      aria-expanded={actionsMenuOpen}
                      aria-haspopup="menu"
                      className="cursor-pointer inline-flex items-center gap-2 px-3 py-1.5 border border-border bg-background text-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:border-accent hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors"
                    >
                      <span>
                        {activeTab === "scorecard"
                          ? "Scorecard"
                          : activeTab === "interactive"
                          ? "Direct PDF"
                          : "Certificate"}
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          actionsMenuOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {actionsMenuOpen && (
                      <div
                        role="menu"
                        aria-label="Certificate view and download options"
                        className="absolute right-0 mt-1.5 w-48 border border-border bg-background shadow-xl py-1 z-30 font-mono text-xs"
                      >
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setActiveTab("enhanced");
                            setActionsMenuOpen(false);
                          }}
                          className={`cursor-pointer w-full text-left px-3.5 py-2 uppercase tracking-wider transition-colors ${
                            activeTab === "enhanced"
                              ? "bg-accent text-accent-foreground font-semibold"
                              : "text-foreground/85 hover:bg-surface hover:text-foreground"
                          }`}
                        >
                          Certificate
                        </button>

                        {selectedCert.scorecard && (
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setActiveTab("scorecard");
                              setActionsMenuOpen(false);
                            }}
                            className={`cursor-pointer w-full text-left px-3.5 py-2 uppercase tracking-wider transition-colors ${
                              activeTab === "scorecard"
                                ? "bg-accent text-accent-foreground font-semibold"
                                : "text-foreground/85 hover:bg-surface hover:text-foreground"
                            }`}
                          >
                            Scorecard
                          </button>
                        )}

                        {selectedCert.pdfUrl && (
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setActiveTab("interactive");
                              setActionsMenuOpen(false);
                            }}
                            className={`cursor-pointer w-full text-left px-3.5 py-2 uppercase tracking-wider transition-colors ${
                              activeTab === "interactive"
                                ? "bg-accent text-accent-foreground font-semibold"
                                : "text-foreground/85 hover:bg-surface hover:text-foreground"
                            }`}
                          >
                            Direct PDF
                          </button>
                        )}

                        {selectedCert.pdfUrl && (
                          <a
                            href={selectedCert.pdfUrl}
                            download
                            role="menuitem"
                            onClick={() => setActionsMenuOpen(false)}
                            className="flex items-center gap-2 w-full px-3.5 py-2 border-t border-border mt-1 pt-2 uppercase tracking-wider text-accent hover:bg-surface font-semibold transition-colors"
                          >
                            <Download className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Download PDF</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Zoom & Rotate Controls (Certificate Image Mode) */}
                  {selectedCert.certificateImage && activeTab === "enhanced" && (
                    <div className="flex items-center gap-1 border border-border bg-background px-1 py-0.5">
                      <button
                        type="button"
                        onClick={() => setZoomLevel((z) => Math.max(Number((z - 0.25).toFixed(2)), 0.5))}
                        className="cursor-pointer p-1 text-muted-foreground hover:text-foreground transition-colors"
                        title="Zoom Out (-)"
                        aria-label="Zoom Out"
                      >
                        <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="font-mono text-[11px] text-muted-foreground px-1 min-w-[42px] text-center select-none">
                        {Math.round(zoomLevel * 100)}%
                      </span>
                      <button
                        type="button"
                        onClick={() => setZoomLevel((z) => Math.min(Number((z + 0.25).toFixed(2)), 2.5))}
                        className="cursor-pointer p-1 text-muted-foreground hover:text-foreground transition-colors"
                        title="Zoom In (+)"
                        aria-label="Zoom In"
                      >
                        <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setRotation((r) => (r + 90) % 360)}
                        className="cursor-pointer p-1 text-muted-foreground hover:text-foreground transition-colors border-l border-border ml-0.5 pl-1.5"
                        title="Rotate 90° (R)"
                        aria-label="Rotate Document"
                      >
                        <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  {/* Print & Open in Tab for PDF */}
                  {selectedCert.pdfUrl && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrint}
                        className="cursor-pointer hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 font-mono text-xs text-muted-foreground hover:text-foreground border border-border hover:border-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors duration-200"
                        title="Print Certificate"
                        aria-label="Print Certificate"
                      >
                        <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>

                      <a
                        href={selectedCert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-muted-foreground hover:text-foreground border border-border hover:border-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors duration-200"
                        title="Open Full PDF in New Tab"
                        aria-label={`Open full ${selectedCert.title} PDF in a new tab`}
                      >
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </>
                  )}

                  {/* External Credly Link */}
                  {selectedCert.externalUrl && (
                    <a
                      href={selectedCert.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs text-accent bg-accent/10 border border-accent/40 hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors duration-200"
                      title="Verify on Credly (opens in a new tab)"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Verify on Credly</span>
                    </a>
                  )}

                  {/* Close Button */}
                  <button
                    type="button"
                    onClick={closeCertificate}
                    className="cursor-pointer p-1.5 text-muted-foreground hover:text-foreground border border-border hover:border-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors duration-200"
                    aria-label="Close certificate viewer modal"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Modal Body: Document Display Area */}
              <div className="relative flex-1 w-full bg-muted/30 p-3 sm:p-6 overflow-auto flex flex-col items-center">
                {activeTab === "scorecard" && selectedCert.scorecard ? (
                  <div className="max-w-3xl w-full border border-border bg-surface p-5 sm:p-7 space-y-5 shadow-xl my-auto">
                    <div className="space-y-1 border-b border-border pb-4">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-accent font-semibold block">
                        Assessment Scorecard · {selectedCert.metadata?.initiative || "Digital Skilling Assessment"}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-foreground">
                        {selectedCert.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {selectedCert.issuer}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono">
                      {selectedCert.metadata?.candidate && (
                        <div className="p-3 border border-border bg-background">
                          <span className="text-[10px] uppercase tracking-wider text-muted-foreground block">Candidate</span>
                          <span className="font-semibold text-foreground">{selectedCert.metadata.candidate}</span>
                        </div>
                      )}
                      {selectedCert.metadata?.category && (
                        <div className="p-3 border border-border bg-background">
                          <span className="text-[10px] uppercase tracking-wider text-muted-foreground block">Category</span>
                          <span className="font-semibold text-amber-500">{selectedCert.metadata.category}</span>
                        </div>
                      )}
                      {selectedCert.metadata?.score && (
                        <div className="p-3 border border-border bg-background">
                          <span className="text-[10px] uppercase tracking-wider text-muted-foreground block">Overall Score</span>
                          <span className="font-semibold text-accent">{selectedCert.metadata.score}</span>
                        </div>
                      )}
                      {selectedCert.certificateId && (
                        <div className="p-3 border border-border bg-background">
                          <span className="text-[10px] uppercase tracking-wider text-muted-foreground block">Credential ID</span>
                          <span className="font-semibold text-foreground">{selectedCert.certificateId}</span>
                        </div>
                      )}
                    </div>

                    <div className="overflow-x-auto border border-border">
                      <table className="w-full text-left font-mono text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-border bg-background text-muted-foreground uppercase text-[11px]">
                            <th className="py-2.5 px-3">Module</th>
                            <th className="py-2.5 px-3 text-right">NSQF Level</th>
                            <th className="py-2.5 px-3 text-right">Maximum</th>
                            <th className="py-2.5 px-3 text-right">Obtained</th>
                            <th className="py-2.5 px-3 text-right">Percentage</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedCert.scorecard.map((row) => (
                            <tr key={row.module} className="border-b border-border/70">
                              <td className="py-2.5 px-3 font-semibold text-foreground">{row.module}</td>
                              <td className="py-2.5 px-3 text-right text-muted-foreground">{row.nsqfLevel}</td>
                              <td className="py-2.5 px-3 text-right text-muted-foreground">{row.maximum}</td>
                              <td className="py-2.5 px-3 text-right text-foreground">{row.obtained}</td>
                              <td className="py-2.5 px-3 text-right text-accent font-semibold">{row.percentage}</td>
                            </tr>
                          ))}
                          <tr className="bg-background font-bold">
                            <td className="py-2.5 px-3 text-foreground">Total</td>
                            <td className="py-2.5 px-3 text-right text-muted-foreground">—</td>
                            <td className="py-2.5 px-3 text-right text-foreground">100</td>
                            <td className="py-2.5 px-3 text-right text-foreground">98</td>
                            <td className="py-2.5 px-3 text-right text-accent">98.00%</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-muted-foreground pt-1">
                      <span>Issue Date: {selectedCert.year} · {selectedCert.metadata?.assessment}</span>
                      {selectedCert.metadata?.signatories && (
                        <span>Signatory: {selectedCert.metadata.signatories.join(", ")}</span>
                      )}
                    </div>
                  </div>
                ) : selectedCert.certificateImage ? (
                  activeTab === "enhanced" ? (
                    <div className="w-full max-w-3xl my-auto flex flex-col items-center gap-4">
                      <div
                        className="relative w-full max-w-2xl h-[min(56vh,500px)] bg-neutral-900 rounded-none shadow-2xl p-1.5 border border-border transition-transform duration-300 ease-out shrink-0"
                        style={{
                          transform: `scale(${zoomLevel}) rotate(${rotation}deg)`,
                          transformOrigin: "center center",
                        }}
                      >
                        <div className="relative w-full h-full">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={selectedCert.certificateImage}
                            alt={`Official Certificate for ${selectedCert.title} - ${selectedCert.detail}`}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </div>

                      {selectedCert.metadata && (
                        <div className="max-w-3xl w-full border border-border bg-surface p-4 text-xs space-y-1.5 shrink-0">
                          <div className="flex flex-wrap gap-x-4 gap-y-1 text-foreground/85">
                            {selectedCert.metadata.achievement && (
                              <span><strong>Achievement:</strong> {selectedCert.metadata.achievement}</span>
                            )}
                            {selectedCert.metadata.team && (
                              <span><strong>Team:</strong> {selectedCert.metadata.team}</span>
                            )}
                            {selectedCert.metadata.recipient && (
                              <span><strong>Recipient:</strong> {selectedCert.metadata.recipient}</span>
                            )}
                            {selectedCert.metadata.candidate && (
                              <span><strong>Candidate:</strong> {selectedCert.metadata.candidate}</span>
                            )}
                            {selectedCert.metadata.score && (
                              <span><strong>Score:</strong> {selectedCert.metadata.score}</span>
                            )}
                          </div>
                          {selectedCert.metadata.signatories && (
                            <p className="text-muted-foreground font-mono text-[11px]">
                              Signatories: {selectedCert.metadata.signatories.join(" · ")}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="w-full h-full min-h-[400px] bg-neutral-900 border border-border flex flex-col">
                      <object
                        data={`${selectedCert.pdfUrl}#toolbar=1&navpanes=0`}
                        type="application/pdf"
                        className="w-full h-full flex-1"
                      >
                        <div className="p-8 text-center flex flex-col items-center justify-center h-full space-y-4">
                          <FileSpreadsheet className="w-12 h-12 text-muted-foreground" aria-hidden="true" />
                          <p className="text-muted-foreground text-sm font-mono">
                            Embedded PDF reader not supported on this browser or mobile device.
                          </p>
                          <a
                            href={selectedCert.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-foreground text-background font-mono text-xs font-semibold uppercase tracking-wider hover:bg-accent hover:text-accent-foreground"
                          >
                            <ExternalLink className="w-4 h-4" aria-hidden="true" />
                            <span>Open PDF Directly</span>
                          </a>
                        </div>
                      </object>
                    </div>
                  )
                ) : (
                  /* Digital Credential Verification Foil */
                  <div className="max-w-md w-full border border-border bg-surface p-8 text-center space-y-5 shadow-xl">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 border border-accent/30 text-accent mx-auto">
                      <Award className="w-8 h-8" aria-hidden="true" />
                    </div>
                    <div className="space-y-2">
                      <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">
                        {selectedCert.category || "Verified Credential"}
                      </span>
                      <h3 className="text-xl font-bold text-foreground">
                        {selectedCert.title}
                      </h3>
                      <p className="text-sm font-medium text-foreground/85">
                        {selectedCert.detail}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-border space-y-1.5 text-xs font-mono text-muted-foreground text-left">
                      <p><span className="text-foreground font-semibold">Issuer:</span> {selectedCert.issuer}</p>
                      <p><span className="text-foreground font-semibold">Year:</span> {selectedCert.year}</p>
                      {selectedCert.certificateId && (
                        <p><span className="text-foreground font-semibold">Certificate ID:</span> {selectedCert.certificateId}</p>
                      )}
                    </div>
                    {selectedCert.externalUrl && (
                      <div className="pt-3">
                        <a
                          href={selectedCert.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-foreground text-background font-mono text-xs uppercase tracking-wider font-semibold hover:bg-accent hover:text-accent-foreground transition-colors"
                        >
                          <span>Verify Official Credly Record</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Modal Bottom Metadata & Verification Status Bar */}
              <div className="px-5 py-3 border-t border-border bg-background flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-muted-foreground shrink-0">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 text-accent">
                    <ShieldCheck className="w-4 h-4 text-accent" aria-hidden="true" />
                    <span>{selectedCert.externalUrl ? "Credly Record" : "Certificate Record"}</span>
                  </span>
                  <span className="text-border">|</span>
                  <span>
                    Recipient: <strong className="text-foreground">{portfolioData.name}</strong>
                  </span>
                </div>

                <div className="flex items-center gap-4 text-[11px]">
                  {selectedCert.certificateImage ? (
                    <span className="hidden sm:inline">
                      Shortcuts: <kbd className="px-1 border border-border bg-muted text-foreground">+</kbd> / <kbd className="px-1 border border-border bg-muted text-foreground">-</kbd> (Zoom), <kbd className="px-1 border border-border bg-muted text-foreground">R</kbd> (Rotate), <kbd className="px-1 border border-border bg-muted text-foreground">ESC</kbd> (Close)
                    </span>
                  ) : (
                    <span className="hidden sm:inline">
                      Press <kbd className="px-1 border border-border bg-muted text-foreground">ESC</kbd> to close
                    </span>
                  )}
                  <span className="sm:hidden text-accent">Tap outside to close</span>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
