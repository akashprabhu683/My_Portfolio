import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { portfolioData } from "@/data/portfolio";
import {
  ArrowUpRight,
  GraduationCap,
  FileDown,
  Mail,
  Trophy,
  Award,
  Code2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Learn about Akash Prabhu P, an independent freelance web developer serving Tiruvallur and Chennai, and a B.E. Computer Science and Engineering student at Jaya Engineering College. Explore his development journey, technical background, and project experience.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "website",
    url: "/about",
    title: "About Akash Prabhu P | Freelance Web Developer & CSE Student",
    description: "Learn about Akash Prabhu P, an independent freelance web developer serving Tiruvallur and Chennai, and a B.E. Computer Science and Engineering student at Jaya Engineering College. Explore his development journey, technical background, and project experience.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Akash Prabhu P — Freelance Web Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Akash Prabhu P | Freelance Web Developer & CSE Student",
    description: "Learn about Akash Prabhu P, an independent freelance web developer serving Tiruvallur and Chennai, and a B.E. Computer Science and Engineering student at Jaya Engineering College. Explore his development journey, technical background, and project experience.",
    images: ["/opengraph-image"],
  },
};

const developmentJourney = [
  {
    period: "August 2025",
    title: "Started Learning Web Development",
    description:
      "Started learning web development and developing foundational programming and frontend skills.",
  },
  {
    period: "January 2026",
    title: "Started Building Projects",
    description:
      "Moved from learning concepts to practical implementation by starting to build real projects.",
  },
  {
    period: "2026",
    title: "Practical Development Experience",
    description:
      "Worked on collaborative client projects, institutional software, internship task projects, templates, independent concepts, and skills assessments.",
  },
];

const technicalCategories = [
  {
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend & Integration",
    items: ["Node.js", "Express", "Fastify", "REST APIs"],
  },
  {
    title: "Databases & Services",
    items: ["PostgreSQL", "Prisma", "Supabase", "Firebase"],
  },
  {
    title: "Development Workflow & Foundations",
    items: ["Git", "GitHub", "Vite", "Expo", "Vercel", "Render", "C", "C++", "Python", "AI-assisted development tools"],
  },
];

const workingApproachSteps = [
  {
    step: "01",
    title: "Understanding requirements",
    description: "Clarifying goals, user flows, and functional scope before starting implementation.",
  },
  {
    step: "02",
    title: "Planning the structure and features",
    description: "Organizing page hierarchy, reusable components, data models, and integration points.",
  },
  {
    step: "03",
    title: "Designing and implementing the frontend",
    description: "Building responsive, accessible interfaces with clean layout structure and theme support.",
  },
  {
    step: "04",
    title: "Integrating backend services and APIs when required",
    description: "Connecting authentication, databases, and server endpoints where the project scope calls for them.",
  },
  {
    step: "05",
    title: "Testing and debugging",
    description: "Checking responsiveness, interactions, edge cases, and build stability.",
  },
  {
    step: "06",
    title: "Deployment and verification",
    description: "Deploying the build and verifying links, assets, and live behavior.",
  },
];

