"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Users, Shield, Flag, Sparkles, ArrowRight, X } from "lucide-react";
import { useApp } from "@/components/AppProvider";

interface PeerProfile {
  id: string;
  name: string;
  role: string;
  collegeOrOrg: string;
  city: string;
  educationStage: string;
  interests: string[];
  skills: string[];
  streakRank: string;
  bio: string;
  seeking: string;
}

export default function CommunityPage() {
  const { user } = useApp();
  const [peers, setPeers] = useState<PeerProfile[]>([]);
  const [roleFilter, setRoleFilter] = useState("All");
  const [search, setSearch] = useState("");

  // Circle Matchmaker 3-question interactive recommender
  const [profileQ, setProfileQ] = useState("College Student");
  const [priorityQ, setPriorityQ] = useState("Public Speaking & Stage Fear");
  const [commitmentQ, setCommitmentQ] = useState("2-3 hours / week");
  const [matchedCircles, setMatchedCircles] = useState<
    { title: string; reason: string; href: string }[] | null
  >(null);

  // Report modal
  const [reportTarget, setReportTarget] = useState<PeerProfile | null>(null);
  const [reportReason, setReportReason] = useState("Spam / Unsolicited Pitching");
  const [reportDetails, setReportDetails] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  const loadPeers = useCallback(async () => {
    const res = await fetch("/api/community", { cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as { peers: PeerProfile[] };
      setPeers(data.peers);
    }
  }, []);

  useEffect(() => {
    void loadPeers();
  }, [loadPeers]);

  function runMatchmaker(e: React.FormEvent) {
    e.preventDefault();
    const recs: { title: string; reason: string; href: string }[] = [];

    if (priorityQ.includes("Speaking")) {
      recs.push({
        title: "Mrs. Shweta Shukla's Fluency Chapters + 30s Stage Studio",
        reason: `4-peer micro-batches tailored for ${profileQ} schedules (${commitmentQ}).`,
        href: "/booth",
      });
    }
    if (priorityQ.includes("Startup") || priorityQ.includes("Case")) {
      recs.push({
        title: "Startup Launchpad & Business Casing Clash",
        reason: "Weekly MVP check-ins, co-founder discovery & 50k Sprint readiness.",
        href: "/entrepreneurship",
      });
    }
    if (priorityQ.includes("Wellness") || commitmentQ.includes("1")) {
      recs.push({
        title: "Connect Circle Wellness Mixer (10–12 Peers)",
        reason: "Low-pressure, warm peer support with zero transactional expectations.",
        href: "/events",
      });
    }
    if (recs.length === 0) {
      recs.push({
        title: "Weekend Active Showcases & Streak Arena",
        reason: "Structured weekend competitions with anxiety-safe pause mechanics.",
        href: "/leadership",
      });
    }
    recs.push({
      title: "Mind Nutrients 10-Min Peer Teaching Guild",
      reason: "Sharpen synthesis by teaching one hard skill weekly in a 6–7 builder group.",
      href: "/programs",
    });

    setMatchedCircles(recs);
  }

  async function submitReport(e: React.FormEvent) {
    e.preventDefault();
    if (!reportTarget) return;
    const res = await fetch("/api/community", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        targetUserId: reportTarget.id,
        reason: reportReason,
        details: reportDetails,
      }),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setNotice(data.error || "Sign in to submit a safety report.");
    } else {
      setNotice(`Safety report for ${reportTarget.name} logged for National Admin review.`);
      setReportTarget(null);
      setReportDetails("");
    }
  }

  const visiblePeers = peers.filter((p) => {
    if (roleFilter !== "All" && p.role !== roleFilter) return false;
    if (search.trim()) {
      const hay = `${p.name} ${p.city} ${p.skills.join(" ")} ${p.seeking}`.toLowerCase();
      if (!hay.includes(search.toLowerCase())) return false;
    }
    return true;
  });

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <span
            className="font-mono-code inline-block rounded-full px-3 py-1 text-xs font-bold uppercase"
            style={{
              backgroundColor: "var(--brand-violet-soft)",
              color: "var(--brand-violet)",
            }}
          >
            Consent-First Community & Collaboration Hub
          </span>
          <h1 className="font-display text-3xl font-bold sm:text-4xl">
            Find Peers, Mentors & Hackathon Teammates
          </h1>
          <p className="max-w-2xl text-sm" style={{ color: "var(--ink-secondary)" }}>
            Only members who explicitly opt into public discovery appear here — fixing the legacy
            `coEdPeers` runtime crash and privacy gaps. Includes community safety reporting.
          </p>
        </div>

        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold"
          style={{ borderColor: "var(--border-strong)" }}
        >
          <Shield className="h-3.5 w-3.5" style={{ color: "var(--brand-emerald)" }} />
          {user?.publicProfileConsent ? "Your Profile: Visible (Consent ON)" : "Manage Privacy Consent"}
        </Link>
      </div>

      {notice && (
        <div
          className="flex items-center justify-between rounded-xl border p-3 text-xs font-semibold"
          style={{
            backgroundColor: "var(--brand-emerald-soft)",
            borderColor: "var(--brand-emerald)",
            color: "var(--brand-emerald)",
          }}
        >
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice(null)} aria-label="Dismiss message">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* 3-QUESTION CIRCLE MATCHMAKER */}
      <section className="editorial-card-strong p-6">
        <h2 className="font-display flex items-center gap-2 text-lg font-bold">
          <Sparkles className="h-5 w-5" style={{ color: "var(--brand-violet)" }} />
          Circle Matchmaker — Find Your Ideal InteractUp Cohort
        </h2>
        <form onSubmit={runMatchmaker} className="mt-4 grid gap-3 sm:grid-cols-4">
          <div>
            <label htmlFor="qm-profile" className="mb-1 block text-xs font-semibold">
              1. Current Profile
            </label>
            <select
              id="qm-profile"
              value={profileQ}
              onChange={(e) => setProfileQ(e.target.value)}
              className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
              style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
            >
              <option>College Student</option>
              <option>MBA / CA Aspirant</option>
              <option>Working Professional</option>
              <option>Aspiring Founder</option>
            </select>
          </div>
          <div>
            <label htmlFor="qm-priority" className="mb-1 block text-xs font-semibold">
              2. Top Upskilling Priority
            </label>
            <select
              id="qm-priority"
              value={priorityQ}
              onChange={(e) => setPriorityQ(e.target.value)}
              className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
              style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
            >
              <option>Public Speaking & Stage Fear</option>
              <option>Startup Pitching & Case Structuring</option>
              <option>Wellness & Supportive Friendships</option>
              <option>Debate Streaks & Leadership</option>
            </select>
          </div>
          <div>
            <label htmlFor="qm-commit" className="mb-1 block text-xs font-semibold">
              3. Weekly Commitment
            </label>
            <select
              id="qm-commit"
              value={commitmentQ}
              onChange={(e) => setCommitmentQ(e.target.value)}
              className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
              style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
            >
              <option>1 hour / week</option>
              <option>2-3 hours / week</option>
              <option>4+ hours / week</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="focus-ring w-full rounded-xl py-2.5 text-xs font-bold text-white"
              style={{ backgroundColor: "var(--brand-violet)" }}
            >
              Recommend My Circles
            </button>
          </div>
        </form>

        {matchedCircles && (
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {matchedCircles.map((rec) => (
              <Link
                key={rec.title}
                href={rec.href}
                className="rounded-xl border p-4 transition-colors hover:opacity-90"
                style={{ borderColor: "var(--brand-violet)", backgroundColor: "var(--bg-page)" }}
              >
                <p className="font-display text-sm font-bold" style={{ color: "var(--brand-violet)" }}>
                  {rec.title}
                </p>
                <p className="mt-1 text-xs" style={{ color: "var(--ink-secondary)" }}>
                  {rec.reason}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold">
                  Explore Track <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* CONSENTING PEER DIRECTORY */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display flex items-center gap-2 text-xl font-bold">
            <Users className="h-5 w-5" style={{ color: "var(--brand-emerald)" }} />
            Consenting Community Directory ({visiblePeers.length})
          </h2>
          <div className="flex flex-wrap gap-2">
            <input
              type="search"
              aria-label="Search community peers"
              placeholder="Search skills, city, seeking..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="focus-ring rounded-lg border px-3 py-1.5 text-xs"
              style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}
            />
            {["All", "member", "mentor", "partner"].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRoleFilter(r)}
                className="rounded-full border px-3 py-1 text-xs font-bold capitalize"
                style={{
                  borderColor: roleFilter === r ? "var(--brand-violet)" : "var(--border-subtle)",
                  backgroundColor: roleFilter === r ? "var(--brand-violet)" : "var(--bg-surface)",
                  color: roleFilter === r ? "#FFFFFF" : "var(--ink-primary)",
                }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visiblePeers.map((peer) => (
            <article key={peer.id} className="editorial-card flex flex-col justify-between p-5">
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span
                      className="font-mono-code rounded px-2 py-0.5 text-[10px] font-bold uppercase"
                      style={{
                        backgroundColor: "var(--brand-violet-soft)",
                        color: "var(--brand-violet)",
                      }}
                    >
                      {peer.role} · {peer.streakRank}
                    </span>
                    <h3 className="font-display mt-1 text-base font-bold">{peer.name}</h3>
                    <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                      {peer.collegeOrOrg} · {peer.city}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReportTarget(peer)}
                    className="rounded border p-1.5"
                    style={{ borderColor: "var(--border-subtle)", color: "var(--ink-muted)" }}
                    title="Report safety concern"
                    aria-label={`Report ${peer.name}`}
                  >
                    <Flag className="h-3.5 w-3.5" />
                  </button>
                </div>

                <p className="text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                  {peer.bio}
                </p>

                <div className="flex flex-wrap gap-1">
                  {peer.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                      style={{ backgroundColor: "var(--bg-muted)" }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className="mt-4 border-t pt-3 text-xs"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <span className="font-semibold" style={{ color: "var(--brand-emerald)" }}>
                  Looking for:
                </span>{" "}
                {peer.seeking}
              </div>
            </article>
          ))}
        </div>
      </section>

      {reportTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="report-title"
        >
          <div className="editorial-card-strong w-full max-w-md p-6">
            <h2 id="report-title" className="font-display text-lg font-bold">
              Report Safety Concern — {reportTarget.name}
            </h2>
            <form onSubmit={(e) => void submitReport(e)} className="mt-4 space-y-3">
              <div>
                <label htmlFor="rep-reason" className="mb-1 block text-xs font-semibold">
                  Reason
                </label>
                <select
                  id="rep-reason"
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                >
                  <option>Spam / Unsolicited Pitching</option>
                  <option>Harassment / Unsafe Conduct</option>
                  <option>Misleading Profile Claims</option>
                </select>
              </div>
              <div>
                <label htmlFor="rep-details" className="mb-1 block text-xs font-semibold">
                  Details (min 10 chars) *
                </label>
                <textarea
                  id="rep-details"
                  required
                  minLength={10}
                  rows={3}
                  value={reportDetails}
                  onChange={(e) => setReportDetails(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReportTarget(null)}
                  className="rounded-lg border px-3 py-2 text-xs font-semibold"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg px-4 py-2 text-xs font-bold text-white"
                  style={{ backgroundColor: "var(--brand-crimson)" }}
                >
                  Submit to Moderation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
