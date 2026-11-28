"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  CreditCard,
  Gift,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/design-system/Navbar";
import { Footer } from "@/components/design-system/Footer";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { EXPERIENCES_CATALOG, STORE_PRODUCTS_DEMO } from "@/lib/data/demo-catalog";
import { formatCop } from "@/lib/domain/types";
import { simulateExperiencePrice } from "@/lib/domain/booking-engine";

export default function CheckoutPage() {
  const [selectedSlug, setSelectedSlug] = useState(EXPERIENCES_CATALOG[0].slug);
  const [groupSize, setGroupSize] = useState(1);
  const [isMember, setIsMember] = useState(false);
  const [isGift, setIsGift] = useState(false);
  const [addJersey, setAddJersey] = useState(false);
  const [acceptedPolicies, setAcceptedPolicies] = useState(true);
  const [acceptedMarketing, setAcceptedMarketing] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(599);
  const [paymentResult, setPaymentResult] = useState<
    "idle" | "verifying_webhook" | "confirmed_demo" | "declined_demo"
  >("idle");

  useEffect(() => {
    const t = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const experience =
    EXPERIENCES_CATALOG.find((e) => e.slug === selectedSlug) ??
    EXPERIENCES_CATALOG[0];

  const sim = simulateExperiencePrice({
    basePriceCop: experience.basePriceCop ?? 0,
    isClubMember: isMember,
    memberPriceCop: experience.memberPriceCop,
    groupSize,
  });

  const jerseyPrice = addJersey ? STORE_PRODUCTS_DEMO[0].priceCop ?? 0 : 0;
  const grandTotal = sim.finalTotalCop + jerseyPrice;

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const simulatePayment = async (outcome: "confirmed_demo" | "declined_demo") => {
    setPaymentResult("verifying_webhook");

    if (outcome === "confirmed_demo") {
      await fetch("/api/n8n/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventType: "booking.created",
          entityId: `bk-${Date.now()}`,
          data: {
            experienceSlug: experience.slug,
            experienceTitle: experience.title,
            groupSize,
            grandTotal,
            isMember,
          },
        }),
      }).catch(() => {});
    }

    setTimeout(() => {
      setPaymentResult(outcome);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#F7F9FA] text-[#0a1116]">
      <DemoDisclaimerStrip context="Checkout Unificado (Prototipo) · Simulación de hold temporal y webhook; no realiza cobros reales." />
      <Navbar variant="ecosystem" />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#178FAF]/15 pb-6 sm:flex-row sm:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#178FAF]">
              Motor de Reservas · Prototipo #06
            </span>
            <h1 className="mt-1 font-display text-3xl font-extrabold">
              Checkout unificado
            </h1>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#178FAF]/25 bg-[#E6EEF2] px-4 py-2 text-xs font-semibold">
            <Clock className="h-4 w-4 text-[#178FAF]" />
            <span>Bloqueo temporal de cupo (Hold TTL):</span>
            <span className="font-mono font-bold tabular-nums text-[#0a1116]">
              {mins}:{secs}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Form & Configuration */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-3xl border border-[#178FAF]/15 bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold">
                1. Servicio y participantes
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#178FAF]">
                    Experiencia o vuelo
                  </label>
                  <select
                    value={selectedSlug}
                    onChange={(e) => setSelectedSlug(e.target.value)}
                    className="w-full rounded-xl border border-[#178FAF]/20 bg-[#F7F9FA] px-3 py-2.5 text-xs font-medium"
                  >
                    {EXPERIENCES_CATALOG.map((e) => (
                      <option key={e.id} value={e.slug}>
                        {e.title} ({formatCop(e.basePriceCop)})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#178FAF]">
                    Participantes / Cupos
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={6}
                    value={groupSize}
                    onChange={(e) =>
                      setGroupSize(Math.max(1, Math.min(6, Number(e.target.value) || 1)))
                    }
                    className="w-full rounded-xl border border-[#178FAF]/20 bg-[#F7F9FA] px-3 py-2.5 text-xs font-medium"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setIsMember((v) => !v)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                    isMember
                      ? "border-[#0a1116] bg-[#0a1116] text-[#F2C894]"
                      : "border-[#178FAF]/20 text-[#178FAF]"
                  }`}
                >
                  {isMember ? "✓ Miembro Club Motoaventurer@s" : "Simular tarifa Miembro Club"}
                </button>
                <button
                  type="button"
                  onClick={() => setIsGift((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                    isGift
                      ? "border-[#178FAF] bg-[#178FAF] text-white"
                      : "border-[#178FAF]/20 text-[#178FAF]"
                  }`}
                >
                  <Gift className="h-3.5 w-3.5" />
                  {isGift ? "Modo Bono Regalo (Código único)" : "Comprar como regalo"}
                </button>
              </div>
            </div>

            <div className="rounded-3xl border border-[#178FAF]/15 bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold">
                2. Datos mínimos y requisitos (Ley 1581 / Seguridad)
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Nombre completo del titular"
                  defaultValue="Participante Demo"
                  className="rounded-xl border border-[#178FAF]/20 bg-[#F7F9FA] px-3.5 py-2.5 text-xs"
                />
                <input
                  type="email"
                  placeholder="Correo para comprobante y QR"
                  defaultValue="demo@ejemplo.co"
                  className="rounded-xl border border-[#178FAF]/20 bg-[#F7F9FA] px-3.5 py-2.5 text-xs"
                />
                <input
                  type="tel"
                  placeholder="WhatsApp de contacto operativo"
                  defaultValue="+57 300 000 0000"
                  className="rounded-xl border border-[#178FAF]/20 bg-[#F7F9FA] px-3.5 py-2.5 text-xs"
                />
                <input
                  type="text"
                  placeholder="Ciudad de residencia"
                  defaultValue="Medellín"
                  className="rounded-xl border border-[#178FAF]/20 bg-[#F7F9FA] px-3.5 py-2.5 text-xs"
                />
              </div>

              {isGift && (
                <div className="mt-4 rounded-2xl border border-[#178FAF]/20 bg-[#E6EEF2]/60 p-4 text-xs">
                  <p className="font-bold text-[#0a1116]">Personalización del bono regalo</p>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      placeholder="Nombre del destinatario"
                      className="rounded-xl border border-[#178FAF]/20 bg-white px-3 py-2"
                    />
                    <input
                      type="date"
                      className="rounded-xl border border-[#178FAF]/20 bg-white px-3 py-2"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Cross-selling no invasivo */}
            <div className="rounded-3xl border border-[#178FAF]/15 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#178FAF]">
                    Cross-selling tienda (Opcional · Ref. Histórica)
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold">
                    Agregar Jersey Técnico Cero a Cien (+{formatCop(180000)})
                  </h3>
                </div>
                <input
                  type="checkbox"
                  checked={addJersey}
                  onChange={(e) => setAddJersey(e.target.checked)}
                  className="h-5 w-5 accent-[#0a1116]"
                />
              </div>
            </div>

            {/* Consentimientos */}
            <div className="space-y-3 rounded-3xl border border-[#178FAF]/15 bg-white p-6 text-xs shadow-sm">
              <label className="flex items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={acceptedPolicies}
                  onChange={(e) => setAcceptedPolicies(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#0a1116]"
                />
                <span>
                  Acepto términos, política de tratamiento de datos y reglas operativas de seguridad (obligatorio).
                </span>
              </label>
              <label className="flex items-start gap-2.5 text-[#4b5b53]">
                <input
                  type="checkbox"
                  checked={acceptedMarketing}
                  onChange={(e) => setAcceptedMarketing(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#0a1116]"
                />
                <span>
                  Autorizo comunicaciones comerciales y recordatorios de Adventure OS por WhatsApp / correo (opcional).
                </span>
              </label>
            </div>
          </div>

          {/* Summary & Payment Sandbox */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-[#0a1116]/15 bg-[#0a1116] p-6 text-[#F7F9FA] shadow-2xl">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#F2C894]">
                Resumen financiero (Demo)
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold">{experience.title}</h2>
              <p className="mt-1 text-xs text-[#E6EEF2]/70">{sim.appliedRuleLabel}</p>

              <div className="mt-5 space-y-2.5 border-y border-white/10 py-4 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#E6EEF2]/75">
                    {groupSize} × {formatCop(sim.effectiveUnitCop)}
                  </span>
                  <span className="font-semibold tabular-nums">{formatCop(sim.subtotalCop)}</span>
                </div>
                {addJersey && (
                  <div className="flex justify-between">
                    <span className="text-[#E6EEF2]/75">Jersey Técnico (Ref. histórica)</span>
                    <span className="font-semibold tabular-nums">{formatCop(jerseyPrice)}</span>
                  </div>
                )}
                <div className="flex justify-between pt-2 text-base font-extrabold text-[#F2C894]">
                  <span>Total estimado</span>
                  <span className="tabular-nums">{formatCop(grandTotal)}</span>
                </div>
                {/* Transparencia Split Payments (Ride or Fly Marketplace) */}
                <div className="pt-2 border-t border-white/5 space-y-1 text-[10px] text-gray-400">
                  <div className="flex justify-between">
                    <span>Comisión Plataforma Ride or Fly (15%):</span>
                    <span className="text-gray-300 font-mono">{formatCop(Math.round(grandTotal * 0.15))}</span>
                  </div>
                  <div className="flex justify-between text-emerald-400 font-bold">
                    <span>Liquidación Neta Prestador (85%):</span>
                    <span className="font-mono">{formatCop(Math.round(grandTotal * 0.85))}</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-[#0f1b22] p-4 text-[11px] leading-relaxed text-[#E6EEF2]/85">
                <div className="flex items-center gap-2 font-bold text-white">
                  <Lock className="h-3.5 w-3.5 text-[#F2C894]" />
                  Pasarela Colombiana (Wompi Sandbox · Simulación)
                </div>
                <p className="mt-1.5">
                  Las compras reales solo se confirman mediante webhook verificado y firma criptográfica del proveedor, nunca por retorno de navegador.
                </p>
              </div>

              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  disabled={!acceptedPolicies}
                  onClick={() => simulatePayment("confirmed_demo")}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F2C894] px-5 py-3.5 text-xs font-bold text-[#0a1116] disabled:opacity-40"
                >
                  <CreditCard className="h-4 w-4" />
                  Simular Webhook Aprobado
                </button>
                <button
                  type="button"
                  onClick={() => simulatePayment("declined_demo")}
                  className="flex w-full items-center justify-center rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-[#E6EEF2] hover:bg-white/10"
                >
                  Simular Pago Rechazado / Reintento
                </button>
              </div>

              {paymentResult === "verifying_webhook" && (
                <div className="mt-4 rounded-2xl border border-[#60BEDA]/35 bg-[#60BEDA]/10 p-4 text-xs text-[#60BEDA]">
                  Tu pago está siendo verificado por webhook seguro...
                </div>
              )}

              {paymentResult === "confirmed_demo" && (
                <div className="mt-4 space-y-2 rounded-2xl border border-emerald-400/40 bg-emerald-500/15 p-4 text-xs text-emerald-100">
                  <div className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                    Reserva demo registrada (Sin cobro real)
                  </div>
                  <p>
                    Código QR seguro generado y estado inicializado en Adventure Passport.
                  </p>
                  <Link
                    href="/passport"
                    className="inline-flex items-center gap-1 font-bold text-[#F2C894] underline"
                  >
                    Ver reserva en Adventure Passport →
                  </Link>
                </div>
              )}

              {paymentResult === "declined_demo" && (
                <div className="mt-4 rounded-2xl border border-rose-400/40 bg-rose-500/15 p-4 text-xs text-rose-100">
                  Pago simulado rechazado. El cupo se libera automáticamente al expirar el bloqueo temporal y puedes reintentar sin duplicar orden.
                </div>
              )}

              <div className="mt-4 flex items-center gap-2 text-[10px] text-[#E6EEF2]/60">
                <ShieldCheck className="h-3.5 w-3.5 text-[#F2C894]" />
                <span>Cero almacenamiento de tarjetas · Idempotencia activa</span>
              </div>
              <div className="mt-1 flex items-center gap-2 text-[10px] text-[#E6EEF2]/60">
                <Sparkles className="h-3.5 w-3.5 text-[#60BEDA]" />
                <span>Prototipo Fase 01 · Tarifas pendientes de aprobación</span>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
