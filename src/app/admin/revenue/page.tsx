"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  TrendingUp,
  DollarSign,
  BarChart2,
  Building2,
  Shield,
  Layers,
  Sparkles,
  PieChart,
  ArrowUpRight,
  CheckCircle2,
  Play,
  RotateCcw,
  Sliders,
  Settings,
  UserCheck,
  CreditCard,
  FileSpreadsheet,
  Check,
  HelpCircle,
  Tag,
  Gift,
  Award,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { formatCop } from "@/lib/domain/types";
import {
  simulateMultiComponentCommission,
  calculateRevenueForecast,
  PROVIDER_PLANS,
  BRAND_PLANS,
  SETUP_FEE_CATALOG,
  COMMERCIAL_RATE_CARD,
} from "@/lib/domain/revenue-os";
import { WhopConnectSplitHub } from "@/components/admin/WhopConnectSplitHub";

type RevenueStudioTab = "simulator" | "provider-editor" | "forecast" | "modules" | "setup-rates" | "partnership" | "whop-connect";

export default function RevenueStudioMasterPage() {
  const [activeTab, setActiveTab] = useState<RevenueStudioTab>("simulator");

  // =========================================================================
  // STATE 1: MULTI-COMPONENT LIVE COMMISSION SIMULATOR (IMAGE 5)
  // =========================================================================
  const [flightAmount, setFlightAmount] = useState<number>(250000);
  const [flightCommissionPct, setFlightCommissionPct] = useState<number>(10);

  const [photoAmount, setPhotoAmount] = useState<number>(60000);
  const [photoCommissionPct, setPhotoCommissionPct] = useState<number>(20);

  const [transpAmount, setTranspAmount] = useState<number>(50000);
  const [transpCommissionPct, setTranspCommissionPct] = useState<number>(10);

  const [procFeePct, setProcFeePct] = useState<number>(3.5);

  const multiComponentResult = useMemo(() => {
    return simulateMultiComponentCommission(
      [
        { name: "Flight", grossAmountCop: flightAmount, platformCommissionPercent: flightCommissionPct },
        { name: "Photography", grossAmountCop: photoAmount, platformCommissionPercent: photoCommissionPct },
        { name: "Transportation", grossAmountCop: transpAmount, platformCommissionPercent: transpCommissionPct },
      ],
      procFeePct
    );
  }, [flightAmount, flightCommissionPct, photoAmount, photoCommissionPct, transpAmount, transpCommissionPct, procFeePct]);

  // =========================================================================
  // STATE 2: PROVIDER PROFILE EDITOR (IMAGE 7 — ANDES FLIGHT)
  // =========================================================================
  const [editorPlan, setEditorPlan] = useState<"partner" | "pro" | "business">("pro");
  const [useCustomNegotiatedCommission, setUseCustomNegotiatedCommission] = useState<boolean>(true);
  const [customMktCommission, setCustomMktCommission] = useState<number>(10);
  const [customDirectCommission, setCustomDirectCommission] = useState<number>(4);
  const [editorSettlementSchedule, setEditorSettlementSchedule] = useState<string>("Weekly");
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  const sampleBookingAmount = 250000;
  const appliedMktCommPct = useCustomNegotiatedCommission
    ? customMktCommission
    : PROVIDER_PLANS[editorPlan].marketplaceCommissionPercent;
  const platformCommCop = Math.round((sampleBookingAmount * appliedMktCommPct) / 100);
  const providerAllocCop = sampleBookingAmount - platformCommCop;

  // =========================================================================
  // STATE 3: MONTHLY REVENUE FORECASTING MODEL (IMAGE 8)
  // =========================================================================
  const [forecastProMembers, setForecastProMembers] = useState<number>(100);
  const [forecastBizMembers, setForecastBizMembers] = useState<number>(25);
  const [forecastBrandMembers, setForecastBrandMembers] = useState<number>(30);
  const [forecastClubMembers, setForecastClubMembers] = useState<number>(1000);
  const [forecastBookingGmv, setForecastBookingGmv] = useState<number>(200000000);
  const [forecastBookingCommPct, setForecastBookingCommPct] = useState<number>(9);
  const [forecastProductGmv, setForecastProductGmv] = useState<number>(100000000);
  const [forecastProductCommPct, setForecastProductCommPct] = useState<number>(8);
  const [forecastAdsRevenue, setForecastAdsRevenue] = useState<number>(10000000);

  const forecastResult = useMemo(() => {
    return calculateRevenueForecast({
      providerProMembers: forecastProMembers,
      providerBusinessMembers: forecastBizMembers,
      brandGrowthMembers: forecastBrandMembers,
      customerClubMembers: forecastClubMembers,
      externalMonthlyBookingGmvCop: forecastBookingGmv,
      effectiveBookingCommissionPercent: forecastBookingCommPct,
      externalProductSalesGmvCop: forecastProductGmv,
      effectiveProductCommissionPercent: forecastProductCommPct,
      sponsorshipAndAdvertisingFeesCop: forecastAdsRevenue,
    });
  }, [
    forecastProMembers,
    forecastBizMembers,
    forecastBrandMembers,
    forecastClubMembers,
    forecastBookingGmv,
    forecastBookingCommPct,
    forecastProductGmv,
    forecastProductCommPct,
    forecastAdsRevenue,
  ]);

  return (
    <div className="min-h-screen bg-[#19201E] text-[#FCFBF7] pb-24 font-sans">
      <DemoDisclaimerStrip context="Revenue Studio · Super Admin 4.0 · Simulador de Comisiones Multicomponente, Edición de Prestador y Proyección de Ingresos." />

      <div className="mx-auto max-w-6xl px-6 py-8">
        {/* Cabecera Principal */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/10 pb-6 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-[#D1B77A] uppercase font-bold tracking-widest">
                RIDE OR FLY · SUPER ADMIN 4.0
              </span>
            </div>
            <h1 className="text-3xl font-bold font-serif text-white mt-1">
              Revenue Studio
            </h1>
            <p className="text-xs text-gray-400 mt-1 max-w-2xl">
              Consolidación comercial integral: comisiones multicomponente, planes de membresía para prestadores y marcas, tarifas de activación, acuerdos personalizados y simulación financiera en tiempo real.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin/super"
              className="rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-xs font-bold text-white hover:bg-white/10 transition"
            >
              ← Super Admin 4.0
            </Link>
          </div>
        </div>

        {/* Pestañas de Navegación de Revenue Studio */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar text-xs font-bold border-b border-white/10 my-8">
          {[
            { id: "partnership", label: "Alpha Vision × Ride or Fly", icon: Shield, highlight: true },
            { id: "whop-connect", label: "Whop Connect & Split (3 Vías)", icon: CreditCard, highlight: true },
            { id: "simulator", label: "Simulador Comisiones (Image 5)", icon: Sliders },
            { id: "provider-editor", label: "Perfil Prestador (Image 7)", icon: UserCheck },
            { id: "forecast", label: "Proyección Ingresos (Image 8)", icon: TrendingUp },
            { id: "modules", label: "12 Módulos Revenue (Image 7)", icon: Layers },
            { id: "setup-rates", label: "Setup Fees & Rate Card (Image 1 & 3)", icon: Tag },
          ].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id as RevenueStudioTab)}
                className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 transition whitespace-nowrap ${
                  active
                    ? "bg-[#D1B77A] text-[#19201E] shadow-lg font-extrabold"
                    : "bg-[#172B21] text-gray-300 border border-white/10 hover:border-white/20"
                }`}
              >
                <Icon className={`w-4 h-4 ${item.highlight && !active ? "text-[#D1B77A]" : ""}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* =========================================================================
            TAB 1: LIVE COMMISSION SIMULATOR (EXACT MATCH TO IMAGE 5)
            ========================================================================= */}
        {activeTab === "simulator" && (
          <div className="space-y-6 text-xs animate-fadeIn">
            <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-[#172B21] via-[#19201E] to-[#172B21] p-6 md:p-8 space-y-6 shadow-2xl">
              <div>
                <h3 className="text-xl font-bold font-serif text-white">Live Commission Simulator</h3>
                <p className="text-gray-400 text-[11px] mt-1">
                  Example multi-component booking · COP. Cada componente de una compra tiene su propia regla de comisión independiente.
                </p>
              </div>

              {/* Componente 1: Flight */}
              <div className="border-t border-white/10 pt-4 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-300">Flight:</span>
                  <input
                    type="number"
                    value={flightAmount}
                    onChange={(e) => setFlightAmount(Number(e.target.value))}
                    className="w-32 bg-black/50 border border-white/15 rounded-lg px-2.5 py-1 text-right font-mono font-bold text-white text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-gray-400 text-[11px]">
                    <span>Platform commission:</span>
                    <span className="font-mono font-bold text-white">{flightCommissionPct}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="30"
                    value={flightCommissionPct}
                    onChange={(e) => setFlightCommissionPct(Number(e.target.value))}
                    className="w-full accent-[#D1B77A] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-gray-300 font-mono">
                    <span>Provider allocation:</span>
                    <span className="font-bold text-white">
                      {formatCop(multiComponentResult.components[0].providerAllocationCop)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Componente 2: Photography */}
              <div className="border-t border-white/10 pt-4 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-300">Photography:</span>
                  <input
                    type="number"
                    value={photoAmount}
                    onChange={(e) => setPhotoAmount(Number(e.target.value))}
                    className="w-32 bg-black/50 border border-white/15 rounded-lg px-2.5 py-1 text-right font-mono font-bold text-white text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-gray-400 text-[11px]">
                    <span>Platform commission:</span>
                    <span className="font-mono font-bold text-white">{photoCommissionPct}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="40"
                    value={photoCommissionPct}
                    onChange={(e) => setPhotoCommissionPct(Number(e.target.value))}
                    className="w-full accent-[#D1B77A] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-gray-300 font-mono">
                    <span>Provider allocation:</span>
                    <span className="font-bold text-white">
                      {formatCop(multiComponentResult.components[1].providerAllocationCop)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Componente 3: Transportation */}
              <div className="border-t border-white/10 pt-4 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-300">Transportation:</span>
                  <input
                    type="number"
                    value={transpAmount}
                    onChange={(e) => setTranspAmount(Number(e.target.value))}
                    className="w-32 bg-black/50 border border-white/15 rounded-lg px-2.5 py-1 text-right font-mono font-bold text-white text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-gray-400 text-[11px]">
                    <span>Platform commission:</span>
                    <span className="font-mono font-bold text-white">{transpCommissionPct}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="30"
                    value={transpCommissionPct}
                    onChange={(e) => setTranspCommissionPct(Number(e.target.value))}
                    className="w-full accent-[#D1B77A] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-gray-300 font-mono">
                    <span>Provider allocation:</span>
                    <span className="font-bold text-white">
                      {formatCop(multiComponentResult.components[2].providerAllocationCop)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Pasarela de Pagos (Processing fee) */}
              <div className="border-t border-white/10 pt-4 space-y-1.5">
                <div className="flex justify-between text-gray-400 text-[11px]">
                  <span>Illustrative payment processing fee:</span>
                  <span className="font-mono font-bold text-white">{procFeePct}%</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="6"
                  step="0.1"
                  value={procFeePct}
                  onChange={(e) => setProcFeePct(Number(e.target.value))}
                  className="w-full accent-gray-400 cursor-pointer"
                />
              </div>

              {/* Totales y Resultados Exactos Image 5 */}
              <div className="border-t-2 border-white/20 pt-6 space-y-4">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-mono block">Total paid by customer</span>
                  <div className="text-4xl font-extrabold font-mono text-white mt-1">
                    {formatCop(multiComponentResult.totalPaidByCustomerCop)}
                  </div>
                </div>

                {/* Barra Visual de Split */}
                <div className="w-full h-3 rounded-full bg-black/60 overflow-hidden flex">
                  <div
                    className="bg-[#88C7A4] h-full"
                    style={{
                      width: `${(multiComponentResult.combinedProviderAllocationsCop /
                        Math.max(1, multiComponentResult.totalPaidByCustomerCop)) *
                        100}%`,
                    }}
                    title="Allocations a Prestadores"
                  />
                  <div
                    className="bg-[#D1B77A] h-full"
                    style={{
                      width: `${(multiComponentResult.grossPlatformCommissionCop /
                        Math.max(1, multiComponentResult.totalPaidByCustomerCop)) *
                        100}%`,
                    }}
                    title="Comisión Bruta Plataforma"
                  />
                </div>

                <div className="space-y-2 border-t border-white/10 pt-4">
                  <div className="flex justify-between text-gray-300">
                    <span>Combined provider allocations:</span>
                    <span className="font-mono font-bold text-white">
                      {formatCop(multiComponentResult.combinedProviderAllocationsCop)}
                    </span>
                  </div>

                  <div className="flex justify-between text-gray-300">
                    <span>Gross platform commission:</span>
                    <span className="font-mono font-bold text-[#D1B77A]">
                      {formatCop(multiComponentResult.grossPlatformCommissionCop)}
                    </span>
                  </div>

                  <div className="flex justify-between text-red-400">
                    <span>Processing fees absorbed by platform:</span>
                    <span className="font-mono font-bold">
                      -{formatCop(multiComponentResult.processingFeesAbsorbedByPlatformCop)}
                    </span>
                  </div>

                  <div className="border-t border-white/10 pt-3">
                    <span className="text-[11px] text-gray-400 block">
                      Platform contribution after modeled processing costs:
                    </span>
                    <div className="text-3xl font-extrabold font-mono text-emerald-400 mt-1">
                      {formatCop(multiComponentResult.platformContributionAfterProcessingCop)}
                    </div>
                  </div>

                  {/* Partnership Distribution Box (Image 1) */}
                  <div className="p-3.5 rounded-2xl bg-black/60 border border-white/10 space-y-1.5 mt-2">
                    <span className="text-[10px] font-mono text-[#D1B77A] uppercase font-bold tracking-wider block">
                      Automated Revenue Distribution (Alpha Vision × Ride or Fly)
                    </span>
                    <div className="flex justify-between text-gray-300">
                      <span>Ride or Fly (Operational Partner 70%):</span>
                      <span className="font-mono font-bold text-white">
                        {formatCop(multiComponentResult.rideOrFlyPlatformShareCop)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#88C7A4]">
                      <span>Alpha Vision (Technology License 30%):</span>
                      <span className="font-mono font-bold">
                        {formatCop(multiComponentResult.alphaVisionTechShareCop)}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-[10px] text-gray-500 italic border-t border-white/10 pt-3">
                  Illustrative calculation, not Whop&apos;s verified pricing. Excludes taxes, fixed transaction charges, foreign exchange, refunds and other expenses.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 2: PROVIDER PROFILE EDITOR (EXACT MATCH TO IMAGE 7 — ANDES FLIGHT)
            ========================================================================= */}
        {activeTab === "provider-editor" && (
          <div className="space-y-6 text-xs animate-fadeIn max-w-2xl mx-auto">
            <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-[#172B21] via-[#19201E] to-[#172B21] p-6 md:p-8 space-y-6 shadow-2xl">
              {/* Header Prestador */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300">
                    <UserCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-serif text-white">Andes Flight</h3>
                    <p className="text-gray-400 text-[11px]">Independent pilot · San Félix · Demo</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-[10px] uppercase">
                  Active
                </span>
              </div>

              {saveSuccessMsg && (
                <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold">
                  {saveSuccessMsg}
                </div>
              )}

              {/* Selector de Plan de Membresía */}
              <div className="space-y-1.5">
                <label className="text-gray-300 font-bold block">Membership plan</label>
                <select
                  value={editorPlan}
                  onChange={(e) => setEditorPlan(e.target.value as any)}
                  className="w-full rounded-xl bg-black/50 border border-white/15 px-3.5 py-2.5 text-white font-semibold text-xs focus:outline-none"
                >
                  <option value="partner">Adventure Partner — $0/month (18% / 8%)</option>
                  <option value="pro">Adventure Pro — $79.900/month (10% / 4%)</option>
                  <option value="business">Adventure Business — $249.900/month (6% / 2%)</option>
                </select>
              </div>

              {/* Checkbox de Comisión Negociada Personalizada */}
              <div className="space-y-3 border-t border-white/10 pt-4">
                <label className="flex items-center gap-2 cursor-pointer text-gray-200 font-bold">
                  <input
                    type="checkbox"
                    checked={useCustomNegotiatedCommission}
                    onChange={(e) => setUseCustomNegotiatedCommission(e.target.checked)}
                    className="accent-[#D1B77A] w-4 h-4 cursor-pointer"
                  />
                  <span>Apply a custom negotiated marketplace commission</span>
                </label>

                {useCustomNegotiatedCommission && (
                  <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-black/40 border border-white/10">
                    <div className="space-y-1">
                      <span className="text-gray-400 text-[10px] font-mono block">Marketplace commission</span>
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          value={customMktCommission}
                          onChange={(e) => setCustomMktCommission(Number(e.target.value))}
                          className="w-full bg-black/60 border border-white/15 rounded-lg px-3 py-1.5 text-lg font-mono font-bold text-white"
                        />
                        <span className="text-gray-400 font-bold">%</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-gray-400 text-[10px] font-mono block">Direct sales commission</span>
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          value={customDirectCommission}
                          onChange={(e) => setCustomDirectCommission(Number(e.target.value))}
                          className="w-full bg-black/60 border border-white/15 rounded-lg px-3 py-1.5 text-lg font-mono font-bold text-emerald-400"
                        />
                        <span className="text-gray-400 font-bold">%</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Calendario de Liquidación */}
              <div className="space-y-1.5 border-t border-white/10 pt-4">
                <label className="text-gray-300 font-bold block">Proposed settlement schedule</label>
                <select
                  value={editorSettlementSchedule}
                  onChange={(e) => setEditorSettlementSchedule(e.target.value)}
                  className="w-full rounded-xl bg-black/50 border border-white/15 px-3.5 py-2.5 text-white font-semibold text-xs focus:outline-none"
                >
                  <option value="Weekly">Weekly (Viernes hábiles vía Wompi Payouts)</option>
                  <option value="Biweekly">Biweekly (Cada 15 días)</option>
                  <option value="Monthly">Monthly (Fin de mes)</option>
                  <option value="Immediate">Immediate (Post-servicio completado)</option>
                </select>
              </div>

              {/* Vista Previa en Vivo (Image 7) */}
              <div className="rounded-2xl border border-white/10 bg-black/50 p-4 space-y-2 border-t border-white/10 pt-4">
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">
                  Example booking of $250.000 COP
                </span>
                <div className="flex justify-between text-gray-300">
                  <span>Provider allocation before other fees:</span>
                  <span className="font-mono font-bold text-white">{formatCop(providerAllocCop)}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Platform commission ({appliedMktCommPct}%):</span>
                  <span className="font-mono font-bold text-[#D1B77A]">{formatCop(platformCommCop)}</span>
                </div>
                <p className="text-[9px] text-gray-500 italic pt-1">
                  Interactive configuration preview only. Changes do not affect a real provider or payment account.
                </p>
              </div>

              {/* Botón Guardar / Programar Acuerdo */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSaveSuccessMsg(
                      `Acuerdo comercial programado para Andes Flight. Plan: ${editorPlan.toUpperCase()} con ${appliedMktCommPct}% Marketplace / ${customDirectCommission}% Directo.`
                    );
                    setTimeout(() => setSaveSuccessMsg(null), 4000);
                  }}
                  className="w-full py-3 rounded-full bg-[#D1B77A] text-[#19201E] font-extrabold text-xs uppercase tracking-wider hover:bg-white transition shadow-lg"
                >
                  Guardar y Programar Acuerdo Comercial
                </button>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 3: REVENUE FORECASTING MODEL (EXACT MATCH TO IMAGE 8)
            ========================================================================= */}
        {activeTab === "forecast" && (
          <div className="space-y-6 text-xs animate-fadeIn max-w-2xl mx-auto">
            <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-[#172B21] via-[#19201E] to-[#172B21] p-6 md:p-8 space-y-6 shadow-2xl">
              <div>
                <h3 className="text-xl font-bold font-serif text-white">Ride or Fly — Monthly Revenue Model</h3>
                <p className="text-gray-400 text-[11px] mt-1">
                  Adjustable hypothetical scenario in Colombian pesos.
                </p>
              </div>

              {/* Sliders de Entrada */}
              <div className="space-y-4 border-t border-white/10 pt-4">
                {/* 1. Provider Pro Members */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-gray-300">Provider Pro members:</span>
                    <span className="font-mono font-bold text-white">{forecastProMembers}</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="500"
                    step="5"
                    value={forecastProMembers}
                    onChange={(e) => setForecastProMembers(Number(e.target.value))}
                    className="w-full accent-[#D1B77A] cursor-pointer"
                  />
                </div>

                {/* 2. Business Members */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-gray-300">Business members:</span>
                    <span className="font-mono font-bold text-white">{forecastBizMembers}</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="100"
                    step="5"
                    value={forecastBizMembers}
                    onChange={(e) => setForecastBizMembers(Number(e.target.value))}
                    className="w-full accent-[#D1B77A] cursor-pointer"
                  />
                </div>

                {/* 3. Brand Growth Members */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-gray-300">Brand Growth members:</span>
                    <span className="font-mono font-bold text-white">{forecastBrandMembers}</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="150"
                    step="5"
                    value={forecastBrandMembers}
                    onChange={(e) => setForecastBrandMembers(Number(e.target.value))}
                    className="w-full accent-[#D1B77A] cursor-pointer"
                  />
                </div>

                {/* 4. Customer Club Members */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-gray-300">Customer Club members:</span>
                    <span className="font-mono font-bold text-white">{forecastClubMembers}</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="5000"
                    step="50"
                    value={forecastClubMembers}
                    onChange={(e) => setForecastClubMembers(Number(e.target.value))}
                    className="w-full accent-[#D1B77A] cursor-pointer"
                  />
                </div>

                {/* 5. External Monthly Booking GMV */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-gray-300">External monthly booking GMV:</span>
                    <span className="font-mono font-bold text-white">{formatCop(forecastBookingGmv)}</span>
                  </div>
                  <input
                    type="range"
                    min="20000000"
                    max="1000000000"
                    step="10000000"
                    value={forecastBookingGmv}
                    onChange={(e) => setForecastBookingGmv(Number(e.target.value))}
                    className="w-full accent-[#88C7A4] cursor-pointer"
                  />
                </div>

                {/* 6. Effective Booking Commission % */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-gray-300">Effective booking commission:</span>
                    <span className="font-mono font-bold text-white">{forecastBookingCommPct}%</span>
                  </div>
                  <input
                    type="range"
                    min="4"
                    max="18"
                    step="0.5"
                    value={forecastBookingCommPct}
                    onChange={(e) => setForecastBookingCommPct(Number(e.target.value))}
                    className="w-full accent-[#88C7A4] cursor-pointer"
                  />
                </div>

                {/* 7. External Product Sales GMV */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-gray-300">External product sales GMV:</span>
                    <span className="font-mono font-bold text-white">{formatCop(forecastProductGmv)}</span>
                  </div>
                  <input
                    type="range"
                    min="10000000"
                    max="500000000"
                    step="10000000"
                    value={forecastProductGmv}
                    onChange={(e) => setForecastProductGmv(Number(e.target.value))}
                    className="w-full accent-[#88C7A4] cursor-pointer"
                  />
                </div>

                {/* 8. Platform Sponsorship and Advertising Fees */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-gray-300">Platform sponsorship and advertising fees:</span>
                    <span className="font-mono font-bold text-white">{formatCop(forecastAdsRevenue)}</span>
                  </div>
                  <input
                    type="range"
                    min="1000000"
                    max="50000000"
                    step="1000000"
                    value={forecastAdsRevenue}
                    onChange={(e) => setForecastAdsRevenue(Number(e.target.value))}
                    className="w-full accent-[#D1B77A] cursor-pointer"
                  />
                </div>
              </div>

              {/* Desglose de Líneas de Ingreso (Image 8) */}
              <div className="border-t border-white/10 pt-4 space-y-2">
                <div className="flex justify-between text-gray-300">
                  <span>Provider Pro subscriptions:</span>
                  <span className="font-mono font-bold">{formatCop(forecastResult.providerProSubscriptionsCop)}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Business subscriptions:</span>
                  <span className="font-mono font-bold">{formatCop(forecastResult.businessSubscriptionsCop)}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Brand Growth subscriptions:</span>
                  <span className="font-mono font-bold">{formatCop(forecastResult.brandGrowthSubscriptionsCop)}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Customer Club memberships:</span>
                  <span className="font-mono font-bold">{formatCop(forecastResult.customerClubMembershipsCop)}</span>
                </div>
                <div className="flex justify-between text-[#88C7A4]">
                  <span>Booking commissions ({forecastBookingCommPct}%):</span>
                  <span className="font-mono font-bold">{formatCop(forecastResult.bookingCommissionsCop)}</span>
                </div>
                <div className="flex justify-between text-[#88C7A4]">
                  <span>Product commissions at {forecastProductCommPct}%:</span>
                  <span className="font-mono font-bold">{formatCop(forecastResult.productCommissionsCop)}</span>
                </div>
                <div className="flex justify-between text-[#D1B77A]">
                  <span>Sponsorship and advertising fees:</span>
                  <span className="font-mono font-bold">{formatCop(forecastResult.sponsorshipAndAdvertisingFeesCop)}</span>
                </div>

                {/* Subtotal MRR */}
                <div className="border-t border-white/10 pt-3">
                  <span className="text-[10px] text-gray-400 block">Monthly recurring subscription revenue:</span>
                  <div className="text-2xl font-bold font-mono text-white mt-0.5">
                    {formatCop(forecastResult.totalMonthlyRecurringSubscriptionRevenueCop)}
                  </div>
                </div>

                {/* Total Mensual */}
                <div className="border-t border-white/10 pt-3">
                  <span className="text-[11px] text-gray-300 block">Total hypothetical monthly platform revenue:</span>
                  <div className="text-3xl font-extrabold font-mono text-emerald-400 mt-1">
                    {formatCop(forecastResult.totalMonthlyPlatformRevenueCop)}
                  </div>
                </div>

                {/* Total Anualizado */}
                <div className="border-t border-white/10 pt-3">
                  <span className="text-[10px] text-gray-400 block">Annualized gross platform revenue:</span>
                  <div className="text-2xl font-bold font-mono text-white mt-0.5">
                    {formatCop(forecastResult.annualizedGrossPlatformRevenueCop)}
                  </div>
                </div>

                {/* Partnership Distribution Box (Image 1) */}
                <div className="p-4 rounded-2xl bg-black/60 border border-[#D1B77A]/40 space-y-2 mt-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-[11px] font-mono text-[#D1B77A] uppercase font-bold tracking-wider">
                      Alpha Vision × Ride or Fly · Partnership Distribution
                    </span>
                    <span className="text-[10px] text-gray-400">Automated Split</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="p-3 rounded-xl bg-[#172B21]/60 border border-white/10 space-y-1">
                      <span className="text-[10px] text-gray-300 font-bold block">Ride or Fly (Operaciones 70%)</span>
                      <span className="text-lg font-bold font-mono text-white block">
                        {formatCop(forecastResult.rideOrFlyMonthlyShareCop)} / mes
                      </span>
                      <span className="text-[10px] text-gray-400 font-mono">
                        {formatCop(forecastResult.rideOrFlyAnnualizedShareCop)} / año
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-[#2D1B4E]/60 border border-purple-500/30 space-y-1">
                      <span className="text-[10px] text-purple-300 font-bold block">Alpha Vision (Tecnología & IP)</span>
                      <span className="text-lg font-bold font-mono text-[#D1B77A] block">
                        {formatCop(forecastResult.alphaVisionMonthlyShareCop)} / mes
                      </span>
                      <span className="text-[10px] text-gray-400 font-mono">
                        {formatCop(forecastResult.alphaVisionAnnualizedShareCop)} / año
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 4: 12 REVENUE STUDIO MODULES (IMAGE 7 TABLE)
            ========================================================================= */}
        {activeTab === "modules" && (
          <div className="space-y-6 text-xs animate-fadeIn">
            <div className="rounded-3xl border border-white/10 bg-[#172B21]/60 p-6 md:p-8 space-y-4 shadow-xl">
              <h3 className="text-xl font-bold font-serif text-white">
                Revenue Studio — Consolidated Control Center
              </h3>
              <p className="text-gray-300 text-xs leading-relaxed max-w-2xl">
                En lugar de dispersar planes, comisiones, acuerdos y promociones en múltiples lugares, Revenue Studio centraliza los 12 módulos de control financiero:
              </p>

              <div className="overflow-x-auto pt-2">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/15 text-[10px] font-mono text-[#D1B77A] uppercase">
                      <th className="py-3 px-4">Módulo</th>
                      <th className="py-3 px-4">Qué controla la Fundadora</th>
                      <th className="py-3 px-4 text-right">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {[
                      { mod: "Plan Builder", desc: "Create memberships, change fees and configure benefits", status: "Activo" },
                      { mod: "Commission Builder", desc: "Set percentages by provider, category, channel and agreement", status: "Activo" },
                      { mod: "Setup Fee Manager", desc: "One-time registration, migration and onboarding services", status: "Activo" },
                      { mod: "Add-on Marketplace", desc: "Sell additional software functionality", status: "Activo" },
                      { mod: "Commercial Agreement Builder", desc: "Negotiate custom provider and brand conditions", status: "Activo" },
                      { mod: "Payment Routing", desc: "Configure approved payment providers (Whop / Wompi / Mercado Pago)", status: "Activo" },
                      { mod: "Settlement Manager", desc: "Determine eligible payout schedules (Weekly / Biweekly / Monthly)", status: "Activo" },
                      { mod: "Discount Funding", desc: "Decide who finances each promotion (Platform vs Sponsor vs Provider)", status: "Activo" },
                      { mod: "Sponsorship Pricing", desc: "Configure banners, campaigns and partnerships", status: "Activo" },
                      { mod: "Profitability Simulator", desc: "Test financial impact before publishing", status: "Activo" },
                      { mod: "Subscription Recovery", desc: "Manage failed renewals and expired plans", status: "Activo" },
                      { mod: "Financial Audit", desc: "Review transactions, discrepancies and adjustments", status: "Activo" },
                    ].map((row, idx) => (
                      <tr key={idx} className="hover:bg-white/5 transition">
                        <td className="py-3 px-4 font-bold text-white">{row.mod}</td>
                        <td className="py-3 px-4 text-gray-300">{row.desc}</td>
                        <td className="py-3 px-4 text-right">
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold">
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 5: SETUP FEES & COMMERCIAL RATE CARD (IMAGE 1 & 3)
            ========================================================================= */}
        {activeTab === "setup-rates" && (
          <div className="space-y-8 text-xs animate-fadeIn">
            {/* Tabla 1: Setup Fees */}
            <div className="rounded-3xl border border-white/10 bg-[#172B21]/60 p-6 md:p-8 space-y-4 shadow-xl">
              <div>
                <span className="text-[10px] font-mono text-[#D1B77A] uppercase font-bold tracking-wider">
                  Catálogo de Tarifas Únicas
                </span>
                <h3 className="text-xl font-bold font-serif text-white mt-1">
                  Should we charge a one-time setup fee?
                </h3>
                <p className="text-gray-300 text-xs">
                  Opcional, no obligatorio para todos los prestadores independientes para no desincentivar la captación inicial.
                </p>
              </div>

              <div className="overflow-x-auto pt-2">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/15 text-[10px] font-mono text-[#D1B77A] uppercase">
                      <th className="py-3 px-4">Service</th>
                      <th className="py-3 px-4">Deliverables</th>
                      <th className="py-3 px-4 text-right">Proposed one-time fee</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {SETUP_FEE_CATALOG.map((item) => (
                      <tr key={item.id} className="hover:bg-white/5 transition">
                        <td className="py-3 px-4 font-bold text-white">{item.service}</td>
                        <td className="py-3 px-4 text-gray-300 text-[11px]">{item.deliverables}</td>
                        <td className="py-3 px-4 text-right font-mono font-bold text-[#D1B77A]">
                          {item.proposedFeeCop === 0 ? "Free" : formatCop(item.proposedFeeCop)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Tabla 2: Commercial Rate Card */}
            <div className="rounded-3xl border border-white/10 bg-[#172B21]/60 p-6 md:p-8 space-y-4 shadow-xl">
              <div>
                <span className="text-[10px] font-mono text-[#D1B77A] uppercase font-bold tracking-wider">
                  Tarifario Comercial de Oportunidades & Concesionarios
                </span>
                <h3 className="text-xl font-bold font-serif text-white mt-1">
                  Other Revenue Opportunities & Automotive Commercial Model
                </h3>
                <p className="text-gray-300 text-xs leading-relaxed max-w-2xl">
                  Para ventas de motocicletas (high-ticket), no aplicamos comisiones de indumentaria. Ofrecemos a los concesionarios pago por prospecto calificado ($15k–$50k), prueba de manejo completada ($30k–$100k) o acuerdos de patrocinio.
                </p>
              </div>

              <div className="overflow-x-auto pt-2">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/15 text-[10px] font-mono text-[#D1B77A] uppercase">
                      <th className="py-3 px-4">Commercial Service</th>
                      <th className="py-3 px-4">Proposed Monetization</th>
                      <th className="py-3 px-4 text-right">Modelo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {COMMERCIAL_RATE_CARD.map((item) => (
                      <tr key={item.id} className="hover:bg-white/5 transition">
                        <td className="py-3 px-4 font-bold text-white">{item.service}</td>
                        <td className="py-3 px-4 font-mono font-bold text-[#88C7A4]">{item.proposedMonetization}</td>
                        <td className="py-3 px-4 text-right text-[10px] font-mono uppercase text-gray-400">
                          {item.billingModel}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 6: ALPHA VISION × RIDE OR FLY PARTNERSHIP (IMAGE 1 EXCLUSIVE)
            ========================================================================= */}
        {activeTab === "partnership" && (
          <div className="space-y-8 text-xs animate-fadeIn max-w-4xl mx-auto">
            <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-[#172B21] via-[#19201E] to-[#172B21] p-6 md:p-10 space-y-8 shadow-2xl">
              <div>
                <span className="text-[10px] font-mono text-[#D1B77A] uppercase font-bold tracking-widest block">
                  Technology Licensing & Revenue Share Partnership
                </span>
                <h3 className="text-2xl font-bold font-serif text-white mt-1">
                  1. How the partnership should work
                </h3>
                <p className="text-gray-300 text-xs mt-1 leading-relaxed max-w-2xl">
                  La fundadora no desembolsa costos iniciales de desarrollo tecnológico. Alpha Vision y Ride or Fly crecen conjuntamente como socios de tecnología y operaciones en la economía de aventura.
                </p>
              </div>

              {/* Diagrama Dual Oficial (Image 1) */}
              <div className="space-y-6 pt-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Tarjeta Verde: RIDE OR FLY */}
                  <div className="rounded-3xl border border-emerald-500/30 bg-[#172B21] p-6 space-y-4 shadow-xl">
                    <div>
                      <h4 className="text-lg font-bold font-serif text-white tracking-wide">
                        RIDE OR FLY
                      </h4>
                      <span className="text-[11px] font-mono text-[#88C7A4] font-semibold block">
                        Commercial & operational partner
                      </span>
                    </div>

                    <ul className="space-y-2 text-gray-200 text-xs pt-2 border-t border-white/10 font-medium">
                      <li className="flex items-center gap-2">
                        <span className="text-[#88C7A4]">✓</span> Brand & reputation
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#88C7A4]">✓</span> Industry relationships
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#88C7A4]">✓</span> Pilots and instructors
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#88C7A4]">✓</span> Customer acquisition
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#88C7A4]">✓</span> Physical operations (voladeros & pistas)
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#88C7A4]">✓</span> Sponsors and partners
                      </li>
                    </ul>
                  </div>

                  {/* Tarjeta Púrpura: ALPHA VISION */}
                  <div className="rounded-3xl border border-purple-500/40 bg-gradient-to-br from-[#2D1B4E] to-[#1F1435] p-6 space-y-4 shadow-xl">
                    <div>
                      <h4 className="text-lg font-bold font-serif text-white tracking-wide">
                        ALPHA VISION
                      </h4>
                      <span className="text-[11px] font-mono text-[#D1B77A] font-semibold block">
                        Technology & growth partner
                      </span>
                    </div>

                    <ul className="space-y-2 text-purple-100 text-xs pt-2 border-t border-purple-400/20 font-medium">
                      <li className="flex items-center gap-2">
                        <span className="text-[#D1B77A]">✓</span> Software development & Next.js core
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#D1B77A]">✓</span> Intellectual property (IP titular)
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#D1B77A]">✓</span> AI and automation (n8n + GHL)
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#D1B77A]">✓</span> Booking infrastructure & calendar
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#D1B77A]">✓</span> Revenue infrastructure & split rails
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#D1B77A]">✓</span> Continuous maintenance & security
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Bloque Central: The Adventure Economy */}
                <div className="p-4 rounded-2xl bg-black/60 border border-white/10 text-center space-y-1">
                  <span className="text-[11px] font-mono text-[#D1B77A] uppercase font-bold tracking-widest">
                    THE ADVENTURE ECONOMY
                  </span>
                  <p className="text-xs text-gray-300">
                    Bookings · Products · Memberships · Brands · Advertising · Sponsorships · Software
                  </p>
                </div>

                {/* Bloque Inferior: Automated Revenue Distribution */}
                <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-purple-950/40 to-emerald-950/40 border border-[#D1B77A]/40 text-center space-y-1 shadow-lg">
                  <span className="text-sm font-bold text-white block">
                    Automated Revenue Distribution
                  </span>
                  <p className="text-xs text-gray-300">
                    Every eligible transaction is recorded, allocated and reconciled according to the partnership agreement.
                  </p>
                </div>
              </div>

              {/* Los 3 Escenarios de Protección Blindada */}
              <div className="space-y-4 border-t border-white/10 pt-6">
                <span className="text-sm font-bold text-white block">
                  Protección Integral Contra los 3 Escenarios Críticos:
                </span>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                    <span className="font-bold text-white text-xs block">
                      1. Protección contra Impago
                    </span>
                    <p className="text-[11px] text-gray-400 leading-relaxed">
                      La participación de Alpha Vision se descuenta automáticamente a nivel de pasarela (Whop/Wompi) en el momento del pago. Nunca dependemos de facturación manual diferida.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                    <span className="font-bold text-white text-xs block">
                      2. Protección contra Fuga
                    </span>
                    <p className="text-[11px] text-gray-400 leading-relaxed">
                      El pase digital con QR es indispensable para activación de pólizas de seguro en despegues y pistas. Además, existe un canon base tecnológico de piso ($1.5M COP/mes).
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                    <span className="font-bold text-white text-xs block">
                      3. Protección contra Sobrecostos
                    </span>
                    <p className="text-[11px] text-gray-400 leading-relaxed">
                      Alpha Vision percibe el 50% de las suscripciones SaaS y el 30% del take-rate de reservas. Al escalar, los costos extremos de IA/GPU se cubren como gasto deducible antes del split.
                    </p>
                  </div>
                </div>
              </div>

              {/* Botón Descargar Acuerdo Marco */}
              <div className="pt-2 text-center">
                <Link
                  href="/docs/PARTNERSHIP_AGREEMENT_FRAMEWORK.md"
                  target="_blank"
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#D1B77A] text-[#19201E] font-bold text-xs uppercase tracking-wider hover:bg-white transition shadow-xl"
                >
                  Consultar Acuerdo Marco de Alianza (IP & Revenue Share)
                </Link>
              </div>
            </div>
          </div>
        )}
        {/* =========================================================================
            TAB 7: WHOP CONNECT & AUTOMATED 3-WAY COMMISSION SPLITTING
            ========================================================================= */}
        {activeTab === "whop-connect" && <WhopConnectSplitHub />}
      </div>
    </div>
  );
}
