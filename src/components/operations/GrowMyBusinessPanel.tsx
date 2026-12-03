"use client";

import React, { useState } from "react";
import { Megaphone, CalendarPlus, Video, Gift, CheckCircle2, TrendingUp } from "lucide-react";

interface GrowMyBusinessPanelProps {
  organizationId: string;
  providerRoleLabel?: string;
  locale?: "en" | "es";
}

const MONTHLY_BARS = [
  { month: "Jul", count: 8 },
  { month: "Aug", count: 12 },
  { month: "Sep", count: 15 },
  { month: "Oct", count: 20 },
  { month: "Nov", count: 24 },
];

export function GrowMyBusinessPanel({
  organizationId,
  providerRoleLabel = "Demo · Paragliding instructor",
  locale = "en",
}: GrowMyBusinessPanelProps) {
  const isEn = locale === "en";
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<string | null>(null);

  const opportunities = [
    {
      id: "promote_experience",
      icon: Megaphone,
      title: isEn ? "Promote my experience" : "Promocionar mi experiencia",
      subtitle: isEn
        ? "Request a dedicated advertising campaign"
        : "Solicitar una campaña de pauta dedicada",
    },
    {
      id: "fill_dates",
      icon: CalendarPlus,
      title: isEn ? "Fill my available dates" : "Llenar mis fechas disponibles",
      subtitle: isEn
        ? "Generate demand for unsold capacity"
        : "Generar demanda para cupos sin vender",
    },
    {
      id: "upload_video",
      icon: Video,
      title: isEn ? "Upload promotional videos" : "Subir videos promocionales",
      subtitle: isEn
        ? "Provide content for marketplace advertising"
        : "Aportar material para pauta del marketplace",
    },
    {
      id: "special_offer",
      icon: Gift,
      title: isEn ? "Create a special offer" : "Crear una oferta especial",
      subtitle: isEn
        ? "Request approval for a promotional package"
        : "Solicitar aprobación para paquete promocional",
    },
  ];

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAction) return;
    setSubmitting(true);
    setConfirmation(null);
    try {
      const res = await fetch("/api/growth/os", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "submit_partner_marketing_request",
          organizationId,
          requestType: selectedAction,
          notes,
        }),
      });
      const json = await res.json();
      if (json.ok) {
        setConfirmation(
          isEn
            ? "Request sent to Growth OS & Anita for campaign approval. No Meta/Google Ads setup required."
            : "Solicitud enviada a Growth OS y a Anita para aprobación. No necesitas saber de Meta ni Google Ads."
        );
        setNotes("");
        setSelectedAction(null);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/90 p-6 text-xs text-[#E6EEF2] shadow-2xl space-y-6">
      {/* Header matching mockup */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">
            {isEn ? "Grow My Business" : "Hacer Crecer Mi Negocio"}
          </h2>
          <p className="mt-0.5 text-[#E6EEF2]/65">{providerRoleLabel}</p>
        </div>
        <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 font-bold text-emerald-300">
          {isEn ? "Active (Illustrative Demo)" : "Activo (Demo Ilustrativo)"}
        </span>
      </div>

      {/* KPI Grid matching mockup */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-[#0a1116] p-4">
          <p className="text-[#E6EEF2]/65">{isEn ? "Bookings this month" : "Reservas este mes"}</p>
          <p className="mt-1 font-display text-3xl font-extrabold text-white">24</p>
          <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
            <TrendingUp className="h-3 w-3" /> +20% vs. last month
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#0a1116] p-4">
          <p className="text-[#E6EEF2]/65">{isEn ? "Experience revenue" : "Ingresos experiencia"}</p>
          <p className="mt-1 font-display text-3xl font-extrabold text-white">$3,600</p>
          <p className="mt-1 text-[11px] text-[#E6EEF2]/50">USD (Demo)</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#0a1116] p-4">
          <p className="text-[#E6EEF2]/65">{isEn ? "Available capacity" : "Capacidad disponible"}</p>
          <p className="mt-1 font-display text-3xl font-extrabold text-[#60BEDA]">36</p>
          <p className="mt-1 text-[11px] text-[#E6EEF2]/55">{isEn ? "Additional participants" : "Participantes adicionales"}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#0a1116] p-4">
          <p className="text-[#E6EEF2]/65">{isEn ? "Marketing wallet" : "Billetera de pauta"}</p>
          <p className="mt-1 font-display text-3xl font-extrabold text-[#F2C894]">$150</p>
          <p className="mt-1 text-[11px] text-[#E6EEF2]/55">{isEn ? "Voluntary co-fund balance" : "Saldo co-financiado"}</p>
        </div>
      </div>

      {/* 5-month Booking performance bar chart */}
      <div className="rounded-2xl border border-white/10 bg-[#0a1116] p-5">
        <p className="mb-4 font-bold text-white">
          {isEn ? "Booking performance" : "Desempeño de reservas"}
        </p>
        <div className="flex h-40 items-end gap-3 sm:gap-5">
          {MONTHLY_BARS.map((bar) => (
            <div key={bar.month} className="flex flex-1 flex-col items-center gap-2">
              <div className="relative flex h-32 w-full items-end">
                <div
                  style={{ height: `${Math.round((bar.count / 28) * 100)}%` }}
                  className="w-full rounded-t-xl bg-gradient-to-t from-[#1D4ED8] to-[#3B82F6] transition-all"
                  title={`${bar.month}: ${bar.count}`}
                />
              </div>
              <span className="text-[11px] font-semibold text-[#E6EEF2]/75">{bar.month}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Marketing opportunities */}
      <div>
        <p className="mb-3 font-bold text-white">
          {isEn ? "Marketing opportunities" : "Oportunidades de crecimiento"}
        </p>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {opportunities.map((opp) => {
            const Icon = opp.icon;
            const active = selectedAction === opp.id;
            return (
              <button
                key={opp.id}
                type="button"
                onClick={() => setSelectedAction(opp.id)}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                  active
                    ? "border-[#F2C894] bg-[#F2C894]/15"
                    : "border-white/10 bg-[#0a1116] hover:border-white/30"
                }`}
              >
                <div className="mt-0.5 rounded-xl bg-white/5 p-2 text-[#60BEDA]">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-bold text-white">{opp.title}</p>
                  <p className="mt-0.5 text-[#E6EEF2]/65">{opp.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {selectedAction && (
        <form onSubmit={handleRequestSubmit} className="space-y-3 rounded-2xl border border-[#F2C894]/35 bg-[#0a1116] p-4">
          <p className="font-bold text-[#F2C894]">
            {isEn ? "Send request to Growth OS (Requires Anita approval)" : "Enviar solicitud a Growth OS (Requiere aprobación de Anita)"}
          </p>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={
              isEn
                ? "Optional: dates you want to fill, special offer, or video link..."
                : "Opcional: fechas por llenar, oferta especial o enlace de video..."
            }
            className="w-full rounded-xl border border-white/15 bg-[#0f1b22] p-3 text-white placeholder-white/40"
          />
          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-[#F2C894] px-5 py-2 font-extrabold text-[#0a1116] hover:bg-white transition"
          >
            {submitting
              ? isEn ? "Sending..." : "Enviando..."
              : isEn ? "Submit Marketing Request" : "Enviar Solicitud de Crecimiento"}
          </button>
        </form>
      )}

      {confirmation && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-400/30 bg-emerald-500/15 p-3 text-emerald-200">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{confirmation}</span>
        </div>
      )}
    </div>
  );
}
