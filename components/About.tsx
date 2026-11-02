import { portfolioData } from "@/data/portfolio";
import { GraduationCap, Code2, Layers, Cpu, CheckCircle2 } from "lucide-react";

export function About() {
  const { about } = portfolioData;

  const detailIcons: Record<string, React.ReactNode> = {
    Education: <GraduationCap className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />,
    "Primary Focus": <Code2 className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />,
    Expansion: <Layers className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />,
  };

  return (
    <div className="w-full">
      {/* ── Section Header ────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-12 sm:mb-16 border-b border-border pb-6">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold" aria-hidden="true">
            01 —
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground uppercase">
            About Me
          </h2>
        </div>
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
          Background · Methodology · Engineering Focus
        </p>
      </div>

      {/* ── Editorial Asymmetric Composition ──────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        
        {/* Left Column: Structured Profile Dossier & Highlights */}
        <aside aria-label="Key background information" className="lg:col-span-5 space-y-6">
          {/* Editorial Lead Card */}
          <div className="relative border border-border bg-surface p-6 sm:p-7 space-y-5 overflow-hidden transition-colors">
            <div className="absolute top-0 left-0 w-1 h-full bg-accent" aria-hidden="true" />
            
            <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground uppercase tracking-widest pb-3 border-b border-border">
              <span>Engineering Dossier</span>
              <span className="text-accent font-semibold">Active Student</span>
            </div>

            <div className="space-y-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">
                  Core Discipline
                </span>
                <p className="text-base font-bold text-foreground tracking-tight">
                  Computer Science &amp; Engineering
                </p>
              </div>

              {about.details.map((detail) => (
                <div key={detail.label} className="border-t border-border/70 pt-3.5 space-y-1">
                  <div className="flex items-center gap-2">
                    {detailIcons[detail.label] || <Cpu className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />}
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                      {detail.label}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-foreground/90 pl-6">
                    {detail.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Practical Working Approach Card */}
          <div className="border border-border bg-surface p-6 sm:p-7 space-y-4 transition-colors">
            <div className="flex items-center gap-2 font-mono text-xs text-foreground uppercase tracking-wider font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" aria-hidden="true" />
              <span>Working Approach</span>
            </div>
            
            <ul className="space-y-2.5 font-mono text-xs text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span>Modern component architecture with React, Next.js &amp; TypeScript</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span>AI-assisted development workflow with careful code review &amp; debugging</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span>Team collaboration, version control &amp; structured Git conventions</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span>Active project-driven backend API and database expansion</span>
              </li>
            </ul>
          </div>
        </aside>

        {/* Right Column: Editorial Narrative & Pull Quotes */}
        <div className="lg:col-span-7 space-y-8 pt-1">
          {/* Prominent Editorial Pull-Quote / Thesis */}
          <div className="relative pl-6 sm:pl-8 border-l-2 border-accent py-2">
            <p className="text-lg sm:text-xl lg:text-2xl font-light text-foreground tracking-tight leading-relaxed italic">
              &ldquo;Focused on turning ideas into clean, functional web software while continuously expanding full-stack engineering capabilities.&rdquo;
            </p>
          </div>

          {/* Narrative Paragraphs */}
          <div className="space-y-6 text-base sm:text-lg text-foreground/85 leading-relaxed font-normal">
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Engineering Snapshot Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-border">
            <div className="p-4 border border-border bg-surface transition-colors">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">
                Degree Track
              </span>
              <span className="font-mono text-xs sm:text-sm font-semibold text-foreground">
                B.E. CSE (2024-28)
              </span>
            </div>
            <div className="p-4 border border-border bg-surface transition-colors">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">
                Primary Stack
              </span>
              <span className="font-mono text-xs sm:text-sm font-semibold text-accent">
                React · Next.js · TS
              </span>
            </div>
            <div className="p-4 border border-border bg-surface transition-colors col-span-2 sm:col-span-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">
                Current Learning
              </span>
              <span className="font-mono text-xs sm:text-sm font-semibold text-foreground">
                APIs &amp; Cloud / DBs
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
