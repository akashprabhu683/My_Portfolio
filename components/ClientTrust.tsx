import { SectionHeader } from "@/components/SectionHeader";
import { SECTION_NUMBERS } from "@/data/portfolio";

const PAYMENT_TERMS = [
  {
    number: "01",
    title: "Requirement & Scope Confirmation",
    description:
      "Requirements, pages, and expected deliverables are confirmed before work begins.",
  },
  {
    number: "02",
    title: "Written Quotation & Payment Stages",
    description:
      "A written quotation is provided and payment stages are agreed before development starts.",
  },
  {
    number: "03",
    title: "Out-of-Scope & Hosting Expenses",
    description:
      "Out-of-scope requests carry additional charges. Domain registration and hosting expenses are handled separately.",
  },
  {
    number: "04",
    title: "Final Review, Handover & Support",
    description:
      "Final review and handover follow the agreed terms, with post-handover bug-fix support.",
  },
];

export function ClientTrust() {
  return (
    <div className="w-full">
      <SectionHeader
        number={SECTION_NUMBERS.clientTrust}
        title="Process & Payment Terms"
        subtitle="Clear Scope · Written Quotation · Post-Handover Support"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 border border-border bg-surface">
        <div className="lg:col-span-5 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-widest text-accent font-semibold">
              Post-Handover Support Policy
            </span>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight text-foreground uppercase">
              7 Working Days Bug-Fix Support
            </h3>
            <p className="text-sm text-foreground/85 leading-relaxed">
              Genuine developer-caused bugs reported within 7 working days after
              handover are fixed free until resolved.
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Sundays, government/public holidays and locally agreed special
              occasions or event days are excluded from working-day
              calculations.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border">
          {PAYMENT_TERMS.map((item, idx) => (
            <div
              key={item.number}
              className={`p-5 sm:p-6 space-y-2 ${
                idx >= 2 ? "sm:border-t sm:border-border" : ""
              }`}
            >
              <span className="font-mono text-xs text-accent font-bold tracking-widest block">
                {item.number}
              </span>
              <h4 className="text-sm sm:text-base font-bold tracking-tight text-foreground">
                {item.title}
              </h4>
              <p className="text-xs text-foreground/80 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
