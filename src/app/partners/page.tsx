"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Building2, Search, CheckCircle2, GraduationCap, Handshake } from "lucide-react";

export default function PartnersPage() {
  const [orgName, setOrgName] = useState("");
  const [orgType, setOrgType] = useState<
    "College / University" | "Corporate / Brand" | "NGO / Community" | "Sponsor"
  >("College / University");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("New Delhi");
  const [interestArea, setInterestArea] = useState("Campus Chapter & Debate Collaboration");
  const [message, setMessage] = useState("");
  const [createdRef, setCreatedRef] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [lookupRef, setLookupRef] = useState("IUP-PRT-2026-NIMT");
  const [lookupResult, setLookupResult] = useState<{
    found: boolean;
    inquiry: {
      referenceId: string;
      orgName: string;
      orgType: string;
      interestArea: string;
      status: string;
      createdAt: string;
    } | null;
  } | null>(null);

  async function submitProposal(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setCreatedRef(null);
    const res = await fetch("/api/partnerships", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        orgName,
        orgType,
        contactName,
        contactEmail,
        phone,
        city,
        interestArea,
        message,
      }),
    });
    const data = (await res.json()) as {
      inquiry?: { referenceId: string };
      error?: string;
    };
    if (!res.ok) {
      setError(data.error || "Could not submit partnership inquiry.");
    } else if (data.inquiry) {
      setCreatedRef(data.inquiry.referenceId);
      setLookupRef(data.inquiry.referenceId);
      setOrgName("");
      setMessage("");
    }
  }

  async function trackInquiry(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(
      `/api/partnerships?ref=${encodeURIComponent(lookupRef.trim())}`,
      { cache: "no-store" }
    );
    if (res.ok) {
      setLookupResult(await res.json());
    }
  }

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <span
            className="font-mono-code inline-block rounded-full px-3 py-1 text-xs font-bold uppercase"
            style={{
              backgroundColor: "var(--brand-amber-soft)",
              color: "var(--brand-amber)",
            }}
          >
            Institutional & Corporate Portal
          </span>
          <h1 className="font-display text-3xl font-bold sm:text-4xl">
            Partner With InteractUp
          </h1>
          <p className="max-w-2xl text-sm" style={{ color: "var(--ink-secondary)" }}>
            A transparent portal for universities, corporates, sponsors, and fellow NGOs to
            launch campus chapters, sponsor national hackathons, or book New Delhi University
            Immersion cohorts.
          </p>
        </div>

        <Link
          href="/immersion"
          className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white"
          style={{ backgroundColor: "var(--brand-violet)" }}
        >
          <GraduationCap className="h-4 w-4" /> Open Immersion Budget Configurator
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "Colleges & Universities",
            desc: "Host campus chapters, Equal Expression workshops, or 2–7 day experiential University Immersion cohorts in New Delhi.",
          },
          {
            title: "Corporates & Sponsors",
            desc: "Co-brand national case battles, 50k Sprint startup tracks, or hire fluent student leaders via PPI pipelines.",
          },
          {
            title: "NGOs & Youth Communities",
            desc: "Cross-pollinate Connect Circles, Mind Nutrients skill rooms, and International Youth Summit delegations.",
          },
        ].map((card) => (
          <div key={card.title} className="editorial-card p-5">
            <Building2 className="h-5 w-5" style={{ color: "var(--brand-violet)" }} />
            <h2 className="font-display mt-2 text-base font-bold">{card.title}</h2>
            <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
              {card.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <section className="editorial-card-strong p-6 lg:col-span-7">
          <h2 className="font-display flex items-center gap-2 text-lg font-bold">
            <Handshake className="h-5 w-5" style={{ color: "var(--brand-emerald)" }} />
            Submit Partnership Inquiry
          </h2>

          {error && (
            <p
              className="mt-3 rounded-lg p-3 text-xs font-semibold"
              style={{
                backgroundColor: "var(--brand-crimson-soft)",
                color: "var(--brand-crimson)",
              }}
            >
              {error}
            </p>
          )}

          {createdRef && (
            <div
              className="mt-3 rounded-xl border p-4 text-xs"
              style={{
                borderColor: "var(--brand-emerald)",
                backgroundColor: "var(--brand-emerald-soft)",
                color: "var(--brand-emerald)",
              }}
            >
              <p className="flex items-center gap-1.5 font-bold">
                <CheckCircle2 className="h-4 w-4" /> Proposal Received!
              </p>
              <p className="mt-1">
                Your Reference ID is <code className="font-mono-code font-bold">{createdRef}</code>.
                Track progress anytime in the status lookup panel.
              </p>
            </div>
          )}

          <form onSubmit={(e) => void submitProposal(e)} className="mt-4 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="prt-org" className="mb-1 block text-xs font-semibold">
                  Organization / College Name *
                </label>
                <input
                  id="prt-org"
                  required
                  type="text"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
              <div>
                <label htmlFor="prt-type" className="mb-1 block text-xs font-semibold">
                  Partner Type
                </label>
                <select
                  id="prt-type"
                  value={orgType}
                  onChange={(e) =>
                    setOrgType(
                      e.target.value as
                        | "College / University"
                        | "Corporate / Brand"
                        | "NGO / Community"
                        | "Sponsor"
                    )
                  }
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                >
                  <option>College / University</option>
                  <option>Corporate / Brand</option>
                  <option>NGO / Community</option>
                  <option>Sponsor</option>
                </select>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="prt-cname" className="mb-1 block text-xs font-semibold">
                  Point of Contact Name *
                </label>
                <input
                  id="prt-cname"
                  required
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
              <div>
                <label htmlFor="prt-email" className="mb-1 block text-xs font-semibold">
                  Official Email *
                </label>
                <input
                  id="prt-email"
                  required
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="prt-phone" className="mb-1 block text-xs font-semibold">
                  Phone / WhatsApp
                </label>
                <input
                  id="prt-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
              <div>
                <label htmlFor="prt-city" className="mb-1 block text-xs font-semibold">
                  City
                </label>
                <input
                  id="prt-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
            </div>

            <div>
              <label htmlFor="prt-area" className="mb-1 block text-xs font-semibold">
                Collaboration Track
              </label>
              <input
                id="prt-area"
                type="text"
                value={interestArea}
                onChange={(e) => setInterestArea(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              />
            </div>

            <div>
              <label htmlFor="prt-msg" className="mb-1 block text-xs font-semibold">
                Proposal Scope & Timeline (min 10 chars) *
              </label>
              <textarea
                id="prt-msg"
                required
                minLength={10}
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              />
            </div>

            <button
              type="submit"
              className="focus-ring rounded-xl px-5 py-2.5 text-xs font-bold text-white"
              style={{ backgroundColor: "var(--brand-violet)" }}
            >
              Submit Institutional Proposal
            </button>
          </form>
        </section>

        <aside className="editorial-card space-y-4 p-6 lg:col-span-5">
          <h2 className="font-display text-lg font-bold">Track Inquiry Status</h2>
          <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
            Enter your Reference ID (try sample{" "}
            <code className="font-mono-code font-bold">IUP-PRT-2026-NIMT</code>).
          </p>

          <form onSubmit={(e) => void trackInquiry(e)} className="flex gap-2">
            <label htmlFor="track-ref" className="sr-only">
              Reference ID
            </label>
            <input
              id="track-ref"
              type="text"
              value={lookupRef}
              onChange={(e) => setLookupRef(e.target.value)}
              className="focus-ring font-mono-code flex-1 rounded-lg border px-3 py-2 text-xs"
              style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
            />
            <button
              type="submit"
              className="rounded-lg px-4 py-2 text-xs font-bold text-white"
              style={{ backgroundColor: "var(--brand-emerald)" }}
            >
              <Search className="h-3.5 w-3.5" />
            </button>
          </form>

          {lookupResult && (
            <div
              className="rounded-xl border p-4 text-xs"
              style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
            >
              {lookupResult.found && lookupResult.inquiry ? (
                <div className="space-y-1">
                  <span
                    className="font-mono-code rounded px-2 py-0.5 text-[11px] font-bold uppercase"
                    style={{
                      backgroundColor: "var(--brand-emerald-soft)",
                      color: "var(--brand-emerald)",
                    }}
                  >
                    STATUS: {lookupResult.inquiry.status}
                  </span>
                  <p className="font-display pt-1 text-sm font-bold">
                    {lookupResult.inquiry.orgName}
                  </p>
                  <p style={{ color: "var(--ink-secondary)" }}>
                    {lookupResult.inquiry.orgType} · {lookupResult.inquiry.interestArea}
                  </p>
                </div>
              ) : (
                <p style={{ color: "var(--brand-crimson)" }}>No partnership record found.</p>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
