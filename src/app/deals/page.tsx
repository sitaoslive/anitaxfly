"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Crown,
  Zap,
  Tag,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Gift,
  Sparkles,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { formatCop } from "@/lib/domain/types";

export default function ClubDealsPage() {
  const [activeUniverse, setActiveUniverse] = useState<"all" | "ride" | "fly" | "gear">("all");

  const deals = [
    {
      id: "deal-01",
      title: "Vuelo Tándem San Félix + Pack Fotos HD",
      brand: "Skyfly Oficial",
      universe: "fly",
      regularPriceCop: 240000,
      memberPriceCop: 192000,
      discountLabel: "20% OFF CLUB",
      expiresIn: "18h 40m",
      image: "https://images.unsplash.com/photo-1508672019048-805b876b67e2?auto=format&fit=crop&w=600&q=80",
      description: "Cupos de fin de semana liberados por el operador con meteorología favorable certificada.",
    },
    {
      id: "deal-02",
      title: "Curso Curvas & Frenada Segura (Pista)",
      brand: "Cero a Cien Academy",
      universe: "ride",
      regularPriceCop: 500000,
      memberPriceCop: 425000,
      discountLabel: "15% OFF CLUB",
      expiresIn: "2 días",
      image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=600&q=80",
      description: "Sesión intensiva de 4 horas en circuito cerrado con moto de la academia y combustible incluido.",
    },
    {
      id: "deal-03",
      title: "Chaqueta Aventura 4 Estaciones CE Nivel 2",
      brand: "Equipamiento Homologado",
      universe: "gear",
      regularPriceCop: 850000,
      memberPriceCop: 722500,
      discountLabel: "15% OFF CLUB",
      expiresIn: "Vigente este mes",
      image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=600&q=80",
      description: "Membrana impermeable desmontable y protecciones en codos, hombros y espalda.",
    },
  ];

  const filtered = deals.filter(
    (d) => activeUniverse === "all" || d.universe === activeUniverse
  );

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Club Deals & Exclusive Member Offers · Tarifas Reales Financiadas y Cupos Activos." />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0c181e] py-14 px-6">
        <div className="mx-auto max-w-4xl space-y-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D1B77A]/20 border border-[#D1B77A]/40 text-[#D1B77A] text-[10px] font-bold uppercase tracking-widest">
            <Crown className="w-3.5 h-3.5" />
            <span>Membresía Activa</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold font-serif text-white">
            CLUB DEALS & OFFERS
          </h1>
          <p className="text-xs md:text-sm text-gray-300 max-w-xl mx-auto leading-relaxed">
            Beneficios exclusivos y precios especiales garantizados para miembros de Ride or Fly Club en aventuras, formación y equipamiento.
          </p>
        </div>
      </section>

      {/* Filtros */}
      <div className="sticky top-0 z-30 border-b border-white/10 bg-[#0f1b22]/90 backdrop-blur-md px-6 py-3">
        <div className="mx-auto max-w-4xl flex items-center justify-between gap-4 text-xs">
          <div className="flex gap-2">
            {[
              { id: "all", label: "Todas las Ofertas" },
              { id: "fly", label: "Vuelo (FLY)" },
              { id: "ride", label: "Moto (RIDE)" },
              { id: "gear", label: "Equipamiento" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveUniverse(t.id as any)}
                className={`px-4 py-1.5 rounded-full font-bold transition ${
                  activeUniverse === t.id
                    ? "bg-[#D1B77A] text-[#0a1116] shadow"
                    : "bg-black/40 text-gray-400 hover:text-white border border-white/10"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <Link
            href="/club"
            className="text-[11px] font-mono text-[#D1B77A] hover:underline font-bold"
          >
            Ver estado de mi membresía →
          </Link>
        </div>
      </div>

      {/* Grid de Deals */}
      <div className="mx-auto max-w-4xl px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((deal) => (
            <div
              key={deal.id}
              className="rounded-3xl border border-white/10 bg-[#0f1b22] overflow-hidden shadow-xl flex flex-col justify-between text-xs space-y-3 p-4 hover:border-[#D1B77A]/40 transition group"
            >
              <div className="relative h-44 w-full rounded-2xl overflow-hidden">
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-2 left-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#172B21] border border-[#D1B77A]/40 text-[#D1B77A] font-extrabold text-[9px] uppercase tracking-wider">
                    {deal.discountLabel}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5 flex-1">
                <span className="text-[10px] font-bold text-[#60BEDA] uppercase tracking-wider">
                  {deal.brand}
                </span>
                <h3 className="font-bold text-sm text-white font-serif">{deal.title}</h3>
                <p className="text-gray-400 text-[11px] line-clamp-2 leading-relaxed">
                  {deal.description}
                </p>
              </div>

              <div className="border-t border-white/10 pt-3 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-gray-400 line-through text-[10px] block font-mono">
                      {formatCop(deal.regularPriceCop)}
                    </span>
                    <span className="text-base font-bold font-mono text-emerald-400">
                      {formatCop(deal.memberPriceCop)}
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-500 font-mono flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#D1B77A]" />
                    {deal.expiresIn}
                  </span>
                </div>

                <Link
                  href="/checkout"
                  className="w-full py-2.5 rounded-full bg-[#D1B77A] text-[#0a1116] font-extrabold text-center block shadow hover:bg-white transition"
                >
                  Aprovechar Descuento Club
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
