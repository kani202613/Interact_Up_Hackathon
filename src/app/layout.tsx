import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/components/AppProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingAssistant } from "@/components/FloatingAssistant";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "InteractUp Nexus — Youth Leadership, Stage Readiness & Opportunity Ecosystem",
    template: "%s | InteractUp Nexus",
  },
  description:
    "Reimagined digital ecosystem for InteractUp: conquer stage anxiety in 4-peer Fluency Chapters, verify growth in the 30-second Stage Readiness Studio, explore curated opportunities, and earn a verifiable Youth Growth Passport.",
  keywords: [
    "InteractUp",
    "InteractUp Nexus",
    "youth leadership India",
    "public speaking community",
    "stage fear removal",
    "student entrepreneurship",
    "University Immersion New Delhi",
  ],
  openGraph: {
    type: "website",
    siteName: "InteractUp Nexus",
    title: "InteractUp Nexus — Where Nervous Talkers Become National Leaders",
    description:
      "India's student-first leadership, fluency, wellness circles, and opportunity discovery ecosystem across 45+ campus chapters.",
  },
  twitter: {
    card: "summary_large_image",
    title: "InteractUp Nexus — Youth Empowerment Ecosystem",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-architectural-grid min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-violet-700 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>
        <AppProvider>
          <SiteHeader />
          <main id="main-content" className="mx-auto min-h-[75vh] max-w-7xl px-4 py-8">
            {children}
          </main>
          <SiteFooter />
          <FloatingAssistant />
        </AppProvider>
      </body>
    </html>
  );
}
