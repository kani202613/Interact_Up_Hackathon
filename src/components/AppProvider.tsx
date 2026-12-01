"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { LanguageCode, TRANSLATIONS, TranslationBundle } from "@/lib/i18n";
import { PublicUser } from "@/lib/types";

interface AppContextValue {
  user: PublicUser | null;
  loadingUser: boolean;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
  theme: "light" | "dark";
  toggleTheme: () => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: TranslationBundle;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
  liteMode: boolean;
  toggleLiteMode: () => void;
  largeText: boolean;
  toggleLargeText: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<PublicUser | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [language, setLanguageState] = useState<LanguageCode>("en");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [liteMode, setLiteMode] = useState(false);
  const [largeText, setLargeText] = useState(false);

  const refreshUser = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as { user: PublicUser | null };
        setUser(data.user ?? null);
      }
    } catch {
      // Keep graceful state if offline
    } finally {
      setLoadingUser(false);
    }
  }, []);

  useEffect(() => {
    void refreshUser();
    const savedTheme = localStorage.getItem("iup_theme") as "light" | "dark" | null;
    const savedLang = localStorage.getItem("iup_lang") as LanguageCode | null;
    const savedMotion = localStorage.getItem("iup_motion") === "reduced";
    const savedLite = localStorage.getItem("iup_lite") === "true";
    const savedScale = localStorage.getItem("iup_scale") === "large";

    if (savedTheme === "dark") setTheme("dark");
    if (savedLang && TRANSLATIONS[savedLang]) setLanguageState(savedLang);
    if (savedMotion) setReducedMotion(true);
    if (savedLite) setLiteMode(true);
    if (savedScale) setLargeText(true);
  }, [refreshUser]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.setAttribute("data-motion", reducedMotion ? "reduced" : "full");
    root.setAttribute("data-lite", liteMode ? "true" : "false");
    root.setAttribute("data-scale", largeText ? "large" : "normal");
  }, [theme, reducedMotion, liteMode, largeText]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      localStorage.setItem("iup_theme", next);
      return next;
    });
  };

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    localStorage.setItem("iup_lang", lang);
  };

  const toggleReducedMotion = () => {
    setReducedMotion((prev) => {
      const next = !prev;
      localStorage.setItem("iup_motion", next ? "reduced" : "full");
      return next;
    });
  };

  const toggleLiteMode = () => {
    setLiteMode((prev) => {
      const next = !prev;
      localStorage.setItem("iup_lite", String(next));
      return next;
    });
  };

  const toggleLargeText = () => {
    setLargeText((prev) => {
      const next = !prev;
      localStorage.setItem("iup_scale", next ? "large" : "normal");
      return next;
    });
  };

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        loadingUser,
        refreshUser,
        logout,
        theme,
        toggleTheme,
        language,
        setLanguage,
        t: TRANSLATIONS[language],
        reducedMotion,
        toggleReducedMotion,
        liteMode,
        toggleLiteMode,
        largeText,
        toggleLargeText,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
