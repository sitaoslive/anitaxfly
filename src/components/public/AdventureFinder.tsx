"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, Gift, MapPin, Sparkles, Users } from "lucide-react";
import { EXPERIENCES_CATALOG } from "@/lib/data/demo-catalog";
import { formatCop } from "@/lib/domain/types";
import { AdventureFinderInput, recommendExperiences } from "@/lib/domain/booking-engine";
import { PriceStatusBadge } from "@/components/design-system/StatusBadges";

export function AdventureFinder() {
  const [input, setInput] = useState<AdventureFinderInput>({
    goal: "learn",
    hasMotoExperience: false,
    ownsMoto: false,
    isGift: false,
    city: "Medellín",
  });
  const [groupLabel, setGroupLabel] = useState<"solo" | "pareja" | "grupo">("solo");
  const [whenLabel, setWhenLabel] = useState<"este-finde" | "proximo-mes" | "sin-fecha">("este-finde");

  const recommendations = useMemo(
    () => recommendExperiences(EXPERIENCES_CATALOG, input),
    [input]
  );

  const primary = recommendations[0] ?? EXPERIENCES_CATALOG[0];
  const alternatives = recommendations.slice(1, 3);

  return (
    <section
      id="adventure-finder"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/75 p-6 shadow-2xl backdrop-blur-xl sm:p-10">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F2C894]">
              <Compass className="h-4 w-4" />
              Adventure Finder Interactivo
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F7F9FA] sm:text-4xl">
              Encuentra tu próxima aventura sin crear cuenta
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#E6EEF2]/75">
            Conectado al catálogo configurable. Nunca recomienda experiencias incompatibles con tus requisitos o estado de apertura.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Controls */}
          <div className="space-y-5 lg:col-span-6">
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E6EEF2]/80">
                1. ¿Qué quieres vivir?
              </label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {[
                  { id: "learn", label: "Aprender desde cero" },
                  { id: "improve", label: "Mejorar técnica" },
                  { id: "explore", label: "Explorar rutas / Off Road" },
                  { id: "fly", label: "Volar en parapente" },
                  { id: "community", label: "Comunidad / Costureros" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setInput((prev) => ({
                        ...prev,
                        goal: opt.id as AdventureFinderInput["goal"],
                        hasMotoExperience: opt.id === "learn" ? false : prev.hasMotoExperience,
                      }))
                    }
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition ${
                      input.goal === opt.id
                        ? "border-[#F2C894] bg-[#F2C894] text-[#0a1116]"
                        : "border-white/10 bg-white/5 text-[#E6EEF2] hover:bg-white/10"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E6EEF2]/80">
                  2. ¿Tienes experiencia en moto?
                </label>
                <div className="flex gap-2">
                  {[
                    { val: false, label: "Nunca / Poca" },
                    { val: true, label: "Sí manejo" },
                  ].map((b) => (
                    <button
                      key={String(b.val)}
                      type="button"
                      onClick={() =>
                        setInput((p) => ({ ...p, hasMotoExperience: b.val }))
                      }
                      className={`flex-1 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                        input.hasMotoExperience === b.val
                          ? "border-[#F2C894] bg-[#178FAF] text-white"
                          : "border-white/10 bg-white/5 text-[#E6EEF2]/75"
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E6EEF2]/80">
                  3. ¿Tienes moto propia?
                </label>
                <div className="flex gap-2">
                  {[
                    { val: false, label: "Moto academia" },
                    { val: true, label: "Moto propia" },
                  ].map((b) => (
                    <button
                      key={String(b.val)}
                      type="button"
                      onClick={() => setInput((p) => ({ ...p, ownsMoto: b.val }))}
                      className={`flex-1 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                        input.ownsMoto === b.val
                          ? "border-[#F2C894] bg-[#178FAF] text-white"
                          : "border-white/10 bg-white/5 text-[#E6EEF2]/75"
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E6EEF2]/80">
                  4. Ciudad base
                </label>
                <select
                  value={input.city}
                  onChange={(e) => setInput((p) => ({ ...p, city: e.target.value }))}
                  className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-xs text-[#F7F9FA]"
                >
                  <option value="Medellín">Medellín / Antioquia</option>
                  <option value="Valle del Cauca">Valle del Cauca (Próxima)</option>
                  <option value="Santander">Santander (Próxima)</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E6EEF2]/80">
                  5. Compañía
                </label>
                <div className="flex rounded-xl border border-white/10 bg-[#0a1116] p-1 text-xs">
                  {(["solo", "pareja", "grupo"] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGroupLabel(g)}
                      className={`flex-1 rounded-lg py-1.5 capitalize transition ${
                        groupLabel === g ? "bg-[#F2C894] font-semibold text-[#0a1116]" : "text-[#E6EEF2]/70"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E6EEF2]/80">
                  6. ¿Es para regalo?
                </label>
                <button
                  type="button"
                  onClick={() => setInput((p) => ({ ...p, isGift: !p.isGift }))}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                    input.isGift
                      ? "border-[#60BEDA] bg-[#60BEDA]/20 text-[#60BEDA]"
                      : "border-white/15 bg-[#0a1116] text-[#E6EEF2]/80"
                  }`}
                >
                  <Gift className="h-3.5 w-3.5" />
                  {input.isGift ? "Sí, bono regalo" : "Para mí"}
                </button>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E6EEF2]/80">
                7. ¿Cuándo te gustaría vivirlo?
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "este-finde", label: "Este fin de semana" },
                  { id: "proximo-mes", label: "Próximos 30 días" },
                  { id: "sin-fecha", label: "Comprar sin fecha (bono)" },
                ].map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setWhenLabel(w.id as typeof whenLabel)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs transition ${
                      whenLabel === w.id
                        ? "border-[#F2C894] bg-white/15 text-white"
                        : "border-white/10 text-[#E6EEF2]/70 hover:bg-white/5"
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Recommendation Result */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0a1116] p-6 lg:col-span-6">
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2C894]/15 px-3 py-1 text-[11px] font-semibold text-[#F2C894]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Recomendación compatible ({groupLabel} · {whenLabel.replace("-", " ")})
                </span>
                <PriceStatusBadge status={primary.priceStatus} />
              </div>

              <h3 className="font-display text-2xl font-bold text-[#F7F9FA]">
                {primary.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#E6EEF2]/80">
                {primary.description}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-[#0f1b22]/60 p-4 text-xs">
                <div>
                  <p className="text-[#E6EEF2]/60">Tarifa preliminar</p>
                  <p className="mt-0.5 text-lg font-bold tabular-nums text-[#F7F9FA]">
                    {formatCop(primary.basePriceCop)}
                  </p>
                </div>
                <div>
                  <p className="text-[#E6EEF2]/60">Duración y nivel</p>
                  <p className="mt-0.5 font-semibold text-[#E6EEF2]">
                    {primary.durationSummary} · {primary.level}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-[#E6EEF2]/80">
                  <MapPin className="h-3.5 w-3.5 text-[#F2C894]" />
                  {primary.city}
                </div>
                <div className="flex items-center gap-1.5 text-[#E6EEF2]/80">
                  <Users className="h-3.5 w-3.5 text-[#60BEDA]" />
                  {primary.capacityLabel}
                </div>
              </div>

              <ul className="mt-4 space-y-1.5 text-xs text-[#E6EEF2]/80">
                {primary.includes.slice(0, 3).map((inc) => (
                  <li key={inc} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#F2C894]" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
              {alternatives.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-[#E6EEF2]/60">Alternativas:</span>
                  {alternatives.map((alt) => (
                    <Link
                      key={alt.id}
                      href={
                        alt.brand === "skyfly"
                          ? "/skyfly/voladeros/san-felix"
                          : `/experiencias/${alt.slug}`
                      }
                      className="rounded-full border border-white/15 px-3 py-1 text-[#E6EEF2] hover:border-[#F2C894]"
                    >
                      {alt.title}
                    </Link>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <Link
                  href={
                    primary.brand === "skyfly"
                      ? "/skyfly/voladeros/san-felix"
                      : `/experiencias/${primary.slug}`
                  }
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#F2C894] px-5 py-3 text-xs font-bold text-[#0a1116] transition hover:bg-[#d8e4a1]"
                >
                  Ver ficha y fechas
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/checkout?item=${primary.slug}${input.isGift ? "&gift=1" : ""}`}
                  className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-3 text-xs font-semibold text-[#F7F9FA] hover:bg-white/10"
                >
                  Ir a reserva demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
