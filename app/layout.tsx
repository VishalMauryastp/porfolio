import { ThemeProvider } from "@/components/theme-provider";
import type { Metadata } from "next";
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

const siteUrl = "https://porfolio-sand-gamma.vercel.app/";
const siteTitle =
  "Vishal Maurya - Full Stack Developer | Next.js, React, FastAPI & AI";
const siteDescription =
  "Portfolio of Vishal Maurya - Full Stack Developer with 3+ years of experience building scalable SaaS and AI-driven web applications using Next.js, React.js, Node.js, Python FastAPI, PostgreSQL and MongoDB.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Vishal Maurya",
  },
  description: siteDescription,
  applicationName: "Vishal Maurya Portfolio",
  authors: [{ name: "Vishal Maurya", url: siteUrl }],
  creator: "Vishal Maurya",
  publisher: "Vishal Maurya",
  keywords: [
    "Vishal Maurya",
    "Full Stack Developer",
    "Fullstack Developer",
    "Software Engineer",
    "Next.js Developer",
    "React.js Developer",
    "Node.js Developer",
    "FastAPI Developer",
    "Python Developer",
    "MERN Stack Developer",
    "TypeScript Developer",
    "Tailwind CSS",
    "PostgreSQL",
    "MongoDB",
    "MySQL",
    "AWS",
    "Generative AI",
    "AI Engineer",
    "LangChain",
    "OpenAI",
    "LiveKit",
    "SaaS Developer",
    "Portfolio",
    "Hire Vishal Maurya",
  ],
  category: "Technology",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Vishal Maurya Portfolio",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/avtaar.png",
        width: 512,
        height: 512,
        alt: "Vishal Maurya - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} ${mono.variable}`}>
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
