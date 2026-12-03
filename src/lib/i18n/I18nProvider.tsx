"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { SupportedLocale, normalizeLocale } from "./locale-detector";
import { TranslationDictionary, getDictionary } from "./dictionaries";

interface I18nContextValue {
  locale: SupportedLocale;
  t: TranslationDictionary;
  setLocale: (next: SupportedLocale) => void;
}

const I18nContext = createContext<I18nContextValue>({
  locale: "es",
  t: getDictionary("es"),
  setLocale: () => {},
});

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
  return match ? decodeURIComponent(match[2]) : null;
}

function writeLocaleCookie(locale: SupportedLocale) {
  if (typeof document === "undefined") return;
  document.cookie = `rof_locale=${locale}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
  document.cookie = `rof_locale_explicit=${locale}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
}

export function I18nProvider({
  children,
  initialLocale = "es",
}: {
  children: React.ReactNode;
  initialLocale?: SupportedLocale;
}) {
  const [locale, setLocaleState] = useState<SupportedLocale>(initialLocale);

  useEffect(() => {
    const explicit =
      normalizeLocale(typeof window !== "undefined" ? window.localStorage.getItem("rof_locale_explicit") : null) ||
      normalizeLocale(readCookie("rof_locale_explicit"));

    if (explicit) {
      setLocaleState(explicit);
      return;
    }

    const cookieLocale = normalizeLocale(readCookie("rof_locale"));
    if (cookieLocale) {
      setLocaleState(cookieLocale);
      return;
    }

    if (typeof navigator !== "undefined" && navigator.language) {
      const navLoc = normalizeLocale(navigator.language);
      if (navLoc) setLocaleState(navLoc);
    }
  }, []);

  const setLocale = (next: SupportedLocale) => {
    setLocaleState(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("rof_locale_explicit", next);
    }
    writeLocaleCookie(next);
  };

  return (
    <I18nContext.Provider value={{ locale, t: getDictionary(locale), setLocale }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
