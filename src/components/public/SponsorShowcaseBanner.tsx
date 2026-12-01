"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Award, ArrowRight, Megaphone, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import {
  INITIAL_LIVE_SPONSORSHIPS,
  LiveSponsorshipDeal,
  STORAGE_KEYS,
  mergeById,
  readClientMirror,
  writeClientMirror,
} from "@/lib/data/live-platform-store";

export function SponsorShowcaseBanner({
  contextLabel = "Official Ecosystem Partner",
  compact = false,
}: {
  contextLabel?: string;
  compact?: boolean;
}) {
  const [activeDeals, setActiveDeals] = useState<LiveSponsorshipDeal[]>(
    INITIAL_LIVE_SPONSORSHIPS.filter((d) => d.status === "active")
  );
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const localDeals = readClientMirror<LiveSponsorshipDeal[]>(
      STORAGE_KEYS.sponsorships,
      INITIAL_LIVE_SPONSORSHIPS
    );
    const localActive = localDeals.filter((d) => d.status === "active");
    if (localActive.length > 0) setActiveDeals(localActive);

    fetch("/api/sponsorships?status=active")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.deals)) {
          const merged = mergeById(d.deals, localDeals).filter((x) => x.status === "active");
          if (merged.length > 0) {
            setActiveDeals(merged);
            writeClientMirror(STORAGE_KEYS.sponsorships, mergeById(d.deals, localDeals));
          }
        }
      })
      .catch(() => {});
  }, []);

  // Auto-rotate every 7 seconds when multiple sponsors are active
  useEffect(() => {
    if (activeDeals.length <= 1) return;
    const t = setInterval(() => {
      setIndex((prev) => (prev + 1) % activeDeals.length);
    }, 7000);
    return () => clearInterval(t);
  }, [activeDeals.length]);

  const current = activeDeals[index % Math.max(1, activeDeals.length)] || INITIAL_LIVE_SPONSORSHIPS[0];

  const targetHref =
    current.targetType === "tour"
      ? "/tours"
      : current.targetType === "flight"
        ? "/skyfly"
        : current.targetType === "moto_class"
          ? "/cero-a-cien"
          : "/explore";

  return (
    <div
      className={`rounded-3xl border border-[#D1B77A]/35 bg-gradient-to-r from-[#172B21] via-[#0f1b22] to-[#172B21] text-[#F7F9FA] shadow-xl overflow-hidden ${
        compact ? "p-4" : "p-5 sm:p-6"
      }`}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left: Live Active Sponsor Spotlight */}
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="w-11 h-11 rounded-2xl bg-[#D1B77A]/20 border border-[#D1B77A]/40 flex items-center justify-center text-[#D1B77A] shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#D1B77A] px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#0a1116]">
                SPONSORED · {contextLabel}
              </span>
              <span className="text-[11px] font-bold text-[#60BEDA]">
                {current.sponsorBrandName}
              </span>
              {activeDeals.length > 1 && (
                <div className="inline-flex items-center gap-1 ml-1">
                  <button
                    type="button"
                    aria-label="Anterior patrocinador"
                    onClick={() => setIndex((prev) => (prev - 1 + activeDeals.length) % activeDeals.length)}
                    className="rounded-full bg-white/10 p-0.5 text-gray-300 hover:text-white"
                  >
                    <ChevronLeft className="w-3 h-3" />
                  </button>
                  <span className="font-mono text-[9px] text-gray-400">
                    {(index % activeDeals.length) + 1}/{activeDeals.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Siguiente patrocinador"
                    onClick={() => setIndex((prev) => (prev + 1) % activeDeals.length)}
                    className="rounded-full bg-white/10 p-0.5 text-gray-300 hover:text-white"
                  >
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>

            <p className="font-serif text-sm sm:text-base font-bold text-white leading-snug">
              🏆 {current.badgeText} — <span className="text-[#F2C894]">{current.targetTitle}</span>
            </p>
            <p className="text-[11px] text-emerald-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Beneficio exclusivo: {current.participantPerk}</span>
            </p>
          </div>
        </div>

        {/* Right: Actions (Explore Sponsored Experience + Advertise CTA) */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            href={targetHref}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F2C894] px-4 py-2 text-xs font-extrabold text-[#0a1116] hover:bg-white transition"
          >
            Ver Beneficio <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/advertise"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-bold text-white hover:border-[#D1B77A] hover:text-[#D1B77A] transition"
          >
            <Megaphone className="w-3.5 h-3.5 text-[#D1B77A]" />
            Anuncia tu Marca Aquí
          </Link>
        </div>
      </div>
    </div>
  );
}
