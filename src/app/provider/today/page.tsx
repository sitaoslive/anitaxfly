"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Globe } from "lucide-react";
import { ProviderDayAtAGlance } from "@/components/operations/ProviderDayAtAGlance";

export default function ProviderTodayPage() {
  const [locale, setLocale] = useState<"en" | "es">("en");

  return (
    <div className="min-h-screen bg-[#070d11] px-4 py-8 text-[#F7F9FA] font-sans">
      <div className="mx-auto mb-4 flex max-w-md items-center justify-between text-xs">
        <Link href="/provider/dashboard" className="inline-flex items-center gap-1 text-[#E6EEF2]/75 hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" />
          {locale === "en" ? "Full Provider OS" : "Panel Completo"}
        </Link>
        <button
          type="button"
          onClick={() => setLocale((l) => (l === "en" ? "es" : "en"))}
          className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 font-bold text-white"
        >
          <Globe className="h-3.5 w-3.5 text-[#60BEDA]" />
          {locale === "en" ? "ES" : "EN"}
        </button>
      </div>
      <ProviderDayAtAGlance locale={locale} />
    </div>
  );
}
