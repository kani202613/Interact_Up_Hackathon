"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Sparkles,
  Bookmark,
  CheckCircle2,
  MapPin,
  Clock,
  SlidersHorizontal,
  ArrowRight,
  X,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { SourceBadge } from "@/components/SourceBadge";
import { Opportunity } from "@/lib/types";

interface RankedOpportunity extends Opportunity {
  matchScore?: number;
  matchReasons?: string[];
}

function OpportunitiesContent() {
  const searchParams = useSearchParams();
  const { user, refreshUser } = useApp();

  const [opportunities, setOpportunities] = useState<RankedOpportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [eligibility, setEligibility] = useState(
    searchParams.get("eligibility") || "All"
  );
  const [mode, setMode] = useState("All");
  const [locationFilter, setLocationFilter] = useState("");

  // AI Matcher state
  const [matcherOpen, setMatcherOpen] = useState(true);
  const [matchActive, setMatchActive] = useState(true);
  const [interests, setInterests] = useState("Public Speaking, Entrepreneurship, Debate");
  const [skills, setSkills] = useState("Communication, Case Structuring, TypeScript");
  const [education, setEducation] = useState("College Students");
  const [goals, setGoals] = useState(
    "Conquer stage anxiety, build leadership credibility, and pitch a student startup"
  );
  const [userCity, setUserCity] = useState("New Delhi");

  // Application drawer state
  const [selectedOpp, setSelectedOpp] = useState<RankedOpportunity | null>(null);
  const [appName, setAppName] = useState("");
  const [appEmail, setAppEmail] = useState("");
  const [appTrack, setAppTrack] = useState("General / Student Builder");
  const [appMotivation, setAppMotivation] = useState("");
  const [appPortfolio, setAppPortfolio] = useState("");
  const [appStatusMsg, setAppStatusMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Sync user defaults once loaded
  useEffect(() => {
    if (user) {
      setAppName(user.name);
      setAppEmail(user.email);
      if (user.interests.length > 0) setInterests(user.interests.join(", "));
      if (user.skills.length > 0) setSkills(user.skills.join(", "));
      if (user.careerGoals) setGoals(user.careerGoals);
      if (user.city) setUserCity(user.city);
    }
  }, [user]);

  const fetchOpportunities = useCallback(async () => {
    setLoading(true);
    try {
      const sp = new URLSearchParams();
      if (q) sp.set("q", q);
      if (category !== "All") sp.set("category", category);
      if (eligibility !== "All") sp.set("eligibility", eligibility);
      if (mode !== "All") sp.set("mode", mode);
      if (locationFilter) sp.set("location", locationFilter);
      if (matchActive) {
        sp.set("match", "1");
        sp.set("interests", interests);
        sp.set("skills", skills);
        sp.set("education", education);
        sp.set("goals", goals);
        sp.set("userLocation", userCity);
      }

      const res = await fetch(`/api/opportunities?${sp.toString()}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as { opportunities: RankedOpportunity[] };
        setOpportunities(data.opportunities);
      }
    } finally {
      setLoading(false);
    }
  }, [
    q,
    category,
    eligibility,
    mode,
    locationFilter,
    matchActive,
    interests,
    skills,
    education,
    goals,
    userCity,
  ]);

  useEffect(() => {
    void fetchOpportunities();
  }, [fetchOpportunities]);

  async function toggleBookmark(oppId: string) {
    if (!user) {
      setAppStatusMsg("Sign in on /auth to save bookmarks to your Youth Growth Passport.");
      return;
    }
    await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ toggleBookmark: oppId }),
    });
    await refreshUser();
  }

  async function submitApplication(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedOpp) return;
    setSubmitting(true);
    setAppStatusMsg(null);
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          opportunityId: selectedOpp.id,
          userName: appName,
          userEmail: appEmail,
          track: appTrack,
          motivation: appMotivation,
          portfolioUrl: appPortfolio,
        }),
      });
      const data = (await res.json()) as {
        application?: { id: string; status: string };
        error?: string;
      };
      if (!res.ok) {
        setAppStatusMsg(data.error || "Could not submit application.");
      } else {
        setAppStatusMsg(
          `Application submitted for ${selectedOpp.title}! Tracking ID: ${data.application?.id}. View it anytime in your Dashboard.`
        );
        setAppMotivation("");
        setSelectedOpp(null);
        void fetchOpportunities();
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <span
            className="font-mono-code inline-block rounded-full px-3 py-1 text-xs font-bold uppercase"
            style={{
              backgroundColor: "var(--brand-violet-soft)",
              color: "var(--brand-violet)",
            }}
          >
            AI-Powered Opportunity Explorer
          </span>
          <h1 className="font-display text-3xl font-bold sm:text-4xl">
            Discover & Apply Natively
          </h1>
          <p className="max-w-2xl text-sm" style={{ color: "var(--ink-secondary)" }}>
            Filter competitions, Fluency batches, fellowships, startup sprints, internships, and
            youth summits — with transparent AI match reasoning and tracked applications.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setMatcherOpen((v) => !v)}
          className="focus-ring editorial-card-strong inline-flex items-center gap-2 px-4 py-2 text-xs font-bold"
          style={{
            backgroundColor: matcherOpen ? "var(--brand-violet)" : "var(--bg-surface)",
            color: matcherOpen ? "#FFFFFF" : "var(--ink-primary)",
          }}
        >
          <Sparkles className="h-4 w-4" />
          {matcherOpen ? "Hide AI Matcher" : "Personalize AI Matches"}
        </button>
      </div>

      {/* AI OPPORTUNITY RECOMMENDER PANEL */}
      {matcherOpen && (
        <section
          className="editorial-card-strong p-5 sm:p-6"
          aria-label="AI Opportunity Recommendation Profile"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-bold">
                Personalized Opportunity Matcher
              </h2>
              <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
                Tell us your background and goals — every recommendation explains why it fits you.
              </p>
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold">
              <input
                type="checkbox"
                checked={matchActive}
                onChange={(e) => setMatchActive(e.target.checked)}
              />
              Enable Match Ranking
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label htmlFor="match-interests" className="mb-1 block text-xs font-semibold">
                Interests
              </label>
              <input
                id="match-interests"
                type="text"
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              />
            </div>
            <div>
              <label htmlFor="match-skills" className="mb-1 block text-xs font-semibold">
                Skills
              </label>
              <input
                id="match-skills"
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              />
            </div>
            <div>
              <label htmlFor="match-edu" className="mb-1 block text-xs font-semibold">
                Education / Stage
              </label>
              <select
                id="match-edu"
                value={education}
                onChange={(e) => setEducation(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              >
                <option value="College Students">College Student</option>
                <option value="Young Professionals">Young Professional / MBA</option>
                <option value="Founders">Aspiring Founder</option>
                <option value="All Youth">School / Fresher</option>
              </select>
            </div>
            <div>
              <label htmlFor="match-city" className="mb-1 block text-xs font-semibold">
                City / Region
              </label>
              <input
                id="match-city"
                type="text"
                value={userCity}
                onChange={(e) => setUserCity(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              />
            </div>
            <div>
              <label htmlFor="match-goals" className="mb-1 block text-xs font-semibold">
                Career Goal
              </label>
              <input
                id="match-goals"
                type="text"
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              />
            </div>
          </div>
        </section>
      )}

      {/* SEARCH & FILTERS */}
      <div className="editorial-card grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative lg:col-span-2">
          <label htmlFor="opp-search" className="sr-only">
            Search opportunities
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-2.5 h-4 w-4"
            style={{ color: "var(--ink-muted)" }}
          />
          <input
            id="opp-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search hackathons, fluency, 50k sprint, summit..."
            className="focus-ring w-full rounded-lg border py-2 pl-9 pr-3 text-xs"
            style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
          />
        </div>

        <div>
          <label htmlFor="filter-cat" className="sr-only">
            Category
          </label>
          <select
            id="filter-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
            style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
          >
            <option value="All">All Categories</option>
            <option value="Competition">Competition</option>
            <option value="Fluency">Fluency</option>
            <option value="Entrepreneurship">Entrepreneurship</option>
            <option value="Leadership">Leadership</option>
            <option value="Networking">Networking</option>
            <option value="Summit">Summit</option>
            <option value="Volunteer">Volunteer</option>
            <option value="Internship">Internship</option>
          </select>
        </div>

        <div>
          <label htmlFor="filter-elig" className="sr-only">
            Eligibility
          </label>
          <select
            id="filter-elig"
            value={eligibility}
            onChange={(e) => setEligibility(e.target.value)}
            className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
            style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
          >
            <option value="All">All Eligibility</option>
            <option value="All Youth">All Youth</option>
            <option value="College Students">College Students</option>
            <option value="Founders">Founders</option>
            <option value="Young Professionals">Young Professionals</option>
          </select>
        </div>

        <div className="flex gap-2">
          <label htmlFor="filter-mode" className="sr-only">
            Format mode
          </label>
          <select
            id="filter-mode"
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="focus-ring flex-1 rounded-lg border px-3 py-2 text-xs"
            style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
          >
            <option value="All">Online & Offline</option>
            <option value="Online">Online</option>
            <option value="Offline">Offline</option>
            <option value="Hybrid">Hybrid</option>
          </select>
          <input
            type="text"
            aria-label="Filter by location"
            placeholder="City..."
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="focus-ring w-24 rounded-lg border px-2.5 py-2 text-xs"
            style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
          />
        </div>
      </div>

      {appStatusMsg && (
        <div
          className="flex items-center justify-between rounded-xl border p-4 text-xs font-semibold"
          style={{
            backgroundColor: "var(--brand-emerald-soft)",
            borderColor: "var(--brand-emerald)",
            color: "var(--brand-emerald)",
          }}
        >
          <span>{appStatusMsg}</span>
          <button type="button" onClick={() => setAppStatusMsg(null)} aria-label="Dismiss alert">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* RESULTS GRID */}
      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="editorial-card h-64 animate-pulse p-5" />
          ))}
        </div>
      ) : opportunities.length === 0 ? (
        <div className="editorial-card p-10 text-center">
          <SlidersHorizontal className="mx-auto h-8 w-8" style={{ color: "var(--ink-muted)" }} />
          <h2 className="font-display mt-3 text-lg font-bold">No matching opportunities found</h2>
          <p className="mt-1 text-xs" style={{ color: "var(--ink-secondary)" }}>
            Try clearing your search query or switching filters back to All.
          </p>
          <button
            type="button"
            onClick={() => {
              setQ("");
              setCategory("All");
              setEligibility("All");
              setMode("All");
              setLocationFilter("");
            }}
            className="mt-4 rounded-lg px-4 py-2 text-xs font-bold text-white"
            style={{ backgroundColor: "var(--brand-violet)" }}
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {opportunities.map((opp) => {
            const bookmarked = user?.bookmarks.includes(opp.id);
            return (
              <article
                key={opp.id}
                className="editorial-card editorial-card-hover flex flex-col justify-between p-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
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

                    <button
                      type="button"
                      onClick={() => void toggleBookmark(opp.id)}
                      className="focus-ring rounded-lg border p-1.5"
                      style={{
                        borderColor: bookmarked ? "var(--brand-violet)" : "var(--border-subtle)",
                        color: bookmarked ? "var(--brand-violet)" : "var(--ink-muted)",
                      }}
                      aria-label={bookmarked ? "Remove bookmark" : "Bookmark opportunity"}
                    >
                      <Bookmark
                        className="h-3.5 w-3.5"
                        fill={bookmarked ? "currentColor" : "none"}
                      />
                    </button>
                  </div>

                  {typeof opp.matchScore === "number" && (
                    <div
                      className="rounded-xl border p-2.5 text-[11px]"
                      style={{
                        borderColor: "var(--brand-emerald)",
                        backgroundColor: "var(--brand-emerald-soft)",
                      }}
                    >
                      <div className="flex items-center justify-between font-bold" style={{ color: "var(--brand-emerald)" }}>
                        <span>AI Fit Score</span>
                        <span className="font-mono-code">{opp.matchScore}% MATCH</span>
                      </div>
                      <ul className="mt-1 space-y-0.5" style={{ color: "var(--ink-primary)" }}>
                        {opp.matchReasons?.map((r) => (
                          <li key={r} className="flex items-start gap-1">
                            <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0" style={{ color: "var(--brand-emerald)" }} />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <h2 className="font-display text-lg font-bold leading-snug">{opp.title}</h2>
                    <p className="text-xs font-medium" style={{ color: "var(--ink-muted)" }}>
                      {opp.org}
                    </p>
                  </div>

                  <p className="text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                    {opp.summary}
                  </p>

                  <div className="rounded-lg p-2.5 text-xs font-semibold" style={{ backgroundColor: "var(--bg-muted)" }}>
                    Outcome / Reward: {opp.reward}
                  </div>
                </div>

                <div className="mt-4 space-y-3 border-t pt-3 text-xs" style={{ borderColor: "var(--border-subtle)" }}>
                  <div className="flex flex-wrap items-center justify-between gap-2" style={{ color: "var(--ink-muted)" }}>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {opp.mode} · {opp.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> Due {opp.deadline}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedOpp(opp);
                      setAppStatusMsg(null);
                    }}
                    className="focus-ring inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold text-white"
                    style={{ backgroundColor: "var(--brand-violet)" }}
                  >
                    Apply Natively ({opp.applicantsCount} applicants) <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* APPLICATION MODAL */}
      {selectedOpp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
        >
          <div className="editorial-card-strong max-h-[90vh] w-full max-w-lg overflow-y-auto p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono-code text-[11px] font-bold" style={{ color: "var(--brand-violet)" }}>
                  NATIVE APPLICATION FLOW
                </span>
                <h2 id="apply-modal-title" className="font-display text-xl font-bold">
                  {selectedOpp.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOpp(null)}
                className="rounded-lg border p-1.5"
                style={{ borderColor: "var(--border-subtle)" }}
                aria-label="Close application modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={(e) => void submitApplication(e)} className="mt-4 space-y-3">
              <div>
                <label htmlFor="app-name" className="mb-1 block text-xs font-semibold">
                  Full Name *
                </label>
                <input
                  id="app-name"
                  required
                  type="text"
                  value={appName}
                  onChange={(e) => setAppName(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>

              <div>
                <label htmlFor="app-email" className="mb-1 block text-xs font-semibold">
                  Email Address *
                </label>
                <input
                  id="app-email"
                  required
                  type="email"
                  value={appEmail}
                  onChange={(e) => setAppEmail(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>

              <div>
                <label htmlFor="app-track" className="mb-1 block text-xs font-semibold">
                  Preferred Track / Cohort
                </label>
                <input
                  id="app-track"
                  type="text"
                  value={appTrack}
                  onChange={(e) => setAppTrack(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>

              <div>
                <label htmlFor="app-motivation" className="mb-1 block text-xs font-semibold">
                  Why are you excited for this opportunity? (min 15 chars) *
                </label>
                <textarea
                  id="app-motivation"
                  required
                  minLength={15}
                  rows={3}
                  value={appMotivation}
                  onChange={(e) => setAppMotivation(e.target.value)}
                  placeholder="Share your goals, stage anxiety goal, or project pitch..."
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>

              <div>
                <label htmlFor="app-portfolio" className="mb-1 block text-xs font-semibold">
                  LinkedIn / GitHub / Deck URL (Optional)
                </label>
                <input
                  id="app-portfolio"
                  type="url"
                  value={appPortfolio}
                  onChange={(e) => setAppPortfolio(e.target.value)}
                  placeholder="https://..."
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedOpp(null)}
                  className="rounded-lg border px-4 py-2 text-xs font-semibold"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-lg px-5 py-2 text-xs font-bold text-white disabled:opacity-50"
                  style={{ backgroundColor: "var(--brand-violet)" }}
                >
                  {submitting ? "Submitting..." : "Submit Application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function OpportunitiesPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm">Loading Opportunity Explorer...</div>}>
      <OpportunitiesContent />
    </Suspense>
  );
}
