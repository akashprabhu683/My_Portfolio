"use client";

import { portfolioData } from "@/data/portfolio";
import { trackSocialClick, trackContactClick } from "@/lib/analytics";
import { ArrowUp, ArrowUpRight } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Skills", href: "#skills" },
    { label: "Featured", href: "#featured-project" },
    { label: "Projects", href: "#other-projects" },
    { label: "Achievements", href: "#achievements" },
    { label: "Resume", href: "#resume" },
    { label: "Contact", href: "#contact" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="footer-stage relative isolate w-full">
      <div className="footer-backdrop" aria-hidden="true" />
      <footer
        id="footer"
        aria-label="Site Footer"
        className="footer-glass relative z-10 w-full border-t border-border pt-20 pb-12 transition-colors duration-200"
      >
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        {/* ── Main Footer Grid ───────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Identity & Mission (6 cols) */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span>Independent Freelance Web Developer</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-foreground">
              {portfolioData.name}
            </h3>

            <p className="font-mono text-xs sm:text-sm text-foreground/80 max-w-md leading-relaxed">
              {portfolioData.professionalTitle}
            </p>

            <p className="text-xs text-muted-foreground max-w-sm leading-relaxed">
              Independent freelance web development serving Tiruvallur, Chennai, and nearby areas—building responsive landing pages, business websites, portfolios, and selected web applications.
            </p>
          </div>

          {/* Quick Section Navigation (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground block font-semibold">
              Navigation
            </span>
            <ul className="space-y-2 font-mono text-xs">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-foreground/75 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors inline-block"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Top Action (3 cols) */}
          <div className="md:col-span-3 space-y-3 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground block font-semibold mb-3">
                Connect
              </span>
              <ul className="space-y-2.5 font-mono text-xs">
                <li>
                  <a
                    href={portfolioData.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackSocialClick("github", "github_profile")}
                    aria-label="Akash Prabhu on GitHub (opens in a new tab)"
                    className="inline-flex items-center gap-1.5 text-foreground/75 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors group"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3 text-muted-foreground group-hover:text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={portfolioData.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackSocialClick("linkedin", "linkedin_profile")}
                    aria-label="Akash Prabhu on LinkedIn (opens in a new tab)"
                    className="inline-flex items-center gap-1.5 text-foreground/75 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors group"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3 h-3 text-muted-foreground group-hover:text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${portfolioData.contact.email}`}
                    onClick={() => trackContactClick("email")}
                    aria-label={`Send direct email to ${portfolioData.name}`}
                    className="inline-flex items-center gap-1.5 text-foreground/75 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors group"
                  >
                    <span>Email Inquiries</span>
                    <ArrowUpRight className="w-3 h-3 text-muted-foreground group-hover:text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Back to Top Button */}
            <div className="pt-4">
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Scroll back to top of the page"
                className="group cursor-pointer inline-flex items-center gap-2 px-3 py-2 border border-border bg-surface text-foreground font-mono text-[11px] uppercase tracking-wider hover:border-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-200"
              >
                <ArrowUp className="w-3.5 h-3.5 text-accent group-hover:-translate-y-0.5 transition-transform motion-reduce:transform-none" aria-hidden="true" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>
        </div>

        {/* ── Bottom Colophon & Copyright ───────────────────────────── */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center gap-2 text-center sm:text-left">
            <span>© {currentYear} {portfolioData.name}.</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span>All rights reserved.</span>
          </div>

          <div className="flex items-center gap-2 text-[11px]">
            <span>Serving Tiruvallur, Chennai &amp; nearby areas</span>
          </div>
        </div>

        {/* ── Privacy Disclosure ────────────────────────────────────── */}
        <div className="text-[11px] font-mono text-muted-foreground/80 text-center sm:text-left">
          <span>Privacy Notice: This website uses Google Analytics 4 to collect usage and device-related information for website measurement and performance evaluation. Advertising personalisation and remarketing features are not enabled.</span>
        </div>
      </div>
      </footer>
    </div>
  );
}
