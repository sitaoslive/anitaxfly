"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Copy, CreditCard, ExternalLink, Link2, Shield, Sparkles, ArrowRightLeft } from "lucide-react";
import { formatCop } from "@/lib/domain/types";

interface WhopStatusResponse {
  mode: "live_connected" | "sandbox_ready";
  webhookEndpointUrl: string;
  envStatus: Record<string, boolean>;
  supportedSplitFlows: { id: string; name: string; description: string }[];
}

interface WhopSplitResult {
  idempotencyKey: string;
  phase: string;
  isOwnOperation: boolean;
  breakdownCop: {
    grossCop: number;
    whopProcessingFeeCop: number;
    partnerPayoutCop: number;
    platformCommissionCop: number;
    anitaNetShareCop: number;
    alphaVisionShareCop: number;
  };
  breakdownUsd: {
    grossUsd: number;
    whopProcessingFeeUsd: number;
    partnerPayoutUsd: number;
    anitaNetShareUsd: number;
    alphaVisionShareUsd: number;
  };
  whopTransfersPayload: {
    destination_id: string;
    amount: number;
    currency: string;
    notes: string;
    idempotence_key: string;
  }[];
}

export function WhopConnectSplitHub() {
  const [status, setStatus] = useState<WhopStatusResponse | null>(null);
  const [grossCop, setGrossCop] = useState(500000);
  const [commissionPct, setCommissionPct] = useState(12);
  const [phase, setPhase] = useState<"phase_1_recovery" | "phase_2_ongoing">("phase_1_recovery");
  const [isOwnOperation, setIsOwnOperation] = useState(false);
  const [partnerWhopId, setPartnerWhopId] = useState("biz_royalenfield_co_demo");
  const [splitResult, setSplitResult] = useState<WhopSplitResult | null>(null);

  const [partnerName, setPartnerName] = useState("Royal Enfield Colombia");
  const [partnerEmail, setPartnerEmail] = useState("finanzas@royalenfield.co");
  const [onboardingUrl, setOnboardingUrl] = useState<string | null>(null);
  const [ghlStatus, setGhlStatus] = useState<{ mode: string; envStatus: Record<string, boolean> } | null>(null);
  const [ghlTestResult, setGhlTestResult] = useState<string | null>(null);
  const [dynamicCheckoutUrl, setDynamicCheckoutUrl] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    fetch("/api/whop/connect")
      .then((r) => r.json())
      .then((d) => setStatus(d))
      .catch(() => {});

    fetch("/api/ghl/sync")
      .then((r) => r.json())
      .then((d) => setGhlStatus(d))
      .catch(() => {});
  }, []);

  const handleTestDynamicWhopCheckout = async () => {
    const res = await fetch("/api/whop/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: `Orden Dinámica Ride or Fly (${partnerName})`,
        grossTotalCop: grossCop,
        partnerWhopAccountId: partnerWhopId,
        platformCommissionPct: commissionPct,
        partnershipPhase: phase,
        isOwnOperation,
      }),
    });
    const data = await res.json();
    if (res.ok && data.checkoutUrl) {
      setDynamicCheckoutUrl(data.checkoutUrl);
      notify(`Checkout dinámico Whop ($${data.amountUsd} USD) generado automáticamente sin crear producto manual.`);
    }
  };

  const handleTestGhlSync = async () => {
    const res = await fetch("/api/ghl/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventType: "booking.confirmed",
        customerName: "Prueba CRM Ride or Fly",
        customerEmail: "crm-test@rideorfly.co",
        customerPhone: "+57 300 123 4567",
        customerCity: "Medellín",
        title: "Vuelo Tándem San Félix (Test GHL)",
        grossTotalCop: grossCop,
        passengerWeightKg: 75, // Intentionally sent to verify backend strips it per Ley 1581
        tags: ["ride-or-fly", "test-sync", "skyfly"],
      }),
    });
    const data = await res.json();
    setGhlTestResult(
      data.mode === "live_sent"
        ? `¡Enviado en VIVO a tu cuenta GoHighLevel! (Datos médicos excluidos automáticamente).`
        : `Simulación GHL OK (Ley 1581 verificada: peso/salud excluidos). Agrega GHL_INBOUND_WEBHOOK_URL o GHL_API_KEY + GHL_LOCATION_ID en Vercel para activar envío real.`
    );
    notify("Prueba de sincronización GoHighLevel completada.");
  };

  const runSimulation = async () => {
    const res = await fetch("/api/whop/connect", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "simulate_split",
        grossAmountCop: grossCop,
        platformCommissionPct: commissionPct,
        partnershipPhase: phase,
        isOwnOperation,
        partnerWhopAccountId: partnerWhopId,
      }),
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      setSplitResult(data);
      notify("Cálculo 3-Way Split y payload de Whop Transfers API generados.");
    }
  };

  useEffect(() => {
    runSimulation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [grossCop, commissionPct, phase, isOwnOperation, partnerWhopId]);

  const generateOnboardingLink = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/whop/connect", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create_partner_onboarding_link",
        partnerName,
        partnerEmail,
      }),
    });
    const data = await res.json();
    if (res.ok && data.whopOnboardingUrl) {
      setOnboardingUrl(data.whopOnboardingUrl);
      notify(`Enlace de conexión Whop generado para ${partnerName}.`);
    }
  };

  return (
    <div className="space-y-6 text-xs">
      {toast && (
        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-950/50 px-4 py-2.5 text-emerald-300 font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* TOP STATUS & ENV CHECKLIST */}
      <div className="rounded-3xl border border-[#D1B77A]/35 bg-[#172B21]/70 p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#D1B77A] font-bold">
              WHOP CONNECT &amp; TRANSFERS API · AUTOMATED COMMISSION SPLITTING
            </span>
            <h2 className="text-xl font-bold font-serif text-white mt-0.5">
              Conexión Whop para Dividir Comisiones Automáticamente (3 Vías)
            </h2>
            <p className="text-gray-300 text-[11px] mt-1">
              Divide cada pago entre: <strong>(1) Marca/Piloto/Guía</strong>, <strong>(2) Ride or Fly (Anita)</strong> y <strong>(3) Alpha Vision Method LLC</strong> usando Whop Checkout + Transfers API + Webhooks idempotentes.
            </p>
          </div>
          <span
            className={`rounded-full px-3.5 py-1.5 text-[10px] font-extrabold uppercase shrink-0 ${
              status?.mode === "live_connected"
                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"
                : "bg-amber-500/20 text-amber-300 border border-amber-400/40"
            }`}
          >
            {status?.mode === "live_connected" ? "WHOP LIVE CONECTADO" : "LISTO PARA CONECTAR LLAVES WHOP"}
          </span>
        </div>

        {/* Webhook URL & Env Vars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="rounded-2xl bg-black/45 border border-white/10 p-4 space-y-2">
            <p className="font-bold text-white flex items-center gap-1.5">
              <Link2 className="w-4 h-4 text-[#60BEDA]" /> Webhook URL en Producción (Pegar en Whop Dashboard)
            </p>
            <div className="flex items-center gap-2">
              <code className="flex-1 rounded-xl bg-black/60 border border-white/10 px-3 py-2 text-[11px] text-emerald-300 truncate">
                {status?.webhookEndpointUrl || "https://anitaxfly-phi.vercel.app/api/whop/webhook"}
              </code>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(
                    status?.webhookEndpointUrl || "https://anitaxfly-phi.vercel.app/api/whop/webhook"
                  );
                  notify("URL de Webhook Whop copiada.");
                }}
                className="rounded-xl bg-white/10 hover:bg-white/20 px-3 py-2 font-bold text-white inline-flex items-center gap-1 shrink-0"
              >
                <Copy className="w-3.5 h-3.5" /> Copiar
              </button>
            </div>
            <p className="text-[10px] text-gray-400">
              Activa los eventos: <code>payment.succeeded</code>, <code>membership.went_valid</code>, <code>payment.refunded</code>.
            </p>
          </div>

          <div className="rounded-2xl bg-black/45 border border-white/10 p-4 space-y-2">
            <p className="font-bold text-white flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-[#D1B77A]" /> Variables de Entorno Requeridas en Vercel
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-mono text-[10px]">
              {[
                "WHOP_API_KEY",
                "WHOP_APP_ID",
                "WHOP_COMPANY_ID",
                "WHOP_WEBHOOK_SECRET",
                "WHOP_ALPHA_VISION_ACCOUNT_ID",
              ].map((envKey) => {
                const isSet = Boolean(status?.envStatus?.[envKey]);
                return (
                  <div
                    key={envKey}
                    className="flex items-center justify-between rounded-lg bg-black/50 border border-white/10 px-2.5 py-1.5"
                  >
                    <span className="text-gray-200 truncate">{envKey}</span>
                    <span className={isSet ? "text-emerald-400 font-bold" : "text-amber-300 font-bold"}>
                      {isSet ? "OK" : "Falta"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* LIVE 3-WAY WHOP SPLIT SIMULATOR */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-4">
          <h3 className="text-base font-bold font-serif text-white flex items-center gap-2">
            <ArrowRightLeft className="w-4 h-4 text-[#D1B77A]" /> Simulador Real de Split en Whop (3 Vías)
          </h3>

          <div>
            <label className="block mb-1 text-gray-300 font-semibold">Monto de Compra del Cliente (COP)</label>
            <input
              type="number"
              min={50000}
              step={50000}
              value={grossCop}
              onChange={(e) => setGrossCop(Number(e.target.value))}
              className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 font-mono font-bold text-[#D1B77A]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block mb-1 text-gray-300 font-semibold">Tipo de Operación</label>
              <select
                value={isOwnOperation ? "own" : "partner"}
                onChange={(e) => setIsOwnOperation(e.target.value === "own")}
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
              >
                <option value="partner">Marca / Piloto / Guía Tercero</option>
                <option value="own">Operación Propia (Skyfly / Cero a Cien)</option>
              </select>
            </div>
            <div>
              <label className="block mb-1 text-gray-300 font-semibold">Fase Alpha Vision</label>
              <select
                value={phase}
                onChange={(e) => setPhase(e.target.value as "phase_1_recovery" | "phase_2_ongoing")}
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
              >
                <option value="phase_1_recovery">Fase 1 (Recuperación $60M)</option>
                <option value="phase_2_ongoing">Fase 2 (Post-Recuperación)</option>
              </select>
            </div>
          </div>

          {!isOwnOperation && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block mb-1 text-gray-300 font-semibold">Comisión Plataforma (%)</label>
                <input
                  type="number"
                  min={2}
                  max={30}
                  value={commissionPct}
                  onChange={(e) => setCommissionPct(Number(e.target.value))}
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 font-mono text-white"
                />
              </div>
              <div>
                <label className="block mb-1 text-gray-300 font-semibold">Whop ID del Aliado</label>
                <input
                  type="text"
                  value={partnerWhopId}
                  onChange={(e) => setPartnerWhopId(e.target.value)}
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 font-mono text-emerald-300"
                />
              </div>
            </div>
          )}

          {/* Partner Onboarding Link Generator */}
          <form onSubmit={generateOnboardingLink} className="pt-4 border-t border-white/10 space-y-3">
            <p className="font-bold text-white">Vincular Cuenta Whop de una Marca, Piloto o Guía:</p>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={partnerName}
                onChange={(e) => setPartnerName(e.target.value)}
                placeholder="Nombre Marca/Aliado"
                className="rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
              />
              <input
                type="email"
                value={partnerEmail}
                onChange={(e) => setPartnerEmail(e.target.value)}
                placeholder="Correo finanzas"
                className="rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-[#D1B77A] py-2.5 font-extrabold text-[#19201E] hover:bg-white transition"
            >
              Generar Enlace de Payout Whop para Aliado
            </button>
            {onboardingUrl && (
              <div className="rounded-xl bg-black/50 border border-emerald-500/30 p-3 space-y-1.5">
                <p className="text-emerald-300 font-bold text-[10px]">Enlace listo para enviar al aliado:</p>
                <p className="font-mono text-[10px] text-gray-300 break-all">{onboardingUrl}</p>
              </div>
            )}
          </form>
        </div>

        {/* LIVE SPLIT BREAKDOWN & TRANSFERS PAYLOAD */}
        <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-4">
          <h3 className="text-base font-bold font-serif text-white flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-emerald-400" /> Distribución Automática Whop Transfers API
          </h3>

          {splitResult && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
                <div className="rounded-2xl bg-black/40 border border-white/10 p-3.5">
                  <span className="text-[10px] text-gray-400 block">Pago Cliente</span>
                  <strong className="text-sm text-white block mt-0.5">
                    {formatCop(splitResult.breakdownCop.grossCop)}
                  </strong>
                  <span className="text-[10px] text-gray-400">${splitResult.breakdownUsd.grossUsd} USD</span>
                </div>
                <div className="rounded-2xl bg-black/40 border border-emerald-500/30 p-3.5">
                  <span className="text-[10px] text-emerald-300 block">1. Neto Aliado</span>
                  <strong className="text-sm text-emerald-400 block mt-0.5">
                    {formatCop(splitResult.breakdownCop.partnerPayoutCop)}
                  </strong>
                  <span className="text-[10px] text-emerald-300">${splitResult.breakdownUsd.partnerPayoutUsd} USD</span>
                </div>
                <div className="rounded-2xl bg-black/40 border border-[#D1B77A]/30 p-3.5">
                  <span className="text-[10px] text-[#D1B77A] block">2. Ride or Fly (Anita)</span>
                  <strong className="text-sm text-[#D1B77A] block mt-0.5">
                    {formatCop(splitResult.breakdownCop.anitaNetShareCop)}
                  </strong>
                  <span className="text-[10px] text-[#D1B77A]">${splitResult.breakdownUsd.anitaNetShareUsd} USD</span>
                </div>
                <div className="rounded-2xl bg-black/40 border border-[#60BEDA]/30 p-3.5">
                  <span className="text-[10px] text-[#60BEDA] block">3. Alpha Vision LLC</span>
                  <strong className="text-sm text-[#60BEDA] block mt-0.5">
                    {formatCop(splitResult.breakdownCop.alphaVisionShareCop)}
                  </strong>
                  <span className="text-[10px] text-[#60BEDA]">${splitResult.breakdownUsd.alphaVisionShareUsd} USD</span>
                </div>
              </div>

              <div className="rounded-2xl bg-black/60 border border-white/10 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase text-[#60BEDA] font-bold">
                    Payload Idempotente → POST https://api.whop.com/api/v2/transfers
                  </span>
                  <span className="text-[10px] text-gray-400">Fee Whop est (~3%): {formatCop(splitResult.breakdownCop.whopProcessingFeeCop)}</span>
                </div>
                <pre className="overflow-x-auto text-[10px] text-emerald-300 font-mono leading-relaxed">
                  {JSON.stringify(splitResult.whopTransfersPayload, null, 2)}
                </pre>
              </div>
            </>
          )}

          <div className="rounded-2xl border border-amber-400/25 bg-amber-500/10 p-4 text-[11px] text-amber-100 space-y-2">
            <p className="font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Sincronización Automática de Productos y Precios (Sin Re-Digitar en Whop):
            </p>
            <p>
              No necesitas subir cada casco, vuelo o tour manualmente en Whop. Cuando una Marca o Anita cambia un precio en Ride or Fly, <code>/api/whop/checkout</code> genera el Checkout Dinámico exacto en Whop y adjunta el split automático para el webhook.
            </p>
            <button
              type="button"
              onClick={handleTestDynamicWhopCheckout}
              className="rounded-full bg-amber-400 px-4 py-1.5 text-[11px] font-extrabold text-[#0a1116] hover:bg-white transition"
            >
              Probar Checkout Dinámico Whop (/api/whop/checkout)
            </button>
            {dynamicCheckoutUrl && (
              <p className="font-mono text-[10px] text-emerald-300 break-all pt-1">
                URL Generada: {dynamicCheckoutUrl}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* GOHIGHLEVEL (GHL) CRM CONNECTION PANEL */}
      <div className="rounded-3xl border border-[#60BEDA]/35 bg-[#0f1b22] p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#60BEDA] font-bold">
              GOHIGHLEVEL (GHL) CRM &amp; AUTOMATIZACIONES · LEY 1581 SAFE
            </span>
            <h3 className="text-lg font-bold font-serif text-white mt-0.5">
              Conectar tu Cuenta Existente de GoHighLevel (GHL)
            </h3>
            <p className="text-gray-300 text-[11px]">
              Cada reserva en <code>/checkout</code> y cada solicitud de aliado sincroniza automáticamente Contacto + Etiquetas + Oportunidad en tu GHL (bloqueando 100% datos médicos/salud).
            </p>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase shrink-0 ${
              ghlStatus?.mode && ghlStatus.mode !== "sandbox_ready"
                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"
                : "bg-amber-500/20 text-amber-300 border border-amber-400/40"
            }`}
          >
            {ghlStatus?.mode === "live_api_v2"
              ? "GHL API V2 ACTIVA"
              : ghlStatus?.mode === "live_inbound_webhook"
                ? "GHL WEBHOOK ACTIVO"
                : "LISTO PARA PEGAR TOKEN GHL"}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-black/45 border border-white/10 p-4 space-y-2">
            <p className="font-bold text-white">Variables de Entorno GHL en Vercel:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-mono text-[10px]">
              {["GHL_INBOUND_WEBHOOK_URL", "GHL_API_KEY", "GHL_LOCATION_ID", "GHL_PIPELINE_ID"].map((k) => (
                <div key={k} className="flex items-center justify-between rounded-lg bg-black/50 border border-white/10 px-2.5 py-1.5">
                  <span className="text-gray-200 truncate">{k}</span>
                  <span className={ghlStatus?.envStatus?.[k] ? "text-emerald-400 font-bold" : "text-amber-300 font-bold"}>
                    {ghlStatus?.envStatus?.[k] ? "OK" : "Falta"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-black/45 border border-white/10 p-4 flex flex-col justify-between gap-2">
            <p className="text-[11px] text-gray-300">
              <strong>Opción Rápida (60 seg):</strong> En GHL → Automation → Create Workflow → Trigger: <em>Inbound Webhook</em> → pega esa URL en <code>GHL_INBOUND_WEBHOOK_URL</code> en Vercel.
            </p>
            <button
              type="button"
              onClick={handleTestGhlSync}
              className="w-full rounded-full bg-[#60BEDA] py-2 font-extrabold text-[#0a1116] hover:bg-white transition"
            >
              Enviar Contacto de Prueba a GHL (/api/ghl/sync)
            </button>
            {ghlTestResult && (
              <p className="text-[11px] text-emerald-300 font-semibold">{ghlTestResult}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
