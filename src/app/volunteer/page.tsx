"use client";

import React, { useState } from "react";
import { HeartHandshake, CheckCircle2 } from "lucide-react";

export default function VolunteerPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Campus Chapter Facilitator");
  const [campus, setCampus] = useState("");
  const [reason, setReason] = useState("");
  const [refCode, setRefCode] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function applyVolunteer(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    const res = await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        opportunityId: "opp-campus-ambassador-demo",
        userName: name,
        userEmail: email,
        track: `Volunteer · ${role}`,
        motivation: `${campus ? `Campus: ${campus}. ` : ""}${reason}`,
      }),
    });
    const data = (await res.json()) as { application?: { id: string }; error?: string };
    if (!res.ok) {
      setErr(data.error || "Could not submit volunteer application.");
    } else if (data.application) {
      setRefCode(data.application.id);
      setReason("");
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="space-y-2">
        <span
          className="font-mono-code inline-block rounded-full px-3 py-1 text-xs font-bold uppercase"
          style={{
            backgroundColor: "var(--brand-crimson-soft)",
            color: "var(--brand-crimson)",
          }}
        >
          Volunteer & Campus Leadership
        </span>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          Volunteer With InteractUp
        </h1>
        <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
          Help peer builders overcome stage anxiety, moderate weekend showcases, or launch an
          Equal Expression chapter at your university — with verified volunteer credits logged to
          your Growth Passport.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { title: "Campus Chapter Facilitator", desc: "Coordinate weekly Connect Circles & debate prep on your campus." },
          { title: "Showcase Moderator & Host", desc: "Guide 30s Speaker Booth rooms and weekend impromptu showcases." },
          { title: "Mind Nutrients Educator", desc: "Facilitate 10-minute hard-skill micro-teaching rooms weekly." },
        ].map((r) => (
          <div key={r.title} className="editorial-card p-4">
            <HeartHandshake className="h-5 w-5" style={{ color: "var(--brand-crimson)" }} />
            <h2 className="font-display mt-2 text-sm font-bold">{r.title}</h2>
            <p className="mt-1 text-xs" style={{ color: "var(--ink-secondary)" }}>
              {r.desc}
            </p>
          </div>
        ))}
      </div>

      <section className="editorial-card-strong p-6">
        <h2 className="font-display text-lg font-bold">Volunteer Application</h2>
        {err && (
          <p
            className="mt-3 rounded-lg p-3 text-xs font-semibold"
            style={{ backgroundColor: "var(--brand-crimson-soft)", color: "var(--brand-crimson)" }}
          >
            {err}
          </p>
        )}
        {refCode && (
          <p
            className="mt-3 flex items-center gap-2 rounded-lg p-3 text-xs font-semibold"
            style={{ backgroundColor: "var(--brand-emerald-soft)", color: "var(--brand-emerald)" }}
          >
            <CheckCircle2 className="h-4 w-4" /> Volunteer application submitted! Tracking ID:{" "}
            {refCode}
          </p>
        )}

        <form onSubmit={(e) => void applyVolunteer(e)} className="mt-4 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="vol-name" className="mb-1 block text-xs font-semibold">
                Full Name *
              </label>
              <input
                id="vol-name"
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              />
            </div>
            <div>
              <label htmlFor="vol-email" className="mb-1 block text-xs font-semibold">
                Email *
              </label>
              <input
                id="vol-email"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="vol-role" className="mb-1 block text-xs font-semibold">
                Preferred Volunteer Role
              </label>
              <select
                id="vol-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              >
                <option>Campus Chapter Facilitator</option>
                <option>Showcase Moderator & Host</option>
                <option>Mind Nutrients Educator</option>
              </select>
            </div>
            <div>
              <label htmlFor="vol-campus" className="mb-1 block text-xs font-semibold">
                University / City
              </label>
              <input
                id="vol-campus"
                type="text"
                value={campus}
                onChange={(e) => setCampus(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              />
            </div>
          </div>

          <div>
            <label htmlFor="vol-reason" className="mb-1 block text-xs font-semibold">
              Why do you want to volunteer with InteractUp? (min 15 chars) *
            </label>
            <textarea
              id="vol-reason"
              required
              minLength={15}
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
              style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
            />
          </div>

          <button
            type="submit"
            className="focus-ring rounded-xl px-5 py-2.5 text-xs font-bold text-white"
            style={{ backgroundColor: "var(--brand-crimson)" }}
          >
            Submit Volunteer Application
          </button>
        </form>
      </section>
    </div>
  );
}
