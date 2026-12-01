"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PlayCircle, Mic } from "lucide-react";

const ARCHIVE = [
  {
    id: "mock_press_samay",
    title: "Mock Press: Samay Raina Simulation",
    category: "Debates & Battles",
    summary: "Rapid-fire comedic and crisis media questioning drill testing composure under pressure.",
    tag: "Verified interactup.in Reel",
  },
  {
    id: "mock_press_rahul",
    title: "Mock Press: Rahul Gandhi Simulation",
    category: "Debates & Battles",
    summary: "Structured policy rebuttal and press conference simulation from InteractUp's live showcases.",
    tag: "Verified interactup.in Reel",
  },
  {
    id: "leader_talk_fluency",
    title: "Fluency & Stage Confidence Highlights",
    category: "Leader Talks",
    summary: "Excerpts from Mrs. Shweta Shukla's 4-peer Fluency Chapters and stage anxiety coaching.",
    tag: "Program Highlight",
  },
  {
    id: "bangalore_meetup_clip",
    title: "Connect Circle: City Chapter Mixer",
    category: "Workshops & Meetups",
    summary: "Authentic peer conversations and community bonding moments from city chapters.",
    tag: "Chapter Highlight",
  },
];

const CATEGORIES = [
  "All Archive",
  "Leader Talks",
  "Debates & Battles",
  "Reels & Clips",
  "Workshops & Meetups",
];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All Archive");
  const visible = ARCHIVE.filter(
    (item) => filter === "All Archive" || item.category === filter
  );

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          The Live Experience Gallery
        </h1>
        <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
          Verified showcase simulations and community moments from InteractUp&rsquo;s speaking
          and leadership arenas.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className="focus-ring rounded-full border px-3.5 py-1.5 text-xs font-bold"
            style={{
              borderColor: filter === cat ? "var(--brand-violet)" : "var(--border-subtle)",
              backgroundColor: filter === cat ? "var(--brand-violet)" : "var(--bg-surface)",
              color: filter === cat ? "#FFFFFF" : "var(--ink-primary)",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="editorial-card p-8 text-center text-sm" style={{ color: "var(--ink-muted)" }}>
          No clips archived under {filter} yet — switch to All Archive or practice live in the{" "}
          <Link href="/booth" className="font-bold underline">
            30s Stage Studio
          </Link>
          .
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {visible.map((item) => (
            <article key={item.id} className="editorial-card p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-[11px] font-bold" style={{ color: "var(--brand-violet)" }}>
                  {item.category}
                </span>
                <span className="text-[11px]" style={{ color: "var(--ink-muted)" }}>
                  {item.tag}
                </span>
              </div>
              <h2 className="font-display mt-2 flex items-center gap-2 text-lg font-bold">
                <PlayCircle className="h-5 w-5" style={{ color: "var(--brand-crimson)" }} />
                {item.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                {item.summary}
              </p>
              <Link
                href="/booth"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
                style={{ color: "var(--brand-violet)" }}
              >
                <Mic className="h-3.5 w-3.5" /> Try a 30s Mock Press Prompt Yourself →
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
