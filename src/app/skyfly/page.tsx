"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CloudSun,
  MapPin,
  Search,
  ShieldAlert,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/design-system/Navbar";
import { Footer } from "@/components/design-system/Footer";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { SponsorShowcaseBanner } from "@/components/public/SponsorShowcaseBanner";
import {
  OperationalStatusBadge,
  PriceStatusBadge,
} from "@/components/design-system/StatusBadges";
import { FLYING_SITES_DEMO } from "@/lib/data/demo-catalog";
import { formatCop } from "@/lib/domain/types";

export default function XkyFlyPage() {
  const [selectedSiteSlug, setSelectedSiteSlug] = useState("san-felix");
  const [passengers, setPassengers] = useState(1);
  const [selectedDate, setSelectedDate] = useState("2027-01-16");

  const selectedSite =
    FLYING_SITES_DEMO.find((s) => s.slug === selectedSiteSlug) ??
    FLYING_SITES_DEMO[0];

  return (
    <div className="min-h-screen bg-[#06070A] text-[#F7F9FA]">
      <DemoDisclaimerStrip context="Marketplace XKY FLY · Nombre oficial actualizado por logo; apertura de voladeros sujeta a validación." />
      <Navbar variant="skyfly" />

      {/* HERO AÉREO (XKY FLY) */}
      <section className="relative flex min-h-[78vh] items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-70"
          style={{ backgroundImage: `url('/images/demo/hero-skyfly.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06070A]/95 via-[#06070A]/60 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex rounded-2xl border border-[#80268C]/50 bg-[#06070A] px-4 py-2.5 shadow-2xl">
              <img
                src="/images/brands/xky-fly-logo.jpg"
                alt="XKY FLY"
                className="h-12 w-auto object-contain"
              />
            </div>
            <h1 className="mt-2 font-display text-4xl font-extrabold leading-tight text-white sm:text-6xl">
              Colombia se ve diferente desde el cielo.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#E6EEF2]/90">
              Elige tu destino, reserva tu franja horaria y vuela con pilotos habilitados bajo protocolos reales de seguridad operativa.
            </p>
          </div>

          {/* Buscador principal XKY FLY */}
          <div className="mt-10 max-w-4xl rounded-3xl border border-white/15 bg-[#0a1116]/85 p-4 shadow-2xl backdrop-blur-xl sm:p-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-4 sm:items-end">
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#60BEDA]">
                  Destino / Voladero
                </label>
                <select
                  value={selectedSiteSlug}
                  onChange={(e) => setSelectedSiteSlug(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#0f1b22] px-3 py-2.5 text-xs text-white"
                >
                  {FLYING_SITES_DEMO.map((s) => (
                    <option key={s.id} value={s.slug}>
                      {s.name} ({s.operationalStatus === "operational_demo" ? "Piloto Demo" : "Pendiente"})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#60BEDA]">
                  Fecha deseada
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#0f1b22] px-3 py-2.5 text-xs text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#60BEDA]">
                  Pasajeros
                </label>
                <div className="flex items-center justify-between rounded-xl border border-white/15 bg-[#0f1b22] px-3 py-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setPassengers((p) => Math.max(1, p - 1))}
                    className="rounded-md px-2 py-0.5 hover:bg-white/10"
                  >
                    −
                  </button>
                  <span className="flex items-center gap-1 font-bold">
                    <Users className="h-3.5 w-3.5 text-[#60BEDA]" />
                    {passengers}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPassengers((p) => Math.min(6, p + 1))}
                    className="rounded-md px-2 py-0.5 hover:bg-white/10"
                  >
                    +
                  </button>
                </div>
              </div>

              <Link
                href={`/skyfly/voladeros/${selectedSite.slug}?pax=${passengers}&date=${selectedDate}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#80268C] px-5 py-3 text-xs font-bold text-white shadow-lg transition hover:bg-[#9c32aa]"
              >
                <Search className="h-4 w-4" />
                Encuentra tu vuelo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SPONSOR OFICIAL EN VIVO */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <SponsorShowcaseBanner contextLabel="XKY FLY Marketplace" />
      </div>

      {/* EXPLORADOR DE VOLADEROS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#60BEDA]">
              Explorador de Voladeros · Brief pág. 4
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold">
              Ubicaciones configurables por operador y tarifa
            </h2>
          </div>
          <p className="max-w-md text-xs text-[#E6EEF2]/75">
            No asumimos tarifas nacionales uniformes. Cada voladero gestiona su estado operativo, precios, pilotos habilitados e intervalos propios.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FLYING_SITES_DEMO.map((site) => (
            <div
              key={site.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0f1b22]/65"
            >
              <div>
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={site.image}
                    alt={site.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1116] via-transparent to-transparent" />
                  <div className="absolute left-4 top-4">
                    <OperationalStatusBadge status={site.operationalStatus} />
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-1.5 text-xs text-[#60BEDA]">
                    <MapPin className="h-3.5 w-3.5" />
                    {site.city}, {site.department}
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                    {site.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#E6EEF2]/80">
                    {site.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-white/10 p-6 pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <PriceStatusBadge status={site.priceStatus} />
                    <p className="mt-1.5 text-lg font-bold tabular-nums text-white">
                      {formatCop(site.basePriceCop)}
                    </p>
                  </div>
                  <Link
                    href={`/skyfly/voladeros/${site.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#60BEDA] px-4 py-2 text-xs font-bold text-[#0a1116]"
                  >
                    Ver voladero <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* REGLAS CRÍTICAS DE SEGURIDAD AÉREA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 rounded-3xl border border-[#60BEDA]/25 bg-[#0f1b22]/70 p-8 md:grid-cols-2">
          <div className="flex items-start gap-4">
            <ShieldAlert className="h-7 w-7 shrink-0 text-[#60BEDA]" />
            <div>
              <h3 className="font-display text-xl font-bold">
                Seguridad primero · Cero despegues garantizados por algoritmo
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#E6EEF2]/80">
                El piloto habilitado y el responsable operativo conservan la decisión absoluta sobre clima, equipo y condiciones del pasajero. Para grupos, el motor solo confirma si existen tantos pilotos y equipos elegibles como pasajeros simultáneos.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <CloudSun className="h-7 w-7 shrink-0 text-[#F2C894]" />
            <div>
              <h3 className="font-display text-xl font-bold">
                Reprogramación por clima y trazabilidad completa
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#E6EEF2]/80">
                Si un frente climático suspende un horario o voladero, el sistema identifica reservas afectadas, notifica por WhatsApp/Correo y facilita reprogramación o devolución conforme a política validada.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
