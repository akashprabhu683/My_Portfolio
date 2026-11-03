"use client";

import { portfolioData } from "@/data/portfolio";
import { trackContactClick, trackSocialClick } from "@/lib/analytics";
import { Mail, ArrowUpRight, MapPin, Send, Terminal } from "lucide-react";

export function Contact() {
  const { contact } = portfolioData;

  // Social profiles network mapping
  const socialLinks = [
    {
      name: "GitHub",
      url: contact.github,
      handle: "@akashprabhu683",
      ariaLabel: "Akash Prabhu on GitHub (opens in a new tab)",
    },
    {
      name: "LinkedIn",
      url: contact.linkedin,
      handle: "in/akash-daniel-prabhu",
      ariaLabel: "Akash Prabhu on LinkedIn (opens in a new tab)",
    },
    // Safely check if a twitter/x field exists on contact
    ...((contact as { twitter?: string; x?: string }).twitter || (contact as { twitter?: string; x?: string }).x
      ? [
          {
            name: "X (Twitter)",
            url: (contact as { twitter?: string; x?: string }).twitter || (contact as { twitter?: string; x?: string }).x || "",
            handle: "@AkashPrabhu66",
            ariaLabel: "Akash Prabhu on X (opens in a new tab)",
          },
        ]
      : []),
  ];

  return (
    <div className="w-full">
      {/* ── Section Header ────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-12 sm:mb-16 border-b border-border pb-6">
        <div className="flex items-center gap-3">
          <span
            className="font-mono text-xs text-accent uppercase tracking-widest font-semibold"
            aria-hidden="true"
          >
            07 —
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground uppercase">
            Contact &amp; Inquiries
          </h2>
        </div>
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
          Direct Communications · Collaborations · Opportunities
        </p>
      </div>

      {/* ── Main Editorial Contact Billboard ──────────────────────── */}
      <div className="relative border border-border bg-surface p-6 sm:p-10 lg:p-16 overflow-hidden transition-colors">
        {/* Subtle Ambient Cyan Background Glow */}
        <div
          className="absolute -top-24 -right-24 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column (7 cols): Bold Editorial Headline + Callout */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-accent bg-accent/10 border border-accent/25">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
              <span>Available for Technical Roles &amp; Projects</span>
            </div>

            <h3 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-foreground leading-[1.05]">
              Let&apos;s Build <br className="hidden sm:inline" />
              Something Meaningful.
            </h3>

            <p className="text-sm sm:text-base md:text-lg text-foreground/85 leading-relaxed font-normal max-w-xl">
              Whether you have an upcoming project, an engineering internship or full-time opportunity, or want to explore collaborative ideas in frontend and full-stack software, my inbox is open.
            </p>

            {/* Location Pill */}
            {contact.location && (
              <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground pt-1">
                <MapPin className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>Based in {contact.location}</span>
              </div>
            )}

            {/* Direct Email Action Button */}
            <div className="pt-4">
              <a
                href={`mailto:${contact.email}`}
                onClick={() => trackContactClick("email")}
                aria-label={`Send direct email to ${portfolioData.name} at ${contact.email}`}
                className="group inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-4 bg-foreground text-background font-mono text-xs sm:text-sm uppercase tracking-wider font-semibold hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-200 shadow-md w-full sm:w-auto text-center"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="break-all sm:break-normal">{contact.email}</span>
                <Send className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transform-none" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column (5 cols): Verified Channels & Terminal Card */}
          <div className="lg:col-span-5 space-y-6">
            {/* Terminal Card Info */}
            <div className="border border-border bg-background/60 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-border font-mono text-[11px] text-muted-foreground uppercase tracking-widest">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  <span>Channel Protocol</span>
                </div>
                <span className="text-accent font-semibold">Direct Dispatch</span>
              </div>

              <div className="space-y-3 font-mono text-xs text-foreground/80">
                <p className="leading-relaxed">
                  <span className="text-accent font-semibold">$</span> Preferred channel: <strong className="text-foreground">Email inquiry</strong>
                </p>
                <p className="leading-relaxed">
                  <span className="text-accent font-semibold">$</span> Response window: <span className="text-muted-foreground">Within 24–48 hours</span>
                </p>
                <p className="leading-relaxed text-[11px] text-muted-foreground">
                  Spam-free communication guarantee. Direct contact only with verified software inquiries.
                </p>
              </div>
            </div>

            {/* Social Channels List */}
            <div className="border border-border bg-background/60 p-5 sm:p-6 space-y-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block mb-2 font-semibold">
                Verified Social &amp; Code Profiles
              </span>

              <div className="space-y-2">
                {socialLinks.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      const platform = item.name.toLowerCase().includes("github")
                        ? "github"
                        : item.name.toLowerCase().includes("linkedin")
                        ? "linkedin"
                        : "x";
                      trackSocialClick(platform, `${platform}_profile`);
                    }}
                    aria-label={item.ariaLabel}
                    className="group flex items-center justify-between p-3 border border-border bg-surface hover:border-accent/40 hover:bg-muted/20 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-200"
                  >
                    <div>
                      <span className="font-sans text-xs sm:text-sm font-bold text-foreground block group-hover:text-accent transition-colors">
                        {item.name}
                      </span>
                      <span className="font-mono text-[11px] text-muted-foreground block">
                        {item.handle}
                      </span>
                    </div>

                    <ArrowUpRight
                      className="w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
