"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, UserPlus, LogIn, Sparkles } from "lucide-react";
import { useApp } from "@/components/AppProvider";

const DEMO_ACCOUNTS = [
  {
    label: "Demo Student (Aarav)",
    email: "aarav.demo@interactup.local",
    pass: "InteractUp2026!",
    role: "member",
  },
  {
    label: "Demo Mentor (Ananya)",
    email: "mentor.demo@interactup.local",
    pass: "InteractUp2026!",
    role: "mentor",
  },
  {
    label: "Demo University Partner",
    email: "partner.demo@interactup.local",
    pass: "InteractUp2026!",
    role: "partner",
  },
  {
    label: "National Admin (Megha)",
    email: "admin@interactup.local",
    pass: "AdminNexus2026!",
    role: "admin",
  },
];

export default function AuthPage() {
  const router = useRouter();
  const { refreshUser } = useApp();
  const [tab, setTab] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [city, setCity] = useState("New Delhi");
  const [collegeOrOrg, setCollegeOrOrg] = useState("");
  const [educationStage, setEducationStage] = useState("College Student");
  const [interests, setInterests] = useState("Public Speaking, Entrepreneurship");
  const [publicConsent, setPublicConsent] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleLogin(loginEmail: string, loginPass: string) {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPass }),
      });
      const data = (await res.json()) as {
        user?: { role: string };
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Sign in failed.");
        return;
      }
      await refreshUser();
      router.push(data.user?.role === "admin" ? "/admin" : "/dashboard");
    } finally {
      setBusy(false);
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          city,
          collegeOrOrg,
          educationStage,
          interests: interests
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          publicProfileConsent: publicConsent,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Registration failed.");
        return;
      }
      await refreshUser();
      router.push("/dashboard");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="space-y-2 text-center">
        <span
          className="font-mono-code inline-block rounded-full px-3 py-1 text-xs font-bold uppercase"
          style={{
            backgroundColor: "var(--brand-violet-soft)",
            color: "var(--brand-violet)",
          }}
        >
          Secure Role-Based Access
        </span>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          Sign In or Activate Your Growth Passport
        </h1>
        <p className="mx-auto max-w-xl text-sm" style={{ color: "var(--ink-secondary)" }}>
          Replaces the legacy Team-only login modal with full youth onboarding, HTTP-only signed
          sessions, and instant role demos for evaluators.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="editorial-card-strong p-6 lg:col-span-7">
          <div className="mb-5 flex gap-2 border-b pb-3" style={{ borderColor: "var(--border-subtle)" }}>
            <button
              type="button"
              onClick={() => {
                setTab("login");
                setError(null);
              }}
              className="focus-ring inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold"
              style={{
                backgroundColor: tab === "login" ? "var(--brand-violet)" : "var(--bg-muted)",
                color: tab === "login" ? "#FFFFFF" : "var(--ink-primary)",
              }}
            >
              <LogIn className="h-3.5 w-3.5" /> Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("register");
                setError(null);
              }}
              className="focus-ring inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold"
              style={{
                backgroundColor: tab === "register" ? "var(--brand-violet)" : "var(--bg-muted)",
                color: tab === "register" ? "#FFFFFF" : "var(--ink-primary)",
              }}
            >
              <UserPlus className="h-3.5 w-3.5" /> Create Member Account
            </button>
          </div>

          {error && (
            <div
              className="mb-4 rounded-xl border p-3 text-xs font-semibold"
              style={{
                borderColor: "var(--brand-crimson)",
                backgroundColor: "var(--brand-crimson-soft)",
                color: "var(--brand-crimson)",
              }}
            >
              {error}
            </div>
          )}

          {tab === "login" ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleLogin(email, password);
              }}
              className="space-y-4"
            >
              <div>
                <label htmlFor="login-email" className="mb-1 block text-xs font-semibold">
                  Email Address *
                </label>
                <input
                  id="login-email"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@college.edu"
                  className="focus-ring w-full rounded-lg border px-3 py-2.5 text-sm"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
              <div>
                <label htmlFor="login-password" className="mb-1 block text-xs font-semibold">
                  Password *
                </label>
                <input
                  id="login-password"
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="focus-ring w-full rounded-lg border px-3 py-2.5 text-sm"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="focus-ring w-full rounded-xl py-3 text-sm font-bold text-white disabled:opacity-50"
                style={{ backgroundColor: "var(--brand-violet)" }}
              >
                {busy ? "Signing in..." : "Sign In to InteractUp Nexus"}
              </button>
            </form>
          ) : (
            <form onSubmit={(e) => void handleRegister(e)} className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="reg-name" className="mb-1 block text-xs font-semibold">
                    Full Name *
                  </label>
                  <input
                    id="reg-name"
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                    style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                  />
                </div>
                <div>
                  <label htmlFor="reg-email" className="mb-1 block text-xs font-semibold">
                    Email *
                  </label>
                  <input
                    id="reg-email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                    style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="reg-pass" className="mb-1 block text-xs font-semibold">
                    Password (min 8 chars) *
                  </label>
                  <input
                    id="reg-pass"
                    required
                    minLength={8}
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                    style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                  />
                </div>
                <div>
                  <label htmlFor="reg-city" className="mb-1 block text-xs font-semibold">
                    City *
                  </label>
                  <input
                    id="reg-city"
                    required
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                    style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="reg-org" className="mb-1 block text-xs font-semibold">
                    College / Organization
                  </label>
                  <input
                    id="reg-org"
                    type="text"
                    value={collegeOrOrg}
                    onChange={(e) => setCollegeOrOrg(e.target.value)}
                    placeholder="e.g., Delhi University"
                    className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                    style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                  />
                </div>
                <div>
                  <label htmlFor="reg-stage" className="mb-1 block text-xs font-semibold">
                    Profile Stage
                  </label>
                  <select
                    id="reg-stage"
                    value={educationStage}
                    onChange={(e) => setEducationStage(e.target.value)}
                    className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                    style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                  >
                    <option value="College Student">College Student</option>
                    <option value="Young Professional (MBA)">Young Professional (MBA)</option>
                    <option value="Young Professional (Non-MBA)">Young Professional (Non-MBA)</option>
                    <option value="Aspiring Founder">Aspiring Founder</option>
                    <option value="School Student / Fresher">School Student / Fresher</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="reg-interests" className="mb-1 block text-xs font-semibold">
                  Interests (comma separated)
                </label>
                <input
                  id="reg-interests"
                  type="text"
                  value={interests}
                  onChange={(e) => setInterests(e.target.value)}
                  className="focus-ring w-full rounded-lg border px-3 py-2 text-xs"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-page)" }}
                />
              </div>

              <label className="flex items-start gap-2 text-xs" style={{ color: "var(--ink-secondary)" }}>
                <input
                  type="checkbox"
                  checked={publicConsent}
                  onChange={(e) => setPublicConsent(e.target.checked)}
                  className="mt-0.5"
                />
                <span>
                  Opt in to appear in the Community & Collaboration Hub directory (you can revoke
                  this anytime from your Dashboard).
                </span>
              </label>

              <button
                type="submit"
                disabled={busy}
                className="focus-ring w-full rounded-xl py-3 text-sm font-bold text-white disabled:opacity-50"
                style={{ backgroundColor: "var(--brand-emerald)" }}
              >
                {busy ? "Creating Passport..." : "Create Account & Mint Growth Passport"}
              </button>
            </form>
          )}
        </div>

        {/* ONE-CLICK DEMO ACCOUNTS FOR JUDGES */}
        <aside className="editorial-card space-y-4 p-6 lg:col-span-5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5" style={{ color: "var(--brand-amber)" }} />
            <h2 className="font-display text-lg font-bold">Instant Judge & Role Demos</h2>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
            Test role-based authorization, Youth Growth Passports, Partner Workflows, and the
            Admin CMS in one click using our clearly labeled demo accounts.
          </p>

          <div className="space-y-2.5">
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.email}
                type="button"
                disabled={busy}
                onClick={() => void handleLogin(acc.email, acc.pass)}
                className="focus-ring flex w-full items-center justify-between rounded-xl border p-3 text-left text-xs transition-colors hover:opacity-90"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-page)",
                }}
              >
                <div>
                  <p className="font-bold">{acc.label}</p>
                  <p className="font-mono-code text-[11px]" style={{ color: "var(--ink-muted)" }}>
                    {acc.email}
                  </p>
                </div>
                <span
                  className="font-mono-code rounded px-2 py-0.5 text-[10px] font-bold uppercase"
                  style={{
                    backgroundColor:
                      acc.role === "admin"
                        ? "var(--brand-crimson-soft)"
                        : "var(--brand-violet-soft)",
                    color:
                      acc.role === "admin"
                        ? "var(--brand-crimson)"
                        : "var(--brand-violet)",
                  }}
                >
                  {acc.role}
                </span>
              </button>
            ))}
          </div>

          <div
            className="flex items-start gap-2 rounded-xl p-3 text-[11px]"
            style={{ backgroundColor: "var(--bg-muted)", color: "var(--ink-secondary)" }}
          >
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--brand-emerald)" }} />
            <span>
              Passwords use Node `crypto.scrypt` with random salts and HTTP-only HMAC-SHA256
              session cookies.
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
