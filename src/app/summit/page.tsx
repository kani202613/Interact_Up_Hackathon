import React from "react";
import Link from "next/link";
import { Globe, Calendar, ShieldCheck, ArrowRight } from "lucide-react";

export default function SummitPage() {
  return (
    <div className="space-y-10">
      <div className="editorial-card-strong p-6 sm:p-8">
        <span
          className="font-mono-code inline-block rounded-full px-3 py-1 text-xs font-bold uppercase"
          style={{
            backgroundColor: "var(--brand-violet-soft)",
            color: "var(--brand-violet)",
          }}
        >
          International Engagement · December Edition
        </span>
        <h1 className="font-display mt-3 text-3xl font-bold sm:text-4xl">
          International Youth Summit
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
          InteractUp&rsquo;s global youth leadership platform connecting Indian university
          delegations and post-Immersion graduates with international youth communities through
          policy conclaves, BRICS-style Decision Room simulations, and the Special Winners&rsquo;
          Arena.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/opportunities?category=Summit"
            className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white"
            style={{ backgroundColor: "var(--brand-violet)" }}
          >
            Apply as Summit Delegate <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-xs font-bold"
            style={{ borderColor: "var(--border-strong)" }}
          >
            <Calendar className="h-3.5 w-3.5" /> Reserve Summit Seat & .ics
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            icon: Globe,
            title: "Decision Room & Policy Labs",
            desc: "Inspired by InteractUp's BRICS Conclave and Emergency Spokesperson formats — solve cross-border crisis briefs under live Q&A.",
          },
          {
            icon: ShieldCheck,
            title: "Post-Immersion Pathway",
            desc: "Top cohorts from the New Delhi University Immersion Program earn priority showcase slots in the Special Winners' Arena.",
          },
          {
            icon: Calendar,
            title: "Hybrid Global Access",
            desc: "27–28 December 2026 in New Delhi & Global Livestream, issuing verifiable Growth Passport leadership credentials.",
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="editorial-card p-5">
              <Icon className="h-5 w-5" style={{ color: "var(--brand-emerald)" }} />
              <h2 className="font-display mt-2 text-base font-bold">{card.title}</h2>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                {card.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
