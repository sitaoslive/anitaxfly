"use client";

import React, { useState } from "react";
import { Calculator, History, ShieldCheck, Sparkles } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { EXPERIENCES_CATALOG } from "@/lib/data/demo-catalog";
import { formatCop } from "@/lib/domain/types";
import { simulateExperiencePrice } from "@/lib/domain/booking-engine";

export default function AdminPricingPage() {
  const [selectedExpId, setSelectedExpId] = useState(EXPERIENCES_CATALOG[0].id);
  const [draftBaseCop, setDraftBaseCop] = useState<number>(
    EXPERIENCES_CATALOG[0].basePriceCop ?? 620000
  );
  const [groupSize, setGroupSize] = useState(1);
  const [isMember, setIsMember] = useState(false);
  const [promoPct, setPromoPct] = useState(0);
  const [groupPct, setGroupPct] = useState(10);
  const [auditHistory, setAuditHistory] = useState<string[]>([
    "2026-10-22 · Carga inicial catálogo preliminar 2027 desde Brief v1.0 (Pendiente validación).",
  ]);

  const selectedExp =
    EXPERIENCES_CATALOG.find((e) => e.id === selectedExpId) ??
    EXPERIENCES_CATALOG[0];

  const simulation = simulateExperiencePrice({
    basePriceCop: draftBaseCop,
    isClubMember: isMember,
    memberPriceCop: selectedExp.memberPriceCop,
    groupSize,
    groupDiscountPercent: groupPct,
    promoDiscountPercent: promoPct,
  });

  const handleSelectExperience = (id: string) => {
    setSelectedExpId(id);
    const found = EXPERIENCES_CATALOG.find((e) => e.id === id);
    setDraftBaseCop(found?.basePriceCop ?? 0);
  };

  const handleSimulatePublish = () => {
    setAuditHistory((prev) => [
      `Simulación registrada para "${selectedExp.title}": nueva tarifa borrador ${formatCop(draftBaseCop)} (compras previas intactas).`,
      ...prev,
    ]);
  };

  return (
    <AdminShell
      title="Experience Builder & Motor de Precios"
      subtitle="Reglas configurables, detección de conflictos, simulación previa e historial auditable"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-5 rounded-3xl border border-white/10 bg-[#0f1b22]/65 p-6 lg:col-span-7">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F2C894]">
            <Calculator className="h-4 w-4" /> Editor de Regla Tarifaria (Sin código)
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-[#E6EEF2]/75">
                Servicio / Experiencia
              </label>
              <select
                value={selectedExpId}
                onChange={(e) => handleSelectExperience(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2.5 text-xs text-white"
              >
                {EXPERIENCES_CATALOG.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.title} ({formatCop(e.basePriceCop)})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs text-[#E6EEF2]/75">
                Tarifa base propuesta (COP)
              </label>
              <input
                type="number"
                step={10000}
                value={draftBaseCop}
                onChange={(e) => setDraftBaseCop(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2.5 text-xs font-bold tabular-nums text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs text-[#E6EEF2]/75">
                Simular grupo (personas)
              </label>
              <input
                type="number"
                min={1}
                max={10}
                value={groupSize}
                onChange={(e) => setGroupSize(Math.max(1, Number(e.target.value) || 1))}
                className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-xs text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#E6EEF2]/75">
                Descuento promo (%)
              </label>
              <input
                type="number"
                min={0}
                max={50}
                value={promoPct}
                onChange={(e) => setPromoPct(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-xs text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#E6EEF2]/75">
                Descuento grupo ≥4 (%)
              </label>
              <input
                type="number"
                min={0}
                max={50}
                value={groupPct}
                onChange={(e) => setGroupPct(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-xs text-white"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-[#E6EEF2]">
            <input
              type="checkbox"
              checked={isMember}
              onChange={(e) => setIsMember(e.target.checked)}
              className="accent-[#F2C894]"
            />
            Simular cliente con membresía activa Club Motoaventurer@s
          </label>

          {promoPct > 0 && groupSize >= 4 && groupPct > 0 && (
            <div className="rounded-xl border border-amber-300/35 bg-amber-500/15 p-3 text-xs text-amber-100">
              <strong>Detección de conflicto entre reglas:</strong> Promo ({promoPct}%) y Grupo ({groupPct}%) coinciden; el motor aplica automáticamente la regla de mayor prioridad/beneficio sin acumular descuentos no autorizados.
            </div>
          )}

          <button
            type="button"
            onClick={handleSimulatePublish}
            className="inline-flex items-center gap-2 rounded-full bg-[#F2C894] px-6 py-3 text-xs font-bold text-[#0a1116]"
          >
            <Sparkles className="h-4 w-4" /> Guardar cambio en borrador + Auditar
          </button>
        </div>

        {/* Live Price Simulation */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-3xl border border-[#F2C894]/30 bg-[#0a1116] p-6">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#F2C894]">
              Previsualización de precio final
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              {formatCop(simulation.finalTotalCop)}
            </h2>
            <p className="mt-1 text-xs text-[#60BEDA]">{simulation.appliedRuleLabel}</p>

            <div className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs">
              <div className="flex justify-between">
                <span className="text-[#E6EEF2]/70">Tarifa unitaria aplicada</span>
                <span className="font-bold tabular-nums">{formatCop(simulation.effectiveUnitCop)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#E6EEF2]/70">Descuento calculado</span>
                <span className="font-bold tabular-nums text-emerald-300">
                  −{formatCop(simulation.discountCop)}
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#0f1b22] p-3 text-[11px] text-[#E6EEF2]/80">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#F2C894]" />
              <span>Las compras históricas conservan su precio original de factura.</span>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/60 p-5">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <History className="h-4 w-4 text-[#F2C894]" /> Historial de cambios
            </div>
            <ul className="mt-3 space-y-2 text-[11px] text-[#E6EEF2]/80">
              {auditHistory.map((item, i) => (
                <li key={i} className="rounded-xl bg-[#0a1116]/70 p-2.5">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
