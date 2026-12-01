"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Calendar,
  DollarSign,
  Users,
  Compass,
  CheckCircle2,
  AlertCircle,
  Eye,
  PlusCircle,
  Settings,
  Shield,
  Layers,
  ArrowUpRight,
  TrendingUp,
  FileText,
  Clock,
  Sparkles,
  BarChart3,
  CalendarDays,
  Zap,
  Crown,
  Link as LinkIcon,
  QrCode,
  Sliders,
  Check,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { DEMO_ORGANIZATIONS, Organization } from "@/lib/domain/marketplace";
import { formatCop } from "@/lib/domain/types";
import {
  calculateProviderUpgradeSavings,
  PROVIDER_PLANS,
} from "@/lib/domain/revenue-os";
import { OperatorListingManager } from "@/components/ops/OperatorListingManager";
import { LiveBookingsDispatchPanel } from "@/components/ops/LiveBookingsDispatchPanel";

type ProviderSubTab = "inicio" | "reservas" | "calendario" | "experiencias" | "finanzas" | "membresia" | "equipo";

export default function ProviderDashboardWowPage() {
  const [activeOrgId, setActiveOrgId] = useState<string>("org-andes-riders");
  const [tab, setTab] = useState<ProviderSubTab>("inicio");
  const [slotQuickFilter, setSlotQuickFilter] = useState<string>("all");

  // Inputs del Calculador Económico de Membresía de Provider OS (Image 2)
  const [calcVolumeCop, setCalcVolumeCop] = useState<number>(4000000);
  const [calcOwnChannelsPct, setCalcOwnChannelsPct] = useState<number>(50);
  const [currentPlan, setCurrentPlan] = useState<"partner" | "pro" | "business">("partner");
  const [upgradeNotification, setUpgradeNotification] = useState<string | null>(null);

  const org = DEMO_ORGANIZATIONS.find((o) => o.id === activeOrgId) || DEMO_ORGANIZATIONS[2];

  const upgradeAnalysis = useMemo(() => {
    return calculateProviderUpgradeSavings({
      monthlyBookingVolumeCop: calcVolumeCop,
      salesFromProviderOwnChannelsPercent: calcOwnChannelsPct,
    });
  }, [calcVolumeCop, calcOwnChannelsPct]);

  const salesSummary = {
    grossCop: 8400000,
    commissionCop: 1260000,
    gatewayCop: 227600,
    netEarningsCop: 6912400,
    pendingPayoutCop: 3450000,
    lastPayoutCop: 3462400,
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Provider OS · Portal de Autogestión Operativa, Reservas y Liquidaciones (Multi-Tenant Aislado)." />

      {/* HEADER ELEGANTE CON INDICADORES EN TIEMPO REAL */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0f1b22]/90 backdrop-blur-xl px-6 py-4 shadow-md">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F2C894] to-[#DCCA8C] font-extrabold text-[#0a1116] shadow-lg border border-[#F2C894]/40">
              OS
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold font-serif text-white">{org.commercialName}</h1>
                <span className="rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] font-bold">
                  {org.status.toUpperCase()}
                </span>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-mono text-[#60BEDA]">
                  Plan {org.plan.toUpperCase()}
                </span>
              </div>
              <p className="text-xs text-gray-400">
                {org.city} · Operación Verificada en Red Oficial
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={activeOrgId}
              onChange={(e) => setActiveOrgId(e.target.value)}
              className="text-xs font-semibold rounded-xl bg-black/40 border border-white/10 px-3.5 py-2 text-white focus:outline-none"
            >
              {DEMO_ORGANIZATIONS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.commercialName} ({o.isInternal ? "Interno" : "Marketplace"})
                </option>
              ))}
            </select>

            <Link
              href={`/providers/${org.slug}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/10 transition"
            >
              <Eye className="w-4 h-4 text-[#F2C894]" />
              <span>Página Pública</span>
            </Link>
          </div>
        </div>
      </header>

      {/* CUERPO PRINCIPAL */}
      <div className="mx-auto max-w-6xl px-6 py-8">
        
        {/* NAVEGACIÓN PROVIDER OS */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar text-xs font-bold border-b border-white/10 mb-8">
          {[
            { id: "inicio", label: "Dashboard", icon: Layers },
            { id: "reservas", label: "Reservas Activas", icon: Clock },
            { id: "calendario", label: "Disponibilidad & Cupos", icon: Calendar },
            { id: "experiencias", label: "Mis Experiencias", icon: Compass },
            { id: "finanzas", label: "Finanzas & Liquidaciones", icon: DollarSign },
            { id: "membresia", label: "Membresía & Ahorro", icon: Crown },
            { id: "equipo", label: "Equipo & Permisos", icon: Users },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as ProviderSubTab)}
                className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 transition whitespace-nowrap ${
                  active
                    ? "bg-[#F2C894] text-[#0a1116] shadow-lg font-extrabold scale-102"
                    : "bg-[#0f1b22] text-gray-300 border border-white/10 hover:border-white/20"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* 1. DASHBOARD OVERVIEW */}
        {tab === "inicio" && (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
              <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5 space-y-1 shadow-md">
                <span className="text-gray-400">Reservas del Mes</span>
                <p className="text-2xl font-bold font-mono text-white">14</p>
                <span className="text-[10px] text-emerald-400 font-bold">+28% vs mes anterior</span>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5 space-y-1 shadow-md">
                <span className="text-gray-400">Ventas Brutas (GMV)</span>
                <p className="text-xl font-bold font-mono text-[#F2C894]">
                  {formatCop(salesSummary.grossCop)}
                </p>
                <span className="text-[10px] text-gray-500">Total transaccionado</span>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5 space-y-1 shadow-md">
                <span className="text-gray-400">Ingresos Netos Propios</span>
                <p className="text-xl font-bold font-mono text-[#60BEDA]">
                  {formatCop(salesSummary.netEarningsCop)}
                </p>
                <span className="text-[10px] text-gray-400">Deducida comisión y pasarela</span>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5 space-y-1 shadow-md">
                <span className="text-gray-400">Próxima Liquidación</span>
                <p className="text-xl font-bold font-mono text-emerald-400">
                  {formatCop(salesSummary.pendingPayoutCop)}
                </p>
                <span className="text-[10px] text-emerald-400 font-bold">Viernes 22 Ene</span>
              </div>
            </div>

            {/* Lista de Reservas Confirmadas */}
            <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-4 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold font-serif">Próximas Reservas Confirmadas</h3>
                  <p className="text-xs text-gray-400">Asistencia verificable mediante token seguro al llegar.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setTab("reservas")}
                  className="text-xs font-bold text-[#F2C894]"
                >
                  Ver todas →
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-4 rounded-2xl bg-black/40 border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono text-[10px]">
                      #BK-ANDES-402
                    </span>
                    <h4 className="font-bold text-sm text-white mt-1">
                      Curso Big Trail: Paso de Montaña & Ripio
                    </h4>
                    <p className="text-gray-400 text-[11px]">
                      Sábado 16 Ene · 08:30 a. m. · Participante: Andrés Cadavid (2 cupos)
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-white text-sm">
                      {formatCop(880000)}
                    </span>
                    <button
                      type="button"
                      onClick={() => alert("Asistencia verificada en pista.")}
                      className="rounded-full bg-white/10 hover:bg-white/20 px-4 py-2 font-bold text-[11px] transition"
                    >
                      Registrar Asistencia
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-black/40 border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono text-[10px]">
                      #BK-ANDES-405
                    </span>
                    <h4 className="font-bold text-sm text-white mt-1">
                      Ruta Panorámica Páramo La Calera
                    </h4>
                    <p className="text-gray-400 text-[11px]">
                      Domingo 17 Ene · 09:00 a. m. · Participante: Mariana Silva (1 cupo)
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-white text-sm">
                      {formatCop(320000)}
                    </span>
                    <button
                      type="button"
                      onClick={() => alert("Detalle de reserva consultado.")}
                      className="rounded-full bg-white/10 hover:bg-white/20 px-4 py-2 font-bold text-[11px] transition"
                    >
                      Consultar Detalle
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Asistente AI de Negocio */}
            <div className="rounded-3xl border border-[#F2C894]/30 bg-gradient-to-br from-[#0f1b22] to-[#172B21] p-6 space-y-3 text-xs shadow-xl">
              <div className="flex items-center gap-2 text-[#F2C894] font-bold text-sm">
                <Sparkles className="w-5 h-5 animate-pulse" />
                <span>Provider AI Business Assistant</span>
              </div>
              <p className="text-gray-300 leading-relaxed max-w-2xl">
                &ldquo;Observo que tienes alta ocupación los domingos por la mañana pero solo 20% los viernes.
                Podrías crear una promoción de &lsquo;Viernes de Pista&rsquo; con un 10% de beneficio para atraer alumnos de nivel intermedio.&rdquo;
              </p>
              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => alert("Borrador de promoción generado por IA.")}
                  className="rounded-full bg-[#F2C894] px-4 py-2 text-[#0a1116] font-bold text-xs hover:bg-white transition"
                >
                  Generar Campaña con IA
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 2. FINANZAS */}
        {tab === "finanzas" && (
          <div className="space-y-6 text-xs animate-fadeIn">
            <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-4 shadow-lg">
              <h3 className="text-base font-bold font-serif">Desglose Financiero & Comisión</h3>
              <p className="text-gray-400">
                Modelo de liquidación por servicio completado. Transparencia total sin débitos ocultos.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-white/10 pt-4">
                <div className="p-4 rounded-2xl bg-black/40">
                  <span className="text-gray-400">Ventas Brutas Acumuladas:</span>
                  <p className="text-lg font-bold font-mono text-white mt-1">
                    {formatCop(salesSummary.grossCop)}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-black/40">
                  <span className="text-gray-400">Comisión Marketplace (15%):</span>
                  <p className="text-lg font-bold font-mono text-amber-400 mt-1">
                    - {formatCop(salesSummary.commissionCop)}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-black/40">
                  <span className="text-gray-400">Costo Pasarela de Pagos:</span>
                  <p className="text-lg font-bold font-mono text-gray-400 mt-1">
                    - {formatCop(salesSummary.gatewayCop)}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 flex justify-between items-center">
                <div>
                  <span className="text-emerald-400 font-bold block">Tu Ingreso Neto Disponible:</span>
                  <p className="text-xl font-bold font-mono text-white">
                    {formatCop(salesSummary.netEarningsCop)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => alert("Descargando informe contable consolidado.")}
                  className="rounded-full bg-emerald-400 px-5 py-2 text-[#0a1116] font-bold text-xs hover:bg-white transition shadow"
                >
                  Descargar Reporte Contable
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 3. MEMBRESÍA & AHORRO (IMAGE 2 — PROVIDER MEMBERSHIP ECONOMICS & DUAL COMMISSION RATES) */}
        {tab === "membresia" && (
          <div className="space-y-8 animate-fadeIn text-xs">
            {upgradeNotification && (
              <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 flex items-center justify-between">
                <span>{upgradeNotification}</span>
                <button
                  type="button"
                  onClick={() => setUpgradeNotification(null)}
                  className="text-xs font-bold underline"
                >
                  Cerrar
                </button>
              </div>
            )}

            {/* SECCIÓN 1: DOS TASAS DE COMISIÓN DISTINTAS (IMAGE 2) */}
            <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-6 shadow-xl">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-[#F2C894] uppercase font-bold tracking-wider">
                    Innovación Comercial Ride or Fly
                  </span>
                </div>
                <h3 className="text-xl font-bold font-serif text-white mt-1">
                  Dos Tasas de Comisión Diferentes
                </h3>
                <p className="text-gray-400 text-xs mt-1 max-w-2xl">
                  Incentivamos a cada prestador a traer sus propios clientes a la plataforma. Cobramos una comisión sustancialmente menor cuando el cliente proviene de tus canales directos.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Venta generada por Marketplace */}
                <div className="rounded-2xl border border-white/10 bg-black/40 p-5 space-y-3">
                  <div className="flex items-center gap-2 text-[#F2C894]">
                    <Compass className="w-5 h-5" />
                    <span className="font-bold text-sm text-white">Marketplace sale</span>
                  </div>
                  <p className="text-gray-400 text-[11px] leading-relaxed">
                    Un cliente descubre tu servicio en Ride or Fly, compara opciones y reserva directamente en la plataforma.
                  </p>
                  <div className="pt-2 border-t border-white/10 flex items-baseline justify-between">
                    <span className="text-3xl font-extrabold font-mono text-[#F2C894]">
                      {currentPlan === "partner" ? "18%" : currentPlan === "pro" ? "10%" : "6%"}
                    </span>
                    <span className="text-[11px] text-gray-400">
                      Tasa en Plan {currentPlan.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Venta generada por el Prestador */}
                <div className="rounded-2xl border-2 border-emerald-500/40 bg-emerald-950/20 p-5 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <LinkIcon className="w-5 h-5" />
                    <span className="font-bold text-sm text-white">Direct provider sale</span>
                  </div>
                  <p className="text-gray-300 text-[11px] leading-relaxed">
                    Compartes tu enlace personalizado o QR en Instagram, WhatsApp o tu web. Tu cliente reserva usando la infraestructura de la plataforma.
                  </p>
                  <div className="pt-2 border-t border-emerald-500/20 flex items-baseline justify-between">
                    <span className="text-3xl font-extrabold font-mono text-emerald-400">
                      {currentPlan === "partner" ? "8%" : currentPlan === "pro" ? "4%" : "2%"}
                    </span>
                    <span className="text-[11px] text-emerald-300/80 font-bold">
                      Ahorro directo de hasta 60%
                    </span>
                  </div>
                </div>
              </div>

              {/* Banner de Infraestructura Única */}
              <div className="p-3.5 rounded-2xl bg-black/60 border border-white/10 text-center space-y-1">
                <span className="text-[10px] font-mono text-gray-400 uppercase font-bold tracking-wider">
                  One payment and booking infrastructure
                </span>
                <p className="text-[11px] text-gray-300">
                  Attribution · Commission · Payment · Settlement · Reporting
                </p>
              </div>

              {/* Tus Enlaces Directos Oficiales */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <span className="text-gray-300 font-bold block">Tus Enlaces Directos de Reserva Atribuida:</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <div className="p-3 rounded-xl bg-black/50 border border-white/10 flex items-center justify-between">
                    <div className="truncate">
                      <span className="text-[10px] text-gray-400 font-mono block">Enlace Web Directo</span>
                      <span className="text-xs font-mono text-emerald-400 font-bold truncate">
                        rideorfly.co/providers/{org.slug}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => alert("Enlace copiado al portapapeles.")}
                      className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-[11px] transition ml-2 shrink-0"
                    >
                      Copiar
                    </button>
                  </div>

                  <div className="p-3 rounded-xl bg-black/50 border border-white/10 flex items-center justify-between">
                    <div className="truncate">
                      <span className="text-[10px] text-gray-400 font-mono block">Widget Incrustable & QR</span>
                      <span className="text-xs font-mono text-white font-bold truncate">
                        Código QR Oficial Pista/Mostrador
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => alert("Descargando paquete QR en alta resolución.")}
                      className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-[11px] transition ml-2 shrink-0"
                    >
                      Descargar QR
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* SECCIÓN 2: CALCULADORA ECONÓMICA DE MEMBRESÍA DEL PRESTADOR (IMAGE 2) */}
            <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-[#0f1b22] via-[#12232c] to-[#0f1b22] p-6 md:p-8 space-y-6 shadow-2xl">
              <div>
                <span className="text-[10px] font-mono text-[#D1B77A] uppercase font-bold tracking-wider">
                  Provider membership economics
                </span>
                <h3 className="text-xl font-bold font-serif text-white mt-1">
                  Which membership is more profitable for the provider?
                </h3>
                <p className="text-gray-400 text-xs mt-1">
                  Interactive comparison - Monthly COP. El prestador puede ver exactamente en qué punto conviene cambiar de plan según su volumen real.
                </p>
              </div>

              {/* Sliders Interactivos */}
              <div className="space-y-4 border-t border-white/10 pt-4">
                {/* Slider 1: Monthly booking volume */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-gray-300 font-bold">Monthly booking volume:</span>
                    <span className="font-mono font-bold text-white text-sm">
                      {formatCop(calcVolumeCop)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="500000"
                    max="20000000"
                    step="500000"
                    value={calcVolumeCop}
                    onChange={(e) => setCalcVolumeCop(Number(e.target.value))}
                    className="w-full accent-[#F2C894] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-gray-500 font-mono mt-0.5">
                    <span>$500.000</span>
                    <span>$10.000.000</span>
                    <span>$20.000.000 COP</span>
                  </div>
                </div>

                {/* Slider 2: Sales from provider's own channels */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-gray-300 font-bold">Sales from provider&apos;s own channels:</span>
                    <span className="font-mono font-bold text-[#88C7A4] text-sm">
                      {calcOwnChannelsPct}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={calcOwnChannelsPct}
                    onChange={(e) => setCalcOwnChannelsPct(Number(e.target.value))}
                    className="w-full accent-[#88C7A4] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-gray-500 font-mono mt-0.5">
                    <span>0% (100% Marketplace)</span>
                    <span>50%</span>
                    <span>100% (Canales Propios)</span>
                  </div>
                </div>
              </div>

              {/* Comparación Visual de Barras (Image 2) */}
              <div className="space-y-4 border-t border-white/10 pt-4">
                {/* Plan Partner */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-gray-300">Partner</span>
                    <span className="font-mono font-bold text-white">
                      {formatCop(upgradeAnalysis.plans.partner.totalPlatformCostCop)}
                    </span>
                  </div>
                  <div className="w-full bg-black/40 h-3 rounded-full overflow-hidden">
                    <div
                      className="bg-gray-400 h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.min(
                          100,
                          (upgradeAnalysis.plans.partner.totalPlatformCostCop /
                            Math.max(1, upgradeAnalysis.plans.partner.totalPlatformCostCop)) *
                            100
                        )}%`,
                      }}
                    />
                  </div>
                  <span className="text-[10px] text-gray-500 block">
                    Membership ($0) and platform commissions combined
                  </span>
                </div>

                {/* Plan Pro */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-white flex items-center gap-1.5">
                      <span>Pro</span>
                      {upgradeAnalysis.lowestCostPlanId === "pro" && (
                        <span className="px-2 py-0.2 rounded-full bg-emerald-500/20 text-emerald-400 text-[9px] font-bold">
                          RECOMENDADO
                        </span>
                      )}
                    </span>
                    <span className="font-mono font-bold text-emerald-400">
                      {formatCop(upgradeAnalysis.plans.pro.totalPlatformCostCop)}
                    </span>
                  </div>
                  <div className="w-full bg-black/40 h-3 rounded-full overflow-hidden">
                    <div
                      className="bg-[#88C7A4] h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.min(
                          100,
                          (upgradeAnalysis.plans.pro.totalPlatformCostCop /
                            Math.max(1, upgradeAnalysis.plans.partner.totalPlatformCostCop)) *
                            100
                        )}%`,
                      }}
                    />
                  </div>
                  <span className="text-[10px] text-gray-500 block">
                    Membership ($79.900) and platform commissions combined
                  </span>
                </div>

                {/* Plan Business */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-gray-300 flex items-center gap-1.5">
                      <span>Business</span>
                      {upgradeAnalysis.lowestCostPlanId === "business" && (
                        <span className="px-2 py-0.2 rounded-full bg-emerald-500/20 text-emerald-400 text-[9px] font-bold">
                          RECOMENDADO
                        </span>
                      )}
                    </span>
                    <span className="font-mono font-bold text-white">
                      {formatCop(upgradeAnalysis.plans.business.totalPlatformCostCop)}
                    </span>
                  </div>
                  <div className="w-full bg-black/40 h-3 rounded-full overflow-hidden">
                    <div
                      className="bg-[#D1B77A] h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.min(
                          100,
                          (upgradeAnalysis.plans.business.totalPlatformCostCop /
                            Math.max(1, upgradeAnalysis.plans.partner.totalPlatformCostCop)) *
                            100
                        )}%`,
                      }}
                    />
                  </div>
                  <span className="text-[10px] text-gray-500 block">
                    Membership ($249.900) and platform commissions combined
                  </span>
                </div>
              </div>

              {/* Resultado Recomendado y Ahorro Neto (Image 2) */}
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/30 p-5 space-y-3">
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">
                  Lowest-cost plan under these assumptions
                </span>
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2">
                  <div>
                    <h4 className="text-3xl font-extrabold font-serif text-white uppercase">
                      {upgradeAnalysis.lowestCostPlanId}
                    </h4>
                    <span className="text-gray-300 text-[11px]">
                      Potential monthly savings compared with the free plan:
                    </span>
                  </div>

                  <div className="text-3xl font-extrabold font-mono text-[#88C7A4]">
                    +{formatCop(upgradeAnalysis.potentialMonthlySavingsCop)}
                  </div>
                </div>

                <p className="text-[10px] text-gray-400 italic">
                  Excludes payment processing, taxes, refunds and optional services. Uses proposed commission rates.
                </p>

                {/* Botón de Upgrade Conducido por Datos */}
                {upgradeAnalysis.shouldUpgradeFromPartner && (
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentPlan(upgradeAnalysis.lowestCostPlanId);
                        setUpgradeNotification(
                          `¡Plan actualizado a ${upgradeAnalysis.lowestCostPlanId.toUpperCase()}! Tus nuevas comisiones entran en vigencia a partir de este momento.`
                        );
                      }}
                      className="w-full py-3 rounded-full bg-[#D1B77A] text-[#19201E] font-extrabold text-xs uppercase tracking-wider hover:bg-white transition shadow-lg"
                    >
                      Actualizar a Adventure {upgradeAnalysis.lowestCostPlanId.toUpperCase()} (Ahorra {formatCop(upgradeAnalysis.potentialMonthlySavingsCop)}/mes)
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* RESERVAS DE TOURS EN VIVO + CONSTRUCTOR DE TOURS MULTI-DÍA */}
        {(tab === "inicio" || tab === "reservas" || tab === "experiencias") && (
          <div className="mt-8 space-y-8">
            <LiveBookingsDispatchPanel role="tour_operator" />
            <OperatorListingManager mode="tour_operator" ownerName={org.commercialName} />
          </div>
        )}

      </div>
    </div>
  );
}
