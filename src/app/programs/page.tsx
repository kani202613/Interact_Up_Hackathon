import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { readDb } from "@/lib/db";
import { SourceBadge } from "@/components/SourceBadge";

export const dynamic = "force-dynamic";

export default function ProgramsPage() {
  const db = readDb();

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <span
          className="font-mono-code inline-block rounded-full px-3 py-1 text-xs font-bold uppercase"
          style={{
            backgroundColor: "var(--brand-violet-soft)",
            color: "var(--brand-violet)",
          }}
        >
          InteractUp Initiatives Directory
        </span>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          Programs & Core Growth Pillars
        </h1>
        <p className="max-w-2xl text-sm" style={{ color: "var(--ink-secondary)" }}>
          Every verified InteractUp initiative unified in one structured catalog — from 4-peer
          Fluency batches and Connect Circles to Mind Nutrients, Startup Launchpad, and New Delhi
          University Immersion.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {db.programs.map((prog) => (
          <article
            key={prog.id}
            className="editorial-card editorial-card-hover flex flex-col justify-between p-5"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="rounded-md px-2 py-0.5 text-[11px] font-bold"
                  style={{
                    backgroundColor: "var(--brand-violet-soft)",
                    color: "var(--brand-violet)",
                  }}
                >
                  {prog.pillar}
                </span>
                <SourceBadge sourceType={prog.sourceType} />
              </div>

              <h2 className="font-display text-lg font-bold">{prog.title}</h2>
              <p className="font-mono-code text-[11px]" style={{ color: "var(--brand-emerald)" }}>
                {prog.cadence} · {prog.groupSize} · {prog.cost}
              </p>
              <p className="text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                {prog.summary}
              </p>

              <ul className="space-y-1 text-xs">
                {prog.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-1.5">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: "var(--brand-emerald)" }} />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border-t pt-3" style={{ borderColor: "var(--border-subtle)" }}>
              <Link
                href={prog.ctaHref}
                className="focus-ring inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold text-white"
                style={{ backgroundColor: "var(--ink-primary)", color: "var(--bg-page)" }}
              >
                {prog.ctaLabel} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
