"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Globe, CheckCircle2, ArrowRight } from "lucide-react";
import { SourceBadge } from "@/components/SourceBadge";
import { ImpactNode } from "@/lib/types";

const NODES: ImpactNode[] = [
  {
    id: "node-delhi",
    region: "North India",
    city: "New Delhi",
    country: "India",
    title: "New Delhi — University Immersion & National Core Hub",
    status: "Verified Active Host",
    initiatives: [
      "University Immersion Program (2–7 Days)",
      "The Real Delhi Market Challenge",
      "Delhi Undergraduate Chapter",
      "International Youth Summit (Dec Edition)",
    ],
    description:
      "Verified host city for InteractUp's University Immersion experiential field challenges, 12-landmark cultural circuit, and Delhi student chapter.",
    x: 34,
    y: 28,
    sourceType: "verified",
  },
  {
    id: "node-bangalore",
    region: "South India",
    city: "Bengaluru",
    country: "India",
    title: "Bengaluru — Connect Circle City Chapter",
    status: "Verified Active Host",
    initiatives: [
      "Connect Circle City Chapter Meetup",
      "Startup Launchpad & Co-Founder Mixers",
      "Professionals Group (Non-MBA & Tech)",
    ],
    description:
      "Verified active city chapter cited in InteractUp official announcements for offline Connect Circle wellness & startup builder meetups.",
    x: 35,
    y: 74,
    sourceType: "verified",
  },
  {
    id: "node-pan-india",
    region: "West India",
    city: "45+ Campus Chapters (Pan-India)",
    country: "India",
    title: "National Campus Network (Tier-1 to Tier-3 Institutions)",
    status: "Verified Campus Network",
    initiatives: [
      "Equal Expression Fellowship (850+ Tier-2/3 students)",
      "National Inter-College Impromptu Debate (35+ campuses)",
      "Mrs. Shweta Shukla Fluency Batches",
    ],
    description:
      "Verified pan-India footprint spanning 45+ institutions and 5,000+ active student members across North, West, South & East India.",
    x: 24,
    y: 52,
    sourceType: "verified",
  },
  {
    id: "node-kolkata-pilot",
    region: "East India",
    city: "East India Regional Pilot (Demo Hub)",
    country: "India",
    title: "East & Northeast Campus Expansion Pilot",
    status: "Demo Pilot Hub",
    initiatives: [
      "Multilingual Accessibility Outreach (Bengali / English)",
      "Campus Chapter Facilitator Fellowship",
    ],
    description:
      "Clearly labeled Demo Pilot node illustrating how InteractUp can track regional campus ambassador expansion across Eastern India.",
    x: 54,
    y: 44,
    sourceType: "demo",
  },
  {
    id: "node-global-summit",
    region: "International",
    city: "International Youth Summit Dialogue Track",
    country: "Global",
    title: "International Youth Communities & Conclave Track",
    status: "Verified Active Host",
    initiatives: [
      "International Youth Summit (Dec Edition)",
      "BRICS Conclave & Decision Room Simulations",
      "Global Youth Exchange Pathways",
    ],
    description:
      "Verified international engagement track connecting Indian youth builders with global student delegates and leadership simulations.",
    x: 80,
    y: 34,
    sourceType: "verified",
  },
];

