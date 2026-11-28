"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Compass, Share2, Sparkles } from "lucide-react";
import { Navbar } from "@/components/design-system/Navbar";
import { Footer } from "@/components/design-system/Footer";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { PriceStatusBadge } from "@/components/design-system/StatusBadges";
import { EXPERIENCES_CATALOG } from "@/lib/data/demo-catalog";
import { formatCop } from "@/lib/domain/types";
import {
  AdventureDnaAnswers,
  evaluateAdventureDna,
} from "@/lib/domain/adventure-2-0";

export default function AdventureDnaPage() {
  const [step, setStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [copiedCard, setCopiedCard] = useState(false);
  const [answers, setAnswers] = useState<AdventureDnaAnswers>({
    interest: "moto-zero",
    company: "solo",
    landscape: "mountains",
    availability: "weekend",
    hasMotoExperience: false,
  });

  const totalSteps = 5;
  const result = evaluateAdventureDna(answers, EXPERIENCES_CATALOG);

  const questions = [
    {
      eyebrow: "Paso 01 · Tu intención",
      title: "¿Qué experiencia siempre has querido vivir?",
      options: [
        { label: "Aprender moto desde cero", apply: () => setAnswers((p) => ({ ...p, interest: "moto-zero", hasMotoExperience: false })) },
        { label: "Perfeccionar mi técnica en moto", apply: () => setAnswers((p) => ({ ...p, interest: "moto-improve", hasMotoExperience: true })) },
        { label: "Volar en parapente sobre montañas", apply: () => setAnswers((p) => ({ ...p, interest: "fly" })) },
        { label: "Combinar tierra y cielo", apply: () => setAnswers((p) => ({ ...p, interest: "both" })) },
        { label: "Conectar con comunidad y rutas", apply: () => setAnswers((p) => ({ ...p, interest: "community" })) },
      ],
    },
    {
      eyebrow: "Paso 02 · Tu ritmo",
      title: "¿Prefieres explorar solo o acompañado?",
      options: [
        { label: "Solo, a mi propio ritmo", apply: () => setAnswers((p) => ({ ...p, company: "solo" })) },
        { label: "En pareja o con alguien cercano", apply: () => setAnswers((p) => ({ ...p, company: "couple" })) },
        { label: "En grupo o comunidad", apply: () => setAnswers((p) => ({ ...p, company: "group" })) },
      ],
    },
    {
      eyebrow: "Paso 03 · Tu escenario",
      title: "¿Qué tipo de paisajes disfrutas más?",
      options: [
        { label: "Montañas andinas y miradores", apply: () => setAnswers((p) => ({ ...p, landscape: "mountains" })) },
        { label: "Cielo abierto y valles desde arriba", apply: () => setAnswers((p) => ({ ...p, landscape: "sky" })) },
        { label: "Trocha, bosque y tierra Off Road", apply: () => setAnswers((p) => ({ ...p, landscape: "offroad" })) },
      ],
    },
    {
      eyebrow: "Paso 04 · Tiempo disponible",
      title: "¿Cuánto tiempo tienes disponible?",
      options: [
        { label: "Medio día (vuelo o encuentro)", apply: () => setAnswers((p) => ({ ...p, availability: "half-day" })) },
        { label: "Un fin de semana", apply: () => setAnswers((p) => ({ ...p, availability: "weekend" })) },
        { label: "Programa de varias sesiones", apply: () => setAnswers((p) => ({ ...p, availability: "multi-session" })) },
      ],
    },
    {
      eyebrow: "Paso 05 · Seguridad y experiencia",
      title: "¿Has conducido motocicleta antes?",
      options: [
        { label: "Nunca o muy poco", apply: () => setAnswers((p) => ({ ...p, hasMotoExperience: false })) },
        { label: "Sí, ya conduzco moto", apply: () => setAnswers((p) => ({ ...p, hasMotoExperience: true })) },
      ],
    },
  ];

  const current = questions[step];

  const chooseAndAdvance = (apply: () => void) => {
    apply();
    if (step + 1 < totalSteps) {
      setStep((s) => s + 1);
    } else {
      setCompleted(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA]">
      <DemoDisclaimerStrip context="Adventure DNA (Prototipo 2.0 · Wave 01) · Perfil orientativo configurable; no es diagnóstico psicológico." />
      <Navbar variant="ecosystem" />

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        {!completed ? (
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0f1b22] p-6 shadow-2xl sm:p-12">
            <div
              className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
              style={{ backgroundImage: `url('/images/demo/card-valley.jpg')` }}
            />
            <div className="relative z-10">
              <div className="mb-8 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.2em] text-[#F2C894]">
                  <Compass className="h-4 w-4" /> Adventure DNA · 2–4 min
                </span>
                <span className="font-mono text-[#E6EEF2]/75">
                  {step + 1} / {totalSteps}
                </span>
              </div>

              <div className="mb-8 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#F2C894] transition-all duration-300"
                  style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
                />
              </div>

              <p className="text-xs font-semibold uppercase tracking-widest text-[#60BEDA]">
                {current.eyebrow}
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
                {current.title}
              </h1>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {current.options.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => chooseAndAdvance(opt.apply)}
                    className="flex items-center justify-between rounded-2xl border border-white/15 bg-[#0a1116]/80 p-4 text-left text-sm font-semibold text-[#F7F9FA] transition hover:border-[#F2C894] hover:bg-[#178FAF]/60"
                  >
                    <span>{opt.label}</span>
                    <ArrowRight className="h-4 w-4 text-[#F2C894]" />
                  </button>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-xs">
                <button
                  type="button"
                  disabled={step === 0}
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className="inline-flex items-center gap-1.5 text-[#E6EEF2]/75 hover:text-white disabled:opacity-30"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Anterior
                </button>
                <button
                  type="button"
                  onClick={() =>
                    step + 1 < totalSteps ? setStep((s) => s + 1) : setCompleted(true)
                  }
                  className="text-[#E6EEF2]/75 underline-offset-4 hover:text-white hover:underline"
                >
                  Omitir esta pregunta
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="rounded-3xl border border-[#F2C894]/35 bg-gradient-to-br from-[#0f1b22] to-[#0a1116] p-8 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2C894] px-3 py-1 text-[11px] font-bold text-[#0a1116]">
                  <Sparkles className="h-3.5 w-3.5" /> Tu Perfil Adventure DNA
                </span>
                <button
                  type="button"
                  onClick={() => setCopiedCard(true)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold hover:bg-white/10"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  {copiedCard ? "Tarjeta lista (sin respuestas privadas)" : "Compartir tarjeta visual"}
                </button>
              </div>

              <h1 className="mt-4 font-display text-4xl font-extrabold text-white">
                {result.profile.name}
              </h1>
              <p className="mt-1 text-base font-medium text-[#F2C894]">
                {result.profile.tagline}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#E6EEF2]/85">
                {result.profile.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {result.profile.traits.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-[#E6EEF2]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-[#0a1116]/80 p-4 text-xs">
                <p className="font-bold text-[#60BEDA]">Ruta sugerida:</p>
                <p className="mt-1 text-[#E6EEF2]">{result.profile.recommendedPath}</p>
                <p className="mt-2 text-[11px] text-[#E6EEF2]/60">
                  {result.nonDiagnosticNotice}
                </p>
              </div>
            </div>

            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold">
                  Experiencias compatibles con tu perfil y requisitos
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setCompleted(false);
                    setStep(0);
                  }}
                  className="text-xs font-semibold text-[#F2C894] hover:underline"
                >
                  Repetir Adventure DNA
                </button>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {result.compatibleExperiences.map((exp) => (
                  <div
                    key={exp.id}
                    className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0f1b22]/65 p-5"
                  >
                    <div>
                      <PriceStatusBadge status={exp.priceStatus} />
                      <h3 className="mt-3 font-display text-lg font-bold text-white">
                        {exp.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#E6EEF2]/75">{exp.shortTagline}</p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3">
                      <span className="font-bold tabular-nums text-[#F2C894]">
                        {formatCop(exp.basePriceCop)}
                      </span>
                      <Link
                        href={
                          exp.brand === "skyfly"
                            ? "/skyfly/voladeros/san-felix"
                            : `/experiencias/${exp.slug}`
                        }
                        className="rounded-full bg-[#F2C894] px-4 py-1.5 text-xs font-bold text-[#0a1116]"
                      >
                        Explorar
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
