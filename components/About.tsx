import Link from "next/link";
import { portfolioData, SECTION_NUMBERS } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { GraduationCap, Code2, Layers, Cpu, ArrowUpRight } from "lucide-react";

interface AboutProps {
  variant?: "home" | "full";
}

export function About({ variant = "home" }: AboutProps) {
  const { about } = portfolioData;

  const detailIcons: Record<string, React.ReactNode> = {
    Education: <GraduationCap className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />,
    "Primary Focus": <Code2 className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />,
    Expansion: <Layers className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />,
  };

  if (variant === "home") {
    return (
      <div className="w-full">
        <SectionHeader
          number={SECTION_NUMBERS.about}
          title="About Me"
          subtitle="Independent Freelance Web Developer · Practical Digital Products"
        />

        <div className="border border-border bg-surface p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-colors">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              <span className="text-accent font-semibold">Available for Freelance</span>
              <span aria-hidden="true">·</span>
              <span>Chennai, India</span>
            </div>
            <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
              I&apos;m Akash Prabhu P, an independent freelance web developer focused on building responsive business websites, landing pages, personal portfolios, and practical full-stack web applications using React, Next.js, TypeScript, and Tailwind CSS.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-5 py-3 border border-border bg-background font-mono text-xs uppercase tracking-wider font-semibold text-foreground hover:border-accent hover:text-accent transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none whitespace-nowrap"
            >
              <span>Know More About Me</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* ── Section Header ────────────────────────────────────────── */}
      <SectionHeader
        number={SECTION_NUMBERS.about}
        title="About Me"
        subtitle="Client Value · Practical Capabilities · Engineering Foundation"
      />

      {/* ── Editorial Asymmetric Composition ──────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        {/* Left Column: Structured Profile Dossier */}
        <aside aria-label="Key background information" className="lg:col-span-5 space-y-4">
          {/* Editorial Lead Card */}
          <div className="relative border border-border bg-surface p-4 sm:p-5 space-y-3.5 overflow-hidden transition-colors">
            <div className="absolute top-0 left-0 w-1 h-full bg-accent" aria-hidden="true" />

            <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground uppercase tracking-widest pb-2.5 border-b border-border">
              <span>Engineering Dossier</span>
              <span className="text-accent font-semibold">Available for Freelance</span>
            </div>

            <div className="space-y-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block mb-0.5">
                  Core Discipline
                </span>
                <p className="text-sm sm:text-base font-bold text-foreground tracking-tight">
                  Computer Science &amp; Engineering
                </p>
              </div>

              {about.details.map((detail) => (
                <div key={detail.label} className="border-t border-border/70 pt-2.5 space-y-0.5">
                  <div className="flex items-center gap-2">
                    {detailIcons[detail.label] || <Cpu className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />}
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                      {detail.label}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-foreground/90 pl-6">
                    {detail.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Column: Narrative & Snapshot */}
        <div className="lg:col-span-7 space-y-5">
          {/* Narrative Paragraphs */}
          <div className="space-y-4 max-w-2xl text-sm sm:text-base text-foreground/85 leading-relaxed font-normal">
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>
                {paragraph}
              </p>
            ))}
          </div>

          {/* Engineering Snapshot Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-border">
            <div className="p-3 sm:p-3.5 border border-border bg-surface transition-colors">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block mb-0.5">
                Degree Track
              </span>
              <span className="font-mono text-xs sm:text-sm font-semibold text-foreground">
                B.E. CSE (2024-28)
              </span>
            </div>
            <div className="p-3 sm:p-3.5 border border-border bg-surface transition-colors">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block mb-0.5">
                Primary Stack
              </span>
              <span className="font-mono text-xs sm:text-sm font-semibold text-accent">
                React · Next.js · TS
              </span>
            </div>
            <div className="p-3 sm:p-3.5 border border-border bg-surface transition-colors col-span-2 sm:col-span-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block mb-0.5">
                Backend &amp; APIs
              </span>
              <span className="font-mono text-xs sm:text-sm font-semibold text-foreground">
                Node.js · REST · DBs
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
