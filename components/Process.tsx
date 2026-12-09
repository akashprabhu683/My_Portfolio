import { SectionHeader } from "@/components/SectionHeader";
import { SECTION_NUMBERS } from "@/data/portfolio";
import { ShieldCheck } from "lucide-react";

const processSteps = [
  {
    step: "01",
    title: "Understand",
    description: "Discuss the business, goals, and requirements.",
  },
  {
    step: "02",
    title: "Plan",
    description: "Define scope, pages, features, and timeline.",
  },
  {
    step: "03",
    title: "Build & Test",
    description: "Implement the website and check responsiveness and functionality.",
  },
  {
    step: "04",
    title: "Deliver",
    description: "Final review, handover, and deployment according to the agreed scope.",
  },
];

const confidenceNotes = [
  "Project scope and pricing are agreed before work begins.",
  "Progress updates are provided during development.",
  "Revisions are handled according to the agreed scope.",
  "Final handover follows the agreed payment terms.",
];

export function Process() {
  return (
    <div className="w-full">
      <SectionHeader
        number={SECTION_NUMBERS.process}
        title="Development Process"
        subtitle="Clear Workflow · Scope Alignment · Reliable Delivery"
      />

      {/* Compact 4-Step Process Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-border bg-surface divide-y sm:divide-y-0 sm:divide-x divide-border">
        {processSteps.map((item) => (
          <div key={item.step} className="p-5 space-y-1.5">
            <span className="font-mono text-xs text-accent font-bold tracking-widest block">
              {item.step}
            </span>
            <h3 className="text-base font-bold tracking-tight text-foreground uppercase">
              {item.title}
            </h3>
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      {/* Compact Client Confidence Note */}
      <div className="mt-6 border border-border bg-surface p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start gap-3">
        <ShieldCheck
          className="w-4 h-4 text-accent shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="space-y-1.5">
          <span className="font-mono text-xs uppercase tracking-wider font-semibold text-foreground block">
            Working Terms &amp; Client Confidence
          </span>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 font-mono text-xs text-muted-foreground">
            {confidenceNotes.map((note) => (
              <li key={note}>• {note}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
