import React from "react";
import Link from "next/link";
import { readDb } from "@/lib/db";
import { SourceBadge } from "@/components/SourceBadge";

export const dynamic = "force-dynamic";

export default function AnnouncementsPage() {
  const db = readDb();
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold">Announcements & Newsletters</h1>
        <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
          Live updates managed through the InteractUp Admin CMS alongside verified archive milestones.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {db.announcements.map((ann) => (
          <article key={ann.id} className="editorial-card flex flex-col justify-between p-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-xs font-bold uppercase" style={{ color: "var(--brand-amber)" }}>
                  {ann.tag}
                </span>
                <SourceBadge sourceType={ann.sourceType} />
              </div>
              <h2 className="font-display text-lg font-bold">{ann.title}</h2>
              <p className="text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                {ann.summary}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t pt-3 text-xs" style={{ borderColor: "var(--border-subtle)" }}>
              <span style={{ color: "var(--ink-muted)" }}>{ann.dateLabel}</span>
              <Link href={ann.ctaHref} className="font-bold hover:underline" style={{ color: "var(--brand-violet)" }}>
                {ann.ctaLabel} →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
