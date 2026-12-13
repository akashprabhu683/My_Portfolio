import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Achievements } from "@/components/Achievements";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "View Akash Prabhu P's technical achievements, hackathon awards, and certifications, including First Place in the DeFi Track at DeFy '26 and the Gold-category SB-ServiceNow assessment.",
  alternates: {
    canonical: "/achievements",
  },
  openGraph: {
    type: "website",
    url: "/achievements",
    title: "Achievements & Certifications | Akash Prabhu P",
    description: "View Akash Prabhu P's technical achievements, hackathon awards, and certifications, including First Place in the DeFi Track at DeFy '26 and the Gold-category SB-ServiceNow assessment.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Akash Prabhu P — Freelance Web Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Achievements & Certifications | Akash Prabhu P",
    description: "View Akash Prabhu P's technical achievements, hackathon awards, and certifications, including First Place in the DeFi Track at DeFy '26 and the Gold-category SB-ServiceNow assessment.",
    images: ["/opengraph-image"],
  },
};

export default function AchievementsPage() {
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
              Credentials &amp; Honors
            </span>
            <h1 id="page-title-target" className="text-3xl sm:text-5xl font-black tracking-tight text-foreground uppercase">
              Achievements
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
              Hackathon awards, technical credentials, and academic paper presentations with certificate documents and issuer records.
            </p>
          </div>
          <Achievements hideHeader />
        </section>
      </main>

      <Footer />
    </div>
  );
}
