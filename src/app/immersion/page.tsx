"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GraduationCap, MapPin, CheckCircle2, Calculator, ArrowRight } from "lucide-react";

const SCHEDULE_DAYS = [
  { day: "Day 1", title: "Arrival & Diagnostic Orientation", detail: "Baseline communication assessment, cohort circle formation & Delhi briefing." },
  { day: "Day 2", title: "The Real Delhi Market Challenge", detail: "Field consumer discovery, live team synthesis & structured debrief." },
  { day: "Day 3", title: "Personality & Spotlight Workshops", detail: "AdMack creative sprints, Business Pitching & Spotlight Arena." },
  { day: "Day 4", title: "360° Observation & Cultural Trail", detail: "Heritage walks (India Gate, Humayun's Tomb, Lotus Temple) + peer reflection." },
  { day: "Day 5", title: "Decision Room & Policy Simulation", detail: "Crisis spokesperson drills, stakeholder negotiations & InteractUp Credits." },
  { day: "Day 6", title: "Special Winners' Arena & Faculty Insights", detail: "Capstone jury presentations and faculty developmental feedback." },
  { day: "Day 7", title: "Convocation & Youth Summit Pathway", detail: "Credential issuance and pathway onboarding to International Youth Summit." },
];

export default function ImmersionPage() {
  const [students, setStudents] = useState(20);
  const [days, setDays] = useState(2);
  const [activeDay, setActiveDay] = useState(0);

  const [orgName, setOrgName] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");
  const [refId, setRefId] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const perStudentCost = days * 3000;
  const totalCohortInr = students * perStudentCost;

  async function submitImmersionProposal(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setRefId(null);
    const res = await fetch("/api/partnerships", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        orgName,
        orgType: "College / University",
        contactName,
        contactEmail,
        phone,
        city: city || "India",
        interestArea: "University Immersion Program (New Delhi Edition)",
        cohortSize: students,
        durationDays: days,
        message:
          notes ||
          `Requesting ${days}-day New Delhi University Immersion proposal for ${students} students (Est. ₹${totalCohortInr.toLocaleString("en-IN")}).`,
      }),
    });
    const data = (await res.json()) as {
      inquiry?: { referenceId: string };
      error?: string;
    };
    if (!res.ok) {
      setErr(data.error || "Could not submit proposal.");
    } else if (data.inquiry) {
      setRefId(data.inquiry.referenceId);
    }
  }

  return (
    <div className="space-y-10">
      {/* UNIFIED EDITORIAL HERO (Replaces legacy iframe immersion.html) */}
      <div className="editorial-card-strong p-6 sm:p-8">
        <span
          className="font-mono-code inline-block rounded-full px-3 py-1 text-xs font-bold uppercase"
          style={{
            backgroundColor: "var(--brand-amber-soft)",
            color: "var(--brand-amber)",
          }}
        >
          Unified Native Experience · Replaced Legacy Iframe
        </span>
        <h1 className="font-display mt-3 text-3xl font-bold sm:text-4xl">
          University Immersion Program — New Delhi Edition
        </h1>
        <p className="font-editorial mt-2 text-lg italic" style={{ color: "var(--ink-secondary)" }}>
          &ldquo;Where academic theory meets real-world execution.&rdquo;
        </p>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
          A customizable 2–7 day experiential learning program in New Delhi for college cohorts of
          20+ students, starting at <strong>₹3,000 / student / day</strong> — combining field
          market challenges, 4-stage pedagogical debriefs, 12 cultural landmarks, and pathways to
          the International Youth Summit.
        </p>
      </div>

      {/* PEDAGOGICAL ARCHITECTURE */}
      <section className="grid gap-4 md:grid-cols-4">
        {[
          { num: "01", title: "Applied Simulation", desc: "Real Delhi Market Challenge & Decision Room sprints." },
          { num: "02", title: "Facilitated Debrief", desc: "Structured reflection extracting actionable leadership lessons." },
          { num: "03", title: "360° Observation", desc: "Peer + moderator rubric tracking 12 core competencies." },
          { num: "04", title: "Faculty Insights", desc: "Actionable developmental report shared back with university faculty." },
        ].map((stage) => (
          <div key={stage.num} className="editorial-card p-4">
            <span className="font-mono-code text-xs font-bold" style={{ color: "var(--brand-violet)" }}>
              STAGE {stage.num}
            </span>
            <h2 className="font-display mt-1 text-base font-bold">{stage.title}</h2>
            <p className="mt-1 text-xs" style={{ color: "var(--ink-secondary)" }}>
              {stage.desc}
            </p>
          </div>
        ))}
      </section>

      {/* MODULAR 7-DAY SCHEDULE */}
      <section className="editorial-card p-6">
        <h2 className="font-display text-xl font-bold">Modular 2–7 Day Schedule</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {SCHEDULE_DAYS.map((item, idx) => (
            <button
              key={item.day}
              type="button"
              onClick={() => setActiveDay(idx)}
              className="focus-ring rounded-lg border px-3 py-1.5 text-xs font-bold"
              style={{
                borderColor: activeDay === idx ? "var(--brand-violet)" : "var(--border-subtle)",
                backgroundColor: activeDay === idx ? "var(--brand-violet)" : "var(--bg-page)",
                color: activeDay === idx ? "#FFFFFF" : "var(--ink-primary)",
              }}
            >
              {item.day}
            </button>
          ))}
        </div>
        <div
          className="mt-4 rounded-xl border p-4"
          style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
        >
          <h3 className="font-display text-base font-bold">
            {SCHEDULE_DAYS[activeDay].day}: {SCHEDULE_DAYS[activeDay].title}
          </h3>
          <p className="mt-1 text-sm" style={{ color: "var(--ink-secondary)" }}>
            {SCHEDULE_DAYS[activeDay].detail}
          </p>
          <p className="mt-2 inline-flex items-center gap-1 text-xs" style={{ color: "var(--ink-muted)" }}>
            <MapPin className="h-3.5 w-3.5" /> Cultural exposure stops include India Gate, Qutub
            Minar, Humayun&rsquo;s Tomb, Lotus Temple & Red Fort.
          </p>
        </div>
      </section>

      {/* COHORT ESTIMATOR + NATIVE PROPOSAL FORM */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="editorial-card-strong space-y-5 p-6 lg:col-span-5">
          <h2 className="font-display flex items-center gap-2 text-lg font-bold">
            <Calculator className="h-5 w-5" style={{ color: "var(--brand-amber)" }} />
            Cohort Investment Estimator
          </h2>

          <div>
            <label htmlFor="imm-students" className="mb-1 flex justify-between text-xs font-semibold">
              <span>Cohort Size (min 20 students)</span>
              <span className="font-mono-code font-bold">{students} students</span>
            </label>
            <input
              id="imm-students"
              type="range"
              min={20}
              max={120}
              step={5}
              value={students}
              onChange={(e) => setStudents(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label htmlFor="imm-days" className="mb-1 flex justify-between text-xs font-semibold">
              <span>Program Duration (2–7 days)</span>
              <span className="font-mono-code font-bold">{days} days</span>
            </label>
            <input
              id="imm-days"
              type="range"
              min={2}
              max={7}
              step={1}
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="rounded-xl p-4" style={{ backgroundColor: "var(--bg-muted)" }}>
            <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
              Per Student Investment: <strong>₹{perStudentCost.toLocaleString("en-IN")}</strong>
            </p>
            <p className="font-display mt-1 text-2xl font-bold" style={{ color: "var(--brand-violet)" }}>
              Cohort Total: ₹{totalCohortInr.toLocaleString("en-IN")}
            </p>
            <p className="mt-1 text-[11px]" style={{ color: "var(--ink-muted)" }}>
              Baseline rate verified from interactup.in (`₹3,000 / student / day`).
            </p>
          </div>
        </section>

        <section className="editorial-card p-6 lg:col-span-7">
          <h2 className="font-display flex items-center gap-2 text-lg font-bold">
            <GraduationCap className="h-5 w-5" style={{ color: "var(--brand-violet)" }} />
            Request Tracked University Proposal
          </h2>

          {err && (
            <p
              className="mt-3 rounded-lg p-3 text-xs font-semibold"
              style={{
                backgroundColor: "var(--brand-crimson-soft)",
                color: "var(--brand-crimson)",
              }}
            >
              {err}
            </p>
          )}
          {refId && (
            <div
              className="mt-3 rounded-xl border p-3 text-xs"
              style={{
                borderColor: "var(--brand-emerald)",
                backgroundColor: "var(--brand-emerald-soft)",
                color: "var(--brand-emerald)",
              }}
            >
              <p className="flex items-center gap-1.5 font-bold">
                <CheckCircle2 className="h-4 w-4" /> Proposal Saved! Reference: {refId}
              </p>
              <Link href="/partners" className="mt-1 inline-flex items-center gap-1 underline">
                Track proposal status in Partner Portal <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          )}

          <form onSubmit={(e) => void submitImmersionProposal(e)} className="mt-4 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="imm-org" className="mb-1 block text-xs font-semibold">
                  University / College Name *
                </label>
                <input
                  id="imm-org"
                  required
                  type="text"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
              <div>
                <label htmlFor="imm-cname" className="mb-1 block text-xs font-semibold">
                  Faculty / Coordinator Name *
                </label>
                <input
                  id="imm-cname"
                  required
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label htmlFor="imm-email" className="mb-1 block text-xs font-semibold">
                  Email *
                </label>
                <input
                  id="imm-email"
                  required
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
              <div>
                <label htmlFor="imm-phone" className="mb-1 block text-xs font-semibold">
                  Phone / WhatsApp
                </label>
                <input
                  id="imm-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
              <div>
                <label htmlFor="imm-city" className="mb-1 block text-xs font-semibold">
                  Campus City
                </label>
                <input
                  id="imm-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
            </div>

            <div>
              <label htmlFor="imm-notes" className="mb-1 block text-xs font-semibold">
                Preferred Dates & Learning Objectives
              </label>
              <textarea
                id="imm-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Optional custom focus (e.g., BBA entrepreneurship, MBA strategy)..."
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              />
            </div>

            <button
              type="submit"
              className="focus-ring rounded-xl px-5 py-2.5 text-xs font-bold text-white"
              style={{ backgroundColor: "var(--brand-violet)" }}
            >
              Submit Proposal for {students} Students × {days} Days
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
