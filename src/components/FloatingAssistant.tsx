"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, X, Send, ArrowUpRight } from "lucide-react";

interface ChatTurn {
  role: "user" | "assistant";
  text: string;
  mode?: string;
  citations?: { label: string; href: string }[];
}

const QUICK_PROMPTS = [
  "How do I overcome stage fear on InteractUp?",
  "Tell me about the InteractUp Nexus Hackathon",
  "How does the Certificate Streak rank work?",
  "How can my college book University Immersion?",
];

export function FloatingAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [turns, setTurns] = useState<ChatTurn[]>([
    {
      role: "assistant",
      text: "Hi! I am InteractUp AI, grounded strictly in verified InteractUp programs, Unstop hackathon details, and live opportunities. Ask me anything!",
      mode: "grounded",
      citations: [
        { label: "Opportunity Explorer", href: "/opportunities" },
        { label: "30s Stage Studio", href: "/booth" },
      ],
    },
  ]);

  async function ask(question: string) {
    const trimmed = question.trim();
    if (!trimmed || loading) return;
    setTurns((prev) => [...prev, { role: "user", text: trimmed }]);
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
        error?: string;
      };
      setTurns((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.answer || data.error || "Unable to respond right now.",
          mode: data.mode,
          citations: data.citations,
        },
      ]);
    } catch {
      setTurns((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Network error while contacting InteractUp AI. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="focus-ring editorial-card-strong flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold text-white"
          style={{ backgroundColor: "var(--brand-violet)" }}
          aria-label="Open InteractUp AI assistant"
        >
          <Sparkles className="h-4 w-4" />
          <span>InteractUp AI</span>
        </button>
      ) : (
        <div
          className="editorial-card-strong flex w-[340px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden"
          role="dialog"
          aria-label="InteractUp AI Assistant"
        >
          <div
            className="flex items-center justify-between px-4 py-3 text-white"
            style={{ backgroundColor: "var(--brand-violet)" }}
          >
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              <div>
                <p className="font-display text-sm font-bold leading-none">InteractUp AI</p>
                <p className="text-[11px] opacity-85">Grounded Growth Assistant</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <Link
                href="/assistant"
                className="rounded px-1.5 py-0.5 text-[11px] underline hover:opacity-80"
                onClick={() => setOpen(false)}
              >
                Full View
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded p-1 hover:bg-white/15"
                aria-label="Close AI Assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="max-h-72 space-y-3 overflow-y-auto p-3 text-xs">
            {turns.map((turn, idx) => (
              <div
                key={idx}
                className={`rounded-xl p-2.5 ${
                  turn.role === "user" ? "ml-6 text-white" : "mr-4 border"
                }`}
                style={{
                  backgroundColor:
                    turn.role === "user" ? "var(--ink-primary)" : "var(--bg-muted)",
                  color: turn.role === "user" ? "var(--bg-page)" : "var(--ink-primary)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <p className="whitespace-pre-line leading-relaxed">{turn.text}</p>
                {turn.citations && turn.citations.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {turn.citations.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        onClick={() => setOpen(false)}
                        className="inline-flex items-center gap-0.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold"
                        style={{
                          borderColor: "var(--brand-violet)",
                          color: "var(--brand-violet)",
                          backgroundColor: "var(--bg-surface)",
                        }}
                      >
                        {c.label}
                        <ArrowUpRight className="h-2.5 w-2.5" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <p className="text-[11px] italic" style={{ color: "var(--ink-muted)" }}>
                Thinking from verified InteractUp records...
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-1 border-t px-3 py-2" style={{ borderColor: "var(--border-subtle)" }}>
            {QUICK_PROMPTS.slice(0, 2).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => void ask(q)}
                className="rounded-full border px-2 py-0.5 text-[10px] font-medium hover:opacity-80"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-muted)",
                }}
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void ask(input);
            }}
            className="flex items-center gap-2 border-t p-2"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            <label htmlFor="floating-ai-input" className="sr-only">
              Ask InteractUp AI
            </label>
            <input
              id="floating-ai-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Fluency, Hackathon, Immersion..."
              className="focus-ring flex-1 rounded-lg border px-2.5 py-1.5 text-xs"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-page)",
              }}
            />
            <button
              type="submit"
              disabled={loading}
              className="focus-ring rounded-lg p-2 text-white disabled:opacity-50"
              style={{ backgroundColor: "var(--brand-violet)" }}
              aria-label="Send question"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
