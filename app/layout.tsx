import { ThemeProvider } from "@/components/theme-provider";
import { SITE_URL } from "@/lib/data";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type React from "react";
import "./globals.css";

// Self-hosted from npm (@fontsource) via next/font/local: no network request at build or run time.
// (next/font/google crashed on Vercel's Turbopack build for Schibsted Grotesk.)
const sans = localFont({
  src: "../node_modules/@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2",
  weight: "400 900",
  variable: "--font-schibsted",
  display: "swap",
});
const mono = localFont({
  src: [
    { path: "../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

const siteUrl = `${SITE_URL}/`;
const siteTitle = "Vishal Maurya, Full-Stack Developer";
const siteDescription =
  "Vishal Maurya is a full-stack developer with almost four years of experience building SaaS products end to end with React, Next.js, FastAPI, Node.js and PostgreSQL.";
const ogDescription =
  "I build SaaS products end to end: the interface, the API, the database and the deployment. Recent work includes multi-tenant platforms, WhatsApp integrations, real-time video and voice, and AI features.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Vishal Maurya",
  },
  description: siteDescription,
  applicationName: "Vishal Maurya",
  authors: [{ name: "Vishal Maurya", url: siteUrl }],
  creator: "Vishal Maurya",
  publisher: "Vishal Maurya",
  keywords: [
    "Vishal Maurya",
    "Full-Stack Developer",
    "Software Engineer",
    "Next.js Developer",
    "React Developer",
    "FastAPI Developer",
    "Node.js Developer",
    "Django Developer",
    "TypeScript",
    "PostgreSQL",
    "Redis",
    "Docker",
    "SaaS Developer",
    "Multi-tenant SaaS",
    "WhatsApp Cloud API",
    "AI Engineer",
    "LangGraph",
    "OpenAI",
    "Claude API",
    "LiveKit",
    "Voice AI agent",
    "CAworks.ai",
    "Portfolio",
  ],
  category: "Technology",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "profile",
    firstName: "Vishal",
    lastName: "Maurya",
    locale: "en_US",
    url: siteUrl,
    siteName: "Vishal Maurya",
    title: siteTitle,
    description: ogDescription,
    images: [
      {
        url: "/avtaar.png",
        width: 500,
        height: 500,
        alt: "Illustrated portrait of Vishal Maurya",
      },
    ],
  },
  twitter: {
    // The only image is a square portrait, which the small card shows uncropped.
    card: "summary",
    title: siteTitle,
    description: ogDescription,
    images: ["/avtaar.png"],
    creator: "@VishalMauryastp",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/avtaar.png",
  },
};

// Browser UI colour follows the page background in each theme.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f3f0" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1112" },
  ],
};

// Structured data so search engines can show a person result.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vishal Maurya",
  url: siteUrl,
  image: new URL("/avtaar.png", siteUrl).toString(),
  jobTitle: "Full-Stack Developer",
  worksFor: { "@type": "Organization", name: "Aiqwip Technologies" },
  email: "mailto:vishalmauryaab@gmail.com",
  sameAs: ["https://www.linkedin.com/in/in-vishalmaurya/", "https://github.com/VishalMauryastp"],
  knowsAbout: ["React", "Next.js", "TypeScript", "FastAPI", "Node.js", "Django", "PostgreSQL", "Redis", "Docker", "AI integrations"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} ${mono.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
