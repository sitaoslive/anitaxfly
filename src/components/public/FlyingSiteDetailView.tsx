"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Camera,
  Clock,
  CloudSun,
  MapPin,
  ShieldAlert,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/design-system/Navbar";
import { Footer } from "@/components/design-system/Footer";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import {
  OperationalStatusBadge,
  PriceStatusBadge,
} from "@/components/design-system/StatusBadges";
import { FlyingSite, formatCop } from "@/lib/domain/types";
import { canAcceptNewBooking } from "@/lib/domain/booking-engine";

const TIME_SLOTS_30M = [
  "9:00 a. m.",
  "9:30 a. m.",
  "10:00 a. m.",
  "10:30 a. m.",
  "11:00 a. m.",
  "11:30 a. m.",
  "1:30 p. m.",
  "2:00 p. m.",
  "2:30 p. m.",
  "3:00 p. m.",
  "3:30 p. m.",
];

export function FlyingSiteDetailView({ site }: { site: FlyingSite }) {
  const [selectedTime, setSelectedTime] = useState("10:00 a. m.");
  const [passengers, setPassengers] = useState(1);
  const [includeMedia, setIncludeMedia] = useState(true);

  const canBook = canAcceptNewBooking(
    site.operationalStatus,
    passengers,
    site.eligiblePilotsCountDemo
  );

  const unitPrice = site.basePriceCop ?? 0;
  const mediaTotal = includeMedia ? site.mediaAddonCop * passengers : 0;
  const totalEstimated = unitPrice * passengers + mediaTotal;

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA]">
      <DemoDisclaimerStrip context={`Ficha de Voladero ${site.name} · Estado operativo y tarifas sujetos a validación.`} />
      <Navbar variant="skyfly" />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/skyfly"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#60BEDA] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Todos los voladeros
        </Link>

        <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-7 lg:col-span-7">
            <div className="relative h-80 overflow-hidden rounded-3xl border border-white/10 sm:h-96">
              <img
                src={site.image}
                alt={site.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1116] via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 flex flex-wrap gap-2">
                <OperationalStatusBadge status={site.operationalStatus} />
                <PriceStatusBadge status={site.priceStatus} />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs text-[#60BEDA]">
                <MapPin className="h-4 w-4" />
                <span>
                  {site.city}, {site.department} · {site.coordinates}
                </span>
              </div>
              <h1 className="mt-2 font-display text-4xl font-extrabold text-white">
                Voladero {site.name}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#E6EEF2]/85">
                {site.description}
              </p>
            </div>

            {/* Weather Intelligence (Informativo únicamente) */}
            <div className="rounded-2xl border border-[#60BEDA]/30 bg-[#0f1b22]/75 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#60BEDA]">
                  <CloudSun className="h-4 w-4" />
                  Weather Intelligence (Informativo)
                </span>
                <span className="text-[11px] text-[#E6EEF2]/65">
                  {site.weatherSummaryDemo.updatedAt}
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4 text-xs sm:grid-cols-3">
                <div>
                  <p className="text-[#E6EEF2]/60">Viento estimado</p>
                  <p className="font-bold text-white">{site.weatherSummaryDemo.windKmh}</p>
                </div>
                <div>
                  <p className="text-[#E6EEF2]/60">Prob. lluvia</p>
                  <p className="font-bold text-white">{site.weatherSummaryDemo.rainChance}</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="text-[#E6EEF2]/60">Pilotos habilitados demo</p>
                  <p className="font-bold text-[#F2C894]">
                    {site.eligiblePilotsCountDemo} activos
                  </p>
                </div>
              </div>
              <p className="mt-3 rounded-xl bg-[#0a1116]/70 px-3 py-2 text-[11px] text-[#60BEDA]">
                {site.weatherSummaryDemo.disclaimer}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#0f1b22]/55 p-5 text-xs">
                <h2 className="font-display text-base font-bold text-white">
                  Punto de encuentro y llegada
                </h2>
                <p className="mt-2 font-semibold text-[#F2C894]">{site.meetingPoint}</p>
                <p className="mt-2 leading-relaxed text-[#E6EEF2]/80">
                  {site.arrivalInstructions}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#0f1b22]/55 p-5 text-xs">
                <h2 className="font-display text-base font-bold text-white">
                  Requisitos y restricciones
                </h2>
                <ul className="mt-2 space-y-1.5 text-[#E6EEF2]/80">
                  {site.restrictions.map((r) => (
                    <li key={r} className="flex items-start gap-2">
                      <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#60BEDA]" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Booking / Schedule Sidebar */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-white/15 bg-[#F7F9FA] p-6 text-[#0a1116] shadow-2xl">
              <div className="border-b border-[#178FAF]/15 pb-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#178FAF]">
                  Tarifa del voladero
                </p>
                <p className="mt-1 text-3xl font-extrabold tabular-nums">
                  {site.basePriceCop ? formatCop(totalEstimated) : "Pendiente apertura"}
                </p>
                <p className="mt-1 text-[11px] text-[#4b5b53]">
                  Ventana: {site.scheduleWindow} · Intervalos de {site.intervalMinutes} min (último inicio {site.lastSlotTime})
                </p>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#178FAF]">
                    Pasajeros simultáneos (Grupo)
                  </label>
                  <div className="flex items-center justify-between rounded-xl border border-[#178FAF]/20 bg-white px-4 py-2.5 text-sm">
                    <button
                      type="button"
                      onClick={() => setPassengers((p) => Math.max(1, p - 1))}
                      className="rounded-lg bg-[#E6EEF2] px-3 py-1 font-bold"
                    >
                      −
                    </button>
                    <span className="flex items-center gap-2 font-bold">
                      <Users className="h-4 w-4 text-[#178FAF]" />
                      {passengers} pasajero{passengers > 1 ? "s" : ""}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPassengers((p) => Math.min(6, p + 1))}
                      className="rounded-lg bg-[#E6EEF2] px-3 py-1 font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#178FAF]">
                    Franja horaria (intervalos 30 min)
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {TIME_SLOTS_30M.map((t) => (
                      <button
                        key={t}
                        type="button"
                        disabled={site.operationalStatus !== "operational_demo"}
                        onClick={() => setSelectedTime(t)}
                        className={`flex items-center justify-center gap-1 rounded-xl border py-2 text-[11px] font-semibold transition disabled:opacity-40 ${
                          selectedTime === t
                            ? "border-[#0a1116] bg-[#0a1116] text-white"
                            : "border-[#178FAF]/20 bg-white text-[#0a1116]"
                        }`}
                      >
                        <Clock className="h-3 w-3" />
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-[#178FAF]/20 bg-white p-3.5 text-xs">
                  <span className="flex items-center gap-2.5">
                    <Camera className="h-4 w-4 text-[#178FAF]" />
                    <span>
                      <strong className="block">Adicional Fotos y Video</strong>
                      <span className="text-[#4b5b53]">
                        +{formatCop(site.mediaAddonCop)} COP / pasajero (Ref. brief)
                      </span>
                    </span>
                  </span>
                  <input
                    type="checkbox"
                    checked={includeMedia}
                    onChange={(e) => setIncludeMedia(e.target.checked)}
                    className="h-4 w-4 accent-[#0a1116]"
                  />
                </label>

                {!canBook.allowed ? (
                  <div className="rounded-2xl border border-amber-700/25 bg-amber-100 p-4 text-xs text-amber-950">
                    <strong>Reserva bloqueada por seguridad/capacidad:</strong> {canBook.reason}
                  </div>
                ) : (
                  <Link
                    href={`/checkout?item=vuelo-tandem-san-felix&pax=${passengers}&time=${encodeURIComponent(selectedTime)}`}
                    className="flex w-full items-center justify-center rounded-full bg-[#0a1116] px-6 py-3.5 text-xs font-bold text-[#F7F9FA] hover:bg-[#178FAF]"
                  >
                    Bloquear franja e ir a Checkout (Demo)
                  </Link>
                )}
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
