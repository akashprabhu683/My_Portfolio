import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { portfolioData, siteUrl } from "@/data/portfolio";
import { Analytics } from "@/components/Analytics";
import { CurtainReveal } from "@/components/CurtainReveal";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#09090b",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${portfolioData.name} | Freelance Web Developer — Tiruvallur & Chennai`,
    template: `%s | ${portfolioData.name}`,
  },
  description:
    "Independent freelance web developer serving Tiruvallur, Chennai, and nearby areas. Responsive landing pages, business websites, personal portfolios, redesigns, and selected web applications using React, Next.js, and TypeScript.",
  applicationName: `${portfolioData.name} — Freelance Web Developer`,
  authors: [{ name: portfolioData.name, url: portfolioData.contact.github }],
  generator: "Next.js",
  creator: portfolioData.name,
  publisher: portfolioData.name,
  keywords: [
    "Akash Prabhu P",
    "Akash Prabhu",
    "Freelance Web Developer",
    "Freelance Web Developer Tiruvallur",
    "Freelance Web Developer Chennai",
    "Business Website Developer Tiruvallur",
    "Business Website Developer Chennai",
    "Frontend-Focused Full Stack Developer",
    "Business Website Development",
    "Landing Page Developer",
    "Website Redesign",
    "Personal Portfolio Website",
    "React",
    "TypeScript",
    "Next.js",
    "Node.js",
    "Tailwind CSS",
    "Web Development",
    "Tiruvallur",
    "Chennai",
    "Tamil Nadu",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.svg",
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    title: `${portfolioData.name} | Freelance Web Developer — Tiruvallur & Chennai`,
    description:
      "Independent freelance web developer serving Tiruvallur, Chennai, and nearby areas. Responsive landing pages, business websites, personal portfolios, redesigns, and selected web applications using React, Next.js, and TypeScript.",
    url: "/",
    siteName: `${portfolioData.name} — Freelance Web Developer`,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og/og-image.png",
        width: 1200,
        height: 630,
        alt: `${portfolioData.name} — Independent Freelance Web Developer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.name} | Freelance Web Developer — Tiruvallur & Chennai`,
    description:
      "Hire Akash Prabhu P, an independent freelance web developer in Chennai, Tamil Nadu. Building responsive landing pages, business websites, personal portfolios, redesigns, and custom web applications.",
    images: ["/og/og-image.png"],
    creator: "@AkashPrabhu66",
    site: "@AkashPrabhu66",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      "de2jimseqk_FIEMEv6SGh2eC398ql4UkKW2Gc65v1k0",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

const themeInitScript = `(function(){try{var s=localStorage.getItem('portfolio-theme');if(s==='dark'||s==='light'){document.documentElement.setAttribute('data-theme',s);return;}if(window.matchMedia('(prefers-color-scheme: light)').matches){document.documentElement.setAttribute('data-theme','light');}else{document.documentElement.setAttribute('data-theme','dark');}}catch(e){}})()`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: `${portfolioData.name} — Freelance Web Developer`,
      description:
        "Independent freelance web developer serving Tiruvallur, Chennai, and nearby areas, building responsive websites, landing pages, portfolios, redesigns, and selected web applications.",
      mainEntity: {
        "@id": `${siteUrl}/#person`,
      },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: portfolioData.name,
      url: siteUrl,
      jobTitle: "Independent Freelance Web Developer",
      description:
        "Independent freelance web developer serving Tiruvallur, Chennai, and nearby areas. Also pursuing a B.E. in Computer Science and Engineering at Jaya Engineering College (Anna University). Builds responsive websites and selected web applications.",
      image: `${siteUrl}/images/akash-prabhu.png`,
      sameAs: [portfolioData.contact.github, portfolioData.contact.linkedin],
      affiliation: {
        "@type": "EducationalOrganization",
        name: "Jaya Engineering College",
      },
      makesOffer: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Landing Page Development" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Starter & Business Websites" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Personal Portfolio Websites" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website Redesign" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Web Applications" } },
      ],
      knowsAbout: [
        "Freelance Web Development",
        "Frontend Development",
        "Full Stack Development",
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "HTML5",
        "CSS3",
        "Node.js",
        "Express",
        "Firebase",
        "Supabase",
        "Git",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: `${portfolioData.name} — Freelance Web Developer`,
      description:
        "Independent freelance web development services by Akash Prabhu P, serving Tiruvallur, Chennai, and nearby areas.",
      areaServed: [
        { "@type": "AdministrativeArea", name: "Tiruvallur, Tamil Nadu, India" },
        { "@type": "City", name: "Chennai, Tamil Nadu, India" },
      ],
      inLanguage: "en",
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: themeInitScript,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="alternate icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="antialiased bg-background text-foreground selection:bg-accent selection:text-accent-foreground">
        <CurtainReveal />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
