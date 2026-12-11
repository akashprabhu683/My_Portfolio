"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import { ArrowDownRight, ArrowUpRight, FileDown } from "lucide-react";
import { AnimatedCodePanel } from "@/components/AnimatedCodePanel";
import { trackSocialClick, trackResumeDownload } from "@/lib/analytics";

export function Hero() {
  const [heroNameVisible, setHeroNameVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (
      sessionStorage.getItem("ap_curtain_seen") === "1" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const t = setTimeout(() => setHeroNameVisible(true), 0);
      return () => clearTimeout(t);
    }

    const onDone = () => setHeroNameVisible(true);
    window.addEventListener("ap-curtain-done", onDone);
    return () => window.removeEventListener("ap-curtain-done", onDone);
  }, []);

  return (
    <div className="relative flex flex-col justify-center min-h-[calc(100vh-4rem)] pt-6 pb-10 sm:pt-8 sm:pb-12 lg:pt-10 lg:pb-14 overflow-hidden">
      
      {/* ── Main Two-Column Hero Grid ────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 lg:gap-10 xl:gap-14 items-stretch">
        
        {/* ── Left Column: Enlarged Name Top + Role/Typewriter/CTAs Bottom ── */}
        <div className="md:col-span-7 flex flex-col justify-between gap-10 md:gap-14 pt-2 sm:pt-4 order-2 md:order-1">
          {/* Top Block: Enlarged Single-Line Name + Smaller Tagline */}
          <div>
            <h1
              className={`font-black uppercase tracking-tighter text-foreground leading-none whitespace-normal sm:whitespace-nowrap mb-3 select-none ${
                heroNameVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{ fontSize: "clamp(1.85rem, 4.35vw, 4.55rem)" }}
            >
              <span id="hero-name-target" className="block whitespace-normal sm:whitespace-nowrap">
                AKASH PRABHU P
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal tracking-tight max-w-md">
              Building modern, responsive websites for small businesses and professionals.
            </p>
          </div>

          {/* Mobile Portrait Display (< md / 768px) */}
          <div className="md:hidden flex flex-col items-center my-4">
            <div className="hero-portrait-stage relative isolate w-[260px] h-[325px] sm:w-[300px] sm:h-[375px]">
              {/* Nested masks: 100% invisible edges and corners in both themes */}
              <div
                className="relative z-10 w-full h-full"
                style={{
                  maskImage:
                    "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 4%, black 9%, black 91%, rgba(0,0,0,0.5) 96%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 4%, black 9%, black 91%, rgba(0,0,0,0.5) 96%, transparent 100%)",
                }}
              >
                <div
                  className="relative w-full h-full"
                  style={{
                    maskImage:
                      "linear-gradient(to bottom, black 0%, black 58%, rgba(0,0,0,0.7) 74%, rgba(0,0,0,0.25) 86%, transparent 95%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, black 0%, black 58%, rgba(0,0,0,0.7) 74%, rgba(0,0,0,0.25) 86%, transparent 95%)",
                  }}
                >
                  <Image
                    src="/images/akash-prabhu.png"
                    alt={`${portfolioData.name} – ${portfolioData.professionalTitle}`}
                    fill
                    quality={95}
                    sizes="(min-width: 640px) 300px, 260px"
                    className="object-contain object-top select-none pointer-events-none"
                  />
                </div>
              </div>
              <div
                className="absolute inset-0 pointer-events-none portrait-edge-blend"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Bottom Block: Role + Typewriter + CTAs + Profiles */}
          <div className="space-y-5 sm:space-y-6">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-accent uppercase tracking-widest font-semibold">
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent inline-block" aria-hidden="true" />
                  <span>{portfolioData.professionalTitle}</span>
                </span>
                <span className="text-border hidden sm:inline" aria-hidden="true">·</span>
                <span className="text-muted-foreground font-mono text-[11px] sm:text-xs">
                  Chennai, Tamil Nadu · Available for Freelance
                </span>
              </div>

              <div className="w-full max-w-xl">
                <AnimatedCodePanel />
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 bg-foreground text-background text-xs uppercase tracking-wider font-semibold hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-200"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#featured-project"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 border border-border text-foreground text-xs uppercase tracking-wider font-semibold hover:border-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-200"
              >
                <span>View My Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={portfolioData.resumeUrl}
                download
                onClick={() => trackResumeDownload("Akash_Prabhu_Resume.pdf")}
                aria-label={`Download ${portfolioData.name}'s Resume (PDF)`}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs uppercase tracking-wider font-medium text-muted-foreground hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors"
              >
                <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-5 text-sm">
              <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
                Profiles:
              </span>
              <a
                href={portfolioData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackSocialClick("github", "github_profile")}
                aria-label="Akash Prabhu on GitHub (opens in a new tab)"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-muted-foreground hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors font-medium"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={portfolioData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackSocialClick("linkedin", "linkedin_profile")}
                aria-label="Akash Prabhu on LinkedIn (opens in a new tab)"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-muted-foreground hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors font-medium"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* ── Right Column: Photo slightly higher & towards right (md+) ── */}
        <div className="hidden md:flex md:col-span-5 flex-col items-end justify-start md:-mt-6 lg:-mt-8 xl:-mt-10 md:pr-0 lg:pr-1 xl:pr-3 order-1 md:order-2">
          
          {/* Big commanding portrait occupying the right column, shifted slightly top & right */}
          <div className="hero-portrait-stage relative isolate w-full max-w-[340px] md:max-w-[360px] lg:max-w-[440px] xl:max-w-[490px] aspect-[4/5] ml-auto mr-0">
            {/* Nested horizontal + vertical masks: completely invisible edges and corners in both themes */}
            <div
              className="w-full h-full"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 4%, black 9%, black 91%, rgba(0,0,0,0.5) 96%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 4%, black 9%, black 91%, rgba(0,0,0,0.5) 96%, transparent 100%)",
              }}
            >
              <div
                className="relative w-full h-full"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, black 0%, black 58%, rgba(0,0,0,0.7) 74%, rgba(0,0,0,0.25) 86%, transparent 95%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 0%, black 58%, rgba(0,0,0,0.7) 74%, rgba(0,0,0,0.25) 86%, transparent 95%)",
                }}
              >
                <Image
                  src="/images/akash-prabhu.png"
                  alt={`${portfolioData.name} – ${portfolioData.professionalTitle}`}
                  fill
                  priority
                  quality={95}
                  sizes="(min-width: 1280px) 490px, (min-width: 1024px) 440px, (min-width: 768px) 360px, 300px"
                  className="object-contain object-top select-none pointer-events-none"
                />
              </div>
            </div>
            <div
              className="absolute inset-0 pointer-events-none portrait-edge-blend"
              aria-hidden="true"
            />
          </div>

        </div>

      </div>
    </div>
  );
}
