import React from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";

export function SiteFooter() {
  return (
    <footer
      className="mt-20 border-t"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="space-y-3">
          <Link href="/" className="flex items-center gap-2.5">
            <BrandMark className="h-8 w-8" />
            <span className="font-display text-lg font-bold tracking-tight">
              INTERACT<span style={{ color: "var(--brand-violet)" }}>UP</span>
            </span>
          </Link>
          <p className="text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
            A registered national-level, student-first NGO empowering ambitious youth across India
            to conquer stage fear, build authentic peer circles, and unlock verified leadership
            opportunities.
          </p>
          <p className="text-xs font-medium" style={{ color: "var(--ink-muted)" }}>
            WhatsApp Support: +91 8383848516 · Pan-India & Global Youth Track
          </p>
        </div>

        <div>
          <h2 className="font-display mb-3 text-sm font-bold uppercase tracking-wider">
            Youth Ecosystem
          </h2>
          <ul className="space-y-2 text-sm" style={{ color: "var(--ink-secondary)" }}>
            <li><Link href="/opportunities" className="hover:underline">Opportunity Explorer</Link></li>
            <li><Link href="/events" className="hover:underline">Events & Competitions</Link></li>
            <li><Link href="/booth" className="hover:underline">30s Stage Readiness Studio</Link></li>
            <li><Link href="/passport" className="hover:underline">Youth Growth Passport</Link></li>
            <li><Link href="/leadership" className="hover:underline">Certificate Streak Arena</Link></li>
            <li><Link href="/assistant" className="hover:underline">InteractUp AI Assistant</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-display mb-3 text-sm font-bold uppercase tracking-wider">
            Initiatives & Pathways
          </h2>
          <ul className="space-y-2 text-sm" style={{ color: "var(--ink-secondary)" }}>
            <li><Link href="/programs" className="hover:underline">14+ Initiatives & Fluency</Link></li>
            <li><Link href="/entrepreneurship" className="hover:underline">Startup Launchpad</Link></li>
            <li><Link href="/immersion" className="hover:underline">University Immersion (Delhi)</Link></li>
            <li><Link href="/summit" className="hover:underline">International Youth Summit</Link></li>
            <li><Link href="/community" className="hover:underline">Connect Circles & Matchmaker</Link></li>
            <li><Link href="/impact" className="hover:underline">Impact & Presence Map</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-display mb-3 text-sm font-bold uppercase tracking-wider">
            Governance & Join
          </h2>
          <ul className="space-y-2 text-sm" style={{ color: "var(--ink-secondary)" }}>
            <li><Link href="/about" className="hover:underline">About & Core Committee</Link></li>
            <li><Link href="/membership" className="hover:underline">Become a Member</Link></li>
            <li><Link href="/volunteer" className="hover:underline">Volunteer & Chapters</Link></li>
            <li><Link href="/partners" className="hover:underline">Institutional Partners</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact Us</Link></li>
            <li><Link href="/privacy" className="hover:underline">Privacy Policy</Link> · <Link href="/terms" className="hover:underline">Terms</Link></li>
          </ul>
        </div>
      </div>

      <div
        className="border-t px-4 py-4 text-center text-xs"
        style={{
          borderColor: "var(--border-subtle)",
          color: "var(--ink-muted)",
        }}
      >
        © 2026 InteractUp Community · Built for InteractUp Nexus National Hackathon · Every
        verified organizational fact is grounded in interactup.in & Unstop disclosures; pilot items
        are clearly marked.
      </div>
    </footer>
  );
}
