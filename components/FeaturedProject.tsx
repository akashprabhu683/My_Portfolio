"use client";

import { useState } from "react";
import Image from "next/image";
import { portfolioData, Project } from "@/data/portfolio";
import { trackProjectDemoClick, trackProjectGithubClick } from "@/lib/analytics";
import {
  ExternalLink,
  Code2,
  Store,
  LayoutDashboard,
  CheckCircle2,
  AlertCircle,
  ShoppingBag,
  Database,
  Radio,
  Clock,
  Banknote,
  ArrowUpRight,
} from "lucide-react";

type ViewMode = "storefront" | "admin";

export function FeaturedProject() {
  const project = portfolioData.projects.find((p) => p.featured) as Project;
  const [activeTab, setActiveTab] = useState<ViewMode>("storefront");

  if (!project) return null;

  // Views configuration based on actual assets and live URLs
  const views: Record<
    ViewMode,
    {
      title: string;
      image: string;
      url: string;
      displayUrl: string;
      description: string;
      badge: string;
    }
  > = {
    storefront: {
      title: "Customer Storefront",
      image: "/projects/ems.png",
      url: project.storefrontUrl || "https://ecommerce-storefront-client.vercel.app/",
      displayUrl: "ecommerce-storefront-client.vercel.app",
      description: "Live botanical remedies inventory, cart management & click-and-collect ordering.",
      badge: "Customer Interface",
    },
    admin: {
      title: "Store Admin Panel",
      image: "/projects/ems-admin.png",
      url: project.adminUrl || "https://ems-admin-panel-provider.vercel.app/",
      displayUrl: "ems-admin-panel-provider.vercel.app",
      description: "Store operator authentication, order verification, inventory updates & fulfillment status.",
      badge: "Provider Interface",
    },
  };

  const currentView = views[activeTab];

  // Specific system architectural workflows
  const systemWorkflows = [
    {
      title: "Live Inventory Visibility",
      desc: "Real-time stock catalog backed by Cloud Firestore so shoppers browse authenticated remedy quantities.",
      icon: <Radio className="w-4 h-4 text-accent" aria-hidden="true" />,
    },
    {
      title: "Click-and-Collect Ordering",
      desc: "Digital reservation without upfront gateway fees; customer secures item for physical counter pickup.",
      icon: <ShoppingBag className="w-4 h-4 text-accent" aria-hidden="true" />,
    },
    {
      title: "Order Status Tracking",
      desc: "Live lifecycle states (Received → Preparing → Ready) synchronized between customer and back office.",
      icon: <Clock className="w-4 h-4 text-accent" aria-hidden="true" />,
    },
    {
      title: "Counter Pickup & Payment",
      desc: "Physical customer verification at store counter with in-person cash/card settlement. Zero online transaction fees.",
      icon: <Banknote className="w-4 h-4 text-accent" aria-hidden="true" />,
    },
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
            03 —
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground uppercase">
            Featured Project
          </h2>
        </div>
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
          Case Study · Full Stack Collaborative System
        </p>
      </div>

      {/* ── Main Project Container ─────────────────────────────────── */}
      <div className="border border-border bg-surface transition-colors">
        
        {/* Project Meta & Header Bar */}
        <div className="p-6 sm:p-8 lg:p-10 border-b border-border">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-accent">
                <span className="px-2.5 py-1 bg-accent/10 border border-accent/25 uppercase tracking-wider font-semibold">
                  {project.category}
                </span>
                <span className="text-muted-foreground">·</span>
                <span className="text-muted-foreground font-mono">
                  Role: <span className="text-foreground font-medium">{project.role}</span>
                </span>
              </div>
              <h3 className="text-2xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-foreground">
                {project.title}
              </h3>
              <p className="text-base sm:text-lg text-foreground/85 leading-relaxed font-normal pt-1">
                {project.description}
              </p>
            </div>

            {/* Direct Action Links (Stacked on mobile, responsive row on desktop) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
              {project.storefrontUrl && (
                <a
                  href={project.storefrontUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackProjectDemoClick(project.title, "storefront_demo", "storefront")}
                  aria-label={`Open ${project.title} live customer storefront (opens in new tab)`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-foreground text-background font-mono text-xs uppercase tracking-wider font-semibold hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-200"
                >
                  <Store className="w-4 h-4" aria-hidden="true" />
                  <span>Storefront</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}

              {project.adminUrl && (
                <a
                  href={project.adminUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackProjectDemoClick(project.title, "admin_portal", "admin")}
                  aria-label={`Open ${project.title} admin management panel (opens in new tab)`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-accent/10 border border-accent/30 text-accent font-mono text-xs uppercase tracking-wider font-semibold hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-200"
                >
                  <LayoutDashboard className="w-4 h-4" aria-hidden="true" />
                  <span>Admin Panel</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackProjectGithubClick(project.title, "ems_repository")}
                  aria-label={`View ${project.title} repository on GitHub (opens in new tab)`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-border bg-background text-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:border-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-200"
                >
                  <Code2 className="w-4 h-4" aria-hidden="true" />
                  <span>Source Code</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* ── Interactive Screenshot Switcher & Browser Shell ───────── */}
        <div className="p-4 sm:p-7 lg:p-8 bg-muted/20 border-b border-border">
          {/* Switcher Tabs Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div
              role="tablist"
              aria-label="EMS interface view switcher"
              className="inline-flex items-center p-1 bg-background border border-border"
            >
              <button
                type="button"
                role="tab"
                id="tab-storefront"
                aria-selected={activeTab === "storefront"}
                aria-controls="panel-screenshot"
                onClick={() => setActiveTab("storefront")}
                className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 font-mono text-xs uppercase tracking-wider font-semibold transition-all duration-200 ${
                  activeTab === "storefront"
                    ? "bg-foreground text-background shadow-sm"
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
                aria-controls="panel-screenshot"
                onClick={() => setActiveTab("admin")}
                className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 font-mono text-xs uppercase tracking-wider font-semibold transition-all duration-200 ${
                  activeTab === "admin"
                    ? "bg-foreground text-background shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Admin Panel</span>
              </button>
            </div>

            <div className="font-mono text-xs text-muted-foreground flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
              <span>Viewing: <strong className="text-foreground font-semibold">{currentView.title}</strong></span>
            </div>
          </div>

          {/* Browser Window Frame */}
          <div
            id="panel-screenshot"
            role="tabpanel"
            aria-labelledby={activeTab === "storefront" ? "tab-storefront" : "tab-admin"}
            className="border border-border bg-background overflow-hidden shadow-lg transition-colors"
          >
            {/* Window Chrome / Browser Bar */}
            <div className="flex items-center justify-between font-mono text-xs border-b border-border px-4 py-3 bg-muted/40">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" aria-hidden="true" />
                
                {/* Dynamic Address Bar */}
                <div className="ml-2 sm:ml-4 px-3 py-1 bg-background border border-border flex items-center gap-2 text-[11px] sm:text-xs text-foreground/80 font-mono max-w-[210px] xs:max-w-[280px] sm:max-w-md truncate">
                  <span className="text-accent font-semibold select-none">https://</span>
                  <span className="truncate">{currentView.displayUrl}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {currentView.badge}
                </span>
                <a
                  href={currentView.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackProjectDemoClick(project.title, `${activeTab}_view`, activeTab)}
                  aria-label={`Open ${currentView.displayUrl} in a new tab`}
                  className="font-mono text-[11px] uppercase tracking-wider text-accent hover:underline flex items-center gap-1 font-semibold"
                >
                  <span className="hidden md:inline">Open Live</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Screenshot Area */}
            <div className="relative w-full aspect-[16/9] bg-muted/30">
              <Image
                src={currentView.image}
                alt={`${currentView.title} interface screenshot for EMS`}
                fill
                priority={activeTab === "storefront"}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1152px"
                className="object-cover object-top"
              />
            </div>

            {/* Screenshot Context Footer */}
            <div className="p-3 sm:p-4 border-t border-border bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs text-muted-foreground">
              <p className="text-foreground/80 font-sans text-xs sm:text-sm">
                {currentView.description}
              </p>
              <span className="shrink-0 text-accent font-semibold">
                Click-and-Collect Architecture
              </span>
            </div>
          </div>
        </div>

        {/* ── Critical Payment & Operational Architecture Notice ────── */}
        <div className="p-4 sm:p-6 border-b border-border bg-accent/5 flex items-start gap-3 sm:gap-4">
          <div className="p-1.5 bg-accent/15 border border-accent/30 text-accent shrink-0 mt-0.5">
            <AlertCircle className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
              Architecture Note: Physical Settlement Only (No Online Payment Gateway)
            </h4>
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-normal">
              EMS is engineered specifically for local community merchants. Customers place reserved orders online with zero advance digital payment. Payment and age/identity verification take place exclusively in person at the shop counter upon collection.
            </p>
          </div>
        </div>

        {/* ── Key Workflows Grid ────────────────────────────────────── */}
        <div className="border-b border-border p-6 sm:p-8 lg:p-10">
          <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-6">
            Core System Functionality
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {systemWorkflows.map((wf, idx) => (
              <div
                key={idx}
                className="border border-border bg-background/50 p-4 sm:p-5 space-y-2 hover:border-accent/40 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 bg-accent/10 border border-accent/25">
                    {wf.icon}
                  </div>
                  <span className="font-mono text-[11px] text-muted-foreground font-semibold tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <h5 className="font-sans text-sm font-bold text-foreground tracking-tight">
                  {wf.title}
                </h5>
                <p className="text-xs text-muted-foreground leading-relaxed font-normal">
                  {wf.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Detailed Team Contribution Breakdown ─────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border">
          {/* Left: Collaboration Context */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <Database className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              <span>Collaborative Scope</span>
            </div>
            <p className="text-sm sm:text-base text-foreground/85 leading-relaxed font-normal">
              EMS was built collaboratively by a multi-developer team spanning web storefronts, administrative tooling, and Android WebView wrappers.
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-light">
              Rather than claiming solo ownership, this case study documents my practical contribution to the team: backend cloud functions, database schema modeling, and production deployment.
            </p>
          </div>

          {/* Right: Technical Contributions */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-5">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              My Engineering Contribution &amp; Responsibilities
            </h4>
            <ul className="space-y-3.5">
              {project.contribution?.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-foreground/90 leading-relaxed group"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-accent shrink-0 mt-0.5 group-hover:scale-110 transition-transform motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
