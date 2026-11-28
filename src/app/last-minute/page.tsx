"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Zap,
  Tag,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  CheckCircle2,
  Bell,
  Sliders,
  DollarSign,
  Crown,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { formatCop } from "@/lib/domain/types";

export default function LastMinuteMarketplacePage() {
  const [filterType, setFilterType] = useState<"all" | "fly" | "ride" | "gear">("all");
  const [alertSubscribed, setAlertSubscribed] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Adventure Last-Minute Marketplace & Adventure Drop · Cupos Remanentes Verificados y Ofertas Exclusivas." />

      {/* HEADER HERO (IMAGE 5) */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0c181e] py-14 px-6">
        <div className="mx-auto max-w-4xl space-y-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D1B77A]/20 border border-[#D1B77A]/40 text-[#D1B77A] text-[10px] font-bold uppercase tracking-widest">
            <Zap className="w-3.5 h-3.5 fill-[#D1B77A]" />
            <span>The Club Deal Engine</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold font-serif text-white">
            THE ADVENTURE DROP
          </h1>
          <p className="text-xs md:text-sm text-gray-300 max-w-xl mx-auto leading-relaxed">
            New opportunities from participating providers. Capacidad disponible de último minuto, convocatorias anticipadas y liquidaciones exclusivas para miembros.
          </p>

          <div className="flex justify-center gap-3 pt-2">
            <Link
              href="/alerts"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition"
            >
              <Bell className="w-4 h-4 text-[#D1B77A]" />
              <span>Configurar mis Alertas Inteligentes</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FILTROS DE DROPS */}
      <div className="sticky top-0 z-30 border-b border-white/10 bg-[#0f1b22]/90 backdrop-blur-md px-6 py-3">
        <div className="mx-auto max-w-4xl flex items-center justify-between gap-4 text-xs">
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {[
              { id: "all", label: "Todos los Drops" },
              { id: "fly", label: "Vuelos (Parapente)" },
              { id: "ride", label: "Cursos de Moto" },
              { id: "gear", label: "Indumentaria Oficial" },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilterType(f.id as any)}
                className={`px-4 py-1.5 rounded-full font-bold transition whitespace-nowrap ${
                  filterType === f.id
                    ? "bg-[#D1B77A] text-[#0a1116] shadow"
                    : "bg-black/40 text-gray-400 hover:text-white border border-white/10"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <span className="text-[11px] font-mono text-emerald-400 font-bold shrink-0">
            3 DROPS ACTIVOS HOY
          </span>
        </div>
      </div>

      {/* CONTENIDO PRINCIPAL: THE ADVENTURE DROP (EXACT MATCH IMAGE 5) */}
      <div className="mx-auto max-w-4xl px-6 py-8 space-y-6">

        {/* DROP 1: LAST-MINUTE FLIGHT (IMAGE 5) */}
        {(filterType === "all" || filterType === "fly") && (
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22] overflow-hidden shadow-2xl">
            <div className="relative h-72 md:h-80 w-full">
              <img
                src="https://images.unsplash.com/photo-1508672019048-805b876b67e2?auto=format&fit=crop&w=1200&q=80"
                alt="Discover the sky this weekend"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f1b22] via-transparent to-black/30" />
              <div className="absolute top-4 left-4">
                <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[9px] font-mono text-gray-300">
                  eluniversal.com.co
                </span>
              </div>
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 rounded-full bg-[#172B21] border border-[#D1B77A]/50 text-[#D1B77A] font-extrabold text-[10px] uppercase flex items-center gap-1.5 shadow">
                  <Zap className="w-3.5 h-3.5 fill-[#D1B77A]" />
                  <span>20% OFF CLUB</span>
                </span>
              </div>
            </div>

            <div className="p-6 space-y-3 text-xs">
              <span className="text-[10px] font-mono text-[#D1B77A] uppercase font-bold tracking-wider">
                LAST-MINUTE FLIGHT · DEMO
              </span>
              <h2 className="text-xl md:text-2xl font-bold font-serif text-white">
                Discover the sky this weekend
              </h2>
              <div className="flex items-center gap-3">
                <span className="text-gray-400 line-through text-sm font-mono">$240.000</span>
                <span className="text-2xl font-bold font-mono text-emerald-400">$192.000 COP</span>
              </div>
              <p className="text-gray-400 text-[11px] leading-relaxed">
                Available only when participating operators release real eligible capacity. 2 cupos habilitados para despegue en San Félix este domingo 08:30 a. m.
              </p>

              <div className="pt-2 flex justify-between items-center border-t border-white/10">
                <span className="text-[10px] text-gray-500 font-mono">
                  Validez: Expira en 14h 22m
                </span>
                <Link
                  href="/checkout"
                  className="px-6 py-2.5 rounded-full bg-[#D1B77A] text-[#0a1116] font-extrabold shadow hover:bg-white transition"
                >
                  Reservar Cupo Last-Minute
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* DROP 2: EXCLUSIVE BRAND OFFER (IMAGE 5) */}
        {(filterType === "all" || filterType === "gear") && (
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl text-xs">
            <div className="flex items-center gap-5">
              <div className="w-24 h-24 rounded-2xl bg-black/40 border border-white/10 p-2 shrink-0 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=300&q=80"
                  alt="Adventure equipment collection"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-[#60BEDA] uppercase font-bold tracking-wider">
                  EXCLUSIVE BRAND OFFER
                </span>
                <h3 className="text-lg font-bold font-serif text-white">
                  Adventure equipment collection
                </h3>
                <p className="text-emerald-400 font-bold font-mono">15% member discount</p>
                <p className="text-gray-400 text-[11px]">Chaquetas con protecciones y guantes homologados CE.</p>
              </div>
            </div>

            <Link
              href="/shop"
              className="px-6 py-2.5 rounded-full bg-[#172B21] border border-white/20 hover:border-[#D1B77A] text-white font-bold shrink-0 transition"
            >
              Ver Equipamiento
            </Link>
          </div>
        )}

        {/* DROP 3: EARLY ACCESS TO NEW WEEKEND TOUR (IMAGE 5) */}
        {(filterType === "all" || filterType === "ride") && (
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl text-xs">
            <div className="flex items-center gap-5">
              <div className="w-24 h-24 rounded-2xl bg-black/40 border border-white/10 p-2 shrink-0 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=300&q=80"
                  alt="New weekend tour"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-[#F2C894] uppercase font-bold tracking-wider">
                  EARLY ACCESS
                </span>
                <h3 className="text-lg font-bold font-serif text-white">
                  New weekend tour: Travesía Cañón del Chicamocha
                </h3>
                <p className="text-[#D1B77A] font-bold font-mono">Priority booking for members</p>
                <p className="text-gray-400 text-[11px]">Apertura de cupos 48h antes del público general.</p>
              </div>
            </div>

            <Link
              href="/tours"
              className="px-6 py-2.5 rounded-full bg-[#D1B77A] text-[#0a1116] font-bold shrink-0 hover:bg-white transition"
            >
              Ver Itinerario
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
