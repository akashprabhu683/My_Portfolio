import { SectionHeader } from "@/components/SectionHeader";
import { SECTION_NUMBERS } from "@/data/portfolio";

const PAYMENT_STEPS = [
  {
    number: "01",
    title: "Discuss requirements",
    description:
      "We first discuss your goals, required features, content and expected outcome so the project scope is clear.",
  },
  {
    number: "02",
    title: "50% advance",
    description:
      "Once the requirements and project scope are agreed, a 50% advance payment is due at project initialization.",
  },
  {
    number: "03",
    title: "Development",
    description:
      "Work proceeds according to the agreed project requirements and scope.",
  },
  {
    number: "04",
    title: "Approval & final payment",
    description:
      "You review and test the completed work first. After your approval, the remaining 50% is due before final handover and ownership transfer."
  },
];

export function ClientTrust() {
  return (
    <div className="w-full">
      <SectionHeader
        number={SECTION_NUMBERS.clientTrust}
        title="Clear Process. Clear Payments."
        subtitle="Know what to expect before your project begins"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 border border-border bg-surface">
        <div className="lg:col-span-4 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-between gap-8">
          <div className="space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-widest text-accent font-semibold">
              Payment structure
            </span>
            <h3 className="text-3xl sm:text-4xl font-black tracking-tight text-foreground">
              50<span className="text-accent">/</span>50
            </h3>
            <p className="text-sm text-foreground/85 leading-relaxed">
              Payments are split into a 50% advance and 50% after your approval. You can review and test the completed work before the final payment; final handover and ownership transfer take place after the balance is received.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                At initialization
              </span>
              <strong className="font-mono text-lg text-accent">50%</strong>
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                After approval, before handover
              </span>
              <strong className="font-mono text-lg text-accent">50%</strong>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 p-6 sm:p-8">
          <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-6">
            How a project moves forward
          </h3>
          <ol className="space-y-0">
            {PAYMENT_STEPS.map((step, index) => (
              <li
                key={step.number}
                className={`grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 py-4 ${
                  index < PAYMENT_STEPS.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <span className="font-mono text-sm font-bold text-accent pt-0.5">
                  {step.number}
                </span>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold uppercase tracking-wide text-foreground">
                    {step.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
