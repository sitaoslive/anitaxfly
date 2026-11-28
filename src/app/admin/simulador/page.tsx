"use client";

import React, { useState } from "react";
import { LineChart, ShieldCheck, Sparkles } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatCop } from "@/lib/domain/types";
import { runBusinessSimulation } from "@/lib/domain/adventure-2-0";

export default function AdminSimulatorPage() {
  const [avgPriceCop, setAvgPriceCop] = useState(220000);
  const [monthlyBookings, setMonthlyBookings] = useState(60);
  const [occupancyLiftPct, setOccupancyLiftPct] = useState(20);
  const [commissionPct, setCommissionPct] = useState(25);
  const [fixedCostCop, setFixedCostCop] = useState(2000000);
  const [savedDraftMsg, setSavedDraftMsg] = useState<string | null>(null);

  const simulation = runBusinessSimulation({
    avgPriceCop,
    monthlyBookings,
    occupancyLiftPct,
    platformCommissionPct: commissionPct,
    monthlyFixedCostCop: fixedCostCop,
  });

  return (
    <AdminShell
      title="Business Simulator & Digital Twin"
      subtitle="Simulador de decisiones para la fundadora (Escenarios Conservador, Base y Optimista)"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 rounded-3xl border border-white/10 bg-[#0f1b22]/70 p-6 text-xs lg:col-span-5">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
            <LineChart className="h-4 w-4 text-[#F2C894]" /> Variables de Escenario
          </h2>

          <div>
            <label className="mb-1 block text-[#E6EEF2]/75">
              Precio promedio servicio (COP): <strong>{formatCop(avgPriceCop)}</strong>
            </label>
            <input
              type="range"
              min={100000}
              max={800000}
              step={20000}
              value={avgPriceCop}
              onChange={(e) => setAvgPriceCop(Number(e.target.value))}
              className="w-full accent-[#F2C894]"
            />
          </div>

          <div>
            <label className="mb-1 block text-[#E6EEF2]/75">
              Reservas mensuales base: <strong>{monthlyBookings}</strong>
            </label>
            <input
              type="range"
              min={10}
              max={300}
              step={5}
              value={monthlyBookings}
              onChange={(e) => setMonthlyBookings(Number(e.target.value))}
              className="w-full accent-[#F2C894]"
            />
          </div>

          <div>
            <label className="mb-1 block text-[#E6EEF2]/75">
              Mejora de ocupación objetivo (%): <strong>+{occupancyLiftPct}%</strong>
            </label>
            <input
              type="range"
              min={0}
              max={60}
              step={5}
              value={occupancyLiftPct}
              onChange={(e) => setOccupancyLiftPct(Number(e.target.value))}
              className="w-full accent-[#F2C894]"
            />
          </div>

          <div>
            <label className="mb-1 block text-[#E6EEF2]/75">
              Margen / Comisión promedio (%): <strong>{commissionPct}%</strong>
            </label>
            <input
              type="range"
              min={10}
              max={100}
              step={5}
              value={commissionPct}
              onChange={(e) => setCommissionPct(Number(e.target.value))}
              className="w-full accent-[#F2C894]"
            />
          </div>

          <div>
            <label className="mb-1 block text-[#E6EEF2]/75">
              Costo operativo fijo mensual (COP)
            </label>
            <input
              type="number"
              step={500000}
              value={fixedCostCop}
              onChange={(e) => setFixedCostCop(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
            />
          </div>

          <button
            type="button"
            onClick={() =>
              setSavedDraftMsg(
                "Escenario guardado como propuesta borrador (no modifica tarifas ni recursos reales)."
              )
            }
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F2C894] py-3 font-bold text-[#0a1116]"
          >
            <Sparkles className="h-4 w-4" /> Guardar propuesta como borrador
          </button>

          {savedDraftMsg && (
            <p className="rounded-xl border border-[#F2C894]/35 bg-[#F2C894]/10 p-3 text-[#F2C894]">
              {savedDraftMsg}
            </p>
          )}
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {simulation.scenarios.map((sc) => (
              <div
                key={sc.name}
                className={`rounded-3xl border p-5 ${
                  sc.name === "Base"
                    ? "border-[#F2C894] bg-[#0f1b22]"
                    : "border-white/10 bg-[#0f1b22]/60"
                }`}
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#F2C894]">
                  {sc.name}
                </p>
                <p className="mt-2 font-display text-2xl font-extrabold text-white">
                  {sc.projectedBookings} res/mes
                </p>
                <div className="mt-4 space-y-2 border-t border-white/10 pt-3 text-xs">
                  <div>
                    <span className="text-[#E6EEF2]/60">Volumen bruto</span>
                    <p className="font-bold tabular-nums">{formatCop(sc.grossVolumeCop)}</p>
                  </div>
                  <div>
                    <span className="text-[#E6EEF2]/60">Ingreso plataforma</span>
                    <p className="font-bold tabular-nums text-[#60BEDA]">
                      {formatCop(sc.netRevenueCop)}
                    </p>
                  </div>
                  <div>
                    <span className="text-[#E6EEF2]/60">Margen estimado</span>
                    <p
                      className={`font-bold tabular-nums ${
                        sc.estimatedMarginCop >= 0 ? "text-emerald-300" : "text-rose-300"
                      }`}
                    >
                      {formatCop(sc.estimatedMarginCop)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0f1b22]/55 p-5 text-xs">
            <div className="flex items-center gap-2 font-bold text-white">
              <ShieldCheck className="h-4 w-4 text-[#F2C894]" /> Supuestos y límites del simulador
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-[#E6EEF2]/75">
              {simulation.assumptions.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
