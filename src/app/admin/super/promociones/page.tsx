"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Tag,
  DollarSign,
  Calendar,
  Layers,
  Sparkles,
  CheckCircle2,
  PlusCircle,
  Eye,
  Sliders,
  Shield,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { formatCop } from "@/lib/domain/types";

export default function PromotionsAndBannersCMSPage() {
  const [activePlacement, setActivePlacement] = useState("all");

  const [banners, setBanners] = useState([
    {
      id: "ban-01",
      title: "Campaña Oficial Royal Enfield Himalayan 450",
      placement: "gateway_ride_hero",
      brand: "Royal Enfield Colombia",
      headline: "Explora la Cordillera Andina",
      subheadline: "Agenda tu Test Ride en concesionarios autorizados",
      cta: "Ver Motos Demo",
      active: true,
      validDates: "1 Ene 2027 – 31 Mar 2027",
    },
    {
      id: "ban-02",
      title: "Descuento de Temporada: Vuelos en San Félix",
      placement: "gateway_fly_hero",
      brand: "Xky Fly Deportes Aéreos",
      headline: "El Cielo de Medellín a tu Alcance",
      subheadline: "Fotos HD y video con pértiga panorámica de cortesía",
      cta: "Reservar Vuelo",
      active: true,
      validDates: "15 Ene 2027 – 28 Feb 2027",
    },
  ]);

  const [promotions, setPromotions] = useState([
    {
      id: "promo-01",
      name: "Beneficio Comunidad Motoaventurer@s (10% OFF)",
      type: "Descuento Porcentual",
      discountValue: "10%",
      targetExperience: "Cursos Cero a Cien & Level Up",
      budgetSpentCop: 1800000,
      budgetLimitCop: 5000000,
      active: true,
    },
    {
      id: "promo-02",
      name: "Bono Regalo Skyfly $220.000 COP",
      type: "Voucher Fijo",
      discountValue: "$220.000 COP",
      targetExperience: "Vuelo Tándem San Félix",
      budgetSpentCop: 4400000,
      budgetLimitCop: 10000000,
      active: true,
    },
  ]);

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Promotions & Banners CMS (Super Admin) · Programación de Banners de Sponsors y Motor de Descuentos." />

      <div className="mx-auto max-w-6xl px-6 py-8 space-y-8">
        <div className="flex justify-between items-center border-b border-white/10 pb-4">
          <div>
            <h1 className="text-2xl font-bold font-serif text-white">CMS Dinámico RIDE & FLY</h1>
            <p className="text-xs text-gray-400 mt-1">
              Administración de banners patrocinados, cupones y reglas de precios sin tocar código.
            </p>
          </div>
          <Link
            href="/admin/super"
            className="px-4 py-2 rounded-xl border border-white/20 bg-white/5 font-bold text-xs"
          >
            ← Volver a Super Admin
          </Link>
        </div>

        {/* 1. BANNERS PATROCINADOS EN GATEWAY RIDE & FLY */}
        <div className="space-y-4 text-xs">
          <div className="flex justify-between items-center">
            <h2 className="text-base font-bold font-serif text-[#F2C894]">
              Banners Activos en Páginas Principales ({banners.length})
            </h2>
            <button
              type="button"
              onClick={() => alert("Asistente para programar banner iniciado.")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F2C894] text-[#0a1116] font-bold"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Programar Nuevo Banner</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {banners.map((ban) => (
              <div key={ban.id} className="p-5 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-3">
                <div className="flex justify-between items-start">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-bold text-[10px]">
                    Ubicación: {ban.placement}
                  </span>
                  <span className="text-emerald-400 font-bold text-[10px]">PROGRAMADO</span>
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">{ban.headline}</h3>
                  <p className="text-gray-400 text-[11px]">{ban.subheadline}</p>
                </div>
                <div className="border-t border-white/10 pt-2 flex justify-between items-center text-[10px] text-gray-400">
                  <span>Marca: {ban.brand}</span>
                  <span>Vigencia: {ban.validDates}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. MOTOR DE PROMOCIONES & CUPONES */}
        <div className="space-y-4 text-xs">
          <div className="flex justify-between items-center">
            <h2 className="text-base font-bold font-serif text-[#60BEDA]">
              Reglas de Promociones & Cupones Activos
            </h2>
            <button
              type="button"
              onClick={() => alert("Asistente de nueva promoción iniciado.")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#60BEDA] text-[#0a1116] font-bold"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Crear Regla Promocional</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {promotions.map((promo) => (
              <div key={promo.id} className="p-5 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-3">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-sm text-white">{promo.name}</h3>
                  <span className="font-mono text-xs font-bold text-[#F2C894]">{promo.discountValue}</span>
                </div>
                <p className="text-gray-400 text-[11px]">Aplica en: {promo.targetExperience}</p>
                
                {/* Presupuesto Utilizado */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                    <span>Presupuesto gastado: {formatCop(promo.budgetSpentCop)}</span>
                    <span>Límite: {formatCop(promo.budgetLimitCop)}</span>
                  </div>
                  <div className="w-full bg-black/40 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-emerald-400 h-1.5 rounded-full"
                      style={{ width: `${(promo.budgetSpentCop / promo.budgetLimitCop) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
