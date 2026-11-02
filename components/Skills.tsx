import { portfolioData } from "@/data/portfolio";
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
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-12 sm:mb-16 border-b border-border pb-6">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold" aria-hidden="true">
            02 —
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground uppercase">
            Skills &amp; Technical Scope
          </h2>
        </div>
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
          Capabilities · Tooling · Practical Focus
        </p>
      </div>

      {/* ── Editorial 4-Column Grid ──────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-stretch">
        {skillGroups.map((group, groupIdx) => {
          const meta = categoryMeta[groupIdx] || {
            status: "Competency",
            description: "",
            badgeColor: "border-border text-muted-foreground bg-muted/30",
          };

          return (
            <div
              key={group.title}
              className="group relative flex flex-col justify-between border border-border bg-surface p-6 sm:p-7 transition-all duration-300 hover:border-accent/40"
            >
              {/* Subtle top accent line on hover */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px] bg-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              />

              {/* Top: Category Numbering & Title */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-border/80">
                  <span className="font-mono text-xs font-bold text-accent tracking-widest" aria-hidden="true">
                    0{groupIdx + 1}
                  </span>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border ${meta.badgeColor}`}
                  >
                    {meta.status}
                  </span>
                </div>

                <h3 className="text-base font-bold text-foreground tracking-tight mb-2">
                  {group.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-6 font-normal min-h-[2.5rem]">
                  {meta.description}
                </p>

                {/* Items List */}
                <ul className="space-y-2.5" aria-label={`${group.title} items`}>
                  {group.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center gap-3 p-2 -mx-2 rounded-none transition-colors duration-200 hover:bg-muted/40"
                    >
                      <div
                        className="w-5 h-5 flex items-center justify-center shrink-0 opacity-80 group-hover:opacity-100 transition-opacity"
                        aria-hidden="true"
                      >
                        <TechIcon name={skill.iconName} className="w-4 h-4" />
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-foreground/90 tracking-tight">
                        {skill.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom: Item Count Context */}
              <div className="mt-8 pt-4 border-t border-border/60 flex items-center justify-between font-mono text-[11px] text-muted-foreground">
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
