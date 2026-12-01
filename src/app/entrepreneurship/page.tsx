"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Rocket, CheckCircle2, ArrowRight } from "lucide-react";

export default function EntrepreneurshipPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [venture, setVenture] = useState("");
  const [deckUrl, setDeckUrl] = useState("");
  const [lookingFor, setLookingFor] = useState("Tech Co-Founder / MVP Stress Test");
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function submitPitch(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    const res = await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        opportunityId: "opp-50k-sprint",
        userName: name,
        userEmail: email,
        track: `Startup Launchpad · ${lookingFor}`,
        motivation: `Venture Pitch: ${venture}`,
        portfolioUrl: deckUrl,
      }),
    });
    const data = (await res.json()) as {
      application?: { id: string };
      error?: string;
    };
    if (!res.ok) {
      setErr(data.error || "Could not submit pitch.");
    } else if (data.application) {
      setSubmittedId(data.application.id);
      setVenture("");
    }
  }

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <span
          className="font-mono-code inline-block rounded-full px-3 py-1 text-xs font-bold uppercase"
          style={{
            backgroundColor: "var(--brand-amber-soft)",
            color: "var(--brand-amber)",
          }}
        >
          Startup Launchpad & Blueprint Syndicate
        </span>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          From Student Idea to Venture Pitch
        </h1>
        <p className="max-w-2xl text-sm" style={{ color: "var(--ink-secondary)" }}>
          Replaces legacy external Google Forms with native pitch submission, co-founder
          matchmaking, and direct pipelines into <strong>Your Idea. Our Capital: 50k Sprint</strong>{" "}
          and <strong>Shark Tank Innovation Challenge</strong>.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "MVP Stress-Testing",
            desc: "Weekly peer founder teardowns focused on real customer discovery instead of vanity pitch slides.",
          },
          {
            title: "Co-Founder Matchmaking",
            desc: "Connect tech builders with MBA/strategy operators inside InteractUp's consenting Community Hub.",
          },
          {
            title: "50k Sprint & Shark Tank",
            desc: "Compete in InteractUp's verified Unstop entrepreneurial sprints for seed micro-capital.",
          },
        ].map((card) => (
          <div key={card.title} className="editorial-card p-5">
            <Rocket className="h-5 w-5" style={{ color: "var(--brand-amber)" }} />
            <h2 className="font-display mt-2 text-base font-bold">{card.title}</h2>
            <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
              {card.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <section className="editorial-card-strong p-6 lg:col-span-7">
          <h2 className="font-display text-lg font-bold">
            Submit Startup Pitch / Co-Founder Application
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
          {submittedId && (
            <p
              className="mt-3 flex items-center gap-2 rounded-lg p-3 text-xs font-semibold"
              style={{
                backgroundColor: "var(--brand-emerald-soft)",
                color: "var(--brand-emerald)",
              }}
            >
              <CheckCircle2 className="h-4 w-4" /> Pitch received natively! Tracking ID:{" "}
              {submittedId}
            </p>
          )}

          <form onSubmit={(e) => void submitPitch(e)} className="mt-4 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="st-name" className="mb-1 block text-xs font-semibold">
                  Founder Name *
                </label>
                <input
                  id="st-name"
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
              <div>
                <label htmlFor="st-email" className="mb-1 block text-xs font-semibold">
                  Email *
                </label>
                <input
                  id="st-email"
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
                <label htmlFor="st-need" className="mb-1 block text-xs font-semibold">
                  Primary Need
                </label>
                <select
                  id="st-need"
                  value={lookingFor}
                  onChange={(e) => setLookingFor(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                >
                  <option>Tech Co-Founder / MVP Stress Test</option>
                  <option>Business & GTM Co-Founder</option>
                  <option>50k Sprint Pitch Slot</option>
                  <option>Blueprint Syndicate Mentorship</option>
                </select>
              </div>
              <div>
                <label htmlFor="st-deck" className="mb-1 block text-xs font-semibold">
                  Pitch Deck / Prototype URL (Optional)
                </label>
                <input
                  id="st-deck"
                  type="url"
                  value={deckUrl}
                  onChange={(e) => setDeckUrl(e.target.value)}
                  placeholder="https://..."
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
            </div>

            <div>
              <label htmlFor="st-pitch" className="mb-1 block text-xs font-semibold">
                Problem & Solution Summary (min 15 chars) *
              </label>
              <textarea
                id="st-pitch"
                required
                minLength={15}
                rows={3}
                value={venture}
                onChange={(e) => setVenture(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              />
            </div>

            <button
              type="submit"
              className="focus-ring rounded-xl px-5 py-2.5 text-xs font-bold text-white"
              style={{ backgroundColor: "var(--brand-violet)" }}
            >
              Submit to Startup Launchpad
            </button>
          </form>
        </section>

        <aside className="editorial-card flex flex-col justify-between p-6 lg:col-span-5">
          <div className="space-y-3">
            <h2 className="font-display text-lg font-bold">
              Find Teammates in the Community Hub
            </h2>
            <p className="text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
              Looking for a full-stack engineer, designer, or B-school strategist right now? Browse
              consenting InteractUp builders seeking hackathon and startup partners.
            </p>
          </div>
          <Link
            href="/community"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
            style={{ color: "var(--brand-violet)" }}
          >
            Browse Consenting Teammates <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </aside>
      </div>
    </div>
  );
}
