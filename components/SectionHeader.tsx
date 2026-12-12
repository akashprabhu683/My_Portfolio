"use client";

import { usePathname } from "next/navigation";

interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle: string;
}

export function SectionHeader({ number, title, subtitle }: SectionHeaderProps) {
  const pathname = usePathname();
  const showNumber = pathname === "/";

  return (
    <div className="flex flex-col items-center text-center gap-1.5 mb-8 sm:mb-10 border-b border-border pb-4">
      <div className="flex items-center justify-center gap-2.5">
        {showNumber && (
          <span
            className="font-mono text-xs text-accent uppercase tracking-widest font-semibold"
            aria-hidden="true"
          >
            {number} —
          </span>
        )}
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground uppercase">
          {title}
        </h2>
      </div>
      <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider max-w-2xl">
        {subtitle}
      </p>
    </div>
  );
}
