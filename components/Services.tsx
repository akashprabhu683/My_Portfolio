"use client";

import { portfolioData, SECTION_NUMBERS } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { trackServiceEnquiry } from "@/lib/analytics";
import { ArrowUpRight, CheckCircle2, Info } from "lucide-react";

export function Services() {
  const { serviceCategories, serviceDisclaimer } = portfolioData;

  return (
    <div className="w-full">
      {/* ── Section Header ────────────────────────────────────────── */}
      <SectionHeader
        number={SECTION_NUMBERS.services}
        title="Services & Pricing"
        subtitle="Websites for Small Businesses & Professionals"
      />

      {/* ── 2-Row × 3-Column Category Layout ──────────────────────── */}
      <div className="space-y-14 sm:space-y-16">
        {serviceCategories.map((category) => (
          <div key={category.title} className="space-y-6">
            {/* Category Heading & Short Description */}
            <div className="space-y-1.5">
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground uppercase">
                {category.title}
              </h3>
              <p className="text-sm text-muted-foreground max-w-2xl">
                {category.description}
              </p>
            </div>

            {/* 3-Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {category.items.map((service) => {
                const isPopular = Boolean(service.popular);
                return (
                  <article
                    key={service.title}
                    className={`group relative flex flex-col justify-between p-6 sm:p-7 transition-all duration-200 ${
                      isPopular
                        ? "border-2 border-accent bg-accent/5 shadow-md lg:-translate-y-1"
                        : "border border-border bg-surface hover:border-accent/50"
                    }`}
                  >
                    {isPopular && (
                      <div className="absolute -top-3 left-6">
                        <span className="inline-block px-3 py-0.5 bg-accent text-accent-foreground font-mono text-[10px] uppercase tracking-widest font-bold">
                          Popular Choice
                        </span>
                      </div>
                    )}

                    <div className="space-y-4">
                      <div className="flex flex-col min-[420px]:flex-row min-[420px]:items-start justify-between gap-3 pb-4 border-b border-border">
                        <div className="min-w-0">
                          <h4 className="text-lg sm:text-xl font-bold tracking-tight text-foreground group-hover:text-accent transition-colors">
                            {service.title}
                          </h4>
                          <p className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider mt-1">
                            {service.idealFor}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block">
                            Starting at
                          </span>
                          <span className="font-mono text-lg sm:text-xl font-extrabold text-accent">
                            {service.price}
                          </span>
                        </div>
                      </div>

                      <p className="text-sm text-foreground/85 leading-relaxed">
                        {service.description}
                      </p>

                      <ul className="space-y-2 pt-2">
                        {service.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 font-mono text-xs text-muted-foreground"
                          >
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-6 mt-6 border-t border-border">
                      <a
                        href="#contact"
                        onClick={() => {
                          trackServiceEnquiry(service.title, service.price);
                          if (typeof window !== "undefined") {
                            window.dispatchEvent(
                              new CustomEvent("ap-select-service", {
                                detail: service.title,
                              })
                            );
                          }
                        }}
                        aria-label={`Enquire about ${service.title} starting at ${service.price}`}
                        className={`inline-flex items-center justify-between w-full px-4 py-2.5 font-mono text-xs uppercase tracking-wider font-semibold focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-200 ${
                          isPopular
                            ? "bg-accent text-accent-foreground hover:opacity-90"
                            : "border border-border bg-background text-foreground hover:border-accent hover:bg-accent hover:text-accent-foreground"
                        }`}
                      >
                        <span>Start a Project</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* ── Pricing Estimate Disclaimer ───────────────────────────── */}
      <div className="mt-10 border border-border bg-surface p-4 sm:p-5 flex items-start gap-3">
        <Info
          className="w-4 h-4 text-accent shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p className="font-mono text-xs text-muted-foreground leading-relaxed">
          {serviceDisclaimer}
        </p>
      </div>
    </div>
  );
}
