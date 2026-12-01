"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Calendar, Download, MapPin, Bookmark, CheckCircle2, Ticket, X } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { SourceBadge } from "@/components/SourceBadge";
import { EventItem, EventRegistration } from "@/lib/types";

export default function EventsPage() {
  const { user, refreshUser } = useApp();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [registrations, setRegistrations] = useState<EventRegistration[]>([]);
  const [registeredIds, setRegisteredIds] = useState<string[]>([]);
  const [filterMode, setFilterMode] = useState("All");
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("New Delhi");
  const [banner, setBanner] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
      setCity(user.city);
    }
  }, [user]);

  const loadEvents = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/events", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as {
          events: EventItem[];
          registeredEventIds: string[];
          registrations: EventRegistration[];
        };
        setEvents(data.events);
        setRegisteredIds(data.registeredEventIds);
        setRegistrations(data.registrations);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadEvents();
  }, [loadEvents]);

  async function toggleSavedEvent(eventId: string) {
    if (!user) {
      setBanner("Sign in on /auth to save events to your Dashboard.");
      return;
    }
    await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ toggleSavedEvent: eventId }),
    });
    await refreshUser();
  }

  async function submitRegistration(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedEvent) return;
    const res = await fetch("/api/events/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventId: selectedEvent.id,
        attendeeName: name,
        attendeeEmail: email,
        city,
      }),
    });
    const data = (await res.json()) as {
      registration?: EventRegistration;
      error?: string;
    };
    if (!res.ok) {
      setBanner(data.error || "Could not complete registration.");
    } else {
      setBanner(
        `Registration confirmed for ${selectedEvent.title}! Ticket Code: ${data.registration?.ticketCode}`
      );
      setSelectedEvent(null);
      await loadEvents();
    }
  }

  const visibleEvents = events.filter(
    (e) => filterMode === "All" || e.mode === filterMode
  );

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
            Smart Event Management
          </span>
          <h1 className="font-display text-3xl font-bold sm:text-4xl">
            Events, Showcases & Competitions
          </h1>
          <p className="max-w-2xl text-sm" style={{ color: "var(--ink-secondary)" }}>
            Register with instant confirmation tickets, bookmark upcoming sessions, and download
            standard <code className="font-mono-code font-semibold">.ics</code> calendar invites.
          </p>
        </div>

        <div className="flex gap-2">
          {["All", "Online", "Offline", "Hybrid"].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setFilterMode(m)}
              className="focus-ring rounded-full border px-3 py-1.5 text-xs font-bold"
              style={{
                borderColor: filterMode === m ? "var(--brand-violet)" : "var(--border-subtle)",
                backgroundColor:
                  filterMode === m ? "var(--brand-violet)" : "var(--bg-surface)",
                color: filterMode === m ? "#FFFFFF" : "var(--ink-primary)",
              }}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {banner && (
        <div
          className="flex items-center justify-between rounded-xl border p-4 text-xs font-semibold"
          style={{
            backgroundColor: "var(--brand-emerald-soft)",
            borderColor: "var(--brand-emerald)",
            color: "var(--brand-emerald)",
          }}
        >
          <span>{banner}</span>
          <button type="button" onClick={() => setBanner(null)} aria-label="Close notice">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {registrations.length > 0 && (
        <section className="editorial-card p-5">
          <h2 className="font-display flex items-center gap-2 text-base font-bold">
            <Ticket className="h-4 w-4" style={{ color: "var(--brand-violet)" }} />
            Your Active Event Tickets
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {registrations.map((reg) => (
              <div
                key={reg.id}
                className="rounded-xl border p-3 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              >
                <p className="font-bold">{reg.eventTitle}</p>
                <p className="font-mono-code mt-1 text-[11px]" style={{ color: "var(--brand-emerald)" }}>
                  Ticket: {reg.ticketCode} · {reg.status.toUpperCase()}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2].map((n) => (
            <div key={n} className="editorial-card h-64 animate-pulse p-5" />
          ))}
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {visibleEvents.map((evt) => {
            const isRegistered = registeredIds.includes(evt.id);
            const isSaved = user?.savedEvents.includes(evt.id);
            return (
              <article
                key={evt.id}
                className="editorial-card editorial-card-hover flex flex-col justify-between p-6"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="rounded-md px-2 py-0.5 text-[11px] font-bold"
                        style={{
                          backgroundColor: "var(--brand-amber-soft)",
                          color: "var(--brand-amber)",
                        }}
                      >
                        {evt.category}
                      </span>
                      <SourceBadge sourceType={evt.sourceType} />
                    </div>
                    <button
                      type="button"
                      onClick={() => void toggleSavedEvent(evt.id)}
                      className="focus-ring rounded-lg border p-1.5"
                      style={{
                        borderColor: isSaved ? "var(--brand-violet)" : "var(--border-subtle)",
                        color: isSaved ? "var(--brand-violet)" : "var(--ink-muted)",
                      }}
                      aria-label="Save event"
                    >
                      <Bookmark
                        className="h-3.5 w-3.5"
                        fill={isSaved ? "currentColor" : "none"}
                      />
                    </button>
                  </div>

                  <h2 className="font-display text-xl font-bold">{evt.title}</h2>

                  <div className="flex flex-wrap gap-4 text-xs font-medium" style={{ color: "var(--ink-secondary)" }}>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" style={{ color: "var(--brand-violet)" }} />
                      {evt.displayDate} · {evt.timeWindow}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" style={{ color: "var(--brand-emerald)" }} />
                      {evt.location}
                    </span>
                  </div>

                  <p className="text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                    {evt.summary}
                  </p>

                  <ul className="space-y-1 text-xs">
                    {evt.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-1.5">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: "var(--brand-emerald)" }} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {evt.pastHighlights && (
                    <div
                      className="rounded-lg border p-2.5 text-[11px]"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-muted)",
                      }}
                    >
                      <strong>Past Highlight:</strong> {evt.pastHighlights}
                    </div>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-4" style={{ borderColor: "var(--border-subtle)" }}>
                  <span className="font-mono-code text-[11px]" style={{ color: "var(--ink-muted)" }}>
                    {evt.registeredCount}/{evt.capacity} seats filled
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`/api/events/${evt.id}/ics`}
                      download={`${evt.id}.ics`}
                      className="focus-ring inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-xs font-semibold"
                      style={{ borderColor: "var(--border-strong)" }}
                    >
                      <Download className="h-3.5 w-3.5" /> .ics Calendar
                    </a>

                    {isRegistered ? (
                      <span
                        className="inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-xs font-bold"
                        style={{
                          backgroundColor: "var(--brand-emerald-soft)",
                          color: "var(--brand-emerald)",
                        }}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" /> Registered
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedEvent(evt)}
                        className="focus-ring rounded-lg px-4 py-2 text-xs font-bold text-white"
                        style={{ backgroundColor: "var(--brand-violet)" }}
                      >
                        Register Seat
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-reg-title"
        >
          <div className="editorial-card-strong w-full max-w-md p-6">
            <div className="flex items-start justify-between">
              <h2 id="event-reg-title" className="font-display text-lg font-bold">
                Register: {selectedEvent.title}
              </h2>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close registration modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={(e) => void submitRegistration(e)} className="mt-4 space-y-3">
              <div>
                <label htmlFor="evt-name" className="mb-1 block text-xs font-semibold">
                  Full Name *
                </label>
                <input
                  id="evt-name"
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
              <div>
                <label htmlFor="evt-email" className="mb-1 block text-xs font-semibold">
                  Email *
                </label>
                <input
                  id="evt-email"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
              <div>
                <label htmlFor="evt-city" className="mb-1 block text-xs font-semibold">
                  City
                </label>
                <input
                  id="evt-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  className="rounded-lg border px-4 py-2 text-xs font-semibold"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg px-4 py-2 text-xs font-bold text-white"
                  style={{ backgroundColor: "var(--brand-violet)" }}
                >
                  Confirm Seat
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
