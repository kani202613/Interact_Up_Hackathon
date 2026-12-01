import React from "react";

export default function TermsPage() {
  return (
    <article className="editorial-card mx-auto max-w-3xl space-y-5 p-6 sm:p-8">
      <h1 className="font-display text-3xl font-bold">Terms of Use</h1>
      <p className="text-xs font-semibold" style={{ color: "var(--ink-muted)" }}>
        Effective Date: November 30, 2026 · InteractUp Community
      </p>
      <section className="space-y-2 text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
        <h2 className="font-display text-lg font-bold" style={{ color: "var(--ink-primary)" }}>
          1. Community Code of Conduct
        </h2>
        <p>
          InteractUp is a supportive, non-transactional learning sanctuary. Harassment, spam
          pitching, or misrepresentation of credentials violates community standards and may be
          reported via the Community Hub safety controls.
        </p>
      </section>
      <section className="space-y-2 text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
        <h2 className="font-display text-lg font-bold" style={{ color: "var(--ink-primary)" }}>
          2. Verified vs. Self-Reported Credentials
        </h2>
        <p>
          Only credentials bearing an issuer-verified code (
          <code className="font-mono-code">IUP-VER-...</code> or{" "}
          <code className="font-mono-code">IUP-STG-...</code>) represent InteractUp-verified
          milestones. Self-reported entries are clearly labeled as member logs until audited by
          authorized chapter administrators.
        </p>
      </section>
    </article>
  );
}
