"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Calendar,
  Clock,
  Shield,
  ArrowRight,
  Compass,
  CheckCircle2,
  Users,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { INITIAL_TOURS_CATALOG } from "@/lib/domain/tours-and-upsells";
import { formatCop } from "@/lib/domain/types";

export default function ToursPublicPage() {
  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Tours & Expediciones Multi-Día · Rutas Escénicas en Moto y Vuelos Tándem por Colombia." />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-topo-dark py-16 px-6">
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
        </div>
      </section>

      {/* Catálogo de Tours */}
      <div className="mx-auto max-w-5xl px-6 py-10 space-y-8">
        {INITIAL_TOURS_CATALOG.map((tour) => (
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
              <div className="absolute top-3 left-3">
                <span className="rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-[10px] font-bold text-[#F2C894] uppercase tracking-wider">
                  {tour.durationDays} Días / 1 Noche
                </span>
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

              <div className="border-t border-white/10 pt-3 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-gray-500 block">Tarifa por persona</span>
                  <span className="font-mono font-bold text-base text-[#F2C894]">
                    {formatCop(tour.pricePerPaxCop)}
                  </span>
                </div>
                <Link
                  href="/checkout"
                  className="rounded-full bg-[#F2C894] hover:bg-white text-[#0a1116] px-6 py-2.5 font-bold transition shadow-md"
                >
                  Reservar Cupo
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
