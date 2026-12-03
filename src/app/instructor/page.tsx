"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ClipboardList,
  Wrench,
  XCircle,
  User,
  ShieldCheck,
  Star,
  Award,
  AlertTriangle,
  Clock,
  Sparkles,
  Phone,
  FileCheck,
  Check,
  DollarSign,
  ChevronRight,
  Flame,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { formatCop } from "@/lib/domain/types";
import { OperatorListingManager } from "@/components/ops/OperatorListingManager";
import { LiveBookingsDispatchPanel } from "@/components/ops/LiveBookingsDispatchPanel";

export default function InstructorOSPage() {
  const [attendance, setAttendance] = useState<"pending" | "present" | "absent">("pending");
  const [sessionConsumed, setSessionConsumed] = useState(false);

  // Student Evaluation Rubric
  const [clutchControlRating, setClutchControlRating] = useState(4);
  const [corneringVisionRating, setCorneringVisionRating] = useState(3);
  const [brakingRating, setBrakingRating] = useState(4);
  const [skillNote, setSkillNote] = useState(
    "Excelente progreso en punto de fricción del embrague. Se recomienda reforzar mirada hacia la salida de la curva antes de inclinar."
  );

  // Gear & Safety Check
  const [gearChecklist, setGearChecklist] = useState({
    helmetCertified: true,
    jacketProtections: true,
    glovesAndBoots: true,
    epsActive: true,
  });

  // Motorcycle Fleet Health
  const [maintenanceReported, setMaintenanceReported] = useState(false);
  const [maintenanceNotes, setMaintenanceNotes] = useState("");
  const [rubricPublished, setRubricPublished] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4500);
  };

  const allGearVerified = Object.values(gearChecklist).every(Boolean);

  const handleRegisterAttendance = (status: "present" | "absent") => {
    if (status === "present" && !allGearVerified) {
      notify("Seguridad en pista: verifica los 4 elementos de protección y EPS antes de iniciar la clase.");
      return;
    }
    setAttendance(status);
    if (status === "present") {
      setSessionConsumed(true);
      notify("Asistencia confirmada. Se consumió 1 sesión del bono y se registró en el Adventure Passport.");
    } else {
      notify("Falta registrada en la bitácora del alumno.");
    }
  };

  const handlePublishEvaluation = () => {
    setRubricPublished(true);
    notify(
      `Evaluación publicada en Adventure Passport (Embrague ${clutchControlRating}/5 · Curva ${corneringVisionRating}/5 · Frenado ${brakingRating}/5).`
    );
  };

  const handleReportMaintenance = (e: React.FormEvent) => {
    e.preventDefault();
    setMaintenanceReported(true);
    notify("Novedad mecánica reportada. La Moto #03 queda bloqueada en Super Admin hasta revisión.");
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Cero a Cien Instructor OS 4.0 · Gestión de Clases de Moto, Rúbrica de Habilidades, Flota y Seguridad en Pista." />

      {toast && (
        <div className="fixed top-4 right-4 z-50 rounded-2xl border border-emerald-500/40 bg-[#172B21] px-5 py-3 text-xs font-bold text-emerald-300 shadow-2xl flex items-center gap-2 max-w-md">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* TOP HEADER */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0f1b22]/95 backdrop-blur-xl px-6 py-4 shadow-xl">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-[#D1B77A]/20 border border-[#D1B77A]/40 flex items-center justify-center text-[#D1B77A]">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#D1B77A]">
                  Cero a Cien · Instructor OS
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                  En Pista
                </span>
              </div>
              <h1 className="text-xl font-bold font-serif text-white">Instructor Mateo Ramírez · Pista Medellín</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/cero-a-cien"
              className="px-4 py-2 rounded-full border border-white/15 text-xs font-bold text-white hover:bg-white/10 transition"
            >
              Portal Cero a Cien
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-6">
        {/* ACTIVE SESSION CARD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* STUDENT & CLASS CONTROL (COL 1-7) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 font-bold text-lg font-serif">
                    SR
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#D1B77A] uppercase tracking-wider">
                      Alumno Asignado · 10:00 a. m. – 12:30 p. m.
                    </span>
                    <h3 className="text-lg font-bold text-white">Santiago Restrepo Ochoa</h3>
                    <p className="text-xs text-gray-400">Programa Cero a Cien (Sesión 2 de 4) · Pista Escuela</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="px-3 py-1 rounded-full bg-[#D1B77A]/20 text-[#D1B77A] text-xs font-bold border border-[#D1B77A]/30">
                    Moto #03 (CB190R)
                  </span>
                </div>
              </div>

              {/* SAFETY & GEAR CHECKLIST (INTERACTIVE) */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center justify-between">
                  <span>Equipamiento de Protección & EPS del Alumno</span>
                  <span className={`font-mono text-[10px] ${allGearVerified ? "text-emerald-400" : "text-amber-400"}`}>
                    {Object.values(gearChecklist).filter(Boolean).length}/4 Verificados
                  </span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {[
                    { key: "helmetCertified", label: "Casco Certificado ECE 22.06" },
                    { key: "jacketProtections", label: "Chaqueta con Protecciones CE" },
                    { key: "glovesAndBoots", label: "Guantes & Calzado Alto" },
                    { key: "epsActive", label: "Póliza Médica EPS Activa" },
                  ].map((item) => {
                    const k = item.key as keyof typeof gearChecklist;
                    return (
                      <label
                        key={item.key}
                        className="p-2.5 rounded-xl bg-[#0a1116] border border-white/5 hover:border-white/20 flex items-center gap-2 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={gearChecklist[k]}
                          onChange={(e) => setGearChecklist({ ...gearChecklist, [k]: e.target.checked })}
                          className="accent-emerald-400 h-4 w-4 rounded"
                        />
                        <span className="text-gray-300 text-[11px]">{item.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* ATTENDANCE BUTTONS */}
              <div className="p-4 rounded-2xl bg-[#0a1116] border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Registro de Asistencia del Alumno:</span>
                  {sessionConsumed && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold font-mono">
                      Sesión #2 Descontada
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleRegisterAttendance("present")}
                    className={`py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition ${
                      attendance === "present"
                        ? "bg-emerald-400 text-[#0a1116] shadow-lg"
                        : "bg-white/10 text-white hover:bg-emerald-500/20 hover:text-emerald-300"
                    }`}
                  >
                    <Check className="h-4 w-4" /> Asistencia Confirmada
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRegisterAttendance("absent")}
                    className={`py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition ${
                      attendance === "absent"
                        ? "bg-rose-500 text-white shadow-lg"
                        : "bg-white/10 text-white hover:bg-rose-500/20 hover:text-rose-300"
                    }`}
                  >
                    <XCircle className="h-4 w-4" /> Registrar Falta
                  </button>
                </div>
              </div>

              {/* SKILLS EVALUATION RUBRIC */}
              <div className="space-y-4 pt-2 border-t border-white/10">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  Rúbrica de Habilidades de la Sesión
                </h4>

                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between p-3 rounded-2xl bg-[#0a1116] border border-white/5">
                    <span className="text-gray-300">1. Control de Embrague & Zona de Fricción</span>
                    <div className="flex gap-1 text-[#D1B77A]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setClutchControlRating(star)}
                          className={star <= clutchControlRating ? "text-[#D1B77A]" : "text-gray-600"}
                        >
                          <Star className="h-4 w-4 fill-current" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-2xl bg-[#0a1116] border border-white/5">
                    <span className="text-gray-300">2. Mirada Periférica & Trazada en Curva</span>
                    <div className="flex gap-1 text-[#D1B77A]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setCorneringVisionRating(star)}
                          className={star <= corneringVisionRating ? "text-[#D1B77A]" : "text-gray-600"}
                        >
                          <Star className="h-4 w-4 fill-current" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-2xl bg-[#0a1116] border border-white/5">
                    <span className="text-gray-300">3. Frenado Combinado Progresivo (70/30)</span>
                    <div className="flex gap-1 text-[#D1B77A]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setBrakingRating(star)}
                          className={star <= brakingRating ? "text-[#D1B77A]" : "text-gray-600"}
                        >
                          <Star className="h-4 w-4 fill-current" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* OBSERVATIONS TEXTAREA */}
                <div>
                  <label className="block text-gray-400 font-bold text-xs mb-1.5 flex items-center gap-1.5">
                    <ClipboardList className="h-4 w-4 text-[#D1B77A]" /> Retroalimentación para el Pasaporte del Alumno
                  </label>
                  <textarea
                    rows={3}
                    value={skillNote}
                    onChange={(e) => {
                      setSkillNote(e.target.value);
                      setRubricPublished(false);
                    }}
                    className="w-full p-3 bg-[#0a1116] border border-white/15 rounded-2xl text-white text-xs focus:border-[#D1B77A] focus:outline-none"
                  />
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[10px] text-gray-500">
                      Esta evaluación se sincroniza con el Adventure Passport del alumno.
                    </p>
                    <button
                      type="button"
                      onClick={handlePublishEvaluation}
                      className={`rounded-full px-5 py-2 text-xs font-extrabold transition ${
                        rubricPublished
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30"
                          : "bg-[#D1B77A] text-[#0a1116] hover:bg-white shadow-lg"
                      }`}
                    >
                      {rubricPublished ? "✓ Evaluación Publicada en Passport" : "Guardar & Publicar Evaluación"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ASIDE: FLEET HEALTH & INSTRUCTOR WALLET (COL 8-12) */}
          <div className="lg:col-span-5 space-y-6">
            {/* MOTORCYCLE FLEET HEALTH & MAINTENANCE REPORTING */}
            <div className="p-6 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-amber-400/20 text-amber-300">
                  <Wrench className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">Estado Mecánico: Moto Escuela #03</h3>
                  <p className="text-[11px] text-gray-400">Honda CB190R · Kilometraje: 12,450 km</p>
                </div>
              </div>

              {maintenanceReported ? (
                <div className="p-4 rounded-2xl bg-amber-500/15 border border-amber-400/30 text-xs text-amber-200 space-y-2.5">
                  <span className="font-bold flex items-center gap-1.5">
                    <AlertTriangle className="h-4 w-4" /> Novedad Reportada al Taller
                  </span>
                  <p className="text-[11px]">
                    {maintenanceNotes || "La moto ha sido puesta en revisión técnica. Super Admin fue alertado."}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setMaintenanceReported(false);
                      setMaintenanceNotes("");
                      notify("Moto #03 marcada como revisada y disponible para clases.");
                    }}
                    className="rounded-full bg-emerald-400 px-3.5 py-1.5 text-[11px] font-extrabold text-[#0a1116] hover:bg-white"
                  >
                    ✓ Marcar Moto Reparada y Activa
                  </button>
                </div>
              ) : (
                <form onSubmit={handleReportMaintenance} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-gray-400 mb-1">Reportar novedad mecánica o desgaste:</label>
                    <input
                      type="text"
                      placeholder="Ej: Tensión de embrague baja, maneta con juego..."
                      value={maintenanceNotes}
                      onChange={(e) => setMaintenanceNotes(e.target.value)}
                      className="w-full p-2.5 bg-[#0a1116] border border-white/10 rounded-xl text-white text-xs placeholder-gray-500 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl border border-amber-400/40 text-amber-300 font-bold hover:bg-amber-400/10 transition"
                  >
                    Bloquear Moto para Mantenimiento
                  </button>
                </form>
              )}
            </div>

            {/* INSTRUCTOR LIQUIDATION WALLET */}
            <div className="p-6 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-400 flex items-center gap-1.5">
                  <DollarSign className="h-4 w-4 text-emerald-400" /> Billetera de Instructor
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                  Bancolombia
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#0a1116] border border-white/5 space-y-1.5">
                <span className="text-[10px] text-gray-400">Total Liquidable Semana Actual:</span>
                <h3 className="text-2xl font-extrabold font-mono text-white">{formatCop(920000)}</h3>
                <p className="text-[10px] text-gray-500">8 Clases completadas esta semana</p>
              </div>

              <div className="space-y-1.5 text-xs text-gray-400">
                <div className="flex justify-between">
                  <span>Tarifa por Sesión de Pista (2.5h):</span>
                  <span className="text-white font-mono">{formatCop(115000)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Bono por Calificación 5 Estrellas:</span>
                  <span className="text-emerald-400 font-mono">+$25.000 COP</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ALUMNOS EN VIVO DESDE /CHECKOUT + GESTIÓN DE CLASES DE MOTO */}
        <LiveBookingsDispatchPanel role="instructor" />
        <OperatorListingManager mode="instructor" ownerName="Instructor Mateo Ramírez" />
      </main>
    </div>
  );
}