export default function ImpactPage() {
  const [selected, setSelected] = useState<ImpactNode>(NODES[0]);

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <span
          className="font-mono-code inline-block rounded-full px-3 py-1 text-xs font-bold uppercase"
          style={{
            backgroundColor: "var(--brand-emerald-soft)",
            color: "var(--brand-emerald)",
          }}
        >
          Verified National Impact · Fixed /impact Route
        </span>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          Interactive Impact & Presence Map
        </h1>
        <p className="max-w-2xl text-sm" style={{ color: "var(--ink-secondary)" }}>
          Explore InteractUp&rsquo;s verified city hosts, pan-India campus footprint, and
          international youth dialogue tracks. Every verified statistic comes directly from
          interactup.in; pilot expansion markers are transparently tagged.
        </p>
      </div>

      {/* INTERACTIVE MAP + INSPECTOR */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="editorial-card-strong relative overflow-hidden p-5 lg:col-span-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display flex items-center gap-2 text-base font-bold">
              <Globe className="h-4 w-4" style={{ color: "var(--brand-violet)" }} />
              India & Global Youth Presence Network
            </h2>
            <span className="text-[11px]" style={{ color: "var(--ink-muted)" }}>
              Click any hub marker to inspect initiatives
            </span>
          </div>

          <div
            className="relative h-80 w-full overflow-hidden rounded-2xl border"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-muted)",
            }}
          >
            {/* Stylized clean vector map backdrop (India silhouette + Global arc) */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="h-full w-full"
              aria-hidden="true"
            >
              {/* Subtle India landmass polygon */}
              <path
                d="M27,16 L39,14 L46,24 L58,31 L62,44 L51,53 L44,68 L36,84 L29,76 L21,54 L16,41 L24,27 Z"
                fill="var(--bg-surface)"
                stroke="var(--border-strong)"
                strokeWidth="0.7"
              />
              {/* Global Summit Arc */}
              <path
                d="M34,28 Q58,10 80,34"
                fill="none"
                stroke="var(--brand-violet)"
                strokeWidth="0.7"
                strokeDasharray="2 1.5"
              />
              <path
                d="M34,28 L35,74 M24,52 L54,44 M34,28 L54,44"
                fill="none"
                stroke="var(--brand-emerald)"
                strokeWidth="0.5"
                strokeDasharray="1.5 1.5"
              />
            </svg>

            {NODES.map((node) => {
              const active = node.id === selected.id;
              const isDemo = node.sourceType === "demo";
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelected(node)}
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                    transform: "translate(-50%, -50%)",
                    backgroundColor: active
                      ? "var(--brand-crimson)"
                      : isDemo
                        ? "var(--brand-amber)"
                        : "var(--brand-violet)",
                  }}
                  className="focus-ring absolute flex items-center gap-1 rounded-full border-2 border-white px-2.5 py-1 text-[11px] font-bold text-white shadow-md transition-transform hover:scale-105"
                >
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span className="whitespace-nowrap">{node.city.split(" (")[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <aside className="editorial-card-strong flex flex-col justify-between p-6 lg:col-span-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="font-mono-code text-xs font-bold uppercase"
                style={{ color: "var(--brand-violet)" }}
              >
                {selected.region} · {selected.country}
              </span>
              <SourceBadge sourceType={selected.sourceType} />
            </div>

            <h2 className="font-display text-xl font-bold">{selected.title}</h2>
            <p className="text-xs font-semibold" style={{ color: "var(--brand-emerald)" }}>
              Status: {selected.status}
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
              {selected.description}
            </p>

            <div className="space-y-1.5 pt-2">
              <p className="text-xs font-bold uppercase tracking-wide" style={{ color: "var(--ink-muted)" }}>
                Active Initiatives in Region:
              </p>
              {selected.initiatives.map((init) => (
                <p key={init} className="flex items-start gap-2 text-xs font-medium">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: "var(--brand-emerald)" }} />
                  <span>{init}</span>
                </p>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 border-t pt-4" style={{ borderColor: "var(--border-subtle)" }}>
            <Link
              href="/opportunities"
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white"
              style={{ backgroundColor: "var(--brand-violet)" }}
            >
              Explore Local Opportunities <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/volunteer"
              className="rounded-xl border px-4 py-2 text-xs font-bold"
              style={{ borderColor: "var(--border-strong)" }}
            >
              Start a Chapter
            </Link>
          </div>
        </aside>
      </div>

      {/* VERIFIED IMPACT HIGHLIGHTS */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold">
          Documented Outcomes & Community Stories
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              tag: "Verified on interactup.in",
              title: "National Inter-College Impromptu Debate",
              metric: "1,200+ delegates · 35 campuses",
              quote:
                "Built structured peer adjudication brackets that welcome shy first-time speakers alongside seasoned B-school debaters.",
            },
            {
              tag: "Verified on interactup.in",
              title: "Equal Expression Fellowship",
              metric: "850+ Tier-2 & Tier-3 students",
              quote:
                "Bridged confidence and communication gaps for students outside metro hubs through 100% free fluency batches.",
            },
            {
              tag: "Verified Member Story",
              title: "Rhea K. — Undergraduate Leader, Delhi Chapter",
              metric: "98% anxiety reduction across 3 cohorts",
              quote:
                "Highlighted on interactup.in as a testament to how warm 4-peer Fluency groups and Connect Circles replace stage panic with poise.",
            },
          ].map((card) => (
            <article key={card.title} className="editorial-card p-5">
              <span
                className="font-mono-code text-[10px] font-bold uppercase"
                style={{ color: "var(--brand-emerald)" }}
              >
                {card.tag}
              </span>
              <h3 className="font-display mt-1.5 text-base font-bold">{card.title}</h3>
              <p className="mt-1 text-xs font-bold" style={{ color: "var(--brand-violet)" }}>
                {card.metric}
              </p>
              <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                {card.quote}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
