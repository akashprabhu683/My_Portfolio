interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle: string;
}

export function SectionHeader({ number, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8 sm:mb-10 border-b border-border pb-4">
      <div className="flex items-center gap-3">
        <span
          className="font-mono text-xs text-accent uppercase tracking-widest font-semibold"
          aria-hidden="true"
        >
          {number} —
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground uppercase">
          {title}
        </h2>
      </div>
      <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
        {subtitle}
      </p>
    </div>
  );
}
