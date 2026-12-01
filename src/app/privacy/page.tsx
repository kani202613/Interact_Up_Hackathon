import React from "react";

export default function PrivacyPage() {
  return (
    <article className="editorial-card mx-auto max-w-3xl space-y-5 p-6 sm:p-8">
      <h1 className="font-display text-3xl font-bold">Privacy Policy</h1>
      <p className="text-xs font-semibold" style={{ color: "var(--ink-muted)" }}>
        Effective Date: November 30, 2026 · InteractUp Nexus Platform
      </p>
      <section className="space-y-2 text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
        <h2 className="font-display text-lg font-bold" style={{ color: "var(--ink-primary)" }}>
          1. Privacy-First Architecture & Data Minimization
        </h2>
        <p>
          InteractUp Nexus collects only the profile, application, event registration, and
          Stage Readiness metrics needed to deliver youth empowerment programs. Unlike legacy
          public JSON feeds, internal administrative, disciplinary, or moderation records are never
          exposed on public endpoints.
        </p>
      </section>
      <section className="space-y-2 text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
        <h2 className="font-display text-lg font-bold" style={{ color: "var(--ink-primary)" }}>
          2. Consent-Gated Community Discovery
        </h2>
        <p>
          Your profile appears in the Community & Collaboration Hub only when you explicitly turn
          on <strong>Public Profile Consent</strong>. You can revoke visibility at any time from
          your Dashboard.
        </p>
      </section>
      <section className="space-y-2 text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
        <h2 className="font-display text-lg font-bold" style={{ color: "var(--ink-primary)" }}>
          3. Microphone & Stage Studio Privacy
        </h2>
        <p>
          In the 30-Second Stage Readiness Studio, live microphone waveform analysis runs strictly
          inside your browser via the Web Audio API. Raw audio streams are never uploaded or stored
          on the server; only numeric cadence/readiness scores and optional summary notes are
          saved when submitted.
        </p>
      </section>
    </article>
  );
}
