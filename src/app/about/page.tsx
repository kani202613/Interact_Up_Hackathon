import React from "react";
import Link from "next/link";
import { Award, ShieldCheck, Users, ArrowRight } from "lucide-react";
import { readDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export default function AboutPage() {
  const db = readDb();

  return (
    <div className="space-y-12">
      <section className="editorial-card-strong p-6 sm:p-8">
        <span
          className="font-mono-code inline-block rounded-full px-3 py-1 text-xs font-bold uppercase"
          style={{
            backgroundColor: "var(--brand-violet-soft)",
            color: "var(--brand-violet)",
          }}
        >
          Registered National-Level Youth NGO
        </span>
        <h1 className="font-display mt-3 text-3xl font-bold sm:text-4xl">
          About InteractUp & Our National Core Committee
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
          InteractUp exists to eradicate stage anxiety, dismantle transactional networking, and
          build a peer-led sanctuary where college students, young MBAs, and aspiring
          professionals discover the power of their voice — 100% free across core student
          initiatives.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border p-4" style={{ borderColor: "var(--border-subtle)" }}>
            <Award className="h-5 w-5" style={{ color: "var(--brand-violet)" }} />
            <h2 className="font-display mt-2 text-sm font-bold">Mrs. Shweta Shukla</h2>
            <p className="mt-1 text-xs" style={{ color: "var(--ink-secondary)" }}>
              Certified Fluency Trainer leading InteractUp&rsquo;s 4-peer Fluency Chapters to help
              students overcome stage fear.
            </p>
          </div>
          <div className="rounded-xl border p-4" style={{ borderColor: "var(--border-subtle)" }}>
            <Users className="h-5 w-5" style={{ color: "var(--brand-emerald)" }} />
            <h2 className="font-display mt-2 text-sm font-bold">45+ Campus Chapters</h2>
            <p className="mt-1 text-xs" style={{ color: "var(--ink-secondary)" }}>
              Connecting 5,000+ ambitious student builders across Tier-1 B-schools and regional
              universities nationwide.
            </p>
          </div>
          <div className="rounded-xl border p-4" style={{ borderColor: "var(--border-subtle)" }}>
            <ShieldCheck className="h-5 w-5" style={{ color: "var(--brand-amber)" }} />
            <h2 className="font-display mt-2 text-sm font-bold">Transparent Governance</h2>
            <p className="mt-1 text-xs" style={{ color: "var(--ink-secondary)" }}>
              Unlike the legacy <code className="font-mono-code">/api/public-data</code> leak,
              internal reviews stay protected behind role-based Admin authorization.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold">
              National Core Committee (Tenure 2026–2027)
            </h2>
            <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
              All {db.committee.length} verified Core Committee members listed with accessible
              profiles — fixing hidden/fallback logo placeholders.
            </p>
          </div>
          <Link
            href="/volunteer"
            className="inline-flex items-center gap-1 text-xs font-bold hover:underline"
            style={{ color: "var(--brand-violet)" }}
          >
            Apply to Join Chapter Leadership <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {db.committee.map((member) => (
            <article key={member.id} className="editorial-card p-4">
              <div className="flex items-center gap-3">
                <div
                  className="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
                  style={{ backgroundColor: member.accent }}
                  aria-hidden="true"
                >
                  {member.initials}
                </div>
                <div>
                  <h3 className="font-display text-base font-bold leading-tight">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold" style={{ color: member.accent }}>
                    {member.role}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                {member.bio}
              </p>
              <p className="font-mono-code mt-2 text-[10px] font-semibold" style={{ color: "var(--ink-muted)" }}>
                {member.focusArea} · {member.tenure}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
