"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Eye, ShieldCheck, Sparkles } from "lucide-react";
import { Navbar } from "@/components/design-system/Navbar";
import { Footer } from "@/components/design-system/Footer";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { COLLABORATORS_DEMO, FLYING_SITES_DEMO } from "@/lib/data/demo-catalog";

const FIRST_TIME_STEPS = [
  { step: "01", title: "Elige sin miedo", desc: "Adventure DNA o Experiencia Cero a Cien están pensados para quien nunca ha probado." },
  { step: "02", title: "Reserva con claridad", desc: "Ves qué incluye, requisitos reales y política de reprogramación antes de pagar." },
  { step: "03", title: "Prepárate con guía", desc: "Tu Adventure Passport te indica qué ropa y calzado llevar sin tecnicismos." },
  { step: "04", title: "Llega acompañado", desc: "Check-in QR seguro y briefing presencial con instructor o piloto habilitado." },
  { step: "05", title: "Vive a tu ritmo", desc: "Cero presiones de velocidad o riesgo; tu seguridad manda en tierra y aire." },
  { step: "06", title: "Guarda tu historia", desc: "Recibe tu progreso, sellos y recuerdos privados cuando estés listo." },
];

export default function TrustAndFirstTimePage() {
  const [selectedStep, setSelectedStep] = useState(0);

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA]">
      <DemoDisclaimerStrip context="Smart Trust Center & Preview Your Adventure (Prototipo 2.0 · Wave 01) · Sin sellos falsos ni reseñas inventadas." />
      <Navbar variant="ecosystem" />

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Preview Your Adventure / Es Mi Primera Vez */}
        <section className="rounded-3xl border border-white/10 bg-[#0f1b22]/75 p-6 sm:p-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F2C894]">
            <Eye className="h-4 w-4" /> Preview Your Adventure · Modo &ldquo;Es mi primera vez&rdquo;
          </span>
          <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-5xl">
            ¿Primera vez en moto o en parapente? Mira exactamente qué pasa
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#E6EEF2]/80">
            Sin lenguaje intimidante ni presión comercial. Recorre paso a paso tu experiencia antes de reservar.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-7">
              {FIRST_TIME_STEPS.map((item, idx) => (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setSelectedStep(idx)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    selectedStep === idx
                      ? "border-[#F2C894] bg-[#F2C894] text-[#0a1116]"
                      : "border-white/10 bg-[#0a1116]/80 text-[#E6EEF2] hover:border-white/30"
                  }`}
                >
                  <p className="font-mono text-xs font-bold">{item.step}</p>
                  <p className="mt-1 font-display text-sm font-bold">{item.title}</p>
                </button>
              ))}
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0a1116] p-6 lg:col-span-5">
              <div>
                <span className="text-xs font-mono text-[#60BEDA]">
                  Paso {FIRST_TIME_STEPS[selectedStep].step}
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-white">
                  {FIRST_TIME_STEPS[selectedStep].title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#E6EEF2]/85">
                  {FIRST_TIME_STEPS[selectedStep].desc}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/adventure-dna"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F2C894] px-5 py-2.5 text-xs font-bold text-[#0a1116]"
                >
                  <Sparkles className="h-3.5 w-3.5" /> Descubrir mi Adventure DNA
                </Link>
                <Link
                  href="/experiencias/experiencia-cero-a-cien"
                  className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold"
                >
                  Ver Experiencia Cero a Cien
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Smart Trust Center */}
        <section className="mt-14">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#60BEDA]">
                <ShieldCheck className="h-4 w-4" /> Smart Trust Center
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold">
                Transparencia operativa verificable
              </h2>
            </div>
            <p className="max-w-md text-xs text-[#E6EEF2]/70">
              Distinguimos validación administrativa interna de autorizaciones oficiales. Nunca mostramos documentos privados completos ni certificaciones inventadas.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/60 p-6">
              <h3 className="font-display text-lg font-bold text-white">
                Estado de verificación de colaboradores (Demo)
              </h3>
              <div className="mt-4 space-y-3">
                {COLLABORATORS_DEMO.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0a1116] px-4 py-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-white">{c.fullName}</p>
                      <p className="text-[#E6EEF2]/65">{c.city} · {c.role}</p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                        c.eligibility
                          ? "bg-emerald-500/15 text-emerald-200"
                          : "bg-amber-500/15 text-amber-200"
                      }`}
                    >
                      {c.docsStatus}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/60 p-6">
              <h3 className="font-display text-lg font-bold text-white">
                Estado de apertura por voladero (Brief 2027)
              </h3>
              <div className="mt-4 space-y-3">
                {FLYING_SITES_DEMO.map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0a1116] px-4 py-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-white">{s.name}</p>
                      <p className="text-[#E6EEF2]/65">{s.department}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10px]">
                      <CheckCircle2 className="h-3 w-3 text-[#60BEDA]" />
                      {s.statusLabel}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
