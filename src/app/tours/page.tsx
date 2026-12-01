"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Award, PlusCircle, Sparkles } from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { Navbar } from "@/components/design-system/Navbar";
import { SponsorShowcaseBanner } from "@/components/public/SponsorShowcaseBanner";
import { INITIAL_TOURS_CATALOG, TourItinerary } from "@/lib/domain/tours-and-upsells";
import { formatCop } from "@/lib/domain/types";
import {
  INITIAL_LIVE_SPONSORSHIPS,
  LiveSponsorshipDeal,
  STORAGE_KEYS,
  mergeById,
  readClientMirror,
  writeClientMirror,
} from "@/lib/data/live-platform-store";

export default function ToursPublicPage() {
  const [tours, setTours] = useState<TourItinerary[]>(INITIAL_TOURS_CATALOG);
  const [sponsorships, setSponsorships] = useState<LiveSponsorshipDeal[]>(INITIAL_LIVE_SPONSORSHIPS);

  useEffect(() => {
    const localTours = readClientMirror<TourItinerary[]>(STORAGE_KEYS.tours, INITIAL_TOURS_CATALOG);
    const localDeals = readClientMirror<LiveSponsorshipDeal[]>(STORAGE_KEYS.sponsorships, INITIAL_LIVE_SPONSORSHIPS);
    setTours(localTours);
    setSponsorships(localDeals);

    fetch("/api/tours")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.tours)) {
          const merged = mergeById(d.tours, localTours);
          setTours(merged);
          writeClientMirror(STORAGE_KEYS.tours, merged);
        }
      })
      .catch(() => {});

    fetch("/api/sponsorships")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.deals)) {
          const merged = mergeById(d.deals, localDeals);
          setSponsorships(merged);
          writeClientMirror(STORAGE_KEYS.sponsorships, merged);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Tours & Expediciones Multi-Día · Conectado en vivo a Tour Guide OS y Sponsorship Marketplace." />
      <Navbar variant="ecosystem" />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0f1b22] py-14 px-6">
        <div className="mx-auto max-w-5xl text-center space-y-4">
          <span className="rounded-full bg-[#DCCA8C]/20 border border-[#DCCA8C]/40 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#DCCA8C]">
            Expediciones & Rutas Guiadas
          </span>
          <h1 className="text-3xl md:text-5xl font-bold font-serif">
            TOURS TERRITORIALES RIDE OR FLY
          </h1>
          <p className="text-xs md:text-sm text-gray-300 max-w-xl mx-auto leading-relaxed">
            Rutas de 1 a varios días combinando asfalto, cordilleras, hospedajes de origen y vuelos en parapente con guías certificados.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/provider/dashboard"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F2C894] px-5 py-2 text-xs font-extrabold text-[#0a1116] hover:bg-white"
            >
              <PlusCircle className="w-3.5 h-3.5" /> ¿Eres Guía? Publicar un Tour →
            </Link>
            <Link
              href="/sponsorships"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-5 py-2 text-xs font-bold text-white hover:bg-white/10"
            >
              <Award className="w-3.5 h-3.5 text-[#F2C894]" /> Patrocinar un Tour
            </Link>
          </div>
        </div>
      </section>

      {/* Catálogo de Tours */}
      <div className="mx-auto max-w-5xl px-6 py-10 space-y-8">
        <SponsorShowcaseBanner contextLabel="Tours & Expeditions" />
        {tours.map((tour) => {
          const activeSponsors = sponsorships.filter(
            (s) => s.status === "active" && (s.targetId === tour.id || s.targetTitle === tour.title)
          );
          return (
            <div
              key={tour.id}
              className="rounded-3xl border border-white/10 bg-[#0f1b22] overflow-hidden shadow-2xl flex flex-col md:flex-row gap-6 p-6"
            >
              <div className="w-full md:w-1/2 h-64 md:h-auto rounded-2xl overflow-hidden relative">
                <img
                  src={tour.coverImageUrl}
                  alt={tour.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-black/70 backdrop-blur-md px-3 py-1 text-[10px] font-bold text-[#F2C894] uppercase tracking-wider">
                    {tour.durationDays} Días
                  </span>
                  {activeSponsors.map((sp) => (
                    <span
                      key={sp.id}
                      className="rounded-full bg-emerald-500 px-3 py-1 text-[10px] font-extrabold text-[#0a1116] shadow-lg"
                    >
                      🏆 {sp.badgeText}
                    </span>
                  ))}
                </div>
              </div>

              <div className="w-full md:w-1/2 flex flex-col justify-between space-y-4 text-xs">
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#60BEDA]">
                    Opera: {tour.operatorName}
                  </span>
                  <h2 className="text-xl font-bold font-serif text-white">{tour.title}</h2>
                  <p className="text-gray-300 leading-relaxed text-[11px]">
                    Ruta completa: {tour.originCity} → {tour.destinationCity}. Experiencia integral con guía en moto y vehículo escoba.
                  </p>
                  {activeSponsors.map((sp) => (
                    <div
                      key={sp.id}
                      className="rounded-xl border border-emerald-500/35 bg-emerald-950/40 px-3 py-2 text-[11px] text-emerald-200 flex items-start gap-2"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        <strong>{sp.badgeText}:</strong> {sp.participantPerk}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Etapas del Itinerario */}
                <div className="border-t border-white/10 pt-3 space-y-2">
                  <p className="font-bold text-[11px] text-[#F2C894]">Itinerario por Etapas:</p>
                  {tour.stages.map((stg) => (
                    <div key={stg.dayNumber} className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                      <p className="font-bold text-white">Día {stg.dayNumber}: {stg.stageTitle}</p>
                      <p className="text-gray-400 text-[10px]">
                        {stg.distanceKm} km · {stg.estimatedHours} horas · Terreno: {stg.terrainType}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/10 pt-3 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] text-gray-500 block">Tarifa por persona</span>
                    <span className="font-mono font-bold text-base text-[#F2C894]">
                      {formatCop(tour.pricePerPaxCop)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href="/sponsorships"
                      className="rounded-full border border-white/15 px-3.5 py-2 text-[11px] font-bold text-gray-300 hover:text-white"
                    >
                      Patrocinar
                    </Link>
                    <Link
                      href="/checkout"
                      className="rounded-full bg-[#F2C894] hover:bg-white text-[#0a1116] px-5 py-2.5 font-extrabold transition shadow-md"
                    >
                      Reservar Cupo
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