export default function AboutPage() {
  const { contact, resumeUrl, name } = portfolioData;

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
        {/* ── Section 1: Introduction ────────────────────────────────── */}
        <section className="py-12 sm:py-16 border-b border-border">
          <div className="mb-8 space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold block">
              {name} · Computer Science &amp; Engineering Student
            </span>
            <h1 id="page-title-target" className="text-3xl sm:text-5xl font-black tracking-tight text-foreground uppercase">
              About Me
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
              Computer Science and Engineering student and frontend-focused full-stack web developer.
            </p>
          </div>

          <div className="border border-border bg-surface p-6 sm:p-8 space-y-4 max-w-4xl">
            <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
              I&apos;m {name}, a Computer Science and Engineering student with a practical interest in technology, software development, and building, testing, and deploying web projects.
            </p>
            <p className="text-sm sm:text-base text-foreground/85 leading-relaxed">
              I focus primarily on frontend engineering while expanding across full-stack web development. Alongside my own technical understanding and hands-on coding, I use AI-assisted development tools as part of my workflow, reviewing, testing, and validating every implementation before deployment.
            </p>
          </div>
        </section>

        {/* ── Section 2: Academic Background ─────────────────────────── */}
        <section className="py-12 sm:py-16 border-b border-border">
          <div className="mb-6 space-y-1">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground uppercase">
              Academic Background
            </h2>
            <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
              Formal Degree Program · Current Study
            </p>
          </div>

          <div className="border border-border bg-surface p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="space-y-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block">
                Degree
              </span>
              <p className="text-sm sm:text-base font-bold text-foreground flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <span>B.E. Computer Science and Engineering</span>
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block">
                Institution
              </span>
              <p className="text-sm sm:text-base font-semibold text-foreground">
                Jaya Engineering College
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block">
                University &amp; Regulation
              </span>
              <p className="text-sm sm:text-base font-semibold text-foreground">
                Anna University · Regulation 2021
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block">
                Academic Period
              </span>
              <p className="font-mono text-sm font-semibold text-foreground">
                2024–2028
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block">
                Current Status
              </span>
              <p className="font-mono text-sm font-semibold text-accent">
                Pursuing the degree
              </p>
            </div>
          </div>
        </section>

        {/* ── Section 3: Development Journey ─────────────────────────── */}
        <section className="py-12 sm:py-16 border-b border-border">
          <div className="mb-6 space-y-1">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground uppercase">
              Development Journey
            </h2>
            <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
              Timeline · Learning to Practical Implementation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {developmentJourney.map((item) => (
              <div
                key={item.period}
                className="border border-border bg-surface p-5 sm:p-6 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold block">
                    {item.period}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-foreground tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Section 4: Technical Background ────────────────────────── */}
        <section className="py-12 sm:py-16 border-b border-border">
          <div className="mb-6 space-y-1">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground uppercase">
              Technical Background
            </h2>
            <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
              Practical Stack · Tools &amp; Workflow
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {technicalCategories.map((cat) => (
              <div key={cat.title} className="border border-border bg-surface p-5 sm:p-6 space-y-3">
                <h3 className="text-sm sm:text-base font-bold uppercase tracking-tight text-foreground border-b border-border/80 pb-2">
                  {cat.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {cat.items.map((tech) => (
                    <li
                      key={tech}
                      className="px-2.5 py-1 border border-border bg-background font-mono text-xs text-foreground/90"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ── Section 5: Practical Experience ────────────────────────── */}
        <section className="py-12 sm:py-16 border-b border-border">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground uppercase">
                Practical Experience
              </h2>
              <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                Project Contexts · Collaboration · Institutional · Internship · Concepts
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-accent font-semibold hover:underline focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            >
              <span>View Projects &amp; Case Studies</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            <article className="border border-border bg-surface p-5 sm:p-6 space-y-2.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold block">
                Collaborative Client Projects
              </span>
              <h3 className="text-base sm:text-lg font-bold text-foreground">
                Gurukula Tuition &amp; Fitness Freaks
              </h3>
              <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                Worked during a development partnership for a friend&apos;s clients and personally handled complete frontend-only landing page development, testing, and deployment for both projects.
              </p>
            </article>

            <article className="border border-border bg-surface p-5 sm:p-6 space-y-2.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold block">
                Institutional Project
              </span>
              <h3 className="text-base sm:text-lg font-bold text-foreground">
                Jaya Group ERP
              </h3>
              <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                A centralized ERP system developed for the entire Jaya Group of Institutions across all branches. Contributed core entities and relationships, RBAC, access roles and controls, period-wise attendance, substitutions, holiday and working-day management, student transfer certificates, and class changes/CC. Development is completed, with institutional implementation planned for the next semester.
              </p>
            </article>

            <article className="border border-border bg-surface p-5 sm:p-6 space-y-2.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold block">
                Internship Task Projects
              </span>
              <h3 className="text-base sm:text-lg font-bold text-foreground">
                Medislot &amp; LinguaNest
              </h3>
              <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                <strong>Medislot</strong> (Smart Clinic Appointment and Management Platform) is a completed functional demo developed as an internship task. <strong>LinguaNest</strong> (language-learning platform) is an internship task project currently still in development until final completion and verification.
              </p>
            </article>

            <article className="border border-border bg-surface p-5 sm:p-6 space-y-2.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold block">
                Skills Assessment Project
              </span>
              <h3 className="text-base sm:text-lg font-bold text-foreground">
                Stellar72 (formerly TalkEase Zyra)
              </h3>
              <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                Developed during January–May 2026 in the context of a practical assessment by a friend to evaluate frontend development and AI-assisted development abilities. Contributed approximately 35% of frontend development. Not employment, an internship, a paid client project, or a founder role.
              </p>
            </article>

            <article className="border border-border bg-surface p-5 sm:p-6 space-y-2.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold block">
                Template / Demo Project
              </span>
              <h3 className="text-base sm:text-lg font-bold text-foreground">
                Luna Stars Preschool
              </h3>
              <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                Built as a preschool website template/demo at the request of my friend Lithi, rather than a commissioned client website.
              </p>
            </article>

            <article className="border border-border bg-surface p-5 sm:p-6 space-y-2.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold block">
                Self-Initiated Concept
              </span>
              <h3 className="text-base sm:text-lg font-bold text-foreground">
                TimberCraft
              </h3>
              <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                Created independently as a carpentry business website concept/demo after my friend Logesh mentioned that his father works as a woodworker/carpenter and that a website could be useful. Nobody commissioned it, it was never delivered to the business, and the family is unaware of the website.
              </p>
            </article>
          </div>
        </section>

        {/* ── Section 6: Working Approach ────────────────────────────── */}
        <section className="py-12 sm:py-16 border-b border-border">
          <div className="mb-6 space-y-1">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground uppercase">
              Working Approach
            </h2>
            <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
              Practical Development Workflow
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-5">
            {workingApproachSteps.map((item) => (
              <div key={item.step} className="border border-border bg-surface p-5 space-y-2">
                <span className="font-mono text-xs font-bold text-accent tracking-widest block">
                  {item.step}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="text-xs text-foreground/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-muted-foreground border border-border bg-surface/60 p-4 leading-relaxed">
            AI-assisted development tools are used as part of this workflow alongside understanding requirements, reviewing code structure, testing behavior, and validating every implementation manually.
          </p>
        </section>

        {/* ── Section 7: Achievements Preview ────────────────────────── */}
        <section className="py-12 sm:py-16 border-b border-border">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground uppercase">
                Achievements Preview
              </h2>
              <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                Selected Credentials · Full Records on Achievements Page
              </p>
            </div>
            <Link
              href="/achievements"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-accent font-semibold hover:underline focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            >
              <span>View All Achievements</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Link
              href="/achievements"
              className="group border border-border bg-surface p-5 sm:p-6 hover:border-accent/50 transition-colors space-y-2 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            >
              <div className="flex items-center gap-2 font-mono text-xs text-amber-500 font-semibold uppercase tracking-wider">
                <Trophy className="w-4 h-4" aria-hidden="true" />
                <span>Hackathon Award</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-foreground group-hover:text-accent transition-colors">
                DeFy &apos;26 — First Place, DeFi Track
              </h3>
              <p className="text-xs text-muted-foreground">
                VIT Chennai · Team NEURVINCH17 · 2026
              </p>
            </Link>

            <Link
              href="/achievements"
              className="group border border-border bg-surface p-5 sm:p-6 hover:border-accent/50 transition-colors space-y-2 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            >
              <div className="flex items-center gap-2 font-mono text-xs text-accent font-semibold uppercase tracking-wider">
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>Digital Skilling Certification</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-foreground group-hover:text-accent transition-colors">
                SB-ServiceNow — Gold Certificate, 98%
              </h3>
              <p className="text-xs text-muted-foreground">
                FutureSkills Prime · IT-ITeS SSC Nasscom · MeitY
              </p>
            </Link>
          </div>
        </section>

        {/* ── Section 8: Resume & Professional Links ─────────────────── */}
        <section className="py-12 sm:py-16">
          <div className="border border-border bg-surface p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-foreground">
                Resume &amp; Professional Links
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
                Download my resume or connect via GitHub, LinkedIn, or email.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={resumeUrl}
                download
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-foreground text-background font-mono text-xs uppercase tracking-wider font-semibold hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-border bg-background text-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:border-foreground transition-colors"
              >
                <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-border bg-background text-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:border-foreground transition-colors"
              >
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-border bg-background text-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:border-foreground transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
