import React from "react";

export function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="12"
        fill="var(--brand-violet)"
        stroke="var(--border-strong)"
        strokeWidth="2"
      />
      {/* Stylized gear/halo + speech bubble + podium spark */}
      <circle
        cx="24"
        cy="22"
        r="12"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <path
        d="M15 20C15 16.6863 18.134 14 22 14H26C29.866 14 33 16.6863 33 20C33 23.3137 29.866 26 26 26H22.5L18 30V25.2C16.178 24.14 15 22.21 15 20Z"
        fill="#FFFFFF"
      />
      {/* Microphone / spark silhouette inside speech bubble */}
      <rect x="22.5" y="16.5" width="3" height="5.5" rx="1.5" fill="var(--brand-violet)" />
      <path
        d="M20.5 21C20.5 22.933 22.067 24.5 24 24.5C25.933 24.5 27.5 22.933 27.5 21"
        stroke="var(--brand-emerald)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="35" cy="13" r="3.5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />
    </svg>
  );
}
