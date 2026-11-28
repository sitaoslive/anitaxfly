"use client";

import React, { useState } from "react";
import { AlertOctagon, CheckCircle2, CloudSun, Mountain } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { OperationalStatusBadge } from "@/components/design-system/StatusBadges";
import { FLYING_SITES_DEMO } from "@/lib/data/demo-catalog";
import { formatCop, OperationalStatus } from "@/lib/domain/types";

export default function AdminFlyingSitesPage() {
  const [sites, setSites] = useState(FLYING_SITES_DEMO);
  const [selectedId, setSelectedId] = useState(FLYING_SITES_DEMO[0].id);
  const [suspensionReason, setSuspensionReason] = useState("Viento cruzado fuerte (Simulación)");

  const selected = sites.find((s) => s.id === selectedId) ?? sites[0];

  const updateSiteStatus = (status: OperationalStatus) => {
    setSites((prev) =>
      prev.map((s) =>
        s.id === selected.id ? { ...s, operationalStatus: status } : s
      )
    );
  };

  return (
    <AdminShell
      title="Gestor de Voladeros"
      subtitle="Configuración operativa, tarifas independientes y suspensión de seguridad"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Site list */}
        <div className="space-y-3 lg:col-span-4">
          {sites.map((site) => (
            <button
              key={site.id}
              type="button"
              onClick={() => setSelectedId(site.id)}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                selected.id === site.id
                  ? "border-[#60BEDA] bg-[#0f1b22]"
                  : "border-white/10 bg-[#0f1b22]/40 hover:bg-[#0f1b22]/70"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-display text-base font-bold text-white">
                  <Mountain className="h-4 w-4 text-[#60BEDA]" />
                  {site.name}
                </span>
              </div>
              <div className="mt-2">
                <OperationalStatusBadge status={site.operationalStatus} />
              </div>
              <p className="mt-2 text-xs text-[#E6EEF2]/70">
                {site.city} · {formatCop(site.basePriceCop)}
              </p>
            </button>
          ))}
        </div>

        {/* Site Inspector & Safe Suspension */}
        <div className="space-y-6 rounded-3xl border border-white/10 bg-[#0f1b22]/65 p-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                {selected.name}
              </h2>
              <p className="text-xs text-[#E6EEF2]/75">
                {selected.city}, {selected.department} · {selected.coordinates}
              </p>
            </div>
            <OperationalStatusBadge status={selected.operationalStatus} />
          </div>

          <div className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#0a1116] p-4">
              <p className="text-[#E6EEF2]/60">Tarifa base (Borrador)</p>
              <p className="mt-1 text-lg font-bold text-white">
                {formatCop(selected.basePriceCop)}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0a1116] p-4">
              <p className="text-[#E6EEF2]/60">Ventana & Intervalo</p>
              <p className="mt-1 font-bold text-white">
                {selected.scheduleWindow} ({selected.intervalMinutes} min)
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0a1116] p-4">
              <p className="text-[#E6EEF2]/60">Pilotos elegibles demo</p>
              <p className="mt-1 font-bold text-[#F2C894]">
                {selected.eligiblePilotsCountDemo}
              </p>
            </div>
          </div>

          {/* Emergency Operational Suspension Panel */}
          <div className="rounded-2xl border border-rose-400/35 bg-rose-950/30 p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-rose-200">
              <AlertOctagon className="h-5 w-5" />
              Suspensión Operativa Controlada
            </div>
            <p className="mt-1.5 text-xs text-rose-100/80">
              Al suspender un voladero: 1) Se bloquean nuevas reservas al instante, 2) Se listan reservas afectadas, 3) Se preparan alternativas de reprogramación o devolución conforme a política (nunca reembolsos ciegos automáticos).
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <input
                value={suspensionReason}
                onChange={(e) => setSuspensionReason(e.target.value)}
                className="flex-1 rounded-xl border border-rose-300/25 bg-[#0a1116] px-3 py-2 text-xs text-white"
                placeholder="Motivo obligatorio para auditoría"
              />
              {selected.operationalStatus === "suspended" ? (
                <button
                  type="button"
                  onClick={() => updateSiteStatus("operational_demo")}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 text-xs font-bold text-[#0a1116]"
                >
                  <CheckCircle2 className="h-4 w-4" /> Reactivar Operación Demo
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => updateSiteStatus("suspended")}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-rose-500 px-5 py-2.5 text-xs font-bold text-white hover:bg-rose-600"
                >
                  <CloudSun className="h-4 w-4" /> Suspender Operaciones
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
