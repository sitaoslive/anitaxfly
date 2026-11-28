"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Gift,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/design-system/Navbar";
import { Footer } from "@/components/design-system/Footer";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { PriceStatusBadge } from "@/components/design-system/StatusBadges";
import { ExperienceItem, formatCop } from "@/lib/domain/types";

const DEMO_DATES = [
  "Sáb 16 Ene · 10:00 a. m.",
  "Dom 17 Ene · 9:00 a. m.",
  "Sáb 23 Ene · 10:00 a. m.",
];

export function ExperienceDetailView({
  experience,
}: {
  experience: ExperienceItem;
}) {
  const [selectedVariantId, setSelectedVariantId] = useState(
    experience.variants[0]?.id ?? ""
  );
  const [selectedDate, setSelectedDate] = useState(
    experience.bookWithoutDate ? DEMO_DATES[0] : DEMO_DATES[0]
  );
  const [buyAsGift, setBuyAsGift] = useState(false);

  const selectedVariant =
    experience.variants.find((v) => v.id === selectedVariantId) ??
    experience.variants[0];

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA]">
      <DemoDisclaimerStrip />
      <Navbar variant={experience.brand === "skyfly" ? "skyfly" : "cero-a-cien"} />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href={experience.brand === "skyfly" ? "/skyfly" : "/cero-a-cien"}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#F2C894] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Volver al catálogo
        </Link>

        {/* Visual Hero */}
        <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="relative h-80 overflow-hidden rounded-3xl border border-white/10 sm:h-96">
              <img
                src={experience.image}
                alt={experience.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1116] via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2">
                <PriceStatusBadge status={experience.priceStatus} />
                <span className="rounded-full bg-black/60 px-3 py-1 text-[11px] font-medium text-[#E6EEF2] backdrop-blur-md">
                  Fuente: {experience.originTag}
                </span>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#F2C894]">
                <span className="uppercase tracking-widest">{experience.category}</span>
                <span>·</span>
                <span>{experience.level}</span>
                <span>·</span>
                <span>{experience.modality}</span>
              </div>
              <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-5xl">
                {experience.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#E6EEF2]/85">
                {experience.description}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-[#0f1b22]/60 p-4 text-xs">
                  <Clock className="h-4 w-4 text-[#F2C894]" />
                  <p className="mt-2 text-[#E6EEF2]/60">Duración</p>
                  <p className="font-semibold text-white">{experience.durationSummary}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#0f1b22]/60 p-4 text-xs">
                  <Users className="h-4 w-4 text-[#F2C894]" />
                  <p className="mt-2 text-[#E6EEF2]/60">Capacidad</p>
                  <p className="font-semibold text-white">{experience.capacityLabel}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#0f1b22]/60 p-4 text-xs">
                  <MapPin className="h-4 w-4 text-[#F2C894]" />
                  <p className="mt-2 text-[#E6EEF2]/60">Ubicación</p>
                  <p className="font-semibold text-white">{experience.city}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#0f1b22]/50 p-6">
                <h2 className="font-display text-lg font-bold text-[#F2C894]">
                  Qué incluye
                </h2>
                <ul className="mt-3 space-y-2 text-xs text-[#E6EEF2]/85">
                  {experience.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F2C894]" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0f1b22]/50 p-6">
                <h2 className="font-display text-lg font-bold text-[#60BEDA]">
                  Requisitos y políticas
                </h2>
                <ul className="mt-3 space-y-2 text-xs text-[#E6EEF2]/85">
                  {experience.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2">
                      <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#60BEDA]" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-amber-300/25 bg-amber-500/10 p-5 text-xs text-amber-100">
              <p className="font-bold uppercase tracking-wider text-amber-200">
                Puntos pendientes de validación comercial (Brief 2027)
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-4">
                {experience.pendingValidationNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sticky Purchase Summary */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-white/15 bg-[#F7F9FA] p-6 text-[#0a1116] shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#178FAF]/15 pb-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#178FAF]">
                    Resumen de reserva (Demo)
                  </p>
                  <p className="mt-1 text-3xl font-extrabold tabular-nums">
                    {formatCop(selectedVariant?.priceCop ?? experience.basePriceCop)}
                  </p>
                </div>
                <span className="rounded-full bg-[#F2C894]/60 px-3 py-1 text-[10px] font-bold">
                  Por validar
                </span>
              </div>

              {/* Variants */}
              <div className="mt-5">
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#178FAF]">
                  Modalidad / Variante
                </label>
                <div className="space-y-2">
                  {experience.variants.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariantId(v.id)}
                      className={`flex w-full items-center justify-between rounded-xl border p-3 text-left text-xs transition ${
                        selectedVariant?.id === v.id
                          ? "border-[#0a1116] bg-[#E6EEF2] font-semibold"
                          : "border-[#178FAF]/20 hover:bg-[#E6EEF2]/50"
                      }`}
                    >
                      <span>{v.label}</span>
                      <span className="font-bold tabular-nums">{formatCop(v.priceCop)}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Date or Open Voucher */}
              <div className="mt-5">
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#178FAF]">
                  Fecha o bono sin fecha
                </label>
                <div className="space-y-2">
                  {DEMO_DATES.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        setSelectedDate(d);
                        setBuyAsGift(false);
                      }}
                      className={`flex w-full items-center gap-2 rounded-xl border px-3 py-2.5 text-xs ${
                        !buyAsGift && selectedDate === d
                          ? "border-[#0a1116] bg-[#0a1116] font-semibold text-white"
                          : "border-[#178FAF]/20 text-[#0a1116]"
                      }`}
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      {d}
                    </button>
                  ))}

                  {experience.bookWithoutDate && (
                    <button
                      type="button"
                      onClick={() => setBuyAsGift(true)}
                      className={`flex w-full items-center gap-2 rounded-xl border px-3 py-2.5 text-xs ${
                        buyAsGift
                          ? "border-[#178FAF] bg-[#178FAF] font-semibold text-white"
                          : "border-[#178FAF]/20 text-[#178FAF]"
                      }`}
                    >
                      <Gift className="h-3.5 w-3.5" />
                      Comprar como bono / fecha abierta
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-[#178FAF]/15 pt-5">
                <Link
                  href={`/checkout?item=${experience.slug}&variant=${selectedVariant?.id ?? ""}${buyAsGift ? "&gift=1" : ""}`}
                  className="flex w-full items-center justify-center rounded-full bg-[#0a1116] px-6 py-3.5 text-xs font-bold text-[#F7F9FA] transition hover:bg-[#178FAF]"
                >
                  Continuar al Checkout (Demo)
                </Link>
                <p className="text-center text-[11px] text-[#4b5b53]">
                  El checkout bloqueará temporalmente cupo e instructor/moto al iniciar el pago.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
