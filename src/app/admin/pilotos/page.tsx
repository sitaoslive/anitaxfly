"use client";

import React, { useState } from "react";
import { CheckCircle2, FileWarning, Send, ShieldAlert, UserPlus, XCircle } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { COLLABORATORS_DEMO } from "@/lib/data/demo-catalog";
import { isCollaboratorEligibleForSite } from "@/lib/domain/booking-engine";
import { CollaboratorDemo } from "@/lib/domain/types";

export default function AdminPilotsPage() {
  const [collaborators, setCollaborators] = useState<CollaboratorDemo[]>(COLLABORATORS_DEMO);
  const [inviteMessage, setInviteMessage] = useState<string | null>(null);

  const approveDocs = (id: string) => {
    setCollaborators((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: "active_demo", docsStatus: "Aprobada (Demo)", eligibility: true }
          : c
      )
    );
  };

  const suspendCollab = (id: string) => {
    setCollaborators((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: "suspended", eligibility: false } : c
      )
    );
  };

  return (
    <AdminShell
      title="Gestor de Pilotos, Instructores y Operadores"
      subtitle="Invitaciones seguras, documentación privada y motor de elegibilidad"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0f1b22]/70 p-5">
        <div className="text-xs">
          <p className="font-bold text-white">Onboarding sin código</p>
          <p className="text-[#E6EEF2]/75">
            Los archivos de identidad, licencias y pólizas permanecen privados (Signed URLs). Si un documento vence o falta aprobación, la elegibilidad se bloquea automáticamente.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setInviteMessage("Enlace seguro de onboarding generado con expiración de 48h (Simulación Demo).")
          }
          className="inline-flex items-center gap-2 rounded-full bg-[#F2C894] px-5 py-2.5 text-xs font-bold text-[#0a1116]"
        >
          <UserPlus className="h-4 w-4" /> Invitar Piloto / Instructor
        </button>
      </div>

      {inviteMessage && (
        <div className="mb-6 flex items-center gap-2 rounded-2xl border border-[#F2C894]/35 bg-[#F2C894]/10 p-4 text-xs text-[#F2C894]">
          <Send className="h-4 w-4" />
          {inviteMessage}
        </div>
      )}

      <div className="space-y-4">
        {collaborators.map((col) => {
          const check = isCollaboratorEligibleForSite(col, col.sites[0] ?? "");
          return (
            <div
              key={col.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0f1b22]/60 p-5 lg:flex-row lg:items-center"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#60BEDA]">
                    {col.role}
                  </span>
                  <h2 className="font-display text-lg font-bold text-white">
                    {col.fullName}
                  </h2>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                      check.eligible
                        ? "bg-emerald-500/15 text-emerald-200"
                        : "bg-amber-500/15 text-amber-200"
                    }`}
                  >
                    {check.eligible ? "Elegible para asignación" : check.reason}
                  </span>
                </div>
                <p className="text-xs text-[#E6EEF2]/75">
                  Ciudad: {col.city} · Ubicaciones: {col.sites.join(", ")} · Documentación: <strong>{col.docsStatus}</strong>
                </p>
                <p className="text-[11px] text-[#E6EEF2]/55">{col.demoDisclaimer}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => approveDocs(col.id)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400 px-4 py-2 text-xs font-bold text-[#0a1116]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Aprobar Docs
                </button>
                <button
                  type="button"
                  onClick={() => suspendCollab(col.id)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/40 px-4 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/15"
                >
                  <XCircle className="h-3.5 w-3.5" /> Suspender
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-300/25 bg-amber-500/10 p-4 text-xs text-amber-100">
        <FileWarning className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
        <div>
          <p className="font-bold">Regla de seguridad crítica</p>
          <p className="mt-0.5">
            Ni siquiera una asignación manual del coordinador puede asignar un piloto con licencia, seguro o certificado médico vencido o sin aprobar.
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-[11px] text-[#E6EEF2]/60">
        <ShieldAlert className="h-3.5 w-3.5 text-[#F2C894]" />
        <span>Auditoría de aprobaciones y rechazos registrada en <code>audit_logs</code>.</span>
      </div>
    </AdminShell>
  );
}
