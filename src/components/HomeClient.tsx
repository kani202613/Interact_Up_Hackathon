"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Mic,
  Compass,
  Award,
  Calendar,
  Building2,
  Users,
  Rocket,
  GraduationCap,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { useApp } from "./AppProvider";
import { ImpactConstellation } from "./ImpactConstellation";
import { SourceBadge } from "./SourceBadge";
import { AnnouncementItem, EventItem, Opportunity } from "@/lib/types";

interface HomeClientProps {
  opportunities: Opportunity[];
  events: EventItem[];
  announcements: AnnouncementItem[];
}

export function HomeClient({
  opportunities,
  events,
  announcements,
}: HomeClientProps) {
  const { t } = useApp();

  const verifiedStats = [
    { value: "5,000+", label: "Active Student Members", note: "interactup.in" },
    { value: "45+", label: "Campus Chapters", note: "Pan-India Institutions" },
    { value: "14+", label: "Active Initiatives", note: "100% Free Student Access" },
    { value: "120+", label: "National Showcases", note: "15,000+ Peer Bonds" },
    { value: "98%", label: "Anxiety Reduction", note: "First 3 Speaking Cohorts" },
  ];

  const audienceTracks = [
    {
      icon: GraduationCap,
      title: "College Students & Freshers",
      desc: "Beat stage freeze in 4-peer Fluency batches, build Streak ranks without penalty resets, and log verified achievements.",
      href: "/opportunities?eligibility=College+Students",
      color: "var(--brand-violet)",
    },
    {
      icon: Users,
      title: "Young Professionals & MBAs",
      desc: "Join dedicated MBA/CA or Non-MBA networking chapters, solve business casing outlines, and sharpen executive presence.",
      href: "/membership?track=professionals",
      color: "var(--brand-emerald)",
    },
    {
      icon: Rocket,
      title: "Aspiring Founders & Builders",
      desc: "Find co-founders, test MVPs weekly, and compete in 50k Sprint & Shark Tank innovation challenges.",
      href: "/entrepreneurship",
      color: "var(--brand-amber)",
    },
    {
      icon: Building2,
      title: "Universities & Corporate Partners",
      desc: "Configure 2–7 day New Delhi University Immersion cohorts, sponsor youth summits, and track proposals live.",
      href: "/partners",
      color: "var(--brand-crimson)",
    },
  ];

  return (
    <div className="space-y-16">
      {/* HERO SECTION */}
      <section className="grid items-center gap-8 pt-2 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div
            className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-strong)",
            }}
          >
            <Sparkles className="h-3.5 w-3.5" style={{ color: "var(--brand-violet)" }} />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            {t.hero.headlinePrefix}{" "}
            <span
              className="font-editorial italic underline decoration-4 underline-offset-4"
              style={{
                color: "var(--brand-violet)",
                textDecorationColor: "var(--brand-emerald)",
              }}
            >
              {t.hero.headlineAccent}
            </span>
          </h1>

          <p
            className="max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: "var(--ink-secondary)" }}
          >
            {t.hero.subtext}
          </p>

          <p
            className="font-editorial border-l-2 pl-4 text-base italic"
            style={{
              borderColor: "var(--brand-violet)",
              color: "var(--ink-muted)",
            }}
          >
            &ldquo;You don&rsquo;t have to be great to start, but you have to start to be
            great.&rdquo; — InteractUp Core Ethos
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/opportunities"
              className="focus-ring editorial-card-strong inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-white"
              style={{ backgroundColor: "var(--brand-violet)" }}
            >
              <Compass className="h-4 w-4" />
              {t.hero.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/booth"
              className="focus-ring inline-flex items-center gap-2 rounded-2xl border px-5 py-3 text-sm font-bold transition-colors hover:opacity-90"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--bg-surface)",
                color: "var(--ink-primary)",
              }}
            >
              <Mic className="h-4 w-4" style={{ color: "var(--brand-crimson)" }} />
              {t.hero.secondaryCta}
            </Link>

            <Link
              href="/passport"
              className="focus-ring inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold underline-offset-4 hover:underline"
              style={{ color: "var(--brand-emerald)" }}
            >
              <Award className="h-4 w-4" />
              Verify a Growth Passport
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ImpactConstellation />
        </div>
      </section>

      {/* VERIFIED ORGANIZATIONAL METRICS */}
      <section aria-labelledby="verified-impact-heading">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2
            id="verified-impact-heading"
            className="font-display text-sm font-bold uppercase tracking-wider"
            style={{ color: "var(--ink-muted)" }}
          >
            {t.sections.verifiedFootprint}
          </h2>
          <Link
            href="/impact"
            className="text-xs font-semibold hover:underline"
            style={{ color: "var(--brand-violet)" }}
          >
            Explore Interactive India & Global Map →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {verifiedStats.map((stat) => (
            <div key={stat.label} className="editorial-card p-4">
              <p
                className="font-display text-2xl font-bold sm:text-3xl"
                style={{ color: "var(--brand-violet)" }}
              >
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-semibold">{stat.label}</p>
              <p className="font-mono-code mt-1 text-[10px]" style={{ color: "var(--ink-muted)" }}>
                Source: {stat.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SIGNATURE INNOVATION: VOICE-TO-PASSPORT JOURNEY */}
      <section
        className="editorial-card-strong p-6 sm:p-8"
        aria-labelledby="signature-innovation-heading"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span
              className="font-mono-code inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase"
              style={{
                backgroundColor: "var(--brand-crimson-soft)",
                color: "var(--brand-crimson)",
              }}
            >
              Signature Ecosystem Innovation
            </span>
            <h2
              id="signature-innovation-heading"
              className="font-display text-2xl font-bold sm:text-3xl"
            >
              {t.sections.signatureTitle}
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
              Instead of static signup links, InteractUp Nexus connects your first 30 seconds of
              speaking courage directly to AI-matched fellowships and cryptographically verifiable
              Growth Passport credentials.
            </p>
          </div>
          <Link
            href="/booth"
            className="focus-ring rounded-xl px-4 py-2.5 text-xs font-bold text-white"
            style={{ backgroundColor: "var(--brand-crimson)" }}
          >
            Try 30s Stage Studio Now →
          </Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "30s Stage Readiness Studio",
              body: "Speak live via Web Audio or rehearse in text mode. Measure WPM pacing, filler density, clarity & structure privately in-browser.",
              href: "/booth",
              cta: "Open Stage Studio",
            },
            {
              step: "02",
              title: "Explainable AI Opportunity Match",
              body: "Receive personalized matches across Fluency Batches, 50k Sprint, Youth Summit, and internships with transparent 'Why it fits' reasons.",
              href: "/opportunities",
              cta: "Run Opportunity Matcher",
            },
            {
              step: "03",
              title: "Verifiable Growth Passport",
              body: "Track verified InteractUp credentials (IUP-VER-2026-...) separately from self-reported goals, ready for recruiters and mentors.",
              href: "/passport",
              cta: "Inspect Growth Passport",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between rounded-xl border p-4"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-page)",
              }}
            >
              <div>
                <span
                  className="font-mono-code text-xs font-bold"
                  style={{ color: "var(--brand-violet)" }}
                >
                  STEP {item.step}
                </span>
                <h3 className="font-display mt-1 text-base font-bold">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                  {item.body}
                </p>
              </div>
              <Link
                href={item.href}
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold hover:underline"
                style={{ color: "var(--brand-violet)" }}
              >
                {item.cta} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* LIVE OPPORTUNITY EXPLORER PREVIEW (Directly replaces empty #forms-portal-container) */}
      <section aria-labelledby="live-opportunities-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="live-opportunities-heading" className="font-display text-2xl font-bold">
              {t.sections.liveOpportunities}
            </h2>
            <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
              Server-rendered, filterable, and natively tracked — no broken Google Form handoffs.
            </p>
          </div>
          <Link
            href="/opportunities"
            className="focus-ring inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
            style={{ color: "var(--brand-violet)" }}
          >
            View All {opportunities.length} Opportunities <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {opportunities.slice(0, 6).map((opp) => (
            <article
              key={opp.id}
              className="editorial-card editorial-card-hover flex flex-col justify-between p-5"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="rounded-md px-2 py-0.5 text-[11px] font-bold"
                    style={{
                      backgroundColor: "var(--brand-violet-soft)",
                      color: "var(--brand-violet)",
                    }}
                  >
                    {opp.category}
                  </span>
                  <SourceBadge sourceType={opp.sourceType} />
                </div>
                <h3 className="font-display text-base font-bold leading-snug">{opp.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                  {opp.summary}
                </p>
              </div>

              <div
                className="mt-4 space-y-2 border-t pt-3 text-xs"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <div className="flex items-center justify-between" style={{ color: "var(--ink-muted)" }}>
                  <span>{opp.mode} · {opp.eligibility}</span>
                  <span>Due {opp.deadline}</span>
                </div>
                <Link
                  href={`/opportunities?q=${encodeURIComponent(opp.title)}`}
                  className="focus-ring inline-flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold text-white"
                  style={{ backgroundColor: "var(--ink-primary)", color: "var(--bg-page)" }}
                >
                  Inspect & Apply Natively <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* AUDIENCE PATHWAYS + UPCOMING EVENTS */}
      <section className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <h2 className="font-display text-2xl font-bold">{t.sections.stakeholders}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {audienceTracks.map((track) => {
              const Icon = track.icon;
              return (
                <Link
                  key={track.title}
                  href={track.href}
                  className="editorial-card editorial-card-hover block p-4"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-white"
                      style={{ backgroundColor: track.color }}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-sm font-bold">{track.title}</h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                    {track.desc}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold">{t.sections.upcomingEvents}</h2>
            <Link
              href="/events"
              className="text-xs font-bold hover:underline"
              style={{ color: "var(--brand-violet)" }}
            >
              All Events & .ics →
            </Link>
          </div>
          <div className="space-y-3">
            {events.slice(0, 3).map((evt) => (
              <div key={evt.id} className="editorial-card p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span
                      className="font-mono-code inline-flex items-center gap-1 text-[11px] font-semibold"
                      style={{ color: "var(--brand-emerald)" }}
                    >
                      <Calendar className="h-3 w-3" /> {evt.displayDate} · {evt.mode}
                    </span>
                    <h3 className="font-display mt-0.5 text-sm font-bold">{evt.title}</h3>
                    <p className="mt-1 text-xs" style={{ color: "var(--ink-muted)" }}>
                      {evt.location}
                    </p>
                  </div>
                  <Link
                    href="/events"
                    className="shrink-0 rounded-lg border px-2.5 py-1 text-xs font-bold"
                    style={{ borderColor: "var(--border-strong)" }}
                  >
                    RSVP
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFICIAL ANNOUNCEMENTS */}
      <section aria-labelledby="announcements-heading" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 id="announcements-heading" className="font-display text-2xl font-bold">
            {t.sections.announcements}
          </h2>
          <Link
            href="/announcements"
            className="text-xs font-bold hover:underline"
            style={{ color: "var(--brand-violet)" }}
          >
            View Archive →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {announcements.slice(0, 4).map((ann) => (
            <div key={ann.id} className="editorial-card flex flex-col justify-between p-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono-code text-[10px] font-bold uppercase"
                    style={{ color: "var(--brand-amber)" }}
                  >
                    {ann.tag}
                  </span>
                  <CheckCircle2 className="h-3.5 w-3.5" style={{ color: "var(--brand-emerald)" }} />
                </div>
                <h3 className="font-display mt-1.5 text-sm font-bold">{ann.title}</h3>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                  {ann.summary}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between border-t pt-2.5 text-[11px]" style={{ borderColor: "var(--border-subtle)" }}>
                <span style={{ color: "var(--ink-muted)" }}>{ann.dateLabel}</span>
                <Link
                  href={ann.ctaHref}
                  className="font-bold hover:underline"
                  style={{ color: "var(--brand-violet)" }}
                >
                  {ann.ctaLabel} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
