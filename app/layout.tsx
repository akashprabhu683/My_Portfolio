import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { portfolioData, siteUrl } from "@/data/portfolio";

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
    default: `${portfolioData.name} | ${portfolioData.professionalTitle}`,
    template: `%s | ${portfolioData.name}`,
  },
  description: `${portfolioData.name} is a Frontend-Focused Full Stack Developer and Computer Science and Engineering student at Jaya Engineering College, Anna University. He builds responsive web applications using React, TypeScript, and Next.js while expanding his backend and database skills through practical software projects.`,
  applicationName: `${portfolioData.name} Portfolio`,
  authors: [{ name: portfolioData.name, url: portfolioData.contact.github }],
  generator: "Next.js",
  creator: portfolioData.name,
  publisher: portfolioData.name,
  keywords: [
    "Akash Prabhu P",
    "Akash Prabhu",
    "Frontend-Focused Full Stack Developer",
    "Full Stack Developer",
    "Web Developer",
    "React",
    "TypeScript",
    "Next.js",
    "Node.js",
    "Python",
    "FastAPI",
    "Ecommerce Management System",
    "College Attendance Management",
    "Web Development",
    "Computer Science Engineering",
    "Anna University",
    "Chennai",
    "Portfolio",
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
    title: `${portfolioData.name} | ${portfolioData.professionalTitle}`,
    description: `${portfolioData.name} is a Frontend-Focused Full Stack Developer and Computer Science and Engineering student at Jaya Engineering College, Anna University. He builds responsive web applications using React, TypeScript, and Next.js while expanding his backend and database skills through practical software projects.`,
    url: "/",
    siteName: `${portfolioData.name} Portfolio`,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og/og-image.png",
        width: 1200,
        height: 630,
        alt: `${portfolioData.name} — ${portfolioData.professionalTitle}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.name} | ${portfolioData.professionalTitle}`,
    description: `${portfolioData.name} is a Frontend-Focused Full Stack Developer and Computer Science and Engineering student at Jaya Engineering College, Anna University. He builds responsive web applications using React, TypeScript, and Next.js while expanding his backend and database skills through practical software projects.`,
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
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="alternate icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="antialiased bg-background text-foreground selection:bg-accent selection:text-accent-foreground">
        {children}
      </body>
    </html>
  );
}
