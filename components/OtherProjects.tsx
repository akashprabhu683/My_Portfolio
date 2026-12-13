"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { portfolioData, Project, SECTION_NUMBERS } from "@/data/portfolio";
import { trackProjectDemoClick, trackProjectGithubClick } from "@/lib/analytics";
import { SectionHeader } from "@/components/SectionHeader";
import {
  ExternalLink,
  Code2,
  Clock,
  ArrowUpRight,
  Layers,
  Globe,
  ChevronDown,
} from "lucide-react";

function ProjectCard({
  project,
  idx,
  headingLevel = "h3",
}: {
  project: Project;
  idx: number;
  headingLevel?: "h3" | "h4";
}) {
  const [expanded, setExpanded] = useState(false);
  const isDev = project.status === "In Development" || project.status === "In Progress";
  const caseStudyId = `case-study-${project.projectGroup || "other"}-${idx}`;
  const CardHeading = headingLevel;

  return (
    <article
      className="group border border-border bg-surface flex flex-col justify-between overflow-hidden transition-colors hover:border-accent/40"
      aria-labelledby={`project-title-${project.projectGroup || "other"}-${idx}`}
    >
      <div>
        {/* Top Meta Bar */}
        <div className="px-4 py-2.5 border-b border-border bg-background/60 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Layers className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground font-semibold truncate">
              {project.classification || project.category}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {project.isDemo ? (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 bg-accent/10 text-accent border border-accent/25 font-semibold">
                {project.classification === "Self-Initiated Concept" ? "Concept" : "Template / Demo"}
              </span>
            ) : isDev ? (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-amber-500 font-medium">
                <Clock className="w-2.5 h-2.5" aria-hidden="true" />
                <span>In Progress</span>
              </span>
            ) : project.liveUrl ? (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-accent font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span>Hosted Preview</span>
              </span>
            ) : (
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Development Record
              </span>
            )}
          </div>
        </div>

        {/* Genuine Screenshot or Minimal One-Line Status Preview */}
        {project.image ? (
          <div className="relative w-full aspect-[16/9] bg-muted/40 overflow-hidden border-b border-border">
            <Image
              src={project.image}
              alt={`${project.title} homepage hero preview`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
            />
          </div>
        ) : (
          <div className="w-full aspect-[16/9] bg-background/50 border-b border-border flex items-center justify-center px-6">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground text-center">
              {project.statusPreview || (isDev ? "In active development" : "Collaborative development")}
            </span>
          </div>
        )}

        {/* Content Body */}
        <div className="p-5 sm:p-6 space-y-3">
          {project.role && (
            <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold block">
              {project.role}
            </span>
          )}

          <CardHeading
            id={`project-title-${project.projectGroup || "other"}-${idx}`}
            className="text-lg sm:text-xl font-bold tracking-tight text-foreground"
          >
            {project.title}
          </CardHeading>

          {project.description && (
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
              {project.description}
            </p>
          )}

          {project.contribution && project.contribution.length > 0 && (
            <details className="group/details border-t border-border pt-3 mt-3">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-wider text-accent font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                <span>My contributions</span>
                <span className="text-muted-foreground transition-transform group-open/details:rotate-45" aria-hidden="true">+</span>
              </summary>
              <ul className="mt-3 space-y-2 pl-4 list-disc marker:text-accent text-xs sm:text-sm text-foreground/80 leading-relaxed">
                {project.contribution.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          )}

          {/* Technologies */}
          {project.technologies && project.technologies.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider border border-border bg-background text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* Progressive Disclosure Case Study */}
          {project.caseStudy && (
            <div className="pt-2">
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={caseStudyId}
                onClick={() => setExpanded((prev) => !prev)}
                className="cursor-pointer inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent hover:underline focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none font-semibold"
              >
                <span>{expanded ? "Hide Case Study" : "Read Case Study"}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    expanded ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div
                id={caseStudyId}
                hidden={!expanded}
                className="mt-3 p-4 border border-border bg-background/70 space-y-3 text-xs leading-relaxed"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block font-semibold">
                    Overview &amp; Purpose
                  </span>
                  <p className="text-foreground/85 mt-0.5">
                    {project.caseStudy.overview} {project.caseStudy.purpose}
                  </p>
                </div>

                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block font-semibold">
                    My Role &amp; Contributions
                  </span>
                  <ul className="mt-1 space-y-1 text-foreground/85 list-disc list-inside">
                    {project.caseStudy.roleAndContributions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-border/70">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block font-semibold">
                      Technical Stack
                    </span>
                    <p className="text-foreground/85 mt-0.5">
                      {project.caseStudy.technicalStack}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block font-semibold">
                      Status
                    </span>
                    <p className="text-accent font-medium mt-0.5">
                      {project.caseStudy.statusOutcome}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-border flex flex-wrap items-center gap-3">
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
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-foreground text-background font-mono text-xs uppercase tracking-wider font-semibold hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-200"
          >
            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Live Preview</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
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
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 border border-border bg-background text-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:border-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-200"
          >
            <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Source Code</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
        )}

        {!project.liveUrl && !project.githubUrl && (
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            {isDev ? "In Development · Private Repository" : "Collaborative Product"}
          </span>
        )}
      </div>
    </article>
  );
}

export function OtherProjects({ variant = "all" }: { variant?: "selected" | "remaining" | "all" }) {
  const allNonFeatured = portfolioData.projects.filter((p) => !p.featured);
  const isSelectedProject = (p: Project) =>
    p.title.startsWith("TimberCraft") || p.title.startsWith("Medislot");

  if (variant === "selected") {
    const selectedProjects = allNonFeatured.filter(isSelectedProject);

    return (
      <div className="w-full">
        <SectionHeader
          number={SECTION_NUMBERS.projects}
          title="Selected Projects"
          subtitle="Business Website Demo · Full-Stack Web Application"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {selectedProjects.map((project, idx) => (
            <ProjectCard key={project.title} project={project} idx={idx} headingLevel="h3" />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border bg-surface text-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:border-accent hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-200"
          >
            <span>View All Projects</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  const scopedProjects =
    variant === "remaining"
      ? allNonFeatured.filter((p) => !isSelectedProject(p))
      : allNonFeatured;

  const businessDemos = scopedProjects.filter(
    (p) => p.projectGroup === "business-demo"
  );
  const webApps = scopedProjects.filter(
    (p) => p.projectGroup === "web-app"
  );

  return (
    <div className="w-full">
      {variant !== "remaining" && (
        <SectionHeader
          number={SECTION_NUMBERS.projects}
          title="Projects & Case Studies"
          subtitle="Business Website Demos · Web Applications · Collaborative Products"
        />
      )}

      <div className="space-y-12 sm:space-y-14">
        {/* ── Category 1: Business Websites & Digital Experiences ───── */}
        <div className="space-y-5">
          <div className="space-y-1">
            {variant === "remaining" ? (
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-foreground uppercase">
                Business Websites &amp; Digital Experiences
              </h2>
            ) : (
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground uppercase">
                Business Websites &amp; Digital Experiences
              </h3>
            )}
            <p className="text-xs sm:text-sm text-muted-foreground">
              Collaborative client landing pages, website templates, and self-initiated concept builds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {businessDemos.map((project, idx) => (
              <ProjectCard
                key={project.title}
                project={project}
                idx={idx}
                headingLevel={variant === "remaining" ? "h3" : "h4"}
              />
            ))}
          </div>
        </div>

        {/* ── Category 2: Web Applications & Software Products ────── */}
        <div className="space-y-5">
          <div className="space-y-1">
            {variant === "remaining" ? (
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-foreground uppercase">
                Web Applications &amp; Software Products
              </h2>
            ) : (
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground uppercase">
                Web Applications &amp; Software Products
              </h3>
            )}
            <p className="text-xs sm:text-sm text-muted-foreground">
              Institutional ERP systems, internship task builds, and practical skills assessment applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {webApps.map((project, idx) => (
              <ProjectCard
                key={project.title}
                project={project}
                idx={idx}
                headingLevel={variant === "remaining" ? "h3" : "h4"}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
