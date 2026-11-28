"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ClipboardList, Wrench, XCircle } from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";

export default function InstructorOSPage() {
  const [attendance, setAttendance] = useState<"pending" | "present" | "absent">("pending");
  const [skillNote, setSkillNote] = useState(
    "Buen control de embrague en baja velocidad; reforzar mirada en giro cerrado."
  );
  const [maintenanceReported, setMaintenanceReported] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA]">
      <DemoDisclaimerStrip context="Instructor OS (Prototipo #14) · Acceso restringido únicamente a alumnos y motos asignadas al instructor." />

      <header className="border-b border-white/10 bg-[#0f1b22] px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F2C894]">
              Cero a Cien · Instructor OS
            </p>
            <h1 className="font-display text-2xl font-bold">Agenda del Día (Demo)</h1>
          </div>
          <Link
            href="/admin"
            className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold hover:bg-white/10"
          >
            Command Center
          </Link>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-8 sm:px-8 lg:grid-cols-12">
        <section className="space-y-5 rounded-3xl border border-white/10 bg-[#0f1b22]/65 p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <div>
              <span className="rounded-full bg-[#F2C894]/20 px-3 py-0.5 text-[10px] font-bold text-[#F2C894]">
                Sesión 2 de 4 · Programa Cero a Cien
              </span>
              <h2 className="mt-2 font-display text-xl font-bold">
                Alumno Demo · Moto Academia #03
              </h2>
              <p className="text-xs text-[#E6EEF2]/75">
                10:00 a. m. – 12:30 p. m. · Pista Escuela Medellín
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 border-y border-white/10 py-4">
            <button
              type="button"
              onClick={() => setAttendance("present")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold ${
                attendance === "present"
                  ? "bg-emerald-400 text-[#0a1116]"
                  : "border border-white/15 text-[#E6EEF2]"
              }`}
            >
              <CheckCircle2 className="h-4 w-4" /> Registrar Asistencia (Consume sesión)
            </button>
            <button
              type="button"
              onClick={() => setAttendance("absent")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold ${
                attendance === "absent"
                  ? "bg-rose-400 text-[#0a1116]"
                  : "border border-white/15 text-[#E6EEF2]"
              }`}
            >
              <XCircle className="h-4 w-4" /> Registrar Ausencia
            </button>
          </div>

          <div>
            <label className="mb-2 flex items-center gap-2 text-xs font-bold text-[#F2C894]">
              <ClipboardList className="h-4 w-4" /> Evaluación y observaciones para el alumno
            </label>
            <textarea
              rows={3}
              value={skillNote}
              onChange={(e) => setSkillNote(e.target.value)}
              className="w-full rounded-2xl border border-white/15 bg-[#0a1116] p-3 text-xs text-white"
            />
            <p className="mt-2 text-[11px] text-[#E6EEF2]/65">
              Nota: La aprobación de habilidades pertenece siempre al instructor autorizado y genera constancia interna, nunca licencia de tránsito oficial.
            </p>
          </div>
        </section>

        <aside className="space-y-4 lg:col-span-5">
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/65 p-6 text-xs">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold">
              <Wrench className="h-4 w-4 text-[#60BEDA]" /> Reportar novedad de moto
            </h3>
            <p className="mt-2 text-[#E6EEF2]/75">
              Si reportas una falla mecánica en Moto #03, el sistema dispara alerta de mantenimiento y bloquea su asignación futura automáticamente (WF-042).
            </p>
            <button
              type="button"
              onClick={() => setMaintenanceReported(true)}
              className="mt-4 w-full rounded-full border border-amber-300/40 bg-amber-500/15 py-2.5 font-bold text-amber-200"
            >
              {maintenanceReported
                ? "✓ Novedad reportada (Moto en revisión)"
                : "Reportar mantenimiento Moto #03"}
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
}
