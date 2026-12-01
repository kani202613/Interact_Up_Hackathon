import React from "react";
import { SourceLabel } from "@/lib/types";

export function SourceBadge({ sourceType }: { sourceType: SourceLabel }) {
  const isVerified = sourceType === "verified";
  return (
    <span
      className="font-mono-code inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
      style={{
        backgroundColor: isVerified
          ? "var(--brand-emerald-soft)"
          : "var(--brand-amber-soft)",
        color: isVerified ? "var(--brand-emerald)" : "var(--brand-amber)",
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{
          backgroundColor: isVerified
            ? "var(--brand-emerald)"
            : "var(--brand-amber)",
        }}
      />
      {isVerified ? "Verified InteractUp" : "Demo Pilot"}
    </span>
  );
}
