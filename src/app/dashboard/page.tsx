"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Award, Bookmark, Calendar, CheckCircle2, FileText, Mic, Save } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import {
  ApplicationRecord,
  EventRegistration,
  PassportMilestone,
  SpeechDiagnostic,
} from "@/lib/types";

export default function DashboardPage() {
  const { user, loadingUser, refreshUser } = useApp();
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [registrations, setRegistrations] = useState<EventRegistration[]>([]);
  const [milestones, setMilestones] = useState<PassportMilestone[]>([]);
  const [diagnostics, setDiagnostics] = useState<SpeechDiagnostic[]>([]);

  const [skillsText, setSkillsText] = useState("");
  const [interestsText, setInterestsText] = useState("");
  const [goalsText, setGoalsText] = useState("");
  const [consent, setConsent] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const loadPersonal = useCallback(async () => {
    const res = await fetch("/api/auth/me", { cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as {
        user: typeof user;
        applications?: ApplicationRecord[];
        registrations?: EventRegistration[];
        milestones?: PassportMilestone[];
        diagnostics?: SpeechDiagnostic[];
      };
      if (data.user) {
        setApplications(data.applications ?? []);
        setRegistrations(data.registrations ?? []);
        setMilestones(data.milestones ?? []);
        setDiagnostics(data.diagnostics ?? []);
        setSkillsText(data.user.skills.join(", "));
        setInterestsText(data.user.interests.join(", "));
        setGoalsText(data.user.careerGoals);
        setConsent(data.user.publicProfileConsent);
      }
    }
  }, []);

  useEffect(() => {
    void loadPersonal();
  }, [loadPersonal, user?.id]);

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        skills: skillsText.split(",").map((s) => s.trim()).filter(Boolean),
        interests: interestsText.split(",").map((s) => s.trim()).filter(Boolean),
        careerGoals: goalsText,
        publicProfileConsent: consent,
      }),
    });
    if (res.ok) {
      setSavedNotice("Profile, AI matcher preferences & privacy consent updated.");
      await refreshUser();
    }
  }

  if (loadingUser) {
    return <div className="p-8 text-sm">Loading personalized dashboard...</div>;
  }

  if (!user) {
    return (
      <div className="editorial-card-strong mx-auto max-w-xl space-y-4 p-8 text-center">
        <h1 className="font-display text-2xl font-bold">Sign In to View Your Dashboard</h1>
        <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
          Track your opportunity applications, event seats, Growth Passport credentials, and Stage
          Readiness Studio progress in one place.
        </p>
        <Link
          href="/auth"
          className="inline-block rounded-xl px-6 py-3 text-sm font-bold text-white"
          style={{ backgroundColor: "var(--brand-violet)" }}
        >
          Sign In / Use Demo Account →
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span
            className="font-mono-code inline-block rounded-full px-3 py-1 text-xs font-bold uppercase"
            style={{
              backgroundColor: "var(--brand-violet-soft)",
              color: "var(--brand-violet)",
            }}
          >
            {user.role.toUpperCase()} DASHBOARD · {user.passportCode}
          </span>
          <h1 className="font-display mt-2 text-3xl font-bold">Welcome back, {user.name}</h1>
          <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
            {user.collegeOrOrg} · {user.city} · Streak Tier:{" "}
            <strong>{user.streakRank}</strong>
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/passport"
            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white"
            style={{ backgroundColor: "var(--brand-emerald)" }}
          >
            <Award className="h-3.5 w-3.5" /> Open Growth Passport
          </Link>
          <Link
            href="/booth"
            className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold"
            style={{ borderColor: "var(--border-strong)" }}
          >
            <Mic className="h-3.5 w-3.5" /> Practice in Stage Studio
          </Link>
        </div>
      </div>

      {/* SUMMARY COUNTS */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="editorial-card p-4">
          <span className="text-xs" style={{ color: "var(--ink-muted)" }}>Applications Submitted</span>
          <p className="font-display text-2xl font-bold">{applications.length}</p>
        </div>
        <div className="editorial-card p-4">
          <span className="text-xs" style={{ color: "var(--ink-muted)" }}>Confirmed Events</span>
          <p className="font-display text-2xl font-bold">
            {registrations.filter((r) => r.status === "confirmed").length}
          </p>
        </div>
        <div className="editorial-card p-4">
          <span className="text-xs" style={{ color: "var(--ink-muted)" }}>Passport Milestones</span>
          <p className="font-display text-2xl font-bold">{milestones.length}</p>
        </div>
        <div className="editorial-card p-4">
          <span className="text-xs" style={{ color: "var(--ink-muted)" }}>Bookmarked Opportunities</span>
          <p className="font-display text-2xl font-bold">{user.bookmarks.length}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* APPLICATIONS & EVENTS */}
        <div className="space-y-6 lg:col-span-7">
          <section className="editorial-card p-5">
            <h2 className="font-display flex items-center gap-2 text-lg font-bold">
              <FileText className="h-4 w-4" style={{ color: "var(--brand-violet)" }} />
              Your Opportunity Applications
            </h2>
            {applications.length === 0 ? (
              <p className="mt-3 text-xs" style={{ color: "var(--ink-muted)" }}>
                No applications submitted yet. Visit the{" "}
                <Link href="/opportunities" className="underline">
                  Opportunity Explorer
                </Link>{" "}
                to apply natively.
              </p>
            ) : (
              <div className="mt-3 space-y-2.5">
                {applications.map((app) => (
                  <div
                    key={app.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3 text-xs"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <div>
                      <p className="font-bold">{app.opportunityTitle}</p>
                      <p style={{ color: "var(--ink-muted)" }}>Track: {app.track}</p>
                    </div>
                    <span
                      className="font-mono-code rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase"
                      style={{
                        backgroundColor: "var(--brand-emerald-soft)",
                        color: "var(--brand-emerald)",
                      }}
                    >
                      {app.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="editorial-card p-5">
            <h2 className="font-display flex items-center gap-2 text-lg font-bold">
              <Calendar className="h-4 w-4" style={{ color: "var(--brand-emerald)" }} />
              Event Registrations & Stage Diagnostics
            </h2>
            <div className="mt-3 space-y-2.5 text-xs">
              {registrations.map((reg) => (
                <div
                  key={reg.id}
                  className="flex items-center justify-between rounded-xl border p-3"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <div>
                    <p className="font-bold">{reg.eventTitle}</p>
                    <p className="font-mono-code text-[11px]" style={{ color: "var(--ink-muted)" }}>
                      Ticket: {reg.ticketCode}
                    </p>
                  </div>
                  <a
                    href={`/api/events/${reg.eventId}/ics`}
                    download={`${reg.eventId}.ics`}
                    className="rounded border px-2 py-1 text-[11px] font-bold"
                    style={{ borderColor: "var(--border-strong)" }}
                  >
                    .ics
                  </a>
                </div>
              ))}
              {diagnostics.slice(0, 2).map((d) => (
                <div
                  key={d.id}
                  className="flex items-center justify-between rounded-xl border p-3"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                >
                  <div>
                    <p className="font-bold">Stage Studio: {d.topic.slice(0, 65)}...</p>
                    <p style={{ color: "var(--ink-muted)" }}>{d.wpm} WPM · {d.mode}</p>
                  </div>
                  <span className="font-mono-code font-bold" style={{ color: "var(--brand-violet)" }}>
                    {d.overallReadiness}/100
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* PROFILE & PRIVACY PREFERENCES */}
        <section className="editorial-card-strong p-6 lg:col-span-5">
          <h2 className="font-display flex items-center gap-2 text-lg font-bold">
            <Bookmark className="h-4 w-4" style={{ color: "var(--brand-amber)" }} />
            AI Matcher & Privacy Settings
          </h2>
          {savedNotice && (
            <p
              className="mt-3 flex items-center gap-1.5 rounded-lg p-2.5 text-xs font-semibold"
              style={{
                backgroundColor: "var(--brand-emerald-soft)",
                color: "var(--brand-emerald)",
              }}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {savedNotice}
            </p>
          )}
          <form onSubmit={(e) => void saveProfile(e)} className="mt-4 space-y-3">
            <div>
              <label htmlFor="prof-interests" className="mb-1 block text-xs font-semibold">
                Interests (comma separated)
              </label>
              <input
                id="prof-interests"
                type="text"
                value={interestsText}
                onChange={(e) => setInterestsText(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              />
            </div>
            <div>
              <label htmlFor="prof-skills" className="mb-1 block text-xs font-semibold">
                Skills (comma separated)
              </label>
              <input
                id="prof-skills"
                type="text"
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              />
            </div>
            <div>
              <label htmlFor="prof-goals" className="mb-1 block text-xs font-semibold">
                Growth & Career Goals
              </label>
              <textarea
                id="prof-goals"
                rows={3}
                value={goalsText}
                onChange={(e) => setGoalsText(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              />
            </div>
            <label className="flex items-start gap-2 text-xs" style={{ color: "var(--ink-secondary)" }}>
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5"
              />
              <span>
                Show my public builder profile in the Community & Collaboration Hub (consent
                required).
              </span>
            </label>
            <button
              type="submit"
              className="focus-ring inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold text-white"
              style={{ backgroundColor: "var(--brand-violet)" }}
            >
              <Save className="h-3.5 w-3.5" /> Save Preferences
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
