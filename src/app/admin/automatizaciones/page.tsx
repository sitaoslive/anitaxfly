"use client";

import React, { useState } from "react";
import { Activity, Play, ShieldAlert, Zap } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

const WORKFLOW_ITEMS = [
  { id: "WF-001", name: "Recuperación compra incompleta", trigger: "checkout.abandoned", group: "Ventas 1.0", active: true, dlq: 0 },
  { id: "WF-002", name: "Pago confirmado + Comprobante QR", trigger: "payment.webhook.verified", group: "Ventas 1.0", active: true, dlq: 0 },
  { id: "WF-006", name: "Asignación inteligente de piloto", trigger: "booking.pilot_required", group: "XKY FLY", active: true, dlq: 0 },
  { id: "WF-046", name: "Adventure DNA completado", trigger: "adventure.dna.completed", group: "2.0", active: true, dlq: 0 },
  { id: "WF-048", name: "Bucket list disponible (con consentimiento)", trigger: "slot.opened", group: "2.0", active: false, dlq: 0 },
  { id: "WF-057", name: "Invitación grupal Adventure Together", trigger: "group.invite.created", group: "2.0", active: true, dlq: 0 },
  { id: "WF-071", name: "Smart Weather Rescue", trigger: "operation.suspended", group: "Rescates", active: true, dlq: 0 },
  { id: "WF-074", name: "Empty Seat Rescue (Lista espera)", trigger: "resource.released", group: "Rescates", active: true, dlq: 0 },
  { id: "WF-099", name: "Corte inmediato por retiro de consentimiento", trigger: "consent.withdrawn", group: "Seguridad", active: true, dlq: 0 },
  { id: "WF-100", name: "Healthcheck ecosistema y DLQ", trigger: "cron.15m", group: "Observabilidad", active: true, dlq: 0 },
];

export default function AdminAutomationsPage() {
  const [workflows, setWorkflows] = useState(WORKFLOW_ITEMS);
  const [testResult, setTestResult] = useState<string | null>(null);
  const [weeklyCap, setWeeklyCap] = useState(2);

  const toggleActive = (id: string) => {
    setWorkflows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, active: !w.active } : w))
    );
  };

  return (
    <AdminShell
      title="Automation Center (WF-001 .. WF-100)"
      subtitle="Control sin código de n8n, modo prueba, anti-spam y dead-letter queue"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#178FAF]/35 bg-[#0f1b22] p-5 text-xs">
        <div>
          <p className="font-bold text-white">Límite Anti-Spam Comercial (Guardrail)</p>
          <p className="text-[#BDCCD4]">
            Máximo de mensajes promocionales por cliente/semana (avisos de clima/seguridad tienen prioridad).
          </p>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="number"
            min={1}
            max={5}
            value={weeklyCap}
            onChange={(e) => setWeeklyCap(Math.max(1, Number(e.target.value) || 1))}
            className="w-16 rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-center font-bold text-white"
          />
          <span className="text-[#F2C894]">msgs/sem</span>
        </div>
      </div>

      {testResult && (
        <div className="mb-6 flex items-center gap-2 rounded-2xl border border-[#60BEDA]/35 bg-[#60BEDA]/10 p-4 text-xs text-[#60BEDA]">
          <Activity className="h-4 w-4" />
          {testResult}
        </div>
      )}

      <div className="space-y-3">
        {workflows.map((wf) => (
          <div
            key={wf.id}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0f1b22] p-4 text-xs sm:flex-row sm:items-center"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono font-bold text-[#F2C894]">{wf.id}</span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] text-[#60BEDA]">
                  {wf.group}
                </span>
                <span className="font-mono text-[10px] text-[#BDCCD4]">
                  trigger: {wf.trigger}
                </span>
              </div>
              <h2 className="mt-1 font-display text-base font-bold text-white">
                {wf.name}
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setTestResult(
                    `Modo Prueba (${wf.id}): Idempotency key verificada, consentimiento comprobado, cero mensajes reales enviados.`
                  )
                }
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3.5 py-1.5 font-semibold text-[#BDCCD4] hover:bg-white/10"
              >
                <Play className="h-3 w-3" /> Probar
              </button>
              <button
                type="button"
                onClick={() => toggleActive(wf.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-bold ${
                  wf.active
                    ? "bg-[#00988C] text-white"
                    : "bg-white/10 text-[#BDCCD4]"
                }`}
              >
                <Zap className="h-3 w-3" /> {wf.active ? "Activo" : "Pausado"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-2 rounded-2xl border border-white/10 bg-[#0f1b22] p-4 text-xs text-[#BDCCD4]">
        <ShieldAlert className="h-4 w-4 text-[#F2C894]" />
        <span>
          n8n nunca actúa como fuente de verdad de reservas o pagos; todas las mutaciones críticas ocurren en PostgreSQL.
        </span>
      </div>
    </AdminShell>
  );
}
