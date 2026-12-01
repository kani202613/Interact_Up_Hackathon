"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

const TRACKS = [
  { id: "fluency", label: "Fluency & Stage Fear Removal (4-Peer Batches)", cost: "100% Free" },
  { id: "circles", label: "Connect Circles (Wellness & Peer Support)", cost: "100% Free" },
  { id: "professionals", label: "Professionals Groups (MBA/CA & Non-MBA Tracks)", cost: "100% Free" },
  { id: "theatre", label: "Weirdo Theatre Collective (Improv & Storytelling)", cost: "100% Free" },
  { id: "nutrients", label: "Mind Nutrients (10-Min Weekly Peer Teaching)", cost: "Invite / Free" },
];

function MembershipContent() {
  const sp = useSearchParams();
  const initialTrack = sp.get("track") || "fluency";
  const [selectedTrack, setSelectedTrack] = useState(initialTrack);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("New Delhi");
  const [motivation, setMotivation] = useState("");
  const [doneId, setDoneId] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function submitMembership(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    const res = await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        opportunityId:
          selectedTrack === "circles"
            ? "opp-connect-circle"
            : selectedTrack === "nutrients"
              ? "opp-mind-nutrients"
              : "opp-fluency-chapters",
        userName: name,
        userEmail: email,
        track: TRACKS.find((t) => t.id === selectedTrack)?.label || selectedTrack,
        motivation:
          motivation.trim().length >= 15
            ? motivation
            : `Joining InteractUp membership track (${selectedTrack}) from ${city}.`,
      }),
    });
    const data = (await res.json()) as { application?: { id: string }; error?: string };
    if (!res.ok) {
      setErr(data.error || "Could not submit membership request.");
    } else if (data.application) {
      setDoneId(data.application.id);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="space-y-2">
        <span
          className="font-mono-code inline-block rounded-full px-3 py-1 text-xs font-bold uppercase"
          style={{
            backgroundColor: "var(--brand-emerald-soft)",
            color: "var(--brand-emerald)",
          }}
        >
          100% Free Student-First Membership
        </span>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          Become an InteractUp Member
        </h1>
        <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
          Select your primary circle or professional chapter below to onboard natively — or create
          your full Youth Growth Passport account on <Link href="/auth" className="underline">/auth</Link>.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {TRACKS.map((tr) => {
          const active = selectedTrack === tr.id;
          return (
            <button
              key={tr.id}
              type="button"
              onClick={() => setSelectedTrack(tr.id)}
              className="focus-ring rounded-2xl border p-4 text-left transition-colors"
              style={{
                borderColor: active ? "var(--brand-violet)" : "var(--border-subtle)",
                backgroundColor: active ? "var(--brand-violet-soft)" : "var(--bg-surface)",
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold">{tr.label}</span>
                <span className="font-mono-code text-[11px] font-bold" style={{ color: "var(--brand-emerald)" }}>
                  {tr.cost}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <section className="editorial-card-strong p-6">
        <h2 className="font-display text-lg font-bold">Complete Native Onboarding Request</h2>
        {err && (
          <p
            className="mt-3 rounded-lg p-3 text-xs font-semibold"
            style={{ backgroundColor: "var(--brand-crimson-soft)", color: "var(--brand-crimson)" }}
          >
            {err}
          </p>
        )}
        {doneId && (
          <div
            className="mt-3 rounded-xl border p-4 text-xs"
            style={{
              borderColor: "var(--brand-emerald)",
              backgroundColor: "var(--brand-emerald-soft)",
              color: "var(--brand-emerald)",
            }}
          >
            <p className="flex items-center gap-1.5 font-bold">
              <CheckCircle2 className="h-4 w-4" /> Welcome to InteractUp! Application ID: {doneId}
            </p>
            <Link href="/auth" className="mt-1 inline-flex items-center gap-1 font-bold underline">
              Activate your Growth Passport account <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        )}

        <form onSubmit={(e) => void submitMembership(e)} className="mt-4 space-y-3">
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label htmlFor="mem-name" className="mb-1 block text-xs font-semibold">
                Full Name *
              </label>
              <input
                id="mem-name"
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              />
            </div>
            <div>
              <label htmlFor="mem-email" className="mb-1 block text-xs font-semibold">
                Email *
              </label>
              <input
                id="mem-email"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              />
            </div>
            <div>
              <label htmlFor="mem-city" className="mb-1 block text-xs font-semibold">
                City
              </label>
              <input
                id="mem-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              />
            </div>
          </div>

          <div>
            <label htmlFor="mem-goal" className="mb-1 block text-xs font-semibold">
              What do you want to achieve in your first 30 days? (min 15 chars) *
            </label>
            <textarea
              id="mem-goal"
              required
              minLength={15}
              rows={3}
              value={motivation}
              onChange={(e) => setMotivation(e.target.value)}
              className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
              style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
            />
          </div>

          <button
            type="submit"
            className="focus-ring rounded-xl px-5 py-2.5 text-xs font-bold text-white"
            style={{ backgroundColor: "var(--brand-violet)" }}
          >
            Submit Membership Onboarding
          </button>
        </form>
      </section>
    </div>
  );
}

export default function MembershipPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm">Loading membership tracks...</div>}>
      <MembershipContent />
    </Suspense>
  );
}
