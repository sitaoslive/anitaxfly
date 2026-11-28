"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Compass,
  Search,
  Filter,
  CheckCircle2,
  Star,
  MapPin,
  Clock,
  Layers,
  Sparkles,
  ArrowRight,
  Shield,
  HelpCircle,
  Eye,
  Flame,
  Check,
  Crown,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { EXPERIENCES_CATALOG } from "@/lib/data/demo-catalog";
import { formatCop } from "@/lib/domain/types";

export default function ExploreMarketplaceWowPage() {
  const [universe, setUniverse] = useState<"all" | "ride" | "fly">("all");
  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("all");
  const [compareItems, setCompareItems] = useState<string[]>([]);
  const [compareModalOpen, setCompareModalOpen] = useState(false);

  const toggleCompare = (id: string) => {
    setCompareItems((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < 4
        ? [...prev, id]
        : prev
    );
  };

  const filtered = useMemo(() => {
    return EXPERIENCES_CATALOG.filter((item) => {
      const matchUniverse =
        universe === "all" ||
        (universe === "ride" && item.brand === "cero-a-cien") ||
        (universe === "fly" && item.brand === "skyfly");
      const matchSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.city.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase());
      const matchCity = selectedCity === "all" || item.city.toLowerCase() === selectedCity.toLowerCase();
      return matchUniverse && matchSearch && matchCity;
    });
  }, [universe, search, selectedCity]);

  const experiencesToCompare = EXPERIENCES_CATALOG.filter((e) => compareItems.includes(e.id));

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Ride or Fly Marketplace Storefront · Catálogo Multi-Proveedor, Filtros Reales y Adventure Compare." />

      {/* Hero Cinematográfico Desktop & Mobile (Image 7) */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0c181e] py-14 px-6">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#D1B77A]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="mx-auto max-w-5xl space-y-6 relative z-10">
          <div className="text-center space-y-2">
            <span className="text-[10px] font-mono text-[#D1B77A] uppercase font-bold tracking-widest">
              TWO WORLDS. ONE FREEDOM.
            </span>
            <h1 className="text-4xl md:text-6xl font-bold font-serif tracking-tight text-white">
              Go somewhere you&apos;ve never been.
            </h1>
            <p className="text-xs md:text-sm text-gray-300 max-w-xl mx-auto leading-relaxed">
              Thousands of possibilities begin with a single adventure. Explora experiencias oficiales y los mejores operadores certificados de Colombia.
            </p>
          </div>

          {/* BARRA DE BÚSQUEDA TRIP PLANNER (WHERE | WHEN | SEARCH — EXACT MATCH IMAGE 7) */}
          <div className="rounded-3xl border border-white/15 bg-black/60 backdrop-blur-xl p-3 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex-1 w-full px-4 py-2 border-b md:border-b-0 md:border-r border-white/10">
              <span className="text-[10px] font-mono text-gray-400 font-bold uppercase block">WHERE</span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Explore destinations (Medellín, San Félix, Jericó...)"
                className="w-full bg-transparent text-white font-medium focus:outline-none placeholder-gray-500 text-xs mt-0.5"
              />
            </div>

            <div className="flex-1 w-full px-4 py-2 border-b md:border-b-0 md:border-r border-white/10">
              <span className="text-[10px] font-mono text-gray-400 font-bold uppercase block">WHEN</span>
              <input
                type="text"
                placeholder="Choose dates (Este fin de semana, próximo mes...)"
                className="w-full bg-transparent text-white font-medium focus:outline-none placeholder-gray-500 text-xs mt-0.5"
              />
            </div>

            <button
              type="button"
              className="w-full md:w-auto px-8 py-3.5 rounded-2xl bg-[#172B21] border border-[#D1B77A]/40 text-[#D1B77A] hover:bg-[#D1B77A] hover:text-[#0a1116] font-bold text-xs uppercase tracking-wider transition shadow-lg shrink-0"
            >
              Search
            </button>
          </div>

          {/* DUAL UNIVERSE CARDS: RIDE & FLY (EXACT MATCH IMAGE 7) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <button
              type="button"
              onClick={() => setUniverse(universe === "ride" ? "all" : "ride")}
              className={`rounded-3xl border text-left p-6 relative overflow-hidden transition group cursor-pointer shadow-xl ${
                universe === "ride"
                  ? "border-[#F2C894] ring-2 ring-[#F2C894]/40"
                  : "border-white/15 hover:border-white/30"
              }`}
              style={{
                backgroundImage: `linear-gradient(to top, rgba(10,17,22,0.92), rgba(10,17,22,0.4)), url('https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="h-28 flex flex-col justify-end">
                <h3 className="text-2xl font-bold font-serif text-white tracking-wide group-hover:text-[#F2C894] transition">
                  RIDE.
                </h3>
                <p className="text-xs text-gray-300 mt-1">
                  Training, tours, clubs and discovery.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setUniverse(universe === "fly" ? "all" : "fly")}
              className={`rounded-3xl border text-left p-6 relative overflow-hidden transition group cursor-pointer shadow-xl ${
                universe === "fly"
                  ? "border-[#60BEDA] ring-2 ring-[#60BEDA]/40"
                  : "border-white/15 hover:border-white/30"
              }`}
              style={{
                backgroundImage: `linear-gradient(to top, rgba(10,17,22,0.92), rgba(10,17,22,0.4)), url('https://images.unsplash.com/photo-1508672019048-805b876b67e2?auto=format&fit=crop&w=800&q=80')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="h-28 flex flex-col justify-end">
                <h3 className="text-2xl font-bold font-serif text-white tracking-wide group-hover:text-[#60BEDA] transition">
                  FLY.
                </h3>
                <p className="text-xs text-gray-300 mt-1">
                  Flights, destinations and learning.
                </p>
              </div>
            </button>
          </div>

          {/* BANNER: DISCOVER RIDE OR FLY CLUB (EXACT MATCH IMAGE 7) */}
          <Link
            href="/club"
            className="p-5 rounded-3xl bg-[#172B21] border border-[#D1B77A]/40 text-white flex items-center justify-between gap-4 shadow-xl hover:border-[#D1B77A] transition block"
          >
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono text-[#D1B77A] font-bold uppercase tracking-wider">
                MEMBERSHIP HAS ITS PRIVILEGES
              </span>
              <h3 className="text-lg font-bold font-serif text-white">
                Discover Ride or Fly Club.
              </h3>
              <p className="text-xs text-emerald-200/80">
                More experiences. Better opportunities. Real benefits.
              </p>
            </div>
            <Crown className="w-7 h-7 text-[#D1B77A] shrink-0" />
          </Link>
        </div>
      </section>

      {/* Barra de Búsqueda Flotante con Glassmorphism */}
      <div className="sticky top-0 z-30 border-b border-white/10 bg-[#0f1b22]/90 backdrop-blur-xl px-6 py-4 shadow-lg">
        <div className="mx-auto max-w-5xl flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por curso, voladero, destino o nivel..."
              className="w-full rounded-2xl bg-black/50 border border-white/10 pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-[#F2C894] transition"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="rounded-2xl bg-black/50 border border-white/10 px-3.5 py-2 text-white font-semibold"
            >
              <option value="all">Todas las ciudades</option>
              <option value="Medellín">Medellín</option>
              <option value="San Félix">San Félix (Bello)</option>
              <option value="Jericó">Jericó</option>
              <option value="La Calera">Bogotá / La Calera</option>
            </select>

            <Link
              href="/become-a-provider"
              className="whitespace-nowrap px-4 py-2 rounded-2xl bg-white/10 hover:bg-white/20 font-bold text-white border border-white/15 transition"
            >
              Publicar como Proveedor
            </Link>
          </div>
        </div>
      </div>

      {/* Grid del Catálogo */}
      <div className="mx-auto max-w-5xl px-6 py-8">
        
        {/* Floating Pill para Adventure Compare */}
        {compareItems.length > 0 && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-[#172B21] border border-[#DCCA8C] rounded-full px-6 py-3 shadow-2xl flex items-center gap-4 text-xs font-bold text-white animate-pulse-glow">
            <span>Comparando {compareItems.length} de 4 experiencias</span>
            <button
              type="button"
              onClick={() => setCompareModalOpen(true)}
              className="rounded-full bg-[#DCCA8C] text-[#0a1116] px-4 py-1.5 text-xs font-extrabold hover:bg-white transition"
            >
              Ver Comparativa →
            </button>
            <button
              type="button"
              onClick={() => setCompareItems([])}
              className="text-gray-400 hover:text-white"
            >
              Limpiar
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl border border-white/10 bg-[#0f1b22] overflow-hidden flex flex-col justify-between shadow-xl hover:border-white/25 transition duration-300 text-xs group"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                    {item.originTag === "Brief v1.0" ? "Marca Propia" : "Marketplace"}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <button
                    type="button"
                    onClick={() => toggleCompare(item.id)}
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold backdrop-blur-md transition ${
                      compareItems.includes(item.id)
                        ? "bg-[#DCCA8C] text-[#0a1116]"
                        : "bg-black/60 text-white hover:bg-black"
                    }`}
                  >
                    {compareItems.includes(item.id) ? "✓ Comparando" : "+ Comparar"}
                  </button>
                </div>
              </div>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[11px] text-gray-400">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-[#F2C894]" /> {item.city}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-[#60BEDA]" /> {item.durationSummary}</span>
                  </div>
                  <h3 className="text-base font-bold font-serif text-white mt-1.5">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 line-clamp-2 mt-1 leading-relaxed">
                    {item.shortTagline}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-3 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-400 line-through">
                        {item.basePriceCop ? formatCop(item.basePriceCop) : ""}
                      </span>
                      <span className="font-mono font-bold text-sm text-emerald-400">
                        {item.basePriceCop ? formatCop(Math.round(item.basePriceCop * 0.9)) : "Por definir"}
                      </span>
                    </div>
                    <span className="text-[9px] text-[#D1B77A] font-bold block">
                      Club member price (10% off)
                    </span>
                  </div>
                  <Link
                    href={`/${item.brand === "cero-a-cien" ? "cero-a-cien" : "skyfly"}`}
                    className="rounded-full bg-[#172B21] border border-white/15 hover:border-white/35 px-4 py-2 font-bold text-white hover:scale-105 transition"
                  >
                    Detalle
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Adventure Compare */}
      {compareModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="max-w-4xl w-full bg-[#0f1b22] border border-white/20 rounded-3xl p-6 text-xs max-h-[90vh] overflow-y-auto space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold font-serif">Adventure Compare (Comparativa Transparente)</h3>
                <p className="text-gray-400 text-xs">Inclusiones, requisitos y tarifas reales lado a lado sin costos ocultos.</p>
              </div>
              <button
                type="button"
                onClick={() => setCompareModalOpen(false)}
                className="text-gray-400 hover:text-white text-base font-bold"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
              {experiencesToCompare.map((exp) => (
                <div key={exp.id} className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                  <h4 className="font-bold text-white">{exp.title}</h4>
                  <p className="text-[#F2C894] font-mono font-bold">{exp.basePriceCop ? formatCop(exp.basePriceCop) : "N/D"}</p>
                  <p className="text-gray-400 text-[11px]">{exp.city} · {exp.durationSummary}</p>
                  <div className="border-t border-white/10 pt-2 space-y-1">
                    <span className="font-bold text-[10px] text-gray-300">Incluye:</span>
                    <ul className="text-[10px] text-gray-400 list-disc pl-3 space-y-0.5">
                      {exp.includes.slice(0, 2).map((inc, i) => (
                        <li key={i}>{inc}</li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href="/checkout"
                    className="block text-center rounded-full bg-[#F2C894] text-[#0a1116] font-bold py-1.5 mt-2 hover:bg-white transition"
                  >
                    Reservar
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
