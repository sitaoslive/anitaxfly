"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Users,
  DollarSign,
  TrendingUp,
  CheckCircle2,
  Clock,
  Shield,
  Sliders,
  AlertTriangle,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import {
  DEMO_ORGANIZATIONS,
  calculateMarketplaceCommission,
  CommissionRule,
  Organization,
} from "@/lib/domain/marketplace";
import { formatCop } from "@/lib/domain/types";

export default function MarketplaceAdminCommandCenterPage() {
  const [organizations, setOrganizations] = useState<Organization[]>(DEMO_ORGANIZATIONS);
  const [selectedCommissionRate, setSelectedCommissionRate] = useState<number>(15);
  const [simulationPriceCop, setSimulationPriceCop] = useState<number>(620000);
  const [workflowTriggerStatus, setWorkflowTriggerStatus] = useState<string | null>(null);

  // Simulación de cálculo de comisión
  const activeRule: CommissionRule = {
    id: "rule-standard-2027",
    commissionType: "percentage",
    percentageRate: selectedCommissionRate,
    flatFeeCop: 0,
    priorityOrder: 1,
    validFrom: "2027-01-01",
  };

  const simulationOrganic = calculateMarketplaceCommission(
    simulationPriceCop,
    activeRule,
    "marketplace_organic"
  );
  const simulationProviderRef = calculateMarketplaceCommission(
    simulationPriceCop,
    activeRule,
    "provider_referral"
  );

  const handleTriggerN8N = (code: string) => {
    setWorkflowTriggerStatus(`Disparando Outbox Event: ${code}. Idempotency Key verificada.`);
    setTimeout(() => {
      setWorkflowTriggerStatus(`✅ Evento ${code} conciliado en n8n y registrado en ledger.`);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Command Center Marketplace · Moderación de Proveedores, Simulador de Comisiones y Workflows N8N-121..185." />

      <div className="mx-auto max-w-6xl px-6 py-8">
        {/* Cabecera */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/10 pb-6 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Building2 className="w-6 h-6 text-[#F2C894]" />
              <h1 className="text-2xl font-bold font-serif">Marketplace Command Center</h1>
            </div>
            <p className="text-sm text-gray-400 mt-1">
              Supervisión de organizaciones terceras, liquidaciones y gobernanza de comisiones.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-xs font-bold text-white hover:bg-white/10"
            >
              ← Volver al Admin General
            </Link>
          </div>
        </div>

        {/* Métricas Globales del Marketplace */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
          <div className="p-5 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-1">
            <span className="text-gray-400">Proveedores Activos</span>
            <p className="text-2xl font-bold font-mono text-white">5</p>
            <span className="text-[10px] text-emerald-400 font-bold">2 Internos · 3 Marketplace</span>
          </div>
          <div className="p-5 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-1">
            <span className="text-gray-400">GMV Mensual Estimado</span>
            <p className="text-xl font-bold font-mono text-[#F2C894]">
              {formatCop(28500000)}
            </p>
            <span className="text-[10px] text-gray-400">Total ventas ecosistema</span>
          </div>
          <div className="p-5 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-1">
            <span className="text-gray-400">Take Rate Promedio</span>
            <p className="text-xl font-bold font-mono text-[#60BEDA]">14.2%</p>
            <span className="text-[10px] text-gray-400">Ingreso por intermediación</span>
          </div>
          <div className="p-5 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-1">
            <span className="text-gray-400">Liquidaciones Pendientes</span>
            <p className="text-xl font-bold font-mono text-emerald-400">
              {formatCop(12400000)}
            </p>
            <span className="text-[10px] text-emerald-400 font-bold">Lote semanal listo</span>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* 1. Gestión & Moderación de Organizaciones */}
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm font-serif text-[#F2C894]">
                Directorio de Proveedores ({organizations.length})
              </h3>
            </div>

            <div className="space-y-3">
              {organizations.map((org) => (
                <div
                  key={org.id}
                  className="p-3.5 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">{org.commercialName}</span>
                      <span className="text-[9px] px-2 py-0.5 rounded bg-white/10 text-gray-300 font-mono">
                        {org.isInternal ? "INTERNO" : "TERCERO"}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      {org.city} · {org.phone} · Calificación {org.ratingAverage}★
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-1 rounded bg-emerald-500/20 text-emerald-300">
                      {org.status.toUpperCase()}
                    </span>
                    <button
                      type="button"
                      onClick={() => alert(`Configuración de cuenta ${org.commercialName} abierta.`)}
                      className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-bold text-[10px]"
                    >
                      Ajustes
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Simulador de Commission Engine (Transparente) */}
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-4 text-xs">
            <div className="flex items-center gap-2 text-[#60BEDA] font-bold text-sm">
              <Sliders className="w-5 h-5" />
              <span>Simulador del Motor de Comisiones</span>
            </div>
            <p className="text-gray-400">
              Modela el split financiero antes de publicar una nueva regla comercial.
            </p>

            <div className="space-y-3">
              <div>
                <span className="block mb-1 text-gray-300">Comisión Base de Plataforma (%):</span>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={5}
                    max={25}
                    value={selectedCommissionRate}
                    onChange={(e) => setSelectedCommissionRate(Number(e.target.value))}
                    className="flex-1 accent-[#60BEDA]"
                  />
                  <span className="font-mono font-bold text-base text-[#60BEDA]">
                    {selectedCommissionRate}%
                  </span>
                </div>
              </div>

              <div>
                <span className="block mb-1 text-gray-300">Precio de Venta a Simular (COP):</span>
                <input
                  type="number"
                  step={10000}
                  value={simulationPriceCop}
                  onChange={(e) => setSimulationPriceCop(Number(e.target.value))}
                  className="w-full rounded-xl bg-black/40 border border-white/10 p-2 text-white font-mono"
                />
              </div>

              {/* Resultados comparados */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-2xl bg-black/40 border border-white/5 space-y-1">
                  <span className="text-[10px] font-bold text-[#F2C894] uppercase">Venta Orgánica</span>
                  <p className="text-[11px] text-gray-300">Comisión: {formatCop(simulationOrganic.platformCommissionCop)}</p>
                  <p className="text-[11px] font-bold text-emerald-400">
                    Neto Proveedor: {formatCop(simulationOrganic.providerNetEarningsCop)}
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-black/40 border border-white/5 space-y-1">
                  <span className="text-[10px] font-bold text-[#60BEDA] uppercase">Referido por Proveedor</span>
                  <p className="text-[11px] text-gray-300">Comisión: {formatCop(simulationProviderRef.platformCommissionCop)}</p>
                  <p className="text-[11px] font-bold text-emerald-400">
                    Neto Proveedor: {formatCop(simulationProviderRef.providerNetEarningsCop)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Orquestador de Workflows N8N (N8N-121 a N8N-185) */}
          <div className="md:col-span-2 rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-4 text-xs">
            <div className="flex items-center gap-2 text-[#F2C894] font-bold text-sm">
              <Play className="w-5 h-5" />
              <span>Simulador de Workflows n8n & GHL (Marketplace Multi-Vendor)</span>
            </div>
            <p className="text-gray-400">
              Prueba la emisión asíncrona hacia las colas de Outbox con garantías de idempotencia y retry.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 font-bold">
              <button
                type="button"
                onClick={() => handleTriggerN8N("N8N-121-provider-application")}
                className="p-3 rounded-2xl border border-white/10 bg-black/40 hover:bg-white/10 transition text-left"
              >
                🏢 N8N-121 Solicitud Proveedor
              </button>
              <button
                type="button"
                onClick={() => handleTriggerN8N("N8N-148-split-payment")}
                className="p-3 rounded-2xl border border-white/10 bg-black/40 hover:bg-white/10 transition text-left"
              >
                💳 N8N-148 Split Payment
              </button>
              <button
                type="button"
                onClick={() => handleTriggerN8N("N8N-154-settlement-batch")}
                className="p-3 rounded-2xl border border-white/10 bg-black/40 hover:bg-white/10 transition text-left"
              >
                📊 N8N-154 Lote Liquidación
              </button>
              <button
                type="button"
                onClick={() => handleTriggerN8N("GHL-101-provider-lead")}
                className="p-3 rounded-2xl border border-white/10 bg-black/40 hover:bg-white/10 transition text-left"
              >
                📱 GHL-101 Captación CRM
              </button>
            </div>

            {workflowTriggerStatus && (
              <div className="p-3 rounded-2xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{workflowTriggerStatus}</span>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
