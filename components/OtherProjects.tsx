"use client";

import Image from "next/image";
import { portfolioData, Project } from "@/data/portfolio";
import { trackProjectDemoClick, trackProjectGithubClick } from "@/lib/analytics";
import {
  ExternalLink,
  Code2,
  Clock,
  Layers,
  ArrowUpRight,
  ShieldCheck,
  GraduationCap,
  BookOpen,
  Dumbbell,
} from "lucide-react";

export function OtherProjects() {
  const otherProjects = portfolioData.projects.filter((p) => !p.featured) as Project[];

  // Icon mapping per project title
  const projectIcons: Record<string, React.ReactNode> = {
    "Privacy Leak Detector": <ShieldCheck className="w-4 h-4 text-accent" aria-hidden="true" />,
    "College Attendance Management Module": <GraduationCap className="w-4 h-4 text-accent" aria-hidden="true" />,
    "Premium Tuition": <BookOpen className="w-4 h-4 text-accent" aria-hidden="true" />,
    "Fitness Freaks": <Dumbbell className="w-4 h-4 text-accent" aria-hidden="true" />,
  };

  return (
    <div className="w-full">
      {/* ── Section Header ────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-12 sm:mb-16 border-b border-border pb-6">
        <div className="flex items-center gap-3">
          <span
            className="font-mono text-xs text-accent uppercase tracking-widest font-semibold"
            aria-hidden="true"
          >
            04 —
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground uppercase">
            Other Projects
          </h2>
        </div>
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
          Hackathons · Academic Systems · Responsive Interfaces
        </p>
      </div>

      {/* ── Editorial Asymmetric 2-Column Grid ─────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
        {otherProjects.map((project, idx) => {
          const isDev = project.status === "In Development";
          const hasImage = Boolean(project.image);
          const displayUrl = project.liveUrl
            ? project.liveUrl.replace("https://", "")
            : project.githubUrl
            ? project.githubUrl.replace("https://", "")
            : "internal.academic.module";

          return (
            <article
              key={project.title}
              aria-labelledby={`project-title-${idx}`}
              className="group border border-border bg-surface flex flex-col justify-between overflow-hidden transition-all duration-300 hover:border-accent/40 hover:shadow-md"
            >
              {/* Top Accent Indicator */}
              <div
                className={`h-1 w-full transition-colors duration-300 ${
                  isDev ? "bg-amber-500/50" : "bg-transparent group-hover:bg-accent"
                }`}
                aria-hidden="true"
              />

              {/* ── Visual Frame: Browser Window or Blueprint Mockup ── */}
              <div className="border-b border-border bg-muted/20 p-3.5 sm:p-5">
                <div className="w-full bg-background border border-border overflow-hidden">
                  {/* Browser Window Header */}
                  <div className="flex items-center justify-between font-mono text-[10px] sm:text-[11px] text-muted-foreground border-b border-border px-3 py-2 bg-muted/30">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="w-2 h-2 rounded-full bg-rose-500/70" aria-hidden="true" />
                      <span className="w-2 h-2 rounded-full bg-amber-500/70" aria-hidden="true" />
                      <span className="w-2 h-2 rounded-full bg-emerald-500/70" aria-hidden="true" />
                      <span className="ml-2 truncate max-w-[160px] sm:max-w-[220px] text-foreground/75 font-mono select-none">
                        {displayUrl}
                      </span>
                    </div>

                    {/* Status Badge in Chrome */}
                    <div className="flex items-center gap-1.5 shrink-0 pl-2">
                      {isDev ? (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-amber-500 font-medium">
                          <Clock className="w-2.5 h-2.5" aria-hidden="true" />
                          <span>In Dev</span>
                        </span>
                      ) : project.liveUrl ? (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-accent font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
                          <span>Live</span>
                        </span>
                      ) : (
                        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          Repository
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Screenshot Display or Architecture Blueprint */}
                  {hasImage && project.image ? (
                    <div className="relative w-full aspect-[16/10] bg-muted/40 overflow-hidden">
                      <Image
                        src={project.image}
                        alt={`Screenshot of ${project.title}`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
                      />
                    </div>
                  ) : (
                    /* In Development Architectural Blueprint (College Attendance) */
                    <div className="relative w-full aspect-[16/10] bg-muted/10 p-6 flex flex-col justify-between border-t border-border/30">
                      <div className="flex items-start justify-between">
                        <div className="p-2 bg-amber-500/10 border border-amber-500/25 text-amber-500">
                          <Clock className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 bg-amber-500/10 text-amber-500 border border-amber-500/20 font-semibold">
                          System Blueprint
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                          Target Architecture:
                        </p>
                        <p className="font-mono text-xs text-foreground/90 font-medium leading-relaxed">
                          Role-Based Access Control · Period-Wise Attendance · Timetable Integration · HOD &amp; Faculty Portals
                        </p>
                      </div>

                      <div className="pt-3 border-t border-dashed border-border/70 flex items-center justify-between font-mono text-[10px] text-muted-foreground">
                        <span>Database: Relational Schema</span>
                        <span>Private Module</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* ── Content & Project Dossier ──────────────────────── */}
              <div className="p-5 sm:p-7 lg:p-8 flex-1 flex flex-col justify-between">
                <div>
                  {/* Category + Event/Role Badges */}
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold px-2 py-0.5 bg-accent/10 border border-accent/20">
                      {project.category}
                    </span>
                    {project.event && (
                      <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        {"//"} {project.event}
                      </span>
                    )}
                    {project.role && !project.event && (
                      <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        {"//"} {project.role}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="shrink-0">{projectIcons[project.title] || <Layers className="w-4 h-4 text-accent" />}</span>
                    <h3
                      id={`project-title-${idx}`}
                      className="text-xl sm:text-2xl font-bold tracking-tight text-foreground"
                    >
                      {project.title}
                    </h3>
                  </div>

                  {/* Description */}
                  {project.description && (
                    <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-normal mb-5">
                      {project.description}
                    </p>
                  )}

                  {/* Specific Hackathon / Integration Contributions if present */}
                  {project.contribution && project.contribution.length > 0 && (
                    <div className="mb-5 pt-4 border-t border-border space-y-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-accent font-semibold block">
                        Applied Contribution:
                      </span>
                      <ul className="space-y-1.5 font-sans text-xs text-foreground/75 leading-relaxed">
                        {project.contribution.slice(0, 3).map((c, cIdx) => (
                          <li key={cIdx} className="flex items-start gap-2">
                            <span className="font-mono text-[10px] text-accent mt-0.5" aria-hidden="true">
                              ›
                            </span>
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* In Development Clear Banner for Attendance Module */}
                  {isDev && (
                    <div className="p-3 bg-amber-500/10 border border-amber-500/25 mb-4 space-y-1">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-amber-500 font-semibold">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Active Academic Development</span>
                      </div>
                      <p className="text-[11px] text-foreground/75 leading-relaxed">
                        Internal module currently being engineered for campus operations. Not yet publicly deployed or accessible.
                      </p>
                    </div>
                  )}
                </div>

                {/* ── Action Buttons ───────────────────────────────── */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border mt-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        const targetId = `${project.title.toLowerCase().replace(/[^a-z0-9]+/g, "_")}_live`;
                        trackProjectDemoClick(project.title, targetId, "live");
                      }}
                      aria-label={`Open ${project.title} live deployment (opens in new tab)`}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-foreground text-background font-mono text-xs uppercase tracking-wider font-semibold hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-200"
                    >
                      <span>Live Site</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        const targetId = `${project.title.toLowerCase().replace(/[^a-z0-9]+/g, "_")}_repo`;
                        trackProjectGithubClick(project.title, targetId);
                      }}
                      aria-label={`View ${project.title} source code on GitHub (opens in new tab)`}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border border-border bg-background text-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:border-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-200"
                    >
                      <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Source Code</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}

                  {isDev && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-2 bg-muted/60 text-muted-foreground font-mono text-xs uppercase tracking-wider border border-border">
                      <Clock className="w-3 h-3 text-amber-500" aria-hidden="true" />
                      <span>Private Repository · In Progress</span>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
