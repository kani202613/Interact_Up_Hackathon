"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Sun,
  Moon,
  Sparkles,
  Award,
  Mic,
  Compass,
  ShieldCheck,
  Globe,
  Wifi,
  Eye,
  LogOut,
  UserCheck,
} from "lucide-react";
import { BrandMark } from "./BrandMark";
import { useApp } from "./AppProvider";
import { LanguageCode } from "@/lib/i18n";

export function SiteHeader() {
  const pathname = usePathname();
  const {
    user,
    logout,
    theme,
    toggleTheme,
    language,
    setLanguage,
    t,
    reducedMotion,
    toggleReducedMotion,
    liteMode,
    toggleLiteMode,
    largeText,
    toggleLargeText,
  } = useApp();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);

  const primaryLinks = [
    { href: "/opportunities", label: t.nav.opportunities, icon: Compass },
    { href: "/events", label: t.nav.events, icon: Sparkles },
    { href: "/booth", label: t.nav.stageStudio, icon: Mic },
    { href: "/passport", label: t.nav.passport, icon: Award },
    { href: "/programs", label: t.nav.explore, icon: Globe },
    { href: "/community", label: t.nav.community, icon: UserCheck },
    { href: "/partners", label: t.nav.partners, icon: ShieldCheck },
  ];

  const secondaryLinks = [
    { href: "/about", label: "About & Committee" },
    { href: "/leadership", label: "Leadership & Streak" },
    { href: "/entrepreneurship", label: "Startup Launchpad" },
    { href: "/immersion", label: "University Immersion" },
    { href: "/summit", label: "Youth Summit" },
    { href: "/impact", label: "Impact Map" },
    { href: "/assistant", label: "InteractUp AI" },
    { href: "/membership", label: "Become a Member" },
    { href: "/volunteer", label: "Volunteer" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header
      className="sticky top-0 z-40 border-b"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bg-page) 92%, transparent)",
        backdropFilter: liteMode ? "none" : "blur(10px)",
        borderColor: "var(--border-subtle)",
      }}
    >
      {/* Inclusive Utility Bar */}
      <div
        className="border-b px-4 py-1.5 text-xs"
        style={{
          backgroundColor: "var(--bg-muted)",
          borderColor: "var(--border-subtle)",
          color: "var(--ink-secondary)",
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: "var(--brand-emerald)" }}
              />
              National Student-First NGO · 45+ Campus Chapters
            </span>
            <Link
              href="/events"
              className="hidden underline-offset-2 hover:underline sm:inline"
              style={{ color: "var(--brand-violet)" }}
            >
              Nexus Hackathon Round 1 Open →
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <label htmlFor="lang-select" className="sr-only">
              {t.accessibility.language}
            </label>
            <select
              id="lang-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="focus-ring rounded border px-1.5 py-0.5 text-xs font-medium"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--ink-primary)",
              }}
              aria-label="Select interface language"
            >
              <option value="en">EN · English</option>
              <option value="hi">HI · हिंदी</option>
              <option value="ta">TA · தமிழ்</option>
              <option value="bn">BN · বাংলা</option>
            </select>

            <button
              type="button"
              onClick={() => setA11yOpen((v) => !v)}
              className="focus-ring inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs font-medium"
              style={{
                backgroundColor: a11yOpen ? "var(--brand-violet-soft)" : "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--ink-primary)",
              }}
              aria-expanded={a11yOpen}
              aria-label="Accessibility and low-bandwidth preferences"
            >
              <Eye className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Inclusion</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="focus-ring inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs font-medium"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--ink-primary)",
              }}
              aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            >
              {theme === "light" ? (
                <Moon className="h-3.5 w-3.5" />
              ) : (
                <Sun className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {theme === "light" ? "Dark" : "Light"}
              </span>
            </button>
          </div>
        </div>

        {a11yOpen && (
          <div className="mx-auto mt-2 flex max-w-7xl flex-wrap items-center gap-3 border-t pt-2" style={{ borderColor: "var(--border-subtle)" }}>
            <button
              type="button"
              onClick={toggleLiteMode}
              className="focus-ring inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium"
              style={{
                backgroundColor: liteMode ? "var(--brand-emerald-soft)" : "var(--bg-surface)",
                borderColor: liteMode ? "var(--brand-emerald)" : "var(--border-subtle)",
              }}
            >
              <Wifi className="h-3.5 w-3.5" />
              {t.accessibility.lowBandwidth}: {liteMode ? "ON" : "OFF"}
            </button>
            <button
              type="button"
              onClick={toggleReducedMotion}
              className="focus-ring inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium"
              style={{
                backgroundColor: reducedMotion ? "var(--brand-violet-soft)" : "var(--bg-surface)",
                borderColor: reducedMotion ? "var(--brand-violet)" : "var(--border-subtle)",
              }}
            >
              {t.accessibility.reducedMotion}: {reducedMotion ? "ON" : "OFF"}
            </button>
            <button
              type="button"
              onClick={toggleLargeText}
              className="focus-ring inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium"
              style={{
                backgroundColor: largeText ? "var(--brand-amber-soft)" : "var(--bg-surface)",
                borderColor: largeText ? "var(--brand-amber)" : "var(--border-subtle)",
              }}
            >
              Readable Text (18px): {largeText ? "ON" : "OFF"}
            </button>
          </div>
        )}
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="focus-ring flex items-center gap-2.5 rounded-lg pr-2">
          <BrandMark className="h-9 w-9 shrink-0" />
          <div className="leading-tight">
            <span className="font-display block text-base font-bold tracking-tight">
              INTERACT<span style={{ color: "var(--brand-violet)" }}>UP</span>
            </span>
            <span
              className="block text-[11px] font-medium tracking-wide"
              style={{ color: "var(--ink-muted)" }}
            >
              NEXUS ECOSYSTEM
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {primaryLinks.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className="focus-ring rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors"
                style={{
                  backgroundColor: active ? "var(--brand-violet-soft)" : "transparent",
                  color: active ? "var(--brand-violet)" : "var(--ink-secondary)",
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/assistant"
            className="focus-ring hidden items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold sm:inline-flex"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--bg-surface)",
              color: "var(--ink-primary)",
            }}
          >
            <Sparkles className="h-3.5 w-3.5" style={{ color: "var(--brand-violet)" }} />
            {t.nav.assistant}
          </Link>

          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href={user.role === "admin" ? "/admin" : "/dashboard"}
                className="focus-ring inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white"
                style={{ backgroundColor: "var(--brand-violet)" }}
              >
                {user.role === "admin" ? "Admin Console" : t.nav.dashboard}
              </Link>
              <button
                type="button"
                onClick={() => void logout()}
                className="focus-ring rounded-lg border p-1.5"
                style={{
                  borderColor: "var(--border-subtle)",
                  color: "var(--ink-secondary)",
                }}
                aria-label="Sign out"
                title="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/auth"
              className="focus-ring hidden rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white sm:inline-flex"
              style={{ backgroundColor: "var(--ink-primary)", color: "var(--bg-page)" }}
            >
              {t.nav.signIn}
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="focus-ring inline-flex items-center justify-center rounded-lg border p-2 lg:hidden"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--bg-surface)",
            }}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Sub-navigation bar on desktop for secondary ecosystem pages */}
      <div
        className="hidden border-t px-4 py-1.5 lg:block"
        style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 overflow-x-auto text-xs">
          <div className="flex items-center gap-4 whitespace-nowrap">
            {secondaryLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="focus-ring rounded py-0.5 font-medium hover:underline"
                  style={{
                    color: active ? "var(--brand-violet)" : "var(--ink-muted)",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          {user?.role === "admin" && (
            <Link
              href="/admin"
              className="font-mono-code shrink-0 rounded px-2 py-0.5 font-semibold"
              style={{
                backgroundColor: "var(--brand-crimson-soft)",
                color: "var(--brand-crimson)",
              }}
            >
              ADMIN MODE
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="border-t px-4 py-4 lg:hidden"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="grid grid-cols-2 gap-2">
            {[...primaryLinks, ...secondaryLinks].map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="focus-ring rounded-lg border px-3 py-2 text-xs font-semibold"
                  style={{
                    borderColor: active ? "var(--brand-violet)" : "var(--border-subtle)",
                    backgroundColor: active ? "var(--brand-violet-soft)" : "var(--bg-page)",
                    color: active ? "var(--brand-violet)" : "var(--ink-primary)",
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t pt-3" style={{ borderColor: "var(--border-subtle)" }}>
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-lg px-3 py-2 text-center text-xs font-semibold text-white"
                  style={{ backgroundColor: "var(--brand-violet)" }}
                >
                  My Dashboard
                </Link>
                {user.role === "admin" && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg border px-3 py-2 text-xs font-semibold"
                    style={{ borderColor: "var(--brand-crimson)", color: "var(--brand-crimson)" }}
                  >
                    Admin
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => {
                    void logout();
                    setMobileOpen(false);
                  }}
                  className="rounded-lg border px-3 py-2 text-xs font-semibold"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                href="/auth"
                onClick={() => setMobileOpen(false)}
                className="w-full rounded-lg px-4 py-2.5 text-center text-xs font-semibold"
                style={{ backgroundColor: "var(--ink-primary)", color: "var(--bg-page)" }}
              >
                Sign In / Create Growth Passport
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
