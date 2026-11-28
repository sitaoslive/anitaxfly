"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Camera, CheckCircle2, CloudSun, ShieldAlert, Wind, XCircle } from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { formatCop } from "@/lib/domain/types";

export default function PilotOSPage() {
  const [dispatchStatus, setDispatchStatus] = useState<"offered" | "accepted" | "rejected">("offered");
  const [checklistDone, setChecklistDone] = useState({
    harness: true,
    reserve: true,
    weatherBrief: false,
  });
  const [mediaUploaded, setMediaUploaded] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA]">
      <DemoDisclaimerStrip context="Skyfly Pilot OS PWA (Prototipo #15) · Sin datos de otros pilotos; PII del pasajero minimizada." />

      <header className="border-b border-white/10 bg-[#0f1b22] px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#60BEDA]">
              XKY FLY Pilot OS · Voladero San Félix
            </p>
            <h1 className="font-display text-2xl font-bold">Piloto Demo A</h1>
          </div>
          <Link
            href="/skyfly"
            className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold hover:bg-white/10"
          >
            Ver XKY FLY
          </Link>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-4 py-8 sm:px-8 lg:grid-cols-12">
        {/* Dispatch Card (Uber-style) */}
        <section className="space-y-5 rounded-3xl border border-[#60BEDA]/35 bg-[#0f1b22]/75 p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#60BEDA]/20 px-3 py-1 text-[11px] font-bold text-[#60BEDA]">
              <Wind className="h-3.5 w-3.5" /> Solicitud de vuelo asignable
            </span>
            <span className="font-mono text-xs text-[#F2C894]">Expira en 08:40</span>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold">
              San Félix · Franja 10:00 a. m.
            </h2>
            <p className="mt-1 text-xs text-[#E6EEF2]/80">
              Pasajero: M. Gómez (Peso declarado dentro de rango · Adicional Fotos & Video incluido)
            </p>
          </div>

          {dispatchStatus === "offered" && (
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setDispatchStatus("accepted")}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#60BEDA] py-3 text-xs font-bold text-[#0a1116]"
              >
                <CheckCircle2 className="h-4 w-4" /> Aceptar vuelo
              </button>
              <button
                type="button"
                onClick={() => setDispatchStatus("rejected")}
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-rose-400/40 py-3 text-xs font-bold text-rose-200"
              >
                <XCircle className="h-4 w-4" /> Rechazar (Reasigna auto)
              </button>
            </div>
          )}

          {dispatchStatus === "accepted" && (
            <div className="rounded-2xl border border-emerald-400/35 bg-emerald-500/15 p-4 text-xs text-emerald-100">
              Vuelo aceptado. Completa tu checklist operativo y recuerda que conservas la decisión de suspender si el clima cambia.
            </div>
          )}

          {dispatchStatus === "rejected" && (
            <div className="rounded-2xl border border-amber-300/35 bg-amber-500/15 p-4 text-xs text-amber-100">
              Solicitud rechazada. El motor (WF-007) busca automáticamente al siguiente piloto elegible en San Félix.
            </div>
          )}

          {/* Checklist Operativo */}
          <div className="space-y-2 border-t border-white/10 pt-4 text-xs">
            <p className="font-bold text-white">Checklist operativo del piloto</p>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={checklistDone.harness}
                onChange={(e) => setChecklistDone((p) => ({ ...p, harness: e.target.checked }))}
              />
              Inspección de arnés, mosquetones y casco
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={checklistDone.reserve}
                onChange={(e) => setChecklistDone((p) => ({ ...p, reserve: e.target.checked }))}
              />
              Paracaídas de reserva y radio verificados
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={checklistDone.weatherBrief}
                onChange={(e) => setChecklistDone((p) => ({ ...p, weatherBrief: e.target.checked }))}
              />
              Evaluación humana presencial de viento y visibilidad en despegue
            </label>
          </div>
        </section>

        {/* Media Delivery & Safety/Settlements */}
        <aside className="space-y-4 lg:col-span-5">
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/65 p-5 text-xs">
            <h3 className="flex items-center gap-2 font-display text-base font-bold">
              <Camera className="h-4 w-4 text-[#60BEDA]" /> Entrega Fotos y Video (WF-040)
            </h3>
            <p className="mt-2 text-[#E6EEF2]/75">
              Los archivos subidos se almacenan privados y se entregan al cliente en Adventure Memories mediante URL firmada.
            </p>
            <button
              type="button"
              onClick={() => setMediaUploaded(true)}
              className="mt-4 w-full rounded-full bg-[#F2C894] py-2.5 font-bold text-[#0a1116]"
            >
              {mediaUploaded ? "✓ Media subida y lista para entrega" : "Simular carga de paquete audiovisual"}
            </button>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/65 p-5 text-xs">
            <h3 className="flex items-center gap-2 font-display text-base font-bold">
              <CloudSun className="h-4 w-4 text-[#F2C894]" /> Liquidaciones (Demo)
            </h3>
            <p className="mt-2 text-[#E6EEF2]/80">
              Tarifa referencia San Félix: {formatCop(220000)} + Adicional media: {formatCop(50000)}.
            </p>
            <p className="mt-2 flex items-start gap-2 rounded-xl bg-[#0a1116] p-3 text-[11px] text-amber-200">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
              <span>Reparto automático bloqueado hasta definir modelo contractual y tributario con la fundadora.</span>
            </p>
          </div>
        </aside>
      </main>
    </div>
  );
}
