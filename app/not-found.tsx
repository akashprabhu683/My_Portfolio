import Link from "next/link";

export default function NotFound() {
  return (
    <main data-not-found-page className="min-h-screen flex items-center justify-center bg-background text-foreground px-5 py-16">
      <div className="w-full max-w-2xl border border-border p-8 sm:p-12">
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-accent mb-6">
          Error 404 <span aria-hidden="true">/</span> Page not found
        </p>

        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight mb-5">
          Lost your way?
        </h1>

        <p className="text-sm sm:text-base leading-relaxed text-muted-foreground max-w-lg mb-9">
          The page you are looking for may have moved, been removed, or never
          existed. You can return to the portfolio and continue exploring.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-3 border border-accent bg-accent px-5 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-accent-foreground transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span aria-hidden="true">←</span>
          Back to portfolio
        </Link>
      </div>
    </main>
  );
}
