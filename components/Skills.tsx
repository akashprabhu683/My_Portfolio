import { portfolioData, SECTION_NUMBERS } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { TechIcon } from "@/components/TechIcon";

export function Skills() {
  const { skillGroups } = portfolioData;

  // Honest status labels based on Akash's profile:
  // - Category 1 (Core Web): Active Foundation
  // - Category 2 (Frontend): Primary Focus
  // - Category 3 (Backend & DB): Project Learning & Expansion
  // - Category 4 (Programming & Practices): Applied Practices
  const categoryMeta: Record<
    number,
    { status: string; description: string; badgeColor: string }
  > = {
    0: {
      status: "Active Foundation",
      description: "Standards-based markup, styling, and collaboration tooling",
      badgeColor: "border-accent/30 bg-accent/10 text-accent",
    },
    1: {
      status: "Primary Focus",
      description: "Modern component architecture and responsive interfaces",
      badgeColor: "border-accent/40 bg-accent/15 text-accent",
    },
    2: {
      status: "Project Learning",
      description: "APIs, server runtimes, and databases explored through hands-on builds",
      badgeColor: "border-border text-muted-foreground bg-muted/30",
    },
    3: {
      status: "Applied Practices",
      description: "Development discipline, debugging, and AI-assisted workflows",
      badgeColor: "border-border text-muted-foreground bg-muted/30",
    },
  };

  return (
    <div className="w-full">
      {/* ── Section Header ────────────────────────────────────────── */}
      <SectionHeader
        number={SECTION_NUMBERS.skills}
        title="Skills & Technical Scope"
        subtitle="Capabilities · Tooling · Practical Focus"
      />

      {/* ── Editorial 2×2 Equal Grid ──────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 md:auto-rows-fr gap-5 lg:gap-6 items-stretch">
        {skillGroups.map((group, groupIdx) => {
          const meta = categoryMeta[groupIdx] || {
            status: "Competency",
            description: "",
            badgeColor: "border-border text-muted-foreground bg-muted/30",
          };

          return (
            <div
              key={group.title}
              className="group relative flex h-full flex-col justify-between border border-border bg-surface p-5 sm:p-6 transition-all duration-300 hover:border-accent/40"
            >
              {/* Subtle top accent line on hover */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px] bg-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              />

              {/* Top: Category Numbering & Title */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-3.5 pb-2.5 border-b border-border/80">
                  <span className="font-mono text-xs font-bold text-accent tracking-widest" aria-hidden="true">
                    0{groupIdx + 1}
                  </span>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border ${meta.badgeColor}`}
                  >
                    {meta.status}
                  </span>
                </div>

                <h3 className="text-base font-bold text-foreground tracking-tight mb-1.5">
                  {group.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4 font-normal">
                  {meta.description}
                </p>

                {/* Items Wrap */}
                <ul className="flex flex-wrap gap-2" aria-label={`${group.title} items`}>
                  {group.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="inline-flex items-center gap-2 px-2.5 py-1.5 border border-border/80 bg-background/60 transition-colors duration-200 hover:border-accent/40 hover:bg-muted/40"
                    >
                      <div
                        className="w-4 h-4 flex items-center justify-center shrink-0 opacity-85 group-hover:opacity-100 transition-opacity"
                        aria-hidden="true"
                      >
                        <TechIcon name={skill.iconName} className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-foreground/90 tracking-tight whitespace-normal">
                        {skill.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom: Item Count Context */}
              <div className="mt-5 pt-3 border-t border-border/60 flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                <span>{group.items.length} Technologies</span>
                <span className="w-1.5 h-1.5 bg-accent/60 inline-block" aria-hidden="true" />
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Technical Scope Editorial Note ────────────────────────── */}
      <div className="mt-8 p-4 sm:p-5 border border-border bg-muted/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
          <span className="font-medium text-foreground">Technical Scope Notice</span>
        </div>
        <p className="sm:text-right max-w-xl font-normal leading-relaxed">
          Technologies listed reflect active frontend project usage and practical backend/database learning. Not claimed as senior-level expertise.
        </p>
      </div>
    </div>
  );
}
