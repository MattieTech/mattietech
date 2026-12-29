import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollToTop from "@/components/ScrollToTop";
import MattieTechAI from "@/components/MattieTechAI";
import Preloader from "@/components/Preloader";
import { ActionCursor } from "@/components/MotionPrimitives";
import { profile } from "@/lib/data";

const SITE_URL = "https://mattietech-portfolio.web.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${profile.name} (${profile.brand}) | Software Engineer & Agentic AI Builder`,
  description:
    "Matthew Aliu (MattieTech), 200-level Software Engineering student at CUSTECH (4.85/5.00 CGPA), Agentic Engineer, and NACOS Director of Publicity & Media.",
  keywords: [
    "Matthew Aliu",
    "MattieTech",
    "Software Engineer",
    "Agentic Engineer",
    "AI-Powered Application Builder",
    "CUSTECH",
    "Confluence University of Science and Technology",
    "NACOS CUSTECH",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Django Developer",
    "Nigeria Software Engineer",
  ],
  authors: [{ name: "Matthew Aliu", url: profile.github }],
  creator: "Matthew Aliu",
  openGraph: {
    title: `${profile.name} (${profile.brand}) | Software Engineer & Agentic AI Builder`,
    description:
      "200-level Software Engineering student at CUSTECH (4.85/5.00 CGPA), building full-stack and agentic AI systems. 10 live apps shipped.",
    url: SITE_URL,
    siteName: "MattieTech",
    type: "website",
    images: [
      {
        url: "/images/og-preview.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Matthew Aliu (MattieTech) | Software Engineer & Agentic AI Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} (${profile.brand}) | Software Engineer & Agentic AI Builder`,
    description:
      "200-level Software Engineering student at CUSTECH (4.85/5.00 CGPA) building full-stack and agentic AI systems.",
    creator: "@mattie_tech",
    images: ["/images/og-preview.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1E211B",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.brand,
    url: SITE_URL,
    email: `mailto:${profile.email}`,
    jobTitle: "Software Engineering Student & Agentic AI Builder",
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Confluence University of Science and Technology (CUSTECH)",
    },
    sameAs: [
      profile.github,
      profile.linkedin,
      profile.twitter,
      profile.youtube,
      profile.instagram,
      profile.tiktok,
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Six+Caps&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Preloader />
        <ActionCursor />
        <ScrollProgress />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-lime-acid focus:text-olive focus:px-4 focus:py-2 focus:rounded-md font-mono text-xs uppercase"
        >
          Skip to content
        </a>
        <SmoothScroll>
          {children}
          <ScrollToTop />
          <MattieTechAI />
        </SmoothScroll>
      </body>
    </html>
  );
}
