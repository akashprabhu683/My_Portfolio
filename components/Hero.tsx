"use client";

import Image from "next/image";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { ArrowDownRight, ArrowUpRight, FileDown } from "lucide-react";
import { AnimatedCodePanel } from "@/components/AnimatedCodePanel";
import { trackSocialClick, trackResumeDownload } from "@/lib/analytics";

export function Hero() {
  return (
    <div className="relative flex flex-col justify-center min-h-[calc(100vh-4rem)] py-8 sm:py-12 lg:py-14 overflow-hidden">
      
      {/* ── Main Two-Column Hero Grid ────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 lg:gap-10 xl:gap-14 items-center">
        
        {/* ── Left Column: Headline + Tagline + Typewriter + CTAs ── */}
        <div className="md:col-span-7 flex flex-col justify-center order-2 md:order-1">
          {/* Eyebrow badge */}
          <div className="flex items-center gap-2 text-xs sm:text-sm text-accent uppercase tracking-widest font-semibold mb-3 sm:mb-4">
            <span className="w-2 h-2 rounded-full bg-accent inline-block" aria-hidden="true" />
            <span>{portfolioData.professionalTitle}</span>
          </div>

          {/* Headline Name — fluid typography, guaranteed no orphan "P" */}
          <h1
            className="font-black uppercase tracking-tighter text-foreground leading-[0.95] mb-2 sm:mb-3 select-none"
            style={{ fontSize: "clamp(2.4rem, 4.4vw, 4.75rem)" }}
          >
            <span className="inline-block">AKASH</span>{" "}
            <span className="inline-block whitespace-nowrap">PRABHU&nbsp;P</span>
          </h1>

          {/* Small Tagline below name */}
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-normal tracking-tight mb-5 sm:mb-6">
            Building responsive web experiences & expanding into backend development.
          </p>

          {/* Mobile Portrait Display (< md / 768px) */}
          <div className="md:hidden flex flex-col items-center my-4">
            <div className="relative w-[260px] h-[325px] sm:w-[300px] sm:h-[375px]">
              {/* Nested masks: 100% invisible edges and corners in both themes */}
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
                    sizes="(min-width: 640px) 300px, 260px"
                    className="object-contain object-top select-none pointer-events-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Typewriter terminal container placed between Name/Tag and CTAs */}
          <div className="w-full max-w-xl mb-6 sm:mb-8">
            <AnimatedCodePanel />
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-5 sm:mb-6">
            <Link
              href="#featured-project"
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 bg-foreground text-background text-xs uppercase tracking-wider font-semibold hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-200"
            >
              <span>View My Work</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <a
              href={portfolioData.resumeUrl}
              download
              onClick={() => trackResumeDownload("Akash_Prabhu_Resume.pdf")}
              aria-label={`Download ${portfolioData.name}'s Resume (PDF)`}
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 bg-accent/10 border border-accent/30 text-accent text-xs uppercase tracking-wider font-semibold hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-200"
            >
              <FileDown className="w-4 h-4" aria-hidden="true" />
              <span>Resume</span>
            </a>

            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 border border-border text-foreground text-xs uppercase tracking-wider font-semibold hover:border-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-200"
            >
              <span>Get In Touch</span>
            </Link>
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

        {/* ── Right Column: Photo slightly higher & towards right (md+) ── */}
        <div className="hidden md:flex md:col-span-5 flex-col items-end justify-start md:-mt-6 lg:-mt-8 xl:-mt-10 md:pr-0 lg:pr-1 xl:pr-3 order-1 md:order-2">
          
          {/* Big commanding portrait occupying the right column, shifted slightly top & right */}
          <div className="relative w-full max-w-[340px] md:max-w-[360px] lg:max-w-[440px] xl:max-w-[490px] aspect-[4/5] ml-auto mr-0">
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
          </div>

        </div>

      </div>
    </div>
  );
}
