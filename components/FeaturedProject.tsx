"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { portfolioData, Project, SECTION_NUMBERS } from "@/data/portfolio";
import { trackProjectDemoClick, trackProjectGithubClick } from "@/lib/analytics";
import { SectionHeader } from "@/components/SectionHeader";
import {
  ExternalLink,
  Code2,
  Store,
  LayoutDashboard,
  CheckCircle2,
  Radio,
  ShoppingBag,
  Clock,
  ShieldCheck,
  ArrowUpRight,
  X,
  FileText,
} from "lucide-react";

type ViewMode = "storefront" | "admin";

export function FeaturedProject() {
  const project = portfolioData.projects.find((p) => p.featured) as Project;
  const [activeTab, setActiveTab] = useState<ViewMode>("storefront");
  const [modalOpen, setModalOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  // Lock background scroll & manage focus when Case Study modal opens/closes
  useEffect(() => {
    if (modalOpen) {
      wasOpenRef.current = true;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const focusTimer = requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setModalOpen(false);
        }
      };
      window.addEventListener("keydown", handleKeyDown);

      return () => {
        cancelAnimationFrame(focusTimer);
        document.body.style.overflow = prevOverflow;
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [modalOpen]);

  if (!project) return null;

  const views: Record<ViewMode, { label: string; image: string; alt: string }> = {
    storefront: {
      label: "Storefront",
      image: "/projects/ems-storefront.png",
      alt: "Customer storefront interface screenshot for EMS",
    },
    admin: {
      label: "Admin Panel",
      image: "/projects/ems-admin.png",
      alt: "Store admin panel interface screenshot for EMS",
    },
  };

  const currentView = views[activeTab];

  const systemWorkflows = [
    {
      title: "Live Inventory Visibility",
      desc: "Real-time stock catalog backed by Cloud Firestore.",
      icon: <Radio className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />,
    },
    {
      title: "Click-and-Collect Ordering",
      desc: "Online order reservation for physical counter pickup.",
      icon: <ShoppingBag className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />,
    },
    {
      title: "Order Status Tracking",
      desc: "Live lifecycle states synchronized between customer and back office.",
      icon: <Clock className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />,
    },
    {
      title: "In-Person Settlement",
      desc: "Customers pay in person at pickup; no online payment gateway.",
      icon: <ShieldCheck className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />,
    },
  ];

  const techStack = [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Firebase Auth",
    "Cloud Firestore",
    "Cloud Functions",
    "Android WebView",
  ];

  return (
    <div className="w-full">
      <SectionHeader
        number={SECTION_NUMBERS.featuredProject}
        title="Featured Project"
        subtitle="Case Study · Independent Full Stack Build"
      />

      {/* ── Compact Two-Column Desktop Presentation ───────────────── */}
      <div className="border border-border bg-surface transition-colors">
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border items-center">
          {/* LEFT (~60%): Screenshot Switcher + Dominant Preview */}
          <div className="lg:col-span-7 p-4 sm:p-6 bg-muted/20 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="EMS preview switcher"
                className="inline-flex items-center p-1 bg-background border border-border"
              >
                <button
                  type="button"
                  role="tab"
                  id="tab-storefront"
                  aria-selected={activeTab === "storefront"}
                  aria-controls="ems-preview-panel"
                  onClick={() => setActiveTab("storefront")}
                  className={`cursor-pointer inline-flex items-center gap-2 px-3 py-1.5 font-mono text-xs uppercase tracking-wider font-semibold transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none ${
                    activeTab === "storefront"
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Store className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Storefront</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  id="tab-admin"
                  aria-selected={activeTab === "admin"}
                  aria-controls="ems-preview-panel"
                  onClick={() => setActiveTab("admin")}
                  className={`cursor-pointer inline-flex items-center gap-2 px-3 py-1.5 font-mono text-xs uppercase tracking-wider font-semibold transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none ${
                    activeTab === "admin"
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Admin Panel</span>
                </button>
              </div>

              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground hidden sm:inline">
                {currentView.label} Preview
              </span>
            </div>

            <div
              id="ems-preview-panel"
              role="tabpanel"
              aria-labelledby={`tab-${activeTab}`}
              className="relative w-full aspect-[16/9] border border-border bg-background overflow-hidden"
            >
              <Image
                key={currentView.image}
                src={currentView.image}
                alt={currentView.alt}
                fill
                quality={95}
                priority
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover object-top transition-opacity duration-200"
              />
            </div>
          </div>

          {/* RIGHT (~40%): Shared Two-in-One Platform Description */}
          <div className="lg:col-span-5 p-5 sm:p-6 lg:p-7 space-y-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-accent">
                <span className="px-2 py-0.5 bg-accent/10 border border-accent/25 uppercase tracking-wider font-semibold">
                  {project.category}
                </span>
                <span className="text-muted-foreground">·</span>
                <span className="text-muted-foreground">
                  Role: <span className="text-foreground font-medium">{project.role}</span>
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-foreground leading-tight">
                {project.title}
              </h3>

              <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed">
                A unified click-and-collect ecommerce platform built for Thangam Stores, connecting a customer-facing Storefront and an administrative order-management interface via Firebase and Android WebView. Customers reserve orders online and settle payment in person at pickup.
              </p>
            </div>

            {/* Key Contributions & Cross-Interface Features */}
            <ul className="space-y-1.5 pt-2 border-t border-border/80 text-xs text-foreground/85">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span>Sole developer across storefront UI, admin portal, Firebase backend &amp; WebView</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span>Storefront: live Cloud Firestore catalog, cart &amp; click-and-collect order placement</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span>Admin Panel: Firebase Auth operator login, order verification &amp; status updates</span>
              </li>
            </ul>

            {/* Compact Tech Stack */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {techStack.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider border border-border bg-background text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* View Case Study Button + Relevant Links */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                ref={triggerRef}
                type="button"
                onClick={() => setModalOpen(true)}
                className="cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-foreground text-background font-mono text-xs uppercase tracking-wider font-semibold hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors duration-200"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View Case Study</span>
              </button>

              {project.storefrontUrl && (
                <a
                  href={project.storefrontUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackProjectDemoClick(project.title, "storefront_demo", "storefront")}
                  aria-label={`Open ${project.title} live customer storefront (opens in new tab)`}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 border border-border bg-background text-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:border-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors duration-200"
                >
                  <span>Storefront</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              )}

              {project.adminUrl && (
                <a
                  href={project.adminUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackProjectDemoClick(project.title, "admin_portal", "admin")}
                  aria-label={`Open ${project.title} admin management panel (opens in new tab)`}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 border border-border bg-background text-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:border-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors duration-200"
                >
                  <span>Admin</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackProjectGithubClick(project.title, "ems_repository")}
                  aria-label={`View ${project.title} repository on GitHub (opens in new tab)`}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 border border-border bg-background text-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:border-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors duration-200"
                >
                  <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Code</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Case Study Modal ──────────────────────────────────────── */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md transition-opacity duration-200"
          onClick={() => setModalOpen(false)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ems-case-study-title"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-border bg-surface text-foreground shadow-2xl transition-transform duration-200"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-border bg-surface/95 backdrop-blur-sm">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-accent">
                  <span className="px-2 py-0.5 bg-accent/10 border border-accent/25 uppercase tracking-wider font-semibold">
                    {project.category}
                  </span>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-muted-foreground">
                    Role: <span className="text-foreground font-medium">{project.role}</span>
                  </span>
                </div>
                <h3
                  id="ems-case-study-title"
                  className="text-xl sm:text-2xl font-black uppercase tracking-tight text-foreground"
                >
                  {project.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close case study"
                className="cursor-pointer p-2 border border-border bg-background text-muted-foreground hover:text-foreground hover:border-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-7 space-y-6">
              {/* Visual Preview */}
              <div className="relative w-full aspect-[16/9] border border-border bg-background overflow-hidden">
                <Image
                  src="/projects/ems-storefront.png"
                  alt="Customer storefront interface screenshot for EMS"
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 840px"
                  className="object-cover object-top"
                />
              </div>

              {/* Project Overview & Purpose */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                <div className="space-y-2">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    Project Overview
                  </h4>
                  <p className="text-sm text-foreground/85 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    Purpose &amp; Architecture
                  </h4>
                  <p className="text-sm text-foreground/85 leading-relaxed">
                    Built to let customers browse live store inventory and reserve click-and-collect orders online while keeping payment settlement in person at the shop counter. Combines a customer storefront, a dedicated provider admin portal, and Android WebView wrappers backed by Firebase Auth, Cloud Firestore, and Cloud Functions.
                  </p>
                </div>
              </div>

              {/* My Contribution */}
              <div className="space-y-2.5 pt-4 border-t border-border">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  My Contribution
                </h4>
                <ul className="space-y-2">
                  {project.contribution?.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-foreground/85 leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-accent shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Important Functionality */}
              <div className="space-y-2.5 pt-4 border-t border-border">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Important Functionality
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {systemWorkflows.map((wf, idx) => (
                    <div
                      key={idx}
                      className="border border-border bg-background/60 p-3.5 space-y-1"
                    >
                      <div className="flex items-center gap-2">
                        {wf.icon}
                        <h5 className="text-xs sm:text-sm font-bold text-foreground">
                          {wf.title}
                        </h5>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {wf.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technology Stack */}
              <div className="space-y-2 pt-4 border-t border-border">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider border border-border bg-background text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border">
                {project.storefrontUrl && (
                  <a
                    href={project.storefrontUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackProjectDemoClick(project.title, "storefront_demo", "storefront")}
                    aria-label={`Open ${project.title} live customer storefront (opens in new tab)`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-foreground text-background font-mono text-xs uppercase tracking-wider font-semibold hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors duration-200"
                  >
                    <Store className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Storefront</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}

                {project.adminUrl && (
                  <a
                    href={project.adminUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackProjectDemoClick(project.title, "admin_portal", "admin")}
                    aria-label={`Open ${project.title} admin management panel (opens in new tab)`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-accent/10 border border-accent/30 text-accent font-mono text-xs uppercase tracking-wider font-semibold hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors duration-200"
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Admin Panel</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackProjectGithubClick(project.title, "ems_repository")}
                    aria-label={`View ${project.title} repository on GitHub (opens in new tab)`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-border bg-background text-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:border-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors duration-200"
                  >
                    <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Source Code</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
