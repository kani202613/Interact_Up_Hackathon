"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Trophy, Copy, CheckCircle2, RotateCcw, Sparkles } from "lucide-react";

const RANKS = [
  "Newcomer",
  "Bronze 2",
  "Bronze 1",
  "Silver 2",
  "Silver 1",
  "Gold 2",
  "Gold 1 Max",
];

export default function LeadershipPage() {
  const [rankIdx, setRankIdx] = useState(2); // Bronze 1
  const [paused, setPaused] = useState(false);
  const [milestone, setMilestone] = useState("Conquered 30s Impromptu Debate Showcase");
  const [customWin, setCustomWin] = useState("Delivered a 90s rebuttal without stage freeze");
  const [generatedPost, setGeneratedPost] = useState("");
  const [copied, setCopied] = useState(false);

  function winMatch() {
    setPaused(false);
    setRankIdx((prev) => Math.min(RANKS.length - 1, prev + 1));
  }

  function loseMatch() {
    // Signature InteractUp mechanic: losing pauses rather than resets rank!
    setPaused(true);
  }

  function resetStreak() {
    setPaused(false);
    setRankIdx(0);
  }

  function buildLinkedInPost(e: React.FormEvent) {
    e.preventDefault();
    const rank = RANKS[rankIdx];
    const post = [
      `Milestone Unlocked: ${milestone} (${rank} Tier on InteractUp)`,
      "",
      `Today's win: ${customWin}.`,
      "",
      `Through InteractUp's anxiety-safe Certificate Streak System and Mrs. Shweta Shukla's 4-peer Fluency ecosystem, I'm turning stage hesitation into structured leadership composure.`,
      "",
      `Verification Note: Track verified credentials transparently inside the InteractUp Youth Growth Passport.`,
      "",
      `#InteractUp #PublicSpeaking #StudentLeadership #YouthEmpowerment #Communication`,
    ].join("\n");
    setGeneratedPost(post);
    setCopied(false);
  }

  async function copyPost() {
    if (!generatedPost) return;
    await navigator.clipboard.writeText(generatedPost);
    setCopied(true);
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
          Leadership & Certificate Streak Arena
        </span>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          Anxiety-Safe Rank Progression & LinkedIn Builder
        </h1>
        <p className="max-w-2xl text-sm" style={{ color: "var(--ink-secondary)" }}>
          InteractUp&rsquo;s signature Certificate Streak System rewards courage: winning advances
          your tier from Newcomer to Gold 1 Max, while losing simply pauses your streak instead of
          erasing progress.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* STREAK SIMULATOR */}
        <section className="editorial-card-strong space-y-5 p-6 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display flex items-center gap-2 text-lg font-bold">
              <Trophy className="h-5 w-5" style={{ color: "var(--brand-amber)" }} />
              Interactive Streak Simulator
            </h2>
            <span
              className="font-mono-code rounded-full px-3 py-1 text-xs font-bold"
              style={{
                backgroundColor: paused ? "var(--brand-amber-soft)" : "var(--brand-emerald-soft)",
                color: paused ? "var(--brand-amber)" : "var(--brand-emerald)",
              }}
            >
              {paused ? "STREAK PAUSED (RANK PROTECTED)" : "ACTIVE STREAK"}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {RANKS.map((rank, i) => {
              const achieved = i <= rankIdx;
              const current = i === rankIdx;
              return (
                <div
                  key={rank}
                  className="rounded-xl border p-2.5 text-center text-xs font-bold"
                  style={{
                    borderColor: current ? "var(--brand-violet)" : "var(--border-subtle)",
                    backgroundColor: current
                      ? "var(--brand-violet)"
                      : achieved
                        ? "var(--brand-violet-soft)"
                        : "var(--bg-page)",
                    color: current ? "#FFFFFF" : "var(--ink-primary)",
                  }}
                >
                  {rank}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={winMatch}
              className="focus-ring rounded-xl px-4 py-2.5 text-xs font-bold text-white"
              style={{ backgroundColor: "var(--brand-emerald)" }}
            >
              Win Showcase (+1 Tier)
            </button>
            <button
              type="button"
              onClick={loseMatch}
              className="focus-ring rounded-xl border px-4 py-2.5 text-xs font-bold"
              style={{ borderColor: "var(--brand-amber)", color: "var(--brand-amber)" }}
            >
              Lose Match (Pause Only)
            </button>
            <button
              type="button"
              onClick={resetStreak}
              className="focus-ring inline-flex items-center gap-1 rounded-xl border px-3 py-2.5 text-xs font-semibold"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>

          <div className="rounded-xl p-3 text-xs" style={{ backgroundColor: "var(--bg-muted)" }}>
            Ready for real rank verification?{" "}
            <Link href="/passport" className="font-bold underline" style={{ color: "var(--brand-violet)" }}>
              Check your Youth Growth Passport →
            </Link>
          </div>
        </section>

        {/* VIRAL LINKEDIN PORTFOLIO BUILDER */}
        <section className="editorial-card space-y-4 p-6 lg:col-span-6">
          <h2 className="font-display flex items-center gap-2 text-lg font-bold">
            <Sparkles className="h-5 w-5" style={{ color: "var(--brand-violet)" }} />
            LinkedIn Portfolio Post Builder
          </h2>

          <form onSubmit={buildLinkedInPost} className="space-y-3">
            <div>
              <label htmlFor="li-milestone" className="mb-1 block text-xs font-semibold">
                Select Milestone
              </label>
              <select
                id="li-milestone"
                value={milestone}
                onChange={(e) => setMilestone(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              >
                <option>Conquered 30s Impromptu Debate Showcase</option>
                <option>Completed Mrs. Shweta Shukla Fluency Batch</option>
                <option>Led Mind Nutrients 10-Minute Peer Teaching Session</option>
                <option>Advanced in Business Casing Clash</option>
                <option>Reached InteractUp Gold Streak Tier</option>
              </select>
            </div>
            <div>
              <label htmlFor="li-win" className="mb-1 block text-xs font-semibold">
                Specific Personal Win
              </label>
              <input
                id="li-win"
                type="text"
                value={customWin}
                onChange={(e) => setCustomWin(e.target.value)}
                className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              />
            </div>
            <button
              type="submit"
              className="focus-ring rounded-xl px-4 py-2 text-xs font-bold text-white"
              style={{ backgroundColor: "var(--brand-violet)" }}
            >
              Generate LinkedIn Post
            </button>
          </form>

          {generatedPost && (
            <div className="space-y-2">
              <textarea
                readOnly
                rows={7}
                aria-label="Generated LinkedIn post"
                value={generatedPost}
                className="w-full rounded-xl border p-3 text-xs leading-relaxed"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
              />
              <button
                type="button"
                onClick={() => void copyPost()}
                className="focus-ring inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold"
                style={{ borderColor: "var(--border-strong)" }}
              >
                {copied ? <CheckCircle2 className="h-3.5 w-3.5" style={{ color: "var(--brand-emerald)" }} /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied!" : "Copy Post Content"}
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
