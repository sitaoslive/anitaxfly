"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Smartphone,
  Sliders,
  CheckCircle2,
  Eye,
  Settings,
  Sparkles,
  Layers,
  Tag,
  Gift,
  Bell,
  RefreshCw,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { LOYALTY_LEVELS } from "@/lib/domain/passport-3-0";
import { INITIAL_PARTNER_PERKS } from "@/lib/data/passport-3-0-catalog";

export default function MobileExperienceManagerPage() {
  const [activeBanner, setActiveBanner] = useState("Fin de semana en San Félix & Cero a Cien");
  const [featuredCategory, setFeaturedCategory] = useState("all");
  const [pushTestStatus, setPushTestStatus] = useState<string | null>(null);

  // Estados de control de contenido móvil
  const [homeHeroMode, setHomeHeroMode] = useState<"adaptive" | "editorial_only" | "promo">("adaptive");
  const [radarRadiusKm, setRadarRadiusKm] = useState<number>(50);
  const [copilotProactivity, setCopilotProactivity] = useState<"high" | "medium" | "low">("medium");

  const handleSimulatePush = (type: string) => {
    setPushTestStatus(`Disparando simulación n8n (${type}). Deduplicación aplicada.`);
    setTimeout(() => {
      setPushTestStatus(`✅ Evento procesado en Outbox: n8n-${type} completado sin colisiones.`);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#0a1116] pb-20 text-[#F7F9FA]">
      <DemoDisclaimerStrip context="Mobile Experience Manager (Admin) · Configuración no-code de Adventure Passport 3.0 para la fundadora." />

      <div className="mx-auto max-w-5xl px-6 py-8">
        {/* Cabecera */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/10 pb-6 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Smartphone className="w-6 h-6 text-[#F2C894]" />
              <h1 className="text-2xl font-bold font-serif">Mobile Experience Manager</h1>
            </div>
            <p className="text-sm text-gray-400 mt-1">
              Administración centralizada de Adventure Passport 3.0, fidelización, banners y contenidos dinámicos.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/passport"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-xl bg-[#F2C894] px-4 py-2 text-xs font-bold text-[#0a1116] shadow hover:bg-white transition"
            >
              <Eye className="w-4 h-4" />
              <span>Previsualizar App Cliente</span>
            </Link>
          </div>
        </div>

        {/* Paneles de Control */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* 1. Control del Smart Home Móvil */}
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-4">
            <div className="flex items-center gap-2 text-base font-bold text-[#F2C894]">
              <Layers className="w-5 h-5" />
              <span>Smart Home & Banners</span>
            </div>
            <p className="text-xs text-gray-400">
              Modifica la narrativa visual del inicio sin tocar código.
            </p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold block mb-1">Comportamiento del Hero:</label>
                <select
                  value={homeHeroMode}
                  onChange={(e) => setHomeHeroMode(e.target.value as any)}
                  className="w-full rounded-xl bg-black/40 border border-white/10 p-2.5 text-white"
                >
                  <option value="adaptive">Adaptativo (Próxima reserva / Acción pendiente / Descubrimiento)</option>
                  <option value="editorial_only">Siempre Editorial & Nuevos Destinos</option>
                  <option value="promo">Campaña Ride or Fly Plus Activa</option>
                </select>
              </div>

              <div>
                <label className="font-semibold block mb-1">Titular Destacado en Home:</label>
                <input
                  type="text"
                  value={activeBanner}
                  onChange={(e) => setActiveBanner(e.target.value)}
                  className="w-full rounded-xl bg-black/40 border border-white/10 p-2.5 text-white"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1">Radio del Adventure Radar (km):</label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={10}
                    max={120}
                    value={radarRadiusKm}
                    onChange={(e) => setRadarRadiusKm(Number(e.target.value))}
                    className="flex-1 accent-[#F2C894]"
                  />
                  <span className="font-mono font-bold text-[#F2C894]">{radarRadiusKm} km</span>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Control de Fidelización & Adventure Rewards */}
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-4">
            <div className="flex items-center gap-2 text-base font-bold text-[#60BEDA]">
              <Sparkles className="w-5 h-5" />
              <span>Niveles de Fidelización (Ledger)</span>
            </div>
            <p className="text-xs text-gray-400">
              Configuración de umbrales y multiplicadores de acumulación.
            </p>

            <div className="space-y-2.5 text-xs">
              {LOYALTY_LEVELS.map((lvl) => (
                <div key={lvl.id} className="p-3 rounded-2xl bg-black/30 border border-white/5 flex justify-between items-center">
                  <div>
                    <span className="font-bold text-white">{lvl.name}</span>
                    <p className="text-[10px] text-gray-400">Umbral: {lvl.pointsThreshold} pts</p>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-[#60BEDA]">
                    Rank #{lvl.rankOrder}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Directorio de Aliados (Partner Perks) */}
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-4">
            <div className="flex items-center gap-2 text-base font-bold text-[#F2C894]">
              <Gift className="w-5 h-5" />
              <span>Aliados Comerciales ({INITIAL_PARTNER_PERKS.length})</span>
            </div>
            <p className="text-xs text-gray-400">
              Beneficios vigentes para miembros de la app.
            </p>

            <div className="space-y-2 text-xs">
              {INITIAL_PARTNER_PERKS.map((perk) => (
                <div key={perk.id} className="p-3 rounded-2xl bg-black/30 border border-white/5 flex justify-between items-center">
                  <div>
                    <p className="font-bold">{perk.title}</p>
                    <p className="text-[10px] text-gray-400">{perk.partnerName} · {perk.city}</p>
                  </div>
                  <span className="font-mono text-[10px] bg-white/10 px-2 py-0.5 rounded">
                    {perk.redemptionCode}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Orquestación de Workflows n8n & GHL */}
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-4">
            <div className="flex items-center gap-2 text-base font-bold text-emerald-400">
              <Bell className="w-5 h-5" />
              <span>Simulador de Workflows n8n & GHL</span>
            </div>
            <p className="text-xs text-gray-400">
              Prueba la emisión de eventos hacia los workflows N8N-186..215 y GHL-136..155 sin duplicación.
            </p>

            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <button
                type="button"
                onClick={() => handleSimulatePush("186-home-personalization")}
                className="p-2.5 rounded-xl border border-white/10 bg-black/30 hover:bg-white/10 transition text-left"
              >
                🚀 N8N-186 Personalizar Home
              </button>
              <button
                type="button"
                onClick={() => handleSimulatePush("191-new-moto")}
                className="p-2.5 rounded-xl border border-white/10 bg-black/30 hover:bg-white/10 transition text-left"
              >
                🏍️ N8N-191 Registro Garage
              </button>
              <button
                type="button"
                onClick={() => handleSimulatePush("195-points-earned")}
                className="p-2.5 rounded-xl border border-white/10 bg-black/30 hover:bg-white/10 transition text-left"
              >
                ✨ N8N-195 Puntos Ledger
              </button>
              <button
                type="button"
                onClick={() => handleSimulatePush("ghl-136-welcome")}
                className="p-2.5 rounded-xl border border-white/10 bg-black/30 hover:bg-white/10 transition text-left"
              >
                📱 GHL-136 App Journey
              </button>
            </div>

            {pushTestStatus && (
              <div className="p-3 rounded-2xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs mt-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{pushTestStatus}</span>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
