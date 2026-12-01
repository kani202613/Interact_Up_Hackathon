"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Send, ArrowUpRight, ShieldCheck } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  text: string;
  mode?: string;
  citations?: { label: string; href: string }[];
  matchedOpportunities?: { id: string; title: string; category: string }[];
}

const SUGGESTIONS = [
  "I freeze during presentations. Which InteractUp program should I start with?",
  "Explain the InteractUp Nexus National Hackathon rules, prizes, and dates",
  "How does the Certificate Streak rank work if I lose a debate?",
  "Tell me about Startup Launchpad, 50k Sprint & Mind Nutrients",
  "How can our university book the New Delhi University Immersion cohort?",
];

export default function AssistantPage() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Welcome to InteractUp AI — your Personal Youth Growth Assistant. Every answer is strictly grounded in verified InteractUp programs, Unstop hackathon disclosures, and live platform opportunities (never hallucinated events or stats).",
      mode: "grounded-fallback",
      citations: [
        { label: "30s Stage Studio", href: "/booth" },
        { label: "Opportunity Explorer", href: "/opportunities" },
        { label: "Growth Passport", href: "/passport" },
      ],
    },
  ]);

  async function sendQuestion(q: string) {
    const trimmed = q.trim();
    if (!trimmed || loading) return;
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = (await res.json()) as {
        answer?: string;
        mode?: string;
        citations?: { label: string; href: string }[];
        matchedOpportunities?: { id: string; title: string; category: string }[];
        error?: string;
      };
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.answer || data.error || "Unable to respond.",
          mode: data.mode,
          citations: data.citations,
          matchedOpportunities: data.matchedOpportunities,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="space-y-2">
        <span
          className="font-mono-code inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase"
          style={{
            backgroundColor: "var(--brand-violet-soft)",
            color: "var(--brand-violet)",
          }}
        >
          <Sparkles className="h-3.5 w-3.5" /> Grounded AI Youth Growth Assistant
        </span>
        <h1 className="font-display text-3xl font-bold">InteractUp AI Pathfinder</h1>
        <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
          Uses Gemini API server-side when configured, with a zero-key deterministic grounded
          knowledge engine fallback so guidance works reliably everywhere.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => void sendQuestion(s)}
            className="focus-ring rounded-full border px-3 py-1.5 text-xs font-medium hover:opacity-85"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-surface)",
            }}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="editorial-card-strong flex flex-col overflow-hidden">
        <div className="max-h-[460px] space-y-4 overflow-y-auto p-5">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-4 text-sm ${
                m.role === "user" ? "ml-auto max-w-xl text-white" : "mr-auto max-w-2xl border"
              }`}
              style={{
                backgroundColor:
                  m.role === "user" ? "var(--ink-primary)" : "var(--bg-page)",
                color: m.role === "user" ? "var(--bg-page)" : "var(--ink-primary)",
                borderColor: "var(--border-subtle)",
              }}
            >
              {m.role === "assistant" && m.mode && (
                <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: "var(--brand-emerald)" }}>
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>
                    Mode:{" "}
                    {m.mode === "gemini"
                      ? "Server Gemini API (Grounded)"
                      : "Verified Grounded Knowledge Engine"}
                  </span>
                </div>
              )}

              <p className="whitespace-pre-line leading-relaxed">{m.text}</p>

              {m.matchedOpportunities && m.matchedOpportunities.length > 0 && (
                <div className="mt-3 rounded-xl border p-2.5 text-xs" style={{ borderColor: "var(--border-subtle)" }}>
                  <p className="font-bold">Matched Live Opportunities:</p>
                  <ul className="mt-1 space-y-1">
                    {m.matchedOpportunities.map((opp) => (
                      <li key={opp.id}>
                        <Link
                          href={`/opportunities?q=${encodeURIComponent(opp.title)}`}
                          className="font-semibold underline"
                          style={{ color: "var(--brand-violet)" }}
                        >
                          {opp.title} ({opp.category})
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {m.citations && m.citations.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {m.citations.map((c) => (
                    <Link
                      key={c.href}
                      href={c.href}
                      className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-bold"
                      style={{
                        borderColor: "var(--brand-violet)",
                        color: "var(--brand-violet)",
                        backgroundColor: "var(--bg-surface)",
                      }}
                    >
                      {c.label} <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          {loading && (
            <p className="text-xs italic" style={{ color: "var(--ink-muted)" }}>
              Consulting verified InteractUp records...
            </p>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendQuestion(input);
          }}
          className="flex items-center gap-2 border-t p-3"
          style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}
        >
          <label htmlFor="ai-page-input" className="sr-only">
            Ask InteractUp AI
          </label>
          <input
            id="ai-page-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about eligibility, Fluency batches, Growth Passport, Immersion..."
            className="focus-ring flex-1 rounded-xl border px-4 py-2.5 text-sm"
            style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
          />
          <button
            type="submit"
            disabled={loading}
            className="focus-ring inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50"
            style={{ backgroundColor: "var(--brand-violet)" }}
          >
            <Send className="h-4 w-4" /> Ask
          </button>
        </form>
      </div>
    </div>
  );
}
