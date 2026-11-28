"use client";

import React, { useState } from "react";
import { Calendar, Lock, ShieldCheck } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

const DEMO_EVENTS = [
  { id: "ev-1", time: "09:00 – 09:30", brand: "skyfly", title: "Vuelo Tándem San Félix (Demo)", resource: "Piloto Demo A", status: "Confirmado" },
  { id: "ev-2", time: "10:00 – 16:00", brand: "cero-a-cien", title: "Experiencia Cero a Cien (4 cupos)", resource: "Instructor Demo 1 · Flota Moto 1–4", status: "Hold activo" },
  { id: "ev-3", time: "11:00 – 11:30", brand: "skyfly", title: "Grupo XKY FLY 2 pax", resource: "Piloto Demo A + Piloto Demo B", status: "Revisión clima" },
  { id: "ev-4", time: "19:00 – 21:00", brand: "cero-a-cien", title: "Costureros W (Gratuito)", resource: "Sede Comunitaria · 18/25 inscritos", status: "Confirmado" },
];

export default function AdminCalendarPage() {
  const [brandFilter, setBrandFilter] = useState<"all" | "cero-a-cien" | "skyfly">("all");
  const [blockedMorning, setBlockedMorning] = useState(false);

  const visible = DEMO_EVENTS.filter((ev) =>
    brandFilter === "all" ? true : ev.brand === brandFilter
  );

  return (
    <AdminShell
      title="Calendario Operativo Universal"
      subtitle="Vista unificada por ciudad, marca, sede, voladero, instructor, piloto y moto"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2 rounded-full border border-white/10 bg-[#0f1b22] p-1 text-xs">
          {[
            { id: "all", label: "Todas las marcas" },
            { id: "cero-a-cien", label: "Cero a Cien" },
            { id: "skyfly", label: "Skyfly" },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setBrandFilter(b.id as typeof brandFilter)}
              className={`rounded-full px-4 py-1.5 font-semibold ${
                brandFilter === b.id ? "bg-[#F2C894] text-[#0a1116]" : "text-[#E6EEF2]/75"
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setBlockedMorning((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold ${
            blockedMorning
              ? "border-rose-400 bg-rose-500/20 text-rose-200"
              : "border-white/15 bg-[#0f1b22] text-[#E6EEF2]"
          }`}
        >
          <Lock className="h-3.5 w-3.5" />
          {blockedMorning ? "Franja Mañana Bloqueada (Demo)" : "Bloquear franja / Mantenimiento"}
        </button>
      </div>

      <div className="space-y-3">
        {visible.map((ev) => (
          <div
            key={ev.id}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0f1b22]/65 p-5 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-[#0a1116] px-3 py-2 text-center font-mono text-xs text-[#F2C894]">
                <Calendar className="mx-auto mb-1 h-4 w-4" />
                {ev.time}
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#60BEDA]">
                  {ev.brand}
                </span>
                <h2 className="font-display text-lg font-bold text-white">{ev.title}</h2>
                <p className="text-xs text-[#E6EEF2]/75">{ev.resource}</p>
              </div>
            </div>

            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                ev.status === "Confirmado"
                  ? "bg-emerald-500/15 text-emerald-200"
                  : ev.status === "Hold activo"
                    ? "bg-[#F2C894]/20 text-[#F2C894]"
                    : "bg-amber-500/15 text-amber-200"
              }`}
            >
              {ev.status}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-2 rounded-2xl border border-white/10 bg-[#0f1b22]/50 p-4 text-xs text-[#E6EEF2]/80">
        <ShieldCheck className="h-4 w-4 text-[#F2C894]" />
        <span>
          Todo movimiento o reprogramación valida conflictos transaccionales de piloto, instructor, sede y moto antes de guardar.
        </span>
      </div>
    </AdminShell>
  );
}
