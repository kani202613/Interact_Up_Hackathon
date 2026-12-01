"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Award,
  ShieldCheck,
  AlertCircle,
  Search,
  Plus,
  Download,
  Mic,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PassportMilestone, SpeechDiagnostic } from "@/lib/types";

export default function PassportPage() {
  const { user } = useApp();
  const [isDemoPreview, setIsDemoPreview] = useState(true);
  const [milestones, setMilestones] = useState<PassportMilestone[]>([]);
  const [diagnostics, setDiagnostics] = useState<SpeechDiagnostic[]>([]);
  const [verifyCode, setVerifyCode] = useState("IUP-VER-2026-FL14");
  const [verifyResult, setVerifyResult] = useState<{
    found: boolean;
    milestone: {
      title: string;
      category: string;
      verificationStatus: string;
      credentialCode: string;
      issuer: string;
      dateISO: string;
      points: number;
      holderName: string;
    } | null;
  } | null>(null);

  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<PassportMilestone["category"]>("Volunteer");
  const [newNotes, setNewNotes] = useState("");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const loadPassport = useCallback(async () => {
    const res = await fetch("/api/passport", { cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as {
        isDemoPreview: boolean;
        milestones: PassportMilestone[];
        diagnostics: SpeechDiagnostic[];
      };
      setIsDemoPreview(data.isDemoPreview);
      setMilestones(data.milestones);
      setDiagnostics(data.diagnostics);
    }
  }, []);

  useEffect(() => {
    void loadPassport();
  }, [loadPassport, user]);

  async function verifyCredential(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(
      `/api/passport?verify=${encodeURIComponent(verifyCode.trim())}`,
      { cache: "no-store" }
    );
    if (res.ok) {
      setVerifyResult(await res.json());
    }
  }

  async function logSelfMilestone(e: React.FormEvent) {
    e.preventDefault();
    setStatusMsg(null);
    const res = await fetch("/api/passport", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: newTitle,
        category: newCategory,
        notes: newNotes,
      }),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setStatusMsg(data.error || "Sign in to log milestones on your personal passport.");
    } else {
      setStatusMsg(
        "Milestone logged under Self-Reported Goals! An InteractUp Admin can verify and issue an official IUP-VER code."
      );
      setNewTitle("");
      setNewNotes("");
      await loadPassport();
    }
  }

  const verifiedItems = milestones.filter((m) => m.verificationStatus === "verified");
  const selfItems = milestones.filter((m) => m.verificationStatus === "self-reported");
  const verifiedPoints = verifiedItems.reduce((sum, m) => sum + m.points, 0);
  const selfPoints = selfItems.reduce((sum, m) => sum + m.points, 0);

  function downloadPassportJson() {
    const payload = {
      holder: user?.name ?? "Demo Student Preview",
      passportCode: user?.passportCode ?? "IUP-PASS-2026-AARAV",
      verifiedPoints,
      selfReportedPoints: selfPoints,
      verifiedCredentials: verifiedItems,
      selfReportedGoals: selfItems,
      stageReadinessSnapshots: diagnostics,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "interactup-growth-passport.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <span
            className="font-mono-code inline-block rounded-full px-3 py-1 text-xs font-bold uppercase"
            style={{
              backgroundColor: "var(--brand-emerald-soft)",
              color: "var(--brand-emerald)",
            }}
          >
            Youth Growth Passport · Verifiable Credentials
          </span>
          <h1 className="font-display text-3xl font-bold sm:text-4xl">
            {isDemoPreview ? "Sample Growth Passport (Aarav Sharma Demo)" : `${user?.name}'s Growth Passport`}
          </h1>
          <p className="max-w-2xl text-sm" style={{ color: "var(--ink-secondary)" }}>
            A living record of speaking fluency, debate streaks, leadership, and volunteer impact —
            strictly separating <strong>Verified InteractUp Credentials</strong> from{" "}
            <strong>Self-Reported Milestones</strong>.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={downloadPassportJson}
            className="focus-ring inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold"
            style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-surface)" }}
          >
            <Download className="h-3.5 w-3.5" /> Export Passport JSON
          </button>
          <Link
            href="/booth"
            className="focus-ring inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white"
            style={{ backgroundColor: "var(--brand-violet)" }}
          >
            <Mic className="h-3.5 w-3.5" /> Earn Readiness Credential
          </Link>
        </div>
      </div>

      {isDemoPreview && (
        <div
          className="rounded-xl border p-4 text-xs"
          style={{
            borderColor: "var(--brand-amber)",
            backgroundColor: "var(--brand-amber-soft)",
          }}
        >
          <strong>Viewing Demo Preview:</strong>{" "}
          <Link href="/auth" className="font-bold underline">
            Sign in or register
          </Link>{" "}
          to track your own verified credentials and self-logged milestones.
        </div>
      )}

      {/* SUMMARY METRICS */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="editorial-card-strong p-5">
          <span className="text-xs font-semibold" style={{ color: "var(--ink-muted)" }}>
            Verified Growth Points
          </span>
          <p className="font-display mt-1 text-3xl font-bold" style={{ color: "var(--brand-emerald)" }}>
            {verifiedPoints} XP
          </p>
          <p className="mt-1 text-[11px]" style={{ color: "var(--ink-muted)" }}>
            {verifiedItems.length} issuer-verified records
          </p>
        </div>
        <div className="editorial-card p-5">
          <span className="text-xs font-semibold" style={{ color: "var(--ink-muted)" }}>
            Self-Reported Points
          </span>
          <p className="font-display mt-1 text-3xl font-bold" style={{ color: "var(--brand-amber)" }}>
            {selfPoints} XP
          </p>
          <p className="mt-1 text-[11px]" style={{ color: "var(--ink-muted)" }}>
            {selfItems.length} pending chapter audit
          </p>
        </div>
        <div className="editorial-card p-5">
          <span className="text-xs font-semibold" style={{ color: "var(--ink-muted)" }}>
            Stage Studio Snapshots
          </span>
          <p className="font-display mt-1 text-3xl font-bold" style={{ color: "var(--brand-violet)" }}>
            {diagnostics.length}
          </p>
          <p className="mt-1 text-[11px]" style={{ color: "var(--ink-muted)" }}>
            Latest Readiness: {diagnostics[0]?.overallReadiness ?? "—"} / 100
          </p>
        </div>
        <div className="editorial-card p-5">
          <span className="text-xs font-semibold" style={{ color: "var(--ink-muted)" }}>
            Passport ID
          </span>
          <p className="font-mono-code mt-2 text-sm font-bold">
            {user?.passportCode ?? "IUP-PASS-2026-AARAV"}
          </p>
          <p className="mt-1 text-[11px]" style={{ color: "var(--ink-muted)" }}>
            Streak Tier: {user?.streakRank ?? "Silver 2"}
          </p>
        </div>
      </div>

      {/* CREDENTIAL VERIFIER + LOG SELF-REPORTED */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="editorial-card-strong space-y-4 p-6 lg:col-span-6">
          <h2 className="font-display flex items-center gap-2 text-lg font-bold">
            <ShieldCheck className="h-5 w-5" style={{ color: "var(--brand-emerald)" }} />
            Public Credential Verifier
          </h2>
          <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
            Recruiters, universities, and judges can verify any InteractUp credential ID (try{" "}
            <code className="font-mono-code font-bold">IUP-VER-2026-FL14</code> or{" "}
            <code className="font-mono-code font-bold">IUP-VER-2026-STR5</code>).
          </p>

          <form onSubmit={(e) => void verifyCredential(e)} className="flex gap-2">
            <label htmlFor="verify-code" className="sr-only">
              Credential Code
            </label>
            <input
              id="verify-code"
              type="text"
              value={verifyCode}
              onChange={(e) => setVerifyCode(e.target.value)}
              placeholder="Enter credential code..."
              className="focus-ring font-mono-code flex-1 rounded-lg border px-3 py-2 text-xs"
              style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
            />
            <button
              type="submit"
              className="focus-ring inline-flex items-center gap-1 rounded-lg px-4 py-2 text-xs font-bold text-white"
              style={{ backgroundColor: "var(--brand-emerald)" }}
            >
              <Search className="h-3.5 w-3.5" /> Verify
            </button>
          </form>

          {verifyResult && (
            <div
              className="rounded-xl border p-4 text-xs"
              style={{
                borderColor: verifyResult.found ? "var(--brand-emerald)" : "var(--brand-crimson)",
                backgroundColor: verifyResult.found
                  ? "var(--brand-emerald-soft)"
                  : "var(--brand-crimson-soft)",
              }}
            >
              {verifyResult.found && verifyResult.milestone ? (
                <div className="space-y-1">
                  <p className="font-bold" style={{ color: "var(--brand-emerald)" }}>
                    {verifyResult.milestone.verificationStatus === "verified"
                      ? "✓ AUTHENTIC VERIFIED CREDENTIAL"
                      : "⚠ SELF-REPORTED LOG (UNVERIFIED)"}
                  </p>
                  <p className="font-display text-sm font-bold">{verifyResult.milestone.title}</p>
                  <p>Holder: {verifyResult.milestone.holderName}</p>
                  <p>Issuer: {verifyResult.milestone.issuer}</p>
                  <p>Date: {verifyResult.milestone.dateISO} · {verifyResult.milestone.points} XP</p>
                </div>
              ) : (
                <p className="font-bold" style={{ color: "var(--brand-crimson)" }}>
                  No matching credential found for that code.
                </p>
              )}
            </div>
          )}
        </section>

        <section className="editorial-card space-y-4 p-6 lg:col-span-6">
          <h2 className="font-display flex items-center gap-2 text-lg font-bold">
            <Plus className="h-5 w-5" style={{ color: "var(--brand-violet)" }} />
            Log Self-Reported Milestone or Goal
          </h2>
          {statusMsg && (
            <p
              className="rounded-lg p-2.5 text-xs font-semibold"
              style={{ backgroundColor: "var(--brand-violet-soft)", color: "var(--brand-violet)" }}
            >
              {statusMsg}
            </p>
          )}
          <form onSubmit={(e) => void logSelfMilestone(e)} className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label htmlFor="ms-title" className="mb-1 block text-xs font-semibold">
                  Milestone Title *
                </label>
                <input
                  id="ms-title"
                  required
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., Moderated Campus Connect Circle"
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
              <div>
                <label htmlFor="ms-cat" className="mb-1 block text-xs font-semibold">
                  Category
                </label>
                <select
                  id="ms-cat"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as PassportMilestone["category"])}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                >
                  <option value="Volunteer">Volunteer</option>
                  <option value="Speaking">Speaking</option>
                  <option value="Leadership">Leadership</option>
                  <option value="Entrepreneurship">Entrepreneurship</option>
                  <option value="Competition">Competition</option>
                  <option value="Fluency">Fluency</option>
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="ms-notes" className="mb-1 block text-xs font-semibold">
                Evidence / Notes
              </label>
              <input
                id="ms-notes"
                type="text"
                value={newNotes}
                onChange={(e) => setNewNotes(e.target.value)}
                placeholder="Briefly describe hours, cohort, or takeaway..."
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              />
            </div>
            <button
              type="submit"
              className="focus-ring rounded-xl px-4 py-2 text-xs font-bold text-white"
              style={{ backgroundColor: "var(--brand-violet)" }}
            >
              Add to Self-Reported Log
            </button>
          </form>
        </section>
      </div>

      {/* SEPARATE LISTS: VERIFIED VS SELF-REPORTED */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-3">
          <h2 className="font-display flex items-center gap-2 text-xl font-bold">
            <Award className="h-5 w-5" style={{ color: "var(--brand-emerald)" }} />
            Verified InteractUp Credentials ({verifiedItems.length})
          </h2>
          {verifiedItems.map((m) => (
            <div
              key={m.id}
              className="editorial-card border-l-4 p-4"
              style={{ borderLeftColor: "var(--brand-emerald)" }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="font-mono-code rounded px-2 py-0.5 text-[11px] font-bold"
                  style={{
                    backgroundColor: "var(--brand-emerald-soft)",
                    color: "var(--brand-emerald)",
                  }}
                >
                  VERIFIED · {m.credentialCode}
                </span>
                <span className="font-mono-code text-xs font-bold">+{m.points} XP</span>
              </div>
              <h3 className="font-display mt-2 text-base font-bold">{m.title}</h3>
              <p className="mt-1 text-xs" style={{ color: "var(--ink-secondary)" }}>
                {m.notes}
              </p>
              <p className="mt-2 text-[11px]" style={{ color: "var(--ink-muted)" }}>
                Issued by {m.issuer} · {m.dateISO}
              </p>
            </div>
          ))}
        </section>

        <section className="space-y-3">
          <h2 className="font-display flex items-center gap-2 text-xl font-bold">
            <AlertCircle className="h-5 w-5" style={{ color: "var(--brand-amber)" }} />
            Self-Reported Milestones ({selfItems.length})
          </h2>
          {selfItems.map((m) => (
            <div
              key={m.id}
              className="editorial-card border-l-4 p-4"
              style={{ borderLeftColor: "var(--brand-amber)" }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="font-mono-code rounded px-2 py-0.5 text-[11px] font-bold"
                  style={{
                    backgroundColor: "var(--brand-amber-soft)",
                    color: "var(--brand-amber)",
                  }}
                >
                  SELF-REPORTED · {m.credentialCode}
                </span>
                <span className="font-mono-code text-xs font-bold">+{m.points} XP</span>
              </div>
              <h3 className="font-display mt-2 text-base font-bold">{m.title}</h3>
              <p className="mt-1 text-xs" style={{ color: "var(--ink-secondary)" }}>
                {m.notes}
              </p>
              <p className="mt-2 text-[11px]" style={{ color: "var(--ink-muted)" }}>
                {m.issuer} · {m.dateISO}
              </p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
