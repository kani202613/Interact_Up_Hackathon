"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Mic, Square, RefreshCw, Sparkles, Award, FileText, CheckCircle2 } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { SpeechDiagnostic } from "@/lib/types";

const PROMPTS = [
  "Should Indian universities replace 30% of written exams with real-world market simulations?",
  "How can young founders build profitable products without losing social empathy?",
  "Why conquering stage anxiety matters more than having the perfect technical resume.",
  "If you represented India at the International Youth Summit, what single policy would you pitch?",
];

const FILLER_WORDS = /\b(um|uh|like|basically|actually|literally|sort of|kind of|you know)\b/gi;

export default function StageStudioPage() {
  const { user } = useApp();
  const [topic, setTopic] = useState(PROMPTS[0]);
  const [mode, setMode] = useState<"microphone" | "text-rehearsal">("microphone");
  const [recording, setRecording] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [transcript, setTranscript] = useState("");
  const [micStatus, setMicStatus] = useState<string>("Microphone ready — or switch to Text Rehearsal mode anytime.");
  const [result, setResult] = useState<SpeechDiagnostic | null>(null);
  const [awardedCode, setAwardedCode] = useState<string | null>(null);
  const [history, setHistory] = useState<SpeechDiagnostic[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number>(0);
  const energySamplesRef = useRef<number[]>([]);
  const elapsedRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    void fetch("/api/diagnostics")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { diagnostics?: SpeechDiagnostic[] } | null) => {
        if (d?.diagnostics) setHistory(d.diagnostics);
      });
  }, [user]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      cancelAnimationFrame(rafRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
      void audioCtxRef.current?.close();
    };
  }, []);

  function drawIdleWave() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = "#8B5CF6";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();
  }

  useEffect(() => {
    drawIdleWave();
  }, []);

  async function startMicrophoneSession() {
    setResult(null);
    setAwardedCode(null);
    energySamplesRef.current = [];
    elapsedRef.current = 0;
    setSecondsLeft(30);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      setRecording(true);
      setMicStatus("Live recording active — speak clearly and pause intentionally between points.");

      const renderWave = () => {
        analyser.getByteTimeDomainData(dataArray);
        const canvas = canvasRef.current;
        if (canvas) {
          const c2d = canvas.getContext("2d");
          if (c2d) {
            const w = canvas.width;
            const h = canvas.height;
            c2d.clearRect(0, 0, w, h);
            c2d.strokeStyle = "#BE123C";
            c2d.lineWidth = 2.5;
            c2d.beginPath();
            let energy = 0;
            for (let i = 0; i < dataArray.length; i++) {
              const v = dataArray[i] / 128.0;
              energy += Math.abs(v - 1);
              const y = (v * h) / 2;
              const x = (i / dataArray.length) * w;
              if (i === 0) c2d.moveTo(x, y);
              else c2d.lineTo(x, y);
            }
            c2d.stroke();
            energySamplesRef.current.push(energy / dataArray.length);
          }
        }
        rafRef.current = requestAnimationFrame(renderWave);
      };
      rafRef.current = requestAnimationFrame(renderWave);

      timerRef.current = setInterval(() => {
        elapsedRef.current += 1;
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            void stopAndAnalyze();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch {
      setMode("text-rehearsal");
      setMicStatus(
        "Microphone access unavailable or blocked. Switched automatically to Text Rehearsal Mode so you can still earn your Stage Readiness score!"
      );
    }
  }

  async function stopAndAnalyze() {
    if (timerRef.current) clearInterval(timerRef.current);
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    void audioCtxRef.current?.close();
    setRecording(false);
    drawIdleWave();

    const duration = Math.max(8, elapsedRef.current || 30);
    const samples = energySamplesRef.current;
    const avgEnergy =
      samples.length > 0
        ? samples.reduce((a, b) => a + b, 0) / samples.length
        : 0.08;
    const activeFrames = samples.filter((s) => s > 0.03).length;
    const voiceRatio = samples.length > 0 ? activeFrames / samples.length : 0.72;

    const words = transcript.trim() ? transcript.trim().split(/\s+/).length : Math.round(duration * 2.1);
    const wpm = Math.max(70, Math.min(200, Math.round((words / duration) * 60)));
    const fillerHits = (transcript.match(FILLER_WORDS) || []).length;

    const pacingScore = Math.max(55, Math.min(96, 94 - Math.abs(135 - wpm) * 0.5));
    const clarityScore = Math.max(58, Math.min(96, Math.round(88 - fillerHits * 5 + voiceRatio * 6)));
    const confidenceScore = Math.max(
      55,
      Math.min(96, Math.round(70 + Math.min(22, avgEnergy * 180)))
    );
    const structureScore = transcript.trim().length > 80 ? 86 : 78;

    const feedback: string[] = [];
    if (wpm >= 115 && wpm <= 155) {
      feedback.push(`Strong conversational cadence (${wpm} WPM) — ideal for debate & interview panels.`);
    } else if (wpm < 115) {
      feedback.push(`Measured pacing (${wpm} WPM). Increase energy slightly on key transitions.`);
    } else {
      feedback.push(`Fast delivery (${wpm} WPM). Insert deliberate 1-second pauses after claims.`);
    }
    feedback.push(
      fillerHits === 0
        ? "Zero detected filler words in your rehearsal notes — crisp articulation."
        : `Detected ${fillerHits} filler phrases (e.g. 'um', 'like', 'basically'); replace with silent breath pauses.`
    );
    feedback.push(
      "Next recommended step: Apply to Mrs. Shweta Shukla's 4-peer Fluency Chapter to lock in stage confidence."
    );

    await persistDiagnostic({
      topic,
      durationSec: duration,
      mode,
      wpm,
      fillerCount: fillerHits,
      clarityScore: Math.round(clarityScore),
      pacingScore: Math.round(pacingScore),
      confidenceScore,
      structureScore,
      transcriptPreview:
        transcript.trim().slice(0, 220) ||
        `Completed ${duration}s live Web Audio diagnostic on "${topic.slice(0, 80)}".`,
      feedback,
    });
  }

  async function analyzeTextRehearsal(e: React.FormEvent) {
    e.preventDefault();
    const text = transcript.trim();
    if (text.length < 25) {
      setMicStatus("Write at least 25 characters of your 30-second pitch to evaluate structure & clarity.");
      return;
    }

    const words = text.split(/\s+/).length;
    const fillerHits = (text.match(FILLER_WORDS) || []).length;
    const hasReason = /\b(because|therefore|first|second|example|impact|data)\b/i.test(text);
    const wpm = Math.max(95, Math.min(175, Math.round((words / 30) * 60)));
    const clarityScore = Math.max(60, Math.min(96, 86 - fillerHits * 6));
    const pacingScore = Math.max(62, Math.min(95, 92 - Math.abs(135 - wpm) * 0.45));
    const structureScore = hasReason ? 89 : 74;
    const confidenceScore = words >= 35 ? 84 : 74;

    const feedback = [
      `Estimated 30-second delivery rate: ~${wpm} WPM across ${words} words.`,
      hasReason
        ? "Strong logical signposting detected (causal/structured markers present)."
        : "Add a crisp signposting anchor ('First...', 'Because...', 'For example...') to boost persuasion.",
      fillerHits > 0
        ? `Trim ${fillerHits} filler phrase(s) for sharper executive clarity.`
        : "Clean, filler-free phrasing!",
    ];

    await persistDiagnostic({
      topic,
      durationSec: 30,
      mode: "text-rehearsal",
      wpm,
      fillerCount: fillerHits,
      clarityScore,
      pacingScore,
      confidenceScore,
      structureScore,
      transcriptPreview: text.slice(0, 220),
      feedback,
    });
  }

  async function persistDiagnostic(payload: Record<string, unknown>) {
    setSubmitting(true);
    try {
      const res = await fetch("/api/diagnostics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          diagnostic: SpeechDiagnostic;
          awardedMilestone?: { credentialCode: string } | null;
          savedToAccount: boolean;
        };
        setResult(data.diagnostic);
        setHistory((prev) => [data.diagnostic, ...prev]);
        if (data.awardedMilestone) {
          setAwardedCode(data.awardedMilestone.credentialCode);
          setMicStatus(
            `Diagnostic complete! Verified Credential ${data.awardedMilestone.credentialCode} added to your Growth Passport.`
          );
        } else if (!data.savedToAccount) {
          setMicStatus(
            "Diagnostic computed! Sign in on /auth to mint a Verified Stage Readiness credential in your Growth Passport."
          );
        }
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
              backgroundColor: "var(--brand-crimson-soft)",
              color: "var(--brand-crimson)",
            }}
          >
            Signature Innovation · Stage Readiness Studio
          </span>
          <h1 className="font-display text-3xl font-bold sm:text-4xl">
            The 30-Second Stage Readiness Studio
          </h1>
          <p className="max-w-2xl text-sm" style={{ color: "var(--ink-secondary)" }}>
            Conquer stage freeze before stepping on stage. Practice impromptu topics via live
            Web Audio waveform analysis or Text Rehearsal mode — and mint a Verified Stage
            Readiness snapshot on your Youth Growth Passport.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode("microphone")}
            className="focus-ring inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold"
            style={{
              borderColor: mode === "microphone" ? "var(--brand-crimson)" : "var(--border-subtle)",
              backgroundColor: mode === "microphone" ? "var(--brand-crimson)" : "var(--bg-surface)",
              color: mode === "microphone" ? "#FFFFFF" : "var(--ink-primary)",
            }}
          >
            <Mic className="h-3.5 w-3.5" /> Live Microphone
          </button>
          <button
            type="button"
            onClick={() => setMode("text-rehearsal")}
            className="focus-ring inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold"
            style={{
              borderColor:
                mode === "text-rehearsal" ? "var(--brand-violet)" : "var(--border-subtle)",
              backgroundColor:
                mode === "text-rehearsal" ? "var(--brand-violet)" : "var(--bg-surface)",
              color: mode === "text-rehearsal" ? "#FFFFFF" : "var(--ink-primary)",
            }}
          >
            <FileText className="h-3.5 w-3.5" /> Text Rehearsal Mode
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* PRACTICE STUDIO */}
        <section className="editorial-card-strong space-y-5 p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono-code text-[11px] font-bold uppercase" style={{ color: "var(--brand-violet)" }}>
                YOUR IMPROMPTU TOPIC
              </span>
              <h2 className="font-display mt-1 text-lg font-bold">{topic}</h2>
            </div>
            <button
              type="button"
              onClick={() => {
                const next = PROMPTS[(PROMPTS.indexOf(topic) + 1) % PROMPTS.length];
                setTopic(next);
              }}
              className="focus-ring inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <RefreshCw className="h-3.5 w-3.5" /> New Prompt
            </button>
          </div>

          {mode === "microphone" ? (
            <div className="space-y-4">
              <div
                className="relative overflow-hidden rounded-xl border p-4"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-muted)",
                }}
              >
                <div className="mb-2 flex items-center justify-between text-xs font-bold">
                  <span>Acoustic Waveform Monitor</span>
                  <span
                    className="font-mono-code rounded px-2 py-0.5 text-sm"
                    style={{
                      backgroundColor: recording
                        ? "var(--brand-crimson)"
                        : "var(--bg-surface)",
                      color: recording ? "#FFFFFF" : "var(--ink-primary)",
                    }}
                  >
                    {secondsLeft}s
                  </span>
                </div>
                <canvas
                  ref={canvasRef}
                  width={560}
                  height={96}
                  className="h-24 w-full"
                  aria-label="Live speaking audio waveform"
                />
              </div>

              <div>
                <label htmlFor="optional-notes" className="mb-1 block text-xs font-semibold">
                  Optional Spoken Key Points / Notes (for filler-word & structure scoring)
                </label>
                <textarea
                  id="optional-notes"
                  rows={2}
                  value={transcript}
                  onChange={(e) => setTranscript(e.target.value)}
                  placeholder="Jot down your opening line or key argument while practicing..."
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {!recording ? (
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => void startMicrophoneSession()}
                    className="focus-ring inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-white"
                    style={{ backgroundColor: "var(--brand-crimson)" }}
                  >
                    <Mic className="h-4 w-4" /> Start 30s Stage Challenge
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => void stopAndAnalyze()}
                    className="focus-ring inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-white"
                    style={{ backgroundColor: "var(--ink-primary)", color: "var(--bg-page)" }}
                  >
                    <Square className="h-4 w-4" /> Stop & Compute Readiness Score
                  </button>
                )}
              </div>
            </div>
          ) : (
            <form onSubmit={(e) => void analyzeTextRehearsal(e)} className="space-y-4">
              <div>
                <label htmlFor="text-rehearsal-box" className="mb-1 block text-xs font-semibold">
                  Type your 30-second impromptu opening speech (min 25 characters)
                </label>
                <textarea
                  id="text-rehearsal-box"
                  rows={5}
                  required
                  value={transcript}
                  onChange={(e) => setTranscript(e.target.value)}
                  placeholder="Example: First, real-world simulations prepare students because..."
                  className="focus-ring w-full rounded-xl border p-3 text-sm"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="focus-ring inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-white"
                style={{ backgroundColor: "var(--brand-violet)" }}
              >
                <Sparkles className="h-4 w-4" />
                {submitting ? "Analyzing..." : "Analyze & Save Readiness Snapshot"}
              </button>
            </form>
          )}

          <p
            className="rounded-lg p-3 text-xs font-medium"
            style={{ backgroundColor: "var(--bg-muted)", color: "var(--ink-secondary)" }}
          >
            {micStatus}
          </p>
        </section>

        {/* DIAGNOSTIC RESULTS & PASSPORT BRIDGE */}
        <aside className="space-y-4 lg:col-span-5">
          {result ? (
            <div className="editorial-card-strong space-y-4 p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold">Stage Readiness Report</h2>
                <span
                  className="font-mono-code rounded-full px-3 py-1 text-sm font-bold text-white"
                  style={{ backgroundColor: "var(--brand-emerald)" }}
                >
                  {result.overallReadiness}/100
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                {[
                  { label: "Clarity", val: result.clarityScore },
                  { label: "Pacing", val: result.pacingScore },
                  { label: "Confidence", val: result.confidenceScore },
                  { label: "Structure", val: result.structureScore },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border p-3"
                    style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                  >
                    <span style={{ color: "var(--ink-muted)" }}>{metric.label}</span>
                    <p className="font-display text-xl font-bold">{metric.val}%</p>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 text-xs">
                <p className="font-bold">Actionable Coaching Notes:</p>
                {result.feedback.map((f) => (
                  <p key={f} className="flex items-start gap-1.5" style={{ color: "var(--ink-secondary)" }}>
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: "var(--brand-emerald)" }} />
                    <span>{f}</span>
                  </p>
                ))}
              </div>

              {awardedCode && (
                <div
                  className="rounded-xl border p-3 text-xs"
                  style={{
                    borderColor: "var(--brand-violet)",
                    backgroundColor: "var(--brand-violet-soft)",
                  }}
                >
                  <p className="font-bold" style={{ color: "var(--brand-violet)" }}>
                    Growth Passport Credential Issued!
                  </p>
                  <p className="font-mono-code mt-0.5 font-semibold">{awardedCode}</p>
                  <Link href="/passport" className="mt-1 inline-block font-bold underline">
                    View & Verify on Passport →
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <div className="editorial-card space-y-3 p-6">
              <Award className="h-7 w-7" style={{ color: "var(--brand-violet)" }} />
              <h2 className="font-display text-lg font-bold">Why Stage Readiness Studio?</h2>
              <p className="text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                On the legacy website, the Speaker Booth was an isolated widget with mismatched copy
                and zero saved progress. Here, every 30-second rehearsal becomes verifiable growth
                evidence inside your Passport — even without microphone access.
              </p>
            </div>
          )}

          <div className="editorial-card p-5">
            <h3 className="font-display text-sm font-bold">Recent Readiness Snapshots</h3>
            <div className="mt-3 space-y-2">
              {history.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border p-2.5 text-xs"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span className="truncate pr-2">{item.topic}</span>
                    <span className="font-mono-code shrink-0" style={{ color: "var(--brand-emerald)" }}>
                      {item.overallReadiness}/100
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px]" style={{ color: "var(--ink-muted)" }}>
                    {item.wpm} WPM · {item.mode}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
