"use client";

import React from "react";
import { Globe } from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nProvider";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useI18n();

  return (
    <div
      className="inline-flex items-center rounded-full border border-white/15 bg-black/40 p-0.5 text-[11px] font-bold"
      role="group"
      aria-label="Language selector"
    >
      {!compact && <Globe className="w-3.5 h-3.5 text-[#60BEDA] ml-2 mr-1" />}
      {(["en", "es"] as const).map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => setLocale(lang)}
          className={`rounded-full px-2.5 py-1 uppercase transition ${
            locale === lang
              ? "bg-[#F2C894] text-[#0a1116] font-extrabold"
              : "text-gray-300 hover:text-white"
          }`}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}
