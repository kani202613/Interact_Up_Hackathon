"use client";

import React, { useState } from "react";
import { Mail, MessageSquare, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General & Student Support");
  const [message, setMessage] = useState("");
  const [sentId, setSentId] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function submitContact(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, topic, message }),
    });
    const data = (await res.json()) as { contact?: { id: string }; error?: string };
    if (!res.ok) {
      setErr(data.error || "Could not send message.");
    } else if (data.contact) {
      setSentId(data.contact.id);
      setMessage("");
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="space-y-2">
        <span
          className="font-mono-code inline-block rounded-full px-3 py-1 text-xs font-bold uppercase"
          style={{
            backgroundColor: "var(--brand-violet-soft)",
            color: "var(--brand-violet)",
          }}
        >
          Transparent Support & Contact
        </span>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Contact InteractUp</h1>
        <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
          The legacy website lacked an email/contact workflow and relied solely on WhatsApp links.
          Send a tracked message directly to our Core Operations queue below.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <section className="editorial-card-strong p-6 lg:col-span-7">
          <h2 className="font-display flex items-center gap-2 text-lg font-bold">
            <Mail className="h-5 w-5" style={{ color: "var(--brand-violet)" }} />
            Send a Tracked Inquiry
          </h2>

          {err && (
            <p
              className="mt-3 rounded-lg p-3 text-xs font-semibold"
              style={{ backgroundColor: "var(--brand-crimson-soft)", color: "var(--brand-crimson)" }}
            >
              {err}
            </p>
          )}
          {sentId && (
            <p
              className="mt-3 flex items-center gap-2 rounded-lg p-3 text-xs font-semibold"
              style={{ backgroundColor: "var(--brand-emerald-soft)", color: "var(--brand-emerald)" }}
            >
              <CheckCircle2 className="h-4 w-4" /> Message received (Ticket {sentId}).
            </p>
          )}

          <form onSubmit={(e) => void submitContact(e)} className="mt-4 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="cnt-name" className="mb-1 block text-xs font-semibold">
                  Your Name *
                </label>
                <input
                  id="cnt-name"
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
              <div>
                <label htmlFor="cnt-email" className="mb-1 block text-xs font-semibold">
                  Email *
                </label>
                <input
                  id="cnt-email"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
            </div>

            <div>
              <label htmlFor="cnt-topic" className="mb-1 block text-xs font-semibold">
                Topic
              </label>
              <select
                id="cnt-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              >
                <option>General & Student Support</option>
                <option>Fluency Chapters & Stage Booth</option>
                <option>University Immersion & Campus Chapters</option>
                <option>Hackathon / Competition Query</option>
                <option>Privacy & Data Consent Request</option>
              </select>
            </div>

            <div>
              <label htmlFor="cnt-msg" className="mb-1 block text-xs font-semibold">
                Message (min 10 chars) *
              </label>
              <textarea
                id="cnt-msg"
                required
                minLength={10}
                rows={4}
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
              Send Message
            </button>
          </form>
        </section>

        <aside className="editorial-card space-y-4 p-6 lg:col-span-5">
          <MessageSquare className="h-6 w-6" style={{ color: "var(--brand-emerald)" }} />
          <h2 className="font-display text-lg font-bold">Verified Official Channels</h2>
          <div className="space-y-2 text-xs" style={{ color: "var(--ink-secondary)" }}>
            <p>
              <strong>Official WhatsApp Desk:</strong> +91 8383848516
            </p>
            <p>
              <strong>Headquarters / Immersion City:</strong> New Delhi, India
            </p>
            <p>
              <strong>Active City Chapter Cited:</strong> Bengaluru, India
            </p>
            <p>
              <strong>Governance:</strong> National Core Committee (Tenure 2026–2027)
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
