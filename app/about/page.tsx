import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { About } from "@/components/About";
import { Resume } from "@/components/Resume";
import { Footer } from "@/components/Footer";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Learn about Akash Prabhu P, an independent freelance web developer in Chennai, Tamil Nadu, his technical stack, B.E. Computer Science and Engineering background, and experience.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="site-atmosphere min-h-screen flex flex-col text-foreground selection:bg-accent selection:text-accent-foreground overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-accent focus:text-accent-foreground focus:font-mono focus:text-xs focus:font-semibold focus:outline-none focus:ring-2 focus:ring-foreground"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-1 w-full max-w-6xl mx-auto px-5 sm:px-8 focus:outline-none">
        <section className="py-12 sm:py-16 border-b border-border">
          <div className="mb-8 space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold block">
              Independent Freelance Web Developer
            </span>
            <h1 id="page-title-target" className="text-3xl sm:text-5xl font-black tracking-tight text-foreground uppercase">
              About Me
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
              Freelance web development focus, technical background, academic foundation, and project experience.
            </p>
          </div>
          <About variant="full" />
        </section>

        <section className="py-12 sm:py-16 border-b border-border">
          <Resume />
        </section>

        <section className="py-12 sm:py-16">
          <div className="border border-border bg-surface p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-foreground">
                Ready to discuss a website project?
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Explore starting service packages or send a direct project enquiry.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/#services"
                className="inline-flex items-center gap-2 px-5 py-3 border border-border bg-background text-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:border-accent hover:text-accent transition-colors"
              >
                <span>View Services</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-5 py-3 bg-accent text-accent-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:opacity-90 transition-opacity"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
