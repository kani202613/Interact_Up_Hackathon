"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ShieldAlert, CheckCircle2, Plus, Megaphone, Award } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import {
  AnnouncementItem,
  ApplicationRecord,
  CommunityReport,
  ContactMessage,
  PartnershipInquiry,
  PassportMilestone,
} from "@/lib/types";

interface AdminPayload {
  stats: {
    users: number;
    opportunities: number;
    events: number;
    applications: number;
    registrations: number;
    partnerships: number;
    openReports: number;
    unverifiedMilestones: number;
  };
  applications: ApplicationRecord[];
  partnerships: PartnershipInquiry[];
  announcements: AnnouncementItem[];
  milestones: PassportMilestone[];
  reports: CommunityReport[];
  contacts: ContactMessage[];
}

export default function AdminPage() {
  const { user, loadingUser } = useApp();
  const [data, setData] = useState<AdminPayload | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Quick publish announcement form
  const [annTitle, setAnnTitle] = useState("");
  const [annTag, setAnnTag] = useState("Community Update");
  const [annSummary, setAnnSummary] = useState("");

  // Quick publish opportunity form
  const [oppTitle, setOppTitle] = useState("");
  const [oppCategory, setOppCategory] = useState("Leadership");
  const [oppSummary, setOppSummary] = useState("");

  const loadAdmin = useCallback(async () => {
    const res = await fetch("/api/admin", { cache: "no-store" });
    if (res.ok) {
      setData((await res.json()) as AdminPayload);
    }
  }, []);

  useEffect(() => {
    if (user?.role === "admin") {
      void loadAdmin();
    }
  }, [user, loadAdmin]);

  async function runAction(payload: Record<string, unknown>, successText: string) {
    const res = await fetch("/api/admin", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setNotice(successText);
      await loadAdmin();
    }
  }

  async function createAnnouncement(e: React.FormEvent) {
    e.preventDefault();
    await runAction(
      { action: "add_announcement", title: annTitle, tag: annTag, summary: annSummary },
      "Announcement published live to the homepage & announcements archive."
    );
    setAnnTitle("");
    setAnnSummary("");
  }

  async function createOpportunity(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/opportunities", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: oppTitle,
        category: oppCategory,
        summary: oppSummary,
      }),
    });
    if (res.ok) {
      setNotice("New opportunity published to Opportunity Explorer without touching source code!");
      setOppTitle("");
      setOppSummary("");
      await loadAdmin();
    }
  }

  if (loadingUser) return <div className="p-8 text-sm">Checking authorization...</div>;

  if (!user || user.role !== "admin") {
    return (
      <div className="editorial-card-strong mx-auto max-w-xl space-y-4 p-8 text-center">
        <ShieldAlert className="mx-auto h-10 w-10" style={{ color: "var(--brand-crimson)" }} />
        <h1 className="font-display text-2xl font-bold">Admin Authorization Required</h1>
        <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
          Unlike the legacy site that exposed internal committee records via{" "}
          <code className="font-mono-code">/api/public-data</code>, InteractUp Nexus enforces strict
          role-based authorization (<code className="font-mono-code">admin</code> role required).
        </p>
        <Link
          href="/auth"
          className="inline-block rounded-xl px-5 py-2.5 text-xs font-bold text-white"
          style={{ backgroundColor: "var(--brand-violet)" }}
        >
          Sign In as Demo National Admin →
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <span
          className="font-mono-code inline-block rounded-full px-3 py-1 text-xs font-bold uppercase"
          style={{
            backgroundColor: "var(--brand-crimson-soft)",
            color: "var(--brand-crimson)",
          }}
        >
          Role-Protected Operations Console
        </span>
        <h1 className="font-display mt-2 text-3xl font-bold">
          InteractUp National Admin Dashboard
        </h1>
        <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
          Manage opportunities, announcements, applications, partnership proposals, Growth Passport
          verifications, and community safety reports without editing source code.
        </p>
      </div>

      {notice && (
        <div
          className="flex items-center gap-2 rounded-xl border p-3 text-xs font-semibold"
          style={{
            backgroundColor: "var(--brand-emerald-soft)",
            borderColor: "var(--brand-emerald)",
            color: "var(--brand-emerald)",
          }}
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>{notice}</span>
        </div>
      )}

      {data && (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {[
              { label: "Users", val: data.stats.users },
              { label: "Opportunities", val: data.stats.opportunities },
              { label: "Events", val: data.stats.events },
              { label: "Applications", val: data.stats.applications },
              { label: "Event Seats", val: data.stats.registrations },
              { label: "Partners", val: data.stats.partnerships },
              { label: "Pending Verify", val: data.stats.unverifiedMilestones },
              { label: "Open Reports", val: data.stats.openReports },
            ].map((s) => (
              <div key={s.label} className="editorial-card p-3 text-center">
                <p className="font-display text-2xl font-bold">{s.val}</p>
                <p className="text-[11px]" style={{ color: "var(--ink-muted)" }}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          {/* CMS FORMS */}
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="editorial-card space-y-3 p-5">
              <h2 className="font-display flex items-center gap-2 text-base font-bold">
                <Megaphone className="h-4 w-4" style={{ color: "var(--brand-violet)" }} />
                Publish Live Announcement
              </h2>
              <form onSubmit={(e) => void createAnnouncement(e)} className="space-y-3">
                <div className="grid gap-2 sm:grid-cols-2">
                  <input
                    required
                    aria-label="Announcement title"
                    placeholder="Headline..."
                    value={annTitle}
                    onChange={(e) => setAnnTitle(e.target.value)}
                    className="focus-ring rounded-lg border px-3 py-2 text-xs"
                    style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                  />
                  <input
                    required
                    aria-label="Announcement tag"
                    placeholder="Tag (e.g. Fluency)"
                    value={annTag}
                    onChange={(e) => setAnnTag(e.target.value)}
                    className="focus-ring rounded-lg border px-3 py-2 text-xs"
                    style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                  />
                </div>
                <textarea
                  required
                  rows={2}
                  aria-label="Announcement summary"
                  placeholder="Announcement details..."
                  value={annSummary}
                  onChange={(e) => setAnnSummary(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
                <button
                  type="submit"
                  className="rounded-lg px-4 py-2 text-xs font-bold text-white"
                  style={{ backgroundColor: "var(--brand-violet)" }}
                >
                  Publish Announcement
                </button>
              </form>
            </section>

            <section className="editorial-card space-y-3 p-5">
              <h2 className="font-display flex items-center gap-2 text-base font-bold">
                <Plus className="h-4 w-4" style={{ color: "var(--brand-emerald)" }} />
                Add Opportunity to Explorer
              </h2>
              <form onSubmit={(e) => void createOpportunity(e)} className="space-y-3">
                <div className="grid gap-2 sm:grid-cols-2">
                  <input
                    required
                    aria-label="Opportunity title"
                    placeholder="Opportunity title..."
                    value={oppTitle}
                    onChange={(e) => setOppTitle(e.target.value)}
                    className="focus-ring rounded-lg border px-3 py-2 text-xs"
                    style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                  />
                  <select
                    aria-label="Opportunity category"
                    value={oppCategory}
                    onChange={(e) => setOppCategory(e.target.value)}
                    className="focus-ring rounded-lg border px-3 py-2 text-xs"
                    style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                  >
                    <option value="Leadership">Leadership</option>
                    <option value="Competition">Competition</option>
                    <option value="Fluency">Fluency</option>
                    <option value="Entrepreneurship">Entrepreneurship</option>
                    <option value="Internship">Internship</option>
                    <option value="Volunteer">Volunteer</option>
                    <option value="Summit">Summit</option>
                  </select>
                </div>
                <textarea
                  required
                  rows={2}
                  aria-label="Opportunity summary"
                  placeholder="Program description..."
                  value={oppSummary}
                  onChange={(e) => setOppSummary(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
                <button
                  type="submit"
                  className="rounded-lg px-4 py-2 text-xs font-bold text-white"
                  style={{ backgroundColor: "var(--brand-emerald)" }}
                >
                  Create Opportunity
                </button>
              </form>
            </section>
          </div>

          {/* APPLICATIONS & PARTNERSHIPS REVIEW */}
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="editorial-card space-y-3 p-5">
              <h2 className="font-display text-base font-bold">
                Applicant Review Queue ({data.applications.length})
              </h2>
              <div className="space-y-2.5 text-xs">
                {data.applications.map((app) => (
                  <div
                    key={app.id}
                    className="rounded-xl border p-3"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold">
                        {app.userName} → {app.opportunityTitle}
                      </span>
                      <span className="font-mono-code font-bold uppercase">{app.status}</span>
                    </div>
                    <p className="mt-1" style={{ color: "var(--ink-secondary)" }}>
                      {app.motivation}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {(["under-review", "accepted", "waitlisted"] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() =>
                            void runAction(
                              { action: "update_application", id: app.id, status: st },
                              `Updated ${app.userName}'s application to ${st}.`
                            )
                          }
                          className="rounded border px-2 py-0.5 text-[11px] font-semibold hover:opacity-80"
                          style={{ borderColor: "var(--border-subtle)" }}
                        >
                          Mark {st}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="editorial-card space-y-3 p-5">
              <h2 className="font-display text-base font-bold">
                Institutional Partnerships ({data.partnerships.length})
              </h2>
              <div className="space-y-2.5 text-xs">
                {data.partnerships.map((prt) => (
                  <div
                    key={prt.id}
                    className="rounded-xl border p-3"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold">
                        {prt.orgName} ({prt.referenceId})
                      </span>
                      <span className="font-mono-code font-bold uppercase">{prt.status}</span>
                    </div>
                    <p className="mt-1" style={{ color: "var(--ink-secondary)" }}>
                      {prt.interestArea} · {prt.contactEmail}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {(["reviewing", "proposal-sent", "approved"] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() =>
                            void runAction(
                              { action: "update_partnership", id: prt.id, status: st },
                              `Updated ${prt.referenceId} to ${st}.`
                            )
                          }
                          className="rounded border px-2 py-0.5 text-[11px] font-semibold"
                          style={{ borderColor: "var(--border-subtle)" }}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* PASSPORT VERIFICATION + COMMUNITY REPORTS */}
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="editorial-card space-y-3 p-5">
              <h2 className="font-display flex items-center gap-2 text-base font-bold">
                <Award className="h-4 w-4" style={{ color: "var(--brand-emerald)" }} />
                Self-Reported Milestones Pending Verification
              </h2>
              {data.milestones
                .filter((m) => m.verificationStatus === "self-reported")
                .map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between gap-2 rounded-xl border p-3 text-xs"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <div>
                      <p className="font-bold">{m.title}</p>
                      <p style={{ color: "var(--ink-muted)" }}>{m.notes}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        void runAction(
                          { action: "verify_milestone", id: m.id },
                          `Verified milestone "${m.title}" with an official IUP-VER code!`
                        )
                      }
                      className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-bold text-white"
                      style={{ backgroundColor: "var(--brand-emerald)" }}
                    >
                      Verify & Issue ID
                    </button>
                  </div>
                ))}
            </section>

            <section className="editorial-card space-y-3 p-5">
              <h2 className="font-display text-base font-bold">
                Community Safety Reports ({data.reports.length})
              </h2>
              {data.reports.length === 0 ? (
                <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                  Zero open moderation reports.
                </p>
              ) : (
                data.reports.map((r) => (
                  <div
                    key={r.id}
                    className="flex items-center justify-between gap-2 rounded-xl border p-3 text-xs"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <div>
                      <p className="font-bold">
                        {r.targetName} — {r.reason} ({r.status})
                      </p>
                      <p style={{ color: "var(--ink-secondary)" }}>{r.details}</p>
                    </div>
                    {r.status !== "resolved" && (
                      <button
                        type="button"
                        onClick={() =>
                          void runAction(
                            { action: "resolve_report", id: r.id },
                            "Safety report marked resolved."
                          )
                        }
                        className="rounded border px-3 py-1 font-bold"
                        style={{ borderColor: "var(--border-strong)" }}
                      >
                        Resolve
                      </button>
                    )}
                  </div>
                ))
              )}
            </section>
          </div>
        </>
      )}
    </div>
  );
}
