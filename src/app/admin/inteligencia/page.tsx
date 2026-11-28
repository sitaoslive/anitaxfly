"use client";

import React, { useState } from "react";
import { Bot, Compass, TrendingUp } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { computeCityExpansionScore } from "@/lib/domain/wave-engines";

const EXECUTIVE_QA = [
  {
    q: "¿Cuánto vendimos esta semana y cuál es el servicio más rentable?",
    a: "Entorno prototipo sin ventas reales aún ($0 COP). Al conectar Wompi + PostgreSQL se calculará separando volumen bruto marketplace vs ingresos propios y costos por servicio.",
    source: "orders + payments + products (Pendiente Fase 06)",
  },
  {
    q: "¿Qué pilotos tienen documentos próximos a vencer?",
    a: "1 perfil demo simulado (Piloto Demo B · 12 días) y 2 perfiles pendientes de revisión documental (bloqueados automáticamente para asignación).",
    source: "professional_documents (Demo)",
  },
  {
    q: "¿Qué ciudad muestra mayor oportunidad de expansión sin oferta activa?",
    a: "Cocorná y Roldanillo concentran la mayor combinación de interés territorial y voladeros objetivo del brief, pero permanecen bloqueados hasta validar operador y seguros.",
    source: "City Expansion Intelligence (Demo)",
  },
];

const EXPANSION_CANDIDATES = [
  computeCityExpansionScore({
    city: "Cocorná",
    department: "Antioquia",
    demandSignals: 82,
    availableResources: 45,
    partnerInterest: 65,
    operationalComplexity: 35,
    sourceNote: "Brief v1.0 + solicitudes demo",
  }),
  computeCityExpansionScore({
    city: "Roldanillo",
    department: "Valle del Cauca",
    demandSignals: 88,
    availableResources: 50,
    partnerInterest: 75,
    operationalComplexity: 40,
    sourceNote: "Brief v1.0 + turismo térmico",
  }),
  computeCityExpansionScore({
    city: "Bucaramanga",
    department: "Santander",
    demandSignals: 74,
    availableResources: 40,
    partnerInterest: 55,
    operationalComplexity: 45,
    sourceNote: "Brief v1.0",
  }),
];

export default function AdminIntelligencePage() {
  const [selectedQuestionIdx, setSelectedQuestionIdx] = useState(0);

  return (
    <AdminShell
      title="AI CEO Assistant & Expansion Intelligence"
      subtitle="Consultas ejecutivas con fuentes explícitas + Expansion Score explicable"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* AI CEO Assistant */}
        <section className="space-y-4 rounded-3xl border border-[#178FAF]/35 bg-[#0f1b22] p-6 lg:col-span-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#60BEDA]">
            <Bot className="h-4 w-4" /> AI CEO Assistant (Tool-grounded)
          </div>
          <div className="space-y-2">
            {EXECUTIVE_QA.map((item, idx) => (
              <button
                key={item.q}
                type="button"
                onClick={() => setSelectedQuestionIdx(idx)}
                className={`w-full rounded-xl border p-3 text-left text-xs font-semibold transition ${
                  selectedQuestionIdx === idx
                    ? "border-[#F2C894] bg-[#F2C894]/15 text-white"
                    : "border-white/10 bg-[#0a1116] text-[#BDCCD4]"
                }`}
              >
                {item.q}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0a1116] p-4 text-xs">
            <p className="font-bold text-[#F2C894]">Respuesta verificada (Sin inventar datos):</p>
            <p className="mt-2 leading-relaxed text-white">
              {EXECUTIVE_QA[selectedQuestionIdx].a}
            </p>
            <p className="mt-3 text-[10px] text-[#60BEDA]">
              Fuente interna: {EXECUTIVE_QA[selectedQuestionIdx].source}
            </p>
          </div>
        </section>

        {/* City Expansion Score */}
        <section className="space-y-4 rounded-3xl border border-white/10 bg-[#0f1b22] p-6 lg:col-span-6">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F2C894]">
              <Compass className="h-4 w-4" /> City Expansion Score (Explicable)
            </span>
            <span className="text-[10px] text-[#BDCCD4]">No auto-autoriza apertura</span>
          </div>

          <div className="space-y-3">
            {EXPANSION_CANDIDATES.map((c) => (
              <div
                key={c.city}
                className="rounded-2xl border border-white/10 bg-[#0a1116] p-4 text-xs"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-base font-bold text-white">{c.city}</p>
                    <p className="text-[#BDCCD4]">{c.department} · {c.sourceNote}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-display text-2xl font-extrabold text-[#F2C894]">
                      {c.score}
                    </span>
                    <span className="block text-[10px] text-[#BDCCD4]">/ 100 pts</span>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-[10px] text-[#60BEDA]">
                  <span>Demanda +{c.breakdown.demandWeight}</span>
                  <span>Recursos +{c.breakdown.resourcesWeight}</span>
                  <span>Aliados +{c.breakdown.partnersWeight}</span>
                  <span>Complejidad −{c.breakdown.complexityPenalty}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Funnel Placeholder */}
      <div className="mt-8 rounded-3xl border border-white/10 bg-[#0f1b22] p-6 text-xs">
        <div className="flex items-center gap-2 font-bold text-white">
          <TrendingUp className="h-4 w-4 text-[#F2C894]" /> Revenue Funnel Intelligence
        </div>
        <p className="mt-2 text-[#BDCCD4]">
          Embudo conectado a eventos autorizados (gateway_viewed → adventure.dna.completed → checkout → payment.webhook.verified → booking.completed). Sin datos suficientes de producción todavía; nunca se inventa causalidad.
        </p>
      </div>
    </AdminShell>
  );
}
