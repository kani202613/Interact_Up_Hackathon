"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useApp } from "./AppProvider";

interface OrbitNode {
  id: string;
  label: string;
  category: string;
  summary: string;
  href: string;
  color: string;
  angleOffset: number;
  radiusRatio: number;
}

const NODES: OrbitNode[] = [
  {
    id: "fluency",
    label: "Fluency Chapters",
    category: "4-Peer Batches",
    summary: "Mrs. Shweta Shukla's Mon/Wed small-group coaching to conquer stage anxiety.",
    href: "/opportunities?category=Fluency",
    color: "#5B21B6",
    angleOffset: 0,
    radiusRatio: 0.78,
  },
  {
    id: "booth",
    label: "30s Stage Studio",
    category: "Signature Innovation",
    summary: "Real-time acoustic cadence & structure diagnostic linked to your Growth Passport.",
    href: "/booth",
    color: "#BE123C",
    angleOffset: Math.PI / 3,
    radiusRatio: 0.86,
  },
  {
    id: "circles",
    label: "Connect Circles",
    category: "10–12 Peer Wellness",
    summary: "Confidential wellness & non-transactional friendship circles across India.",
    href: "/community",
    color: "#047857",
    angleOffset: (2 * Math.PI) / 3,
    radiusRatio: 0.72,
  },
  {
    id: "startup",
    label: "Startup Launchpad",
    category: "50k Sprint & Syndicate",
    summary: "Co-founder matchmaking, MVP testing & Blueprint Syndicate pitching.",
    href: "/entrepreneurship",
    color: "#D97706",
    angleOffset: Math.PI,
    radiusRatio: 0.85,
  },
  {
    id: "immersion",
    label: "Delhi Immersion",
    category: "2–7 Day Cohorts",
    summary: "Experiential university field challenges across New Delhi & Youth Summit.",
    href: "/immersion",
    color: "#5B21B6",
    angleOffset: (4 * Math.PI) / 3,
    radiusRatio: 0.75,
  },
  {
    id: "passport",
    label: "Growth Passport",
    category: "Verifiable IDs",
    summary: "Cryptographically verifiable credentials separating verified vs self-logged wins.",
    href: "/passport",
    color: "#047857",
    angleOffset: (5 * Math.PI) / 3,
    radiusRatio: 0.88,
  },
];

export function ImpactConstellation() {
  const { reducedMotion, liteMode, theme } = useApp();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selected, setSelected] = useState<OrbitNode>(NODES[1]);

  useEffect(() => {
    if (reducedMotion || liteMode) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let t = 0;

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const maxR = Math.min(width * 0.36, height * 0.38);

      const isDark = theme === "dark";
      const ringStroke = isDark ? "rgba(148,163,184,0.22)" : "rgba(15,23,42,0.12)";
      const labelInk = isDark ? "#F8FAFC" : "#0F172A";

      // Draw orbital ellipses (3D tilted perspective)
      [0.54, 0.78, 0.98].forEach((ratio, idx) => {
        ctx.beginPath();
        ctx.ellipse(cx, cy, maxR * ratio, maxR * ratio * 0.66, idx * 0.22, 0, Math.PI * 2);
        ctx.strokeStyle = ringStroke;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      });

      // Center core beacon
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, Math.PI * 2);
      ctx.fillStyle = "#5B21B6";
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 10px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("NEXUS", cx, cy);

      // Orbiting nodes with alternating radii & radially outward labels (prevents overlap)
      const projected = NODES.map((node, index) => {
        const angle = (index * Math.PI * 2) / NODES.length + t * 0.28;
        const radialScale = index % 2 === 0 ? 0.72 : 0.98;
        const rx = maxR * radialScale;
        const ry = rx * 0.68;
        const dx = Math.cos(angle) * rx;
        const dy = Math.sin(angle) * ry;
        const x = cx + dx;
        const y = cy + dy;
        const zDepth = (Math.sin(angle) + 1) / 2;
        return { node, x, y, dx, dy, angle, zDepth };
      }).sort((a, b) => a.zDepth - b.zDepth);

      projected.forEach(({ node, x, y, angle, zDepth }) => {
        // Connector line to core
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.strokeStyle = isDark ? "rgba(139,92,246,0.22)" : "rgba(91,33,182,0.16)";
        ctx.lineWidth = 1;
        ctx.stroke();

        const isSelected = node.id === selected.id;
        const radius = (isSelected ? 10.5 : 7) + zDepth * 3;

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();

        if (isSelected) {
          ctx.beginPath();
          ctx.arc(x, y, radius + 4.5, 0, Math.PI * 2);
          ctx.strokeStyle = node.color;
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        // Push label radially outward from orbit center so neighbors never collide
        const lx = x + Math.cos(angle) * (radius + 14);
        const ly = y + Math.sin(angle) * (radius + 11);
        ctx.fillStyle = labelInk;
        ctx.font = `${isSelected ? "700" : "600"} 11px system-ui, sans-serif`;
        ctx.textAlign = Math.cos(angle) > 0.25 ? "left" : Math.cos(angle) < -0.25 ? "right" : "center";
        ctx.textBaseline = "middle";
        ctx.fillText(node.label, lx, ly);
      });

      t += 0.012;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, liteMode, theme, selected]);

  return (
    <div className="editorial-card-strong overflow-hidden p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <div>
          <span
            className="font-mono-code inline-block rounded px-2 py-0.5 text-[11px] font-semibold"
            style={{
              backgroundColor: "var(--brand-violet-soft)",
              color: "var(--brand-violet)",
            }}
          >
            INTERACTIVE ECOSYSTEM CONSTELLATION
          </span>
          <h2 className="font-display mt-1 text-base font-bold">
            Explore 6 Core Youth Growth Engines
          </h2>
        </div>
        <span className="text-[11px]" style={{ color: "var(--ink-muted)" }}>
          {reducedMotion || liteMode ? "Static Accessible Mode" : "Live 3D Orbit"}
        </span>
      </div>

      {!(reducedMotion || liteMode) && (
        <div className="relative h-60 w-full">
          <canvas
            ref={canvasRef}
            className="h-full w-full"
            aria-label="Interactive orbital visualization of InteractUp programs"
          />
        </div>
      )}

      {/* Keyboard-accessible node selector pills */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {NODES.map((node) => {
          const active = node.id === selected.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelected(node)}
              className="focus-ring rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors"
              style={{
                borderColor: active ? node.color : "var(--border-subtle)",
                backgroundColor: active ? node.color : "var(--bg-muted)",
                color: active ? "#FFFFFF" : "var(--ink-primary)",
              }}
            >
              {node.label}
            </button>
          );
        })}
      </div>

      {/* Selected node card */}
      <div
        className="mt-4 flex flex-col justify-between gap-3 rounded-xl border p-3.5 sm:flex-row sm:items-center"
        style={{
          borderColor: "var(--border-subtle)",
          backgroundColor: "var(--bg-muted)",
        }}
      >
        <div>
          <span
            className="font-mono-code text-[11px] font-bold uppercase"
            style={{ color: selected.color }}
          >
            {selected.category}
          </span>
          <h3 className="font-display text-sm font-bold">{selected.label}</h3>
          <p className="mt-0.5 text-xs" style={{ color: "var(--ink-secondary)" }}>
            {selected.summary}
          </p>
        </div>
        <Link
          href={selected.href}
          className="focus-ring inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold text-white"
          style={{ backgroundColor: selected.color }}
        >
          Open <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
