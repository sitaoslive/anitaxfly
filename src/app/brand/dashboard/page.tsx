"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Store,
  Target,
  Award,
  DollarSign,
  TrendingUp,
  CheckCircle2,
  Sparkles,
  ShoppingBag,
  PlusCircle,
  BarChart3,
  Users,
  Compass,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import {
  DEMO_BRANDS,
  DEMO_COMMERCIAL_PRODUCTS,
  DEMO_SPONSORSHIP_OPPORTUNITIES,
  BrandProfile,
} from "@/lib/domain/commercial-ecosystem";
import { formatCop } from "@/lib/domain/types";

type BrandTab = "overview" | "comercio" | "campañas" | "patrocinios" | "leads";

export default function BrandDashboardPage() {
  const [selectedBrandId, setSelectedBrandId] = useState<string>("brand-re");
  const [tab, setTab] = useState<BrandTab>("overview");

  const brand = DEMO_BRANDS.find((b) => b.id === selectedBrandId) || DEMO_BRANDS[0];

  // Métricas financieras corporativas
  const brandMetrics = {
    totalRevenueCop: 38400000,
    leadsGenerated: 64,
    testRidesCompleted: 28,
    activeCampaignBudgetCop: 12000000,
    budgetSpentCop: 4850000,
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Brand OS · Portal Empresarial para Fabricantes, Tiendas Oficiales y Patrocinadores." />

      {/* HEADER CORPORATIVO */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0f1b22]/90 backdrop-blur-md px-6 py-4">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#60BEDA] font-bold text-[#0a1116] shadow">
              B-OS
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold font-serif">{brand.name}</h1>
                <span className="rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] font-bold">
                  {brand.verifiedStatus.toUpperCase()}
                </span>
              </div>
              <p className="text-xs text-gray-400">
                {brand.legalEntity} · Nivel {brand.annualBudgetTier.toUpperCase()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Selector de Marca Demo */}
            <select
              value={selectedBrandId}
              onChange={(e) => setSelectedBrandId(e.target.value)}
              className="text-xs font-semibold rounded-xl bg-black/40 border border-white/10 px-3 py-2 text-white"
            >
              {DEMO_BRANDS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>

            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-xs font-bold text-white hover:bg-white/10"
            >
              <Store className="w-4 h-4 text-[#F2C894]" />
              <span>Ver Tienda Pública</span>
            </Link>
          </div>
        </div>
      </header>

      {/* CUERPO PRINCIPAL */}
      <div className="mx-auto max-w-6xl px-6 py-8">
        
        {/* NAVEGACIÓN BRAND OS */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar text-xs font-bold border-b border-white/10 mb-8">
          {[
            { id: "overview", label: "Resumen Ejecutivo", icon: BarChart3 },
            { id: "comercio", label: "Tienda Oficial & Stock", icon: Store },
            { id: "campañas", label: "Campaign Studio", icon: Target },
            { id: "patrocinios", label: "Deal Room de Patrocinios", icon: Award },
            { id: "leads", label: "Prospectos & Test Rides", icon: Users },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as BrandTab)}
                className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 transition whitespace-nowrap ${
                  active
                    ? "bg-[#60BEDA] text-[#0a1116] shadow-lg font-extrabold"
                    : "bg-[#0f1b22] text-gray-300 border border-white/10 hover:border-white/20"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* 1. OVERVIEW */}
        {tab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
              <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5 space-y-1">
                <span className="text-gray-400">Ventas en Marketplace</span>
                <p className="text-xl font-bold font-mono text-[#F2C894]">
                  {formatCop(brandMetrics.totalRevenueCop)}
                </p>
                <span className="text-[10px] text-emerald-400 font-bold">+34% este trimestre</span>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5 space-y-1">
                <span className="text-gray-400">Prospectos Calificados</span>
                <p className="text-2xl font-bold font-mono text-white">{brandMetrics.leadsGenerated}</p>
                <span className="text-[10px] text-gray-400">Interés en cotización / compra</span>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5 space-y-1">
                <span className="text-gray-400">Test Rides Realizados</span>
                <p className="text-2xl font-bold font-mono text-[#60BEDA]">{brandMetrics.testRidesCompleted}</p>
                <span className="text-[10px] text-emerald-400 font-bold">18 ventas atribuidas</span>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5 space-y-1">
                <span className="text-gray-400">Presupuesto de Campañas</span>
                <p className="text-lg font-bold font-mono text-white">
                  {formatCop(brandMetrics.budgetSpentCop)}
                </p>
                <span className="text-[10px] text-gray-400">De {formatCop(brandMetrics.activeCampaignBudgetCop)} asignados</span>
              </div>
            </div>

            {/* Asistente AI Comercial de Marca */}
            <div className="rounded-3xl border border-[#60BEDA]/30 bg-gradient-to-br from-[#0f1b22] to-[#18211C] p-6 space-y-3 text-xs">
              <div className="flex items-center gap-2 text-[#60BEDA] font-bold text-sm">
                <Sparkles className="w-5 h-5" />
                <span>Brand AI Business Assistant</span>
              </div>
              <p className="text-gray-300 leading-relaxed max-w-2xl">
                &ldquo;Las búsquedas de la nueva Himalayan 450 en Medellín se incrementaron un 42% tras el último evento de Cero a Cien.
                Sugerimos activar 10 cupos adicionales de Test Ride para el próximo fin de semana en la sede Poblado.&rdquo;
              </p>
              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => alert("10 Cupos de Test Ride publicados en la red de concesionarios.")}
                  className="rounded-full bg-[#60BEDA] px-4 py-2 text-[#0a1116] font-bold text-xs"
                >
                  Habilitar Cupos Test Ride
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 2. COMERCIO & TIENDA */}
        {tab === "comercio" && (
          <div className="space-y-4 text-xs">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-base font-bold font-serif">Catálogo de Productos Oficiales</h3>
                <p className="text-gray-400">Productos comercializados con comisión retenida automáticamente.</p>
              </div>
              <button
                type="button"
                onClick={() => alert("Formulario de carga de nuevo producto.")}
                className="inline-flex items-center gap-2 rounded-full bg-[#F2C894] px-4 py-2 font-bold text-[#0a1116]"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Agregar Producto</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {DEMO_COMMERCIAL_PRODUCTS.map((prod) => (
                <div key={prod.id} className="p-4 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-3">
                  <img
                    src={prod.imageUrl}
                    alt={prod.title}
                    className="w-full h-36 rounded-2xl object-cover"
                  />
                  <div>
                    <span className="text-[10px] font-mono text-[#60BEDA]">{prod.sku}</span>
                    <h4 className="font-bold text-sm text-white mt-0.5">{prod.title}</h4>
                    <p className="text-gray-400 text-[11px] line-clamp-1">{prod.description}</p>
                  </div>
                  <div className="flex justify-between items-center border-t border-white/10 pt-2 font-mono">
                    <span className="font-bold text-sm text-[#F2C894]">{formatCop(prod.priceCop)}</span>
                    <span className="text-[10px] text-gray-400">Stock: {prod.inventoryStock} un.</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. PATROCINIOS */}
        {tab === "patrocinios" && (
          <div className="space-y-4 text-xs">
            <h3 className="text-base font-bold font-serif">Oportunidades de Patrocinio & Match AI</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DEMO_SPONSORSHIP_OPPORTUNITIES.map((opp) => (
                <div key={opp.id} className="p-5 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#DCCA8C]/20 text-[#DCCA8C] font-bold text-[10px]">
                        Match AI: {opp.compatibilityScore}% Compatible
                      </span>
                      <h4 className="font-bold text-sm text-white mt-1.5">{opp.title}</h4>
                      <p className="text-gray-400 text-[11px]">Solicita: {opp.seekerName} ({opp.locationCity})</p>
                    </div>
                    <span className="font-mono font-bold text-sm text-[#F2C894]">
                      {formatCop(opp.requestedBudgetCop)}
                    </span>
                  </div>

                  <div className="border-t border-white/10 pt-2 space-y-1">
                    <p className="font-bold text-[10px] text-gray-300">Entregables Ofrecidos:</p>
                    <ul className="list-disc pl-4 text-[10px] text-gray-400 space-y-0.5">
                      {opp.offeredDeliverables.map((d, idx) => (
                        <li key={idx}>{d}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => alert(`Iniciando negociación privada en Sponsorship Deal Room con ${opp.seekerName}.`)}
                    className="w-full py-2 rounded-xl bg-[#F2C894] text-[#0a1116] font-bold text-xs"
                  >
                    Entrar a Deal Room Privado
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
