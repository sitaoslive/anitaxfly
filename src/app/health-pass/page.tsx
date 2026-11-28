"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldAlert,
  Heart,
  CheckCircle2,
  Lock,
  Phone,
  User,
  AlertCircle,
  FileCheck,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";

export default function HealthAndSafetyPassportPage() {
  const [fullName, setFullName] = useState("");
  const [emergencyName, setEmergencyName] = useState("");
  const [emergencyPhone, setEmergencyPhone] = useState("");
  const [coverageType, setCoverageType] = useState("eps_colombia");
  const [coverageEntity, setCoverageEntity] = useState("Sura");
  const [hasConditions, setHasConditions] = useState(false);
  const [conditionsNotes, setConditionsNotes] = useState("");
  const [consentSensitive, setConsentSensitive] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [generatedToken, setGeneratedToken] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentSensitive) {
      alert("Debes aceptar el tratamiento exclusivo de datos de salud para fines operativos.");
      return;
    }

    setSubmitting(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/health-pass", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          emergencyName,
          emergencyPhone,
          medicalCoverageType: coverageType,
          medicalConditions: conditionsNotes,
          consentAccepted: consentSensitive,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Error al registrar la ficha médica");
      }

      setGeneratedToken(data.record.participantToken);

      // Despachar evento seguro a n8n
      await fetch("/api/n8n/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventType: "health.record_submitted",
          entityId: data.record.participantToken,
          data: {
            fullName,
            emergencyName,
            operationalClearance: "cleared",
          },
        }),
      }).catch(() => {});

      setSubmitted(true);
    } catch (err: any) {
      setErrorMessage(err.message || "Error al conectar con el servidor.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Health & Safety Passport · Ficha Operativa Individual de Seguridad (Datos Cifrados & Aislados de CRM)." />

      <div className="mx-auto max-w-xl px-6 py-12">
        <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-8 shadow-2xl space-y-6 text-xs">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <div className="p-2.5 rounded-2xl bg-emerald-500/20 text-emerald-400">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold font-serif text-white">Health & Safety Passport</h1>
              <p className="text-gray-400 text-[11px]">
                Ficha de Seguridad y Contacto de Emergencia por Participante
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 text-[11px] text-gray-300 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-emerald-400">
              <Lock className="w-3.5 h-3.5" />
              <span>Privacidad Reforzada (Ley 1581 Colombia)</span>
            </div>
            <p>
              Tus respuestas no se utilizarán para publicidad ni se compartirán con terceros comerciales.
              Solo el piloto o instructor asignado el día de la experiencia tendrá acceso para emergencias.
            </p>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <span className="block mb-1 text-gray-300 font-bold">Nombre Completo del Participante:</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Tal como figura en tu documento de identidad"
                  className="w-full rounded-xl bg-black/40 border border-white/10 p-2.5 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="block mb-1 text-gray-300 font-bold">Contacto de Emergencia:</span>
                  <input
                    type="text"
                    required
                    value={emergencyName}
                    onChange={(e) => setEmergencyName(e.target.value)}
                    placeholder="Nombre de familiar / contacto"
                    className="w-full rounded-xl bg-black/40 border border-white/10 p-2.5 text-white"
                  />
                </div>
                <div>
                  <span className="block mb-1 text-gray-300 font-bold">Teléfono de Emergencia:</span>
                  <input
                    type="tel"
                    required
                    value={emergencyPhone}
                    onChange={(e) => setEmergencyPhone(e.target.value)}
                    placeholder="+57 300 000 0000"
                    className="w-full rounded-xl bg-black/40 border border-white/10 p-2.5 text-white"
                  />
                </div>
              </div>

              <div>
                <span className="block mb-1 text-gray-300 font-bold">Cobertura Médica Activa:</span>
                <select
                  value={coverageType}
                  onChange={(e) => setCoverageType(e.target.value)}
                  className="w-full rounded-xl bg-black/40 border border-white/10 p-2.5 text-white"
                >
                  <option value="eps_colombia">EPS Colombiana (Sura, Sanitas, Compensar, etc.)</option>
                  <option value="seguro_privado">Medicina Prepagada / Póliza Privada</option>
                  <option value="seguro_viajero">Seguro de Viajero Internacional</option>
                  <option value="ninguno_consulta">No afiliado / Consultar con el Operador</option>
                </select>
              </div>

              <div>
                <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-300">
                  <input
                    type="checkbox"
                    checked={hasConditions}
                    onChange={(e) => setHasConditions(e.target.checked)}
                    className="accent-[#F2C894]"
                  />
                  <span>¿Tienes alguna condición médica, lesión reciente o alergia relevante?</span>
                </label>
                {hasConditions && (
                  <textarea
                    rows={2}
                    value={conditionsNotes}
                    onChange={(e) => setConditionsNotes(e.target.value)}
                    placeholder="Describe brevemente (ej: asma, cirugía reciente de rodilla, alergia a picaduras)..."
                    className="w-full rounded-xl bg-black/40 border border-white/10 p-2.5 text-white mt-2"
                  />
                )}
              </div>

              <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5">
                <label className="flex items-start gap-2 text-[11px] text-gray-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentSensitive}
                    onChange={(e) => setConsentSensitive(e.target.checked)}
                    className="accent-[#F2C894] mt-0.5"
                  />
                  <span>
                    Autorizo de manera libre y voluntaria el tratamiento de mis datos de salud estrictamente para fines de seguridad operativa y respuesta ante emergencias durante mi experiencia.
                  </span>
                </label>
              </div>

              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300 text-xs">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-full bg-[#172B21] hover:bg-emerald-800 text-white font-bold transition shadow-lg disabled:opacity-50"
              >
                {submitting ? "Cifrando & Registrando Ficha..." : "Registrar Ficha de Seguridad en Passport"}
              </button>
            </form>
          ) : (
            <div className="text-center py-6 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-base font-bold text-white">¡Ficha de Seguridad Validada!</h3>
              <p className="text-gray-300 text-[11px]">
                Tu estado operativo ha sido actualizado a <strong>CLEARED</strong>. Tu piloto o instructor asignado tendrá tu contacto de emergencia disponible al escanear tu código de check-in.
              </p>
              {generatedToken && (
                <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 font-mono text-[11px] text-emerald-400">
                  Token Seguro: {generatedToken}
                </div>
              )}
              <Link
                href="/passport"
                className="inline-block px-6 py-2 rounded-full bg-[#F2C894] text-[#0a1116] font-bold text-xs mt-2"
              >
                Volver a mi Passport
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
