"use client";

import React, { useState } from "react";
import { CloudLightning, RefreshCw, ShieldCheck, Users } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { FLYING_SITES_DEMO } from "@/lib/data/demo-catalog";
import { formatCop } from "@/lib/domain/types";
import { rankRescueAlternatives } from "@/lib/domain/adventure-2-0";

export default function AdminRescuesPage() {
  const [selectedRescueId, setSelectedRescueId] = useState<string | null>(null);
  const [waitlistOffered, setWaitlistOffered] = useState(false);

  const alternatives = rankRescueAlternatives(FLYING_SITES_DEMO, 220000);

  return (
    <AdminShell
      title="Smart Weather Rescue & Empty Seat Rescue"
      subtitle="Recuperación operativa automatizada preservando derechos de devolución y lista de espera"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Smart Weather Rescue */}
        <section className="space-y-4 rounded-3xl border border-white/10 bg-[#0f1b22]/70 p-6 lg:col-span-7">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#60BEDA]">
            <CloudLightning className="h-4 w-4" /> Smart Weather Rescue (WF-071 / WF-072)
          </div>
          <h2 className="font-display text-2xl font-bold text-white">
            Alternativas para reserva afectada en San Félix
          </h2>
          <p className="text-xs text-[#E6EEF2]/75">
            Activado tras suspensión humana por responsable operativo. Nunca evalúa seguridad aérea por ranking ni oculta la opción de devolución.
          </p>

          <div className="space-y-2.5">
            {alternatives.map((alt) => (
              <button
                key={alt.id}
                type="button"
                onClick={() => setSelectedRescueId(alt.id)}
                className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left text-xs transition ${
                  selectedRescueId === alt.id
                    ? "border-[#F2C894] bg-[#F2C894]/15"
                    : "border-white/10 bg-[#0a1116] hover:border-white/30"
                }`}
              >
                <div>
                  <p className="font-bold text-white">{alt.label}</p>
                  <p className="mt-0.5 text-[#E6EEF2]/65">
                    Capacidad verificada: {alt.availableCapacity === 999 ? "Ilimitada según política" : `${alt.availableCapacity} cupos`}
                  </p>
                </div>
                <span className="font-mono font-bold text-[#F2C894]">
                  {alt.priceDeltaCop === 0 ? "$0" : formatCop(alt.priceDeltaCop)}
                </span>
              </button>
            ))}
          </div>

          {selectedRescueId && (
            <div className="rounded-2xl border border-emerald-400/35 bg-emerald-500/15 p-4 text-xs text-emerald-100">
              Opción seleccionada ({selectedRescueId}). El backend validaría recursos atómicamente, liberaría el slot suspendido y registraría auditoría.
            </div>
          )}
        </section>

        {/* Empty Seat Rescue + Business Inbox */}
        <aside className="space-y-5 lg:col-span-5">
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/70 p-6 text-xs">
            <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-[#F2C894]">
              <RefreshCw className="h-4 w-4" /> Empty Seat Rescue (WF-074)
            </div>
            <h3 className="mt-2 font-display text-lg font-bold text-white">
              1 cupo liberado · Experiencia Cero a Cien
            </h3>
            <p className="mt-1 text-[#E6EEF2]/75">
              Para evitar sobreventa, se ofrece en orden a 1 candidato a la vez con bloqueo temporal (hold TTL).
            </p>
            <button
              type="button"
              onClick={() => setWaitlistOffered(true)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F2C894] py-2.5 font-bold text-[#0a1116]"
            >
              <Users className="h-4 w-4" />
              {waitlistOffered
                ? "✓ Oferta enviada al siguiente en lista de espera"
                : "Ofrecer cupo a lista de espera"}
            </button>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/70 p-6 text-xs">
            <p className="flex items-center gap-2 font-bold text-white">
              <ShieldCheck className="h-4 w-4 text-[#60BEDA]" /> Business Inbox (Gestión por Excepciones)
            </p>
            <ul className="mt-3 space-y-2 text-[#E6EEF2]/80">
              <li className="rounded-xl bg-[#0a1116] p-3">
                <span className="text-[10px] font-bold text-amber-300">PRIORIDAD ALTA</span>
                <p className="mt-0.5 font-semibold text-white">2 documentos de pilotos pendientes de revisión</p>
              </li>
              <li className="rounded-xl bg-[#0a1116] p-3">
                <span className="text-[10px] font-bold text-[#60BEDA]">DEMANDA DETECTADA</span>
                <p className="mt-0.5 font-semibold text-white">Interés de expansión registrado en Cocorná y Roldanillo</p>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </AdminShell>
  );
}
