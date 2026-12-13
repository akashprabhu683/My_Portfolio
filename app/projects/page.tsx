import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { OtherProjects } from "@/components/OtherProjects";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore web development projects by Akash Prabhu P, including business website concepts, collaborative frontend projects, institutional ERP work, and full-stack internship task applications.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    type: "website",
    url: "/projects",
    title: "Web Development Projects | Akash Prabhu P",
    description: "Explore web development projects by Akash Prabhu P, including business website concepts, collaborative frontend projects, institutional ERP work, and full-stack internship task applications.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Akash Prabhu P — Freelance Web Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development Projects | Akash Prabhu P",
    description: "Explore web development projects by Akash Prabhu P, including business website concepts, collaborative frontend projects, institutional ERP work, and full-stack internship task applications.",
    images: ["/opengraph-image"],
  },
};

export default function ProjectsPage() {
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
        <section className="py-12 sm:py-16">
          <div className="mb-10 space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold block">
              Portfolio Archive &amp; Case Studies
            </span>
            <h1 id="page-title-target" className="text-3xl sm:text-5xl font-black tracking-tight text-foreground uppercase">
              Projects
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
              Additional concept/demo websites, institutional software initiatives, in-progress builds, and interactive UI demonstrations.
            </p>
          </div>
          <OtherProjects variant="remaining" />
        </section>
      </main>

      <Footer />
    </div>
  );
}
