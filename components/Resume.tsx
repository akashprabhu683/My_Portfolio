"use client";

import Link from "next/link";
import { portfolioData, SECTION_NUMBERS } from "@/data/portfolio";
import { trackResumeDownload, trackCVView } from "@/lib/analytics";
import {
  Download,
  FileText,
  Briefcase,
  GraduationCap,
  ArrowUpRight,
  Building2,
  Calendar,
  MapPin,
  CheckCircle2,
} from "lucide-react";

export function Resume({ compact = false }: { compact?: boolean }) {
  const { experience, education, resumeUrl, cvUrl } = portfolioData;

  return (
    <div className="w-full">
      {/* ── Section Header ────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 sm:mb-10 border-b border-border pb-4">
        <div>
          <div className="flex items-center gap-3 mb-1.5">
            <span
              className="font-mono text-xs text-accent uppercase tracking-widest font-semibold"
              aria-hidden="true"
            >
              {SECTION_NUMBERS.resume} —
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground uppercase">
              Resume &amp; Experience
            </h2>
          </div>
          <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
            Practical Contributions · Engineering Education · Verified Credentials
          </p>
        </div>

        {/* ── Prominent Download Actions ───────────────────────────── */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={resumeUrl}
            download="Akash_Prabhu_Resume.pdf"
            onClick={() => trackResumeDownload("Akash_Prabhu_Resume.pdf")}
            aria-label={`Download ${portfolioData.name}'s official Resume in PDF format`}
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-foreground text-background font-mono text-xs uppercase tracking-wider font-semibold hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-200 shadow-sm"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download Resume</span>
          </a>

          <a
            href={cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCVView("Akash_Prabhu_CV.pdf")}
            aria-label={`View ${portfolioData.name}'s comprehensive Curriculum Vitae PDF in a new tab`}
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-border bg-surface text-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:border-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-200"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Curriculum Vitae</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <Link
            href="/about"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 font-mono text-xs uppercase tracking-wider font-semibold text-accent hover:underline focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
          >
            <span>Full Background</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* ── Editorial Asymmetric 2-Column Layout ───────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        
        {/* Left Column (7 cols): Professional Work & Project Experience */}
        <section aria-label="Professional and Project Experience" className="lg:col-span-7 space-y-8">
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-accent/10 border border-accent/25 text-accent">
                <Briefcase className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
                Professional &amp; Project Experience
              </h3>
            </div>
            <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-widest hidden sm:inline">
              Practical Engagement
            </span>
          </div>

          {/* Timeline Stream */}
          <div className="relative pl-6 sm:pl-8 border-l border-border space-y-10 sm:space-y-12">
            {experience.map((item, idx) => (
              <article
                key={idx}
                className="relative group space-y-3"
              >
                {/* Timeline Node Marker */}
                <div
                  className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-background bg-accent ring-4 ring-accent/10 transition-transform duration-300 group-hover:scale-125 motion-reduce:transform-none"
                  aria-hidden="true"
                />

                {/* Header: Role & Period */}
                <div className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-lg sm:text-xl font-bold tracking-tight text-foreground group-hover:text-accent transition-colors">
                      {item.role}
                    </h4>
                    {item.period && (
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-accent font-semibold px-2 py-0.5 bg-accent/10 border border-accent/20">
                        <Calendar className="w-3 h-3" aria-hidden="true" />
                        <span>{item.period}</span>
                      </span>
                    )}
                  </div>

                  {/* Company & Location */}
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5 text-foreground font-semibold">
                      <Building2 className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                      {item.company}
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>
                </div>

                {/* Highlights List */}
                <ul className="space-y-2.5 pt-2">
                  {item.highlights.map((point, pIdx) => (
                    <li
                      key={pIdx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/85 leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-accent shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Right Column (5 cols): Education & Credentials */}
        <section aria-label="Education and Academic Background" className="lg:col-span-5 space-y-8">
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-accent/10 border border-accent/25 text-accent">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
                Academic Background
              </h3>
            </div>
            <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-widest hidden sm:inline">
              Anna University
            </span>
          </div>

          <div className="space-y-6">
            {(compact ? education.slice(0, 1) : education).map((edu, idx) => {
              const isEngineering = edu.degree.includes("Bachelor of Engineering");

              return (
                <div
                  key={idx}
                  className={`p-6 border transition-all duration-300 ${
                    isEngineering
                      ? "border-accent/40 bg-surface shadow-sm"
                      : "border-border bg-surface/50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] font-semibold text-accent uppercase tracking-wider">
                      {edu.period}
                    </span>
                    {isEngineering && (
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 bg-accent/10 text-accent border border-accent/20 font-semibold">
                        Primary Degree
                      </span>
                    )}
                  </div>

                  <h4 className="text-base sm:text-lg font-bold text-foreground tracking-tight mb-2">
                    {edu.degree}
                  </h4>

                  <p className="text-xs sm:text-sm font-medium text-foreground/90 font-mono mb-1">
                    {edu.institution}
                  </p>

                  <p className="text-xs text-muted-foreground font-mono flex items-center gap-1.5 mb-3">
                    <MapPin className="w-3 h-3 text-muted-foreground" aria-hidden="true" />
                    <span>{edu.location}</span>
                  </p>

                  {edu.details && (
                    <div className="pt-3 border-t border-border flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-accent px-2 py-0.5 bg-accent/10 border border-accent/25">
                        {edu.details}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Engineering Dossier Notice or Compact Link */}
            {compact ? (
              <div className="p-5 border border-border bg-surface flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-muted-foreground">
                  Full academic history &amp; coursework
                </span>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-accent font-semibold hover:underline shrink-0"
                >
                  <span>About Me</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <div className="p-5 border border-dashed border-border bg-muted/20 space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent font-semibold block">
                  Academic Scope &amp; Regulation
                </span>
                <p className="text-xs text-foreground/80 leading-relaxed font-normal">
                  Studying under Anna University Regulation 2021 syllabus, combining core computer science principles (data structures, algorithms, databases, computer architecture) with self-directed modern web and full-stack development practice.
                </p>
              </div>
            )}
          </div>
        </section>

      </div>
    </div>
  );
}
