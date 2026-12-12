import { SectionHeader } from "@/components/SectionHeader";
import { SECTION_NUMBERS } from "@/data/portfolio";

const processSteps = [
  {
    step: "01",
    title: "Enquiry & Discovery",
    description:
      "Initial enquiry, requirement discovery, and scope definition based on your business goals.",
  },
  {
    step: "02",
    title: "Quotation & Agreement",
    description:
      "Written quotation and written agreement confirming deliverables, scope, and payment stages.",
  },
  {
    step: "03",
    title: "Design, Build & Test",
    description:
      "Interface design, development, and responsive/functional testing across devices.",
  },
  {
    step: "04",
    title: "Review, Handover & Support",
    description:
      "Client review, final handover, deployment, and post-handover bug-fix support.",
  },
];

export function Process() {
  return (
    <div className="w-full">
      <SectionHeader
        number={SECTION_NUMBERS.process}
        title="Development Process"
        subtitle="Enquiry · Scope & Agreement · Build & Handover"
      />

      {/* Compact 4-Stage Workflow Strip covering all 11 steps */}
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
    </div>
  );
}
