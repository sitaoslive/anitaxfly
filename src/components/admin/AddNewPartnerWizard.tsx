"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Plus,
  Send,
  ShieldAlert,
  Trash2,
  UserPlus,
  X,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nProvider";
import {
  AlphaVisionCalculationOption,
  UniversalPartnerType,
} from "@/lib/domain/commercial-commission-engine";
import { ManagedPartnerAgreementRecord } from "@/app/api/partners/agreements/route";

const PARTNER_TYPE_OPTIONS: { value: UniversalPartnerType; es: string; en: string }[] = [
  { value: "flight_instructor", es: "Instructor de vuelo", en: "Flight instructor" },
  { value: "paragliding_school", es: "Escuela de parapente", en: "Paragliding school" },
  { value: "flight_operator", es: "Operador de vuelos", en: "Flight operator" },
  { value: "motorcycle_instructor", es: "Instructor de moto", en: "Motorcycle instructor" },
  { value: "motorcycle_tour_operator", es: "Operador de tours en moto", en: "Motorcycle tour operator" },
  { value: "adventure_company", es: "Empresa de aventura", en: "Adventure company" },
  { value: "independent_guide", es: "Guía independiente", en: "Independent guide" },
  { value: "equipment_rental", es: "Alquiler de equipamiento", en: "Equipment rental" },
  { value: "product_vendor", es: "Vendedor de productos", en: "Product vendor" },
  { value: "adventure_brand", es: "Marca de aventura", en: "Adventure brand" },
  { value: "sponsor", es: "Patrocinador (Sponsor)", en: "Sponsor" },
  { value: "event_organizer", es: "Organizador de eventos", en: "Event organizer" },
  { value: "accommodation_partner", es: "Aliado de hospedaje / experiencia", en: "Accommodation & experience partner" },
  { value: "other_approved", es: "Otro tipo aprobado", en: "Other approved partner" },
];

export function AddNewPartnerWizard({
  onClose,
  onCreated,
}: {
  onClose?: () => void;
  onCreated?: (partner: ManagedPartnerAgreementRecord) => void;
}) {
  const { locale, t } = useI18n();
  const isEs = locale === "es";

  // Step 1: Basic Information
  const [partnerName, setPartnerName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [partnerType, setPartnerType] = useState<UniversalPartnerType>("flight_instructor");
  const [contactPerson, setContactPerson] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [country, setCountry] = useState("Colombia");
  const [city, setCity] = useState("Medellín");
  const [preferredLanguage, setPreferredLanguage] = useState<"es" | "en">("es");
  const [websiteOrSocial, setWebsiteOrSocial] = useState("");

  // Step 2: Commercial Agreement
  const [agreementName, setAgreementName] = useState("");
  const [currency, setCurrency] = useState<"COP" | "USD" | "EUR">("COP");
  const [flyOrRideCommissionPct, setFlyOrRideCommissionPct] = useState<string>("");
  const [alphaVisionOption, setAlphaVisionOption] =
    useState<AlphaVisionCalculationOption>("option_a_tx_value");
  const [alphaVisionCommissionPct, setAlphaVisionCommissionPct] = useState<string>("");
  const [payoutFrequency, setPayoutFrequency] = useState<"after_completion" | "weekly" | "monthly" | "manual">(
    "after_completion"
  );
  const [feeResponsibility, setFeeResponsibility] = useState<"provider" | "platform" | "shared">("provider");
  const [notes, setNotes] = useState("");

  // Step 3: Initial Approved Services
  const [offerings, setOfferings] = useState([
    {
      internalName: "",
      category: "fly",
      offeringType: "experience" as const,
      approvedPriceMinor: "",
      durationMinutes: 45,
      maxParticipants: 2,
    },
  ]);

  const [submitting, setSubmitting] = useState(false);
  const [createdPartner, setCreatedPartner] = useState<ManagedPartnerAgreementRecord | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const flyPctNum = flyOrRideCommissionPct === "" ? null : Number(flyOrRideCommissionPct);
  const alphaPctNum = alphaVisionCommissionPct === "" ? null : Number(alphaVisionCommissionPct);
  const hasValidAgreement =
    flyPctNum !== null &&
    alphaPctNum !== null &&
    Number.isFinite(flyPctNum) &&
    Number.isFinite(alphaPctNum) &&
    flyPctNum >= 0 &&
    alphaPctNum >= 0 &&
    flyPctNum + alphaPctNum <= 95;

  const handleAddOfferingRow = () => {
    setOfferings((prev) => [
      ...prev,
      {
        internalName: "",
        category: "fly",
        offeringType: "experience",
        approvedPriceMinor: "",
        durationMinutes: 60,
        maxParticipants: 4,
      },
    ]);
  };

  const handleRemoveOfferingRow = (idx: number) => {
    if (offerings.length <= 1) return;
    setOfferings((prev) => prev.filter((_, i) => i !== idx));
  };

  const submitPartner = async (saveAsDraft: boolean) => {
    if (!partnerName.trim()) {
      setFeedback(isEs ? "Ingresa el nombre del aliado o empresa." : "Enter the partner or business name.");
      return;
    }
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/partners/agreements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_partner",
          saveAsDraft,
          partnerName,
          businessName: businessName || partnerName,
          partnerType,
          contactPerson: contactPerson || partnerName,
          email,
          whatsapp,
          country,
          city,
          preferredLanguage,
          websiteOrSocial,
          agreementName: agreementName || `${isEs ? "Acuerdo" : "Agreement"} ${partnerName}`,
          currency,
          flyOrRideCommissionPct: flyPctNum,
          alphaVisionOption,
          alphaVisionCommissionPct: alphaPctNum,
          payoutFrequency,
          feeResponsibility,
          notes,
          offerings: offerings.map((o) => ({
            ...o,
            approvedPriceMinor: Number(o.approvedPriceMinor || 0),
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error");

      setCreatedPartner(data.partner);
      if (onCreated) onCreated(data.partner);
      setFeedback(
        data.paidPublicationBlocked
          ? isEs
            ? "Guardado en borrador. La publicación de servicios de pago está bloqueada hasta aprobar porcentajes válidos."
            : "Saved as draft. Paid service publication remains blocked until valid percentages are approved."
          : isEs
            ? "¡Aliado creado, acuerdo aprobado e invitación segura generada!"
            : "Partner created, agreement approved, and secure single-use invitation generated!"
      );
    } catch (err: any) {
      setFeedback(err?.message || "Error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto rounded-3xl border border-white/15 bg-[#1C1D1B] text-[#F5F5F4] shadow-2xl overflow-hidden font-sans">
      {/* Header matching uploaded Apple-style minimalist dark UI */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
        <div className="flex items-center gap-3.5">
          <div className="h-10 w-10 rounded-xl bg-[#2B2C29] border border-white/10 flex items-center justify-center text-[#F2C894]">
            <UserPlus className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold tracking-tight text-white">
              {t.partnerWizard.headerTitle}
            </h2>
            <p className="text-xs text-gray-400">{t.partnerWizard.headerSub}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-white/15 bg-[#2B2C29] px-3 py-1 text-[11px] font-semibold text-gray-200">
            {hasValidAgreement ? (isEs ? "Aprobado" : "Approved") : t.common.demoBadge}
          </span>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-full p-1.5 text-gray-400 hover:bg-white/10 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      <div className="p-6 space-y-7 max-h-[82vh] overflow-y-auto text-xs">
        {feedback && (
          <div
            className={`rounded-2xl border p-3.5 flex items-center gap-2 font-semibold ${
              hasValidAgreement && createdPartner
                ? "border-emerald-500/40 bg-emerald-950/40 text-emerald-200"
                : "border-amber-400/40 bg-amber-950/30 text-amber-200"
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{feedback}</span>
          </div>
        )}

        {/* Created Invitation Banner */}
        {createdPartner?.invitation && (
          <div className="rounded-2xl border border-[#F2C894]/40 bg-[#172B21]/60 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-[#F2C894] uppercase tracking-wider">
                {isEs ? "Enlace Único de Invitación (72h)" : "Single-Use Secure Invitation Link (72h)"}
              </span>
              <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                {createdPartner.lifecycleState}
              </span>
            </div>
            <div className="rounded-xl bg-black/50 border border-white/10 p-3 font-mono text-[11px] text-white break-all">
              {(typeof window !== "undefined" ? window.location.origin : "https://anitaxfly-phi.vercel.app") +
                createdPartner.invitation.inviteUrl}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  const full =
                    (typeof window !== "undefined" ? window.location.origin : "https://anitaxfly-phi.vercel.app") +
                    createdPartner.invitation!.inviteUrl;
                  navigator.clipboard?.writeText(full);
                  setCopiedUrl(true);
                  setTimeout(() => setCopiedUrl(false), 2000);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 px-4 py-2 font-bold text-white"
              >
                {copiedUrl ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedUrl ? (isEs ? "Copiado" : "Copied") : isEs ? "Copiar enlace" : "Copy link"}
              </button>
              <Link
                href={createdPartner.invitation.inviteUrl}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F2C894] px-4 py-2 font-extrabold text-[#0a1116] hover:bg-white"
              >
                {isEs ? "Abrir onboarding como aliado" : "Open partner onboarding"}
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}

        {/* 1. PARTNER INFORMATION */}
        <section className="space-y-3.5">
          <h3 className="text-sm font-bold text-white">{t.partnerWizard.step1Title}</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block mb-1 text-gray-300 font-semibold">{t.partnerWizard.partnerName} *</label>
              <input
                type="text"
                value={partnerName}
                onChange={(e) => setPartnerName(e.target.value)}
                placeholder={isEs ? "Nombre del instructor o empresa" : "Instructor or company name"}
                className="w-full rounded-2xl border border-white/15 bg-[#242522] px-4 py-2.5 text-white placeholder-gray-500 focus:border-[#F2C894] focus:outline-none"
              />
            </div>
            <div>
              <label className="block mb-1 text-gray-300 font-semibold">{t.partnerWizard.businessName}</label>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder={isEs ? "Razón social o marca comercial" : "Legal or commercial name"}
                className="w-full rounded-2xl border border-white/15 bg-[#242522] px-4 py-2.5 text-white placeholder-gray-500 focus:border-[#F2C894] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block mb-1 text-gray-300 font-semibold">{t.partnerWizard.partnerType}</label>
            <select
              value={partnerType}
              onChange={(e) => setPartnerType(e.target.value as UniversalPartnerType)}
              className="w-full rounded-2xl border border-white/15 bg-[#242522] px-4 py-2.5 text-white focus:border-[#F2C894] focus:outline-none"
            >
              {PARTNER_TYPE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {isEs ? opt.es : opt.en}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block mb-1 text-gray-300 font-semibold">{t.partnerWizard.email}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="correo@empresa.com"
                className="w-full rounded-2xl border border-white/15 bg-[#242522] px-4 py-2.5 text-white placeholder-gray-500 focus:border-[#F2C894] focus:outline-none"
              />
            </div>
            <div>
              <label className="block mb-1 text-gray-300 font-semibold">{t.partnerWizard.whatsapp}</label>
              <input
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+57 300 000 0000"
                className="w-full rounded-2xl border border-white/15 bg-[#242522] px-4 py-2.5 text-white placeholder-gray-500 focus:border-[#F2C894] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block mb-1 text-gray-300 font-semibold">{t.partnerWizard.country}</label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full rounded-2xl border border-white/15 bg-[#242522] px-4 py-2.5 text-white focus:border-[#F2C894] focus:outline-none"
              />
            </div>
            <div>
              <label className="block mb-1 text-gray-300 font-semibold">{t.partnerWizard.city}</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-2xl border border-white/15 bg-[#242522] px-4 py-2.5 text-white focus:border-[#F2C894] focus:outline-none"
              />
            </div>
            <div>
              <label className="block mb-1 text-gray-300 font-semibold">{t.partnerWizard.preferredLanguage}</label>
              <select
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value as "es" | "en")}
                className="w-full rounded-2xl border border-white/15 bg-[#242522] px-4 py-2.5 text-white focus:border-[#F2C894] focus:outline-none"
              >
                <option value="es">Español</option>
                <option value="en">English</option>
              </select>
            </div>
          </div>
        </section>

        {/* 2. COMMERCIAL AGREEMENT */}
        <section className="space-y-3.5 pt-4 border-t border-white/10">
          <h3 className="text-sm font-bold text-white">{t.partnerWizard.step2Title}</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block mb-1 text-gray-300 font-semibold">{t.partnerWizard.agreementName}</label>
              <input
                type="text"
                value={agreementName}
                onChange={(e) => setAgreementName(e.target.value)}
                placeholder={isEs ? "Acuerdo Piloto 2027" : "Partner Agreement 2027"}
                className="w-full rounded-2xl border border-white/15 bg-[#242522] px-4 py-2.5 text-white placeholder-gray-500"
              />
            </div>
            <div>
              <label className="block mb-1 text-gray-300 font-semibold">{t.partnerWizard.currency}</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as "COP" | "USD" | "EUR")}
                className="w-full rounded-2xl border border-white/15 bg-[#242522] px-4 py-2.5 text-white"
              >
                <option value="COP">COP — Peso Colombiano</option>
                <option value="USD">USD — US Dollar</option>
                <option value="EUR">EUR — Euro</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block mb-1 text-gray-300 font-semibold">
                {t.partnerWizard.flyOrRideCommission}
              </label>
              <input
                type="number"
                min={0}
                max={80}
                step={0.5}
                value={flyOrRideCommissionPct}
                onChange={(e) => setFlyOrRideCommissionPct(e.target.value)}
                placeholder={isEs ? "Por definir (ej: 15)" : "To be defined (e.g. 15)"}
                className="w-full rounded-2xl border border-white/15 bg-[#242522] px-4 py-2.5 font-mono text-white placeholder-gray-500 focus:border-[#F2C894] focus:outline-none"
              />
            </div>
            <div>
              <label className="block mb-1 text-gray-300 font-semibold">
                {t.partnerWizard.alphaVisionCommission}
              </label>
              <input
                type="number"
                min={0}
                max={50}
                step={0.5}
                value={alphaVisionCommissionPct}
                onChange={(e) => setAlphaVisionCommissionPct(e.target.value)}
                placeholder={isEs ? "Por definir (ej: 5)" : "To be defined (e.g. 5)"}
                className="w-full rounded-2xl border border-white/15 bg-[#242522] px-4 py-2.5 font-mono text-white placeholder-gray-500 focus:border-[#F2C894] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block mb-1 text-gray-300 font-semibold">{t.partnerWizard.calculationBasis}</label>
              <select
                value={alphaVisionOption}
                onChange={(e) => setAlphaVisionOption(e.target.value as AlphaVisionCalculationOption)}
                className="w-full rounded-2xl border border-white/15 bg-[#242522] px-4 py-2.5 text-white"
              >
                <option value="option_a_tx_value">
                  {isEs
                    ? "Opción A: % del valor elegible de la venta"
                    : "Option A: % of eligible transaction value"}
                </option>
                <option value="option_b_platform_commission">
                  {isEs
                    ? "Opción B: % de la comisión ganada por Fly or Ride"
                    : "Option B: % of Fly or Ride's earned commission"}
                </option>
              </select>
            </div>
            <div>
              <label className="block mb-1 text-gray-300 font-semibold">{t.partnerWizard.payoutFrequency}</label>
              <select
                value={payoutFrequency}
                onChange={(e) =>
                  setPayoutFrequency(e.target.value as "after_completion" | "weekly" | "monthly" | "manual")
                }
                className="w-full rounded-2xl border border-white/15 bg-[#242522] px-4 py-2.5 text-white"
              >
                <option value="after_completion">
                  {isEs ? "Al completar experiencia (Recomendado)" : "After experience completion (Recommended)"}
                </option>
                <option value="weekly">{isEs ? "Semanal" : "Weekly"}</option>
                <option value="monthly">{isEs ? "Mensual" : "Monthly"}</option>
                <option value="manual">{isEs ? "Aprobación manual" : "Manual approval"}</option>
              </select>
            </div>
          </div>

          {!hasValidAgreement && (
            <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-3 flex items-start gap-2 text-[11px] text-amber-200">
              <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <span>{t.partnerWizard.unsetWarning}</span>
            </div>
          )}
        </section>

        {/* 3. AUTHORIZED SERVICES / OFFERINGS */}
        <section className="space-y-3 pt-4 border-t border-white/10">
          <h3 className="text-sm font-bold text-white">{t.partnerWizard.step3Title}</h3>

          {offerings.map((srv, idx) => (
            <div key={idx} className="rounded-2xl border border-white/15 bg-[#242522] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">
                  {isEs ? `Servicio ${idx + 1}` : `Service ${idx + 1}`}
                </span>
                {offerings.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveOfferingRow(idx)}
                    className="text-rose-400 hover:text-rose-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <input
                type="text"
                value={srv.internalName}
                onChange={(e) =>
                  setOfferings((prev) =>
                    prev.map((x, i) => (i === idx ? { ...x, internalName: e.target.value } : x))
                  )
                }
                placeholder={isEs ? "Nombre del servicio (ej: Vuelo Tándem San Félix)" : "Service name (e.g. Tandem Flight)"}
                className="w-full rounded-xl border border-white/10 bg-[#1C1D1B] px-3.5 py-2 text-white placeholder-gray-500"
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="number"
                  min={0}
                  value={srv.approvedPriceMinor}
                  onChange={(e) =>
                    setOfferings((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, approvedPriceMinor: e.target.value } : x))
                    )
                  }
                  placeholder={isEs ? `Precio (${currency})` : `Price (${currency})`}
                  className="rounded-xl border border-white/10 bg-[#1C1D1B] px-3.5 py-2 font-mono text-white placeholder-gray-500"
                />
                <input
                  type="number"
                  min={15}
                  value={srv.durationMinutes}
                  onChange={(e) =>
                    setOfferings((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, durationMinutes: Number(e.target.value) } : x))
                    )
                  }
                  placeholder="Minutos"
                  className="rounded-xl border border-white/10 bg-[#1C1D1B] px-3.5 py-2 font-mono text-white"
                />
                <input
                  type="number"
                  min={1}
                  value={srv.maxParticipants}
                  onChange={(e) =>
                    setOfferings((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, maxParticipants: Number(e.target.value) } : x))
                    )
                  }
                  placeholder="Max pax"
                  className="rounded-xl border border-white/10 bg-[#1C1D1B] px-3.5 py-2 font-mono text-white"
                />
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={handleAddOfferingRow}
            className="w-full rounded-2xl border border-white/15 bg-[#242522] hover:bg-white/10 py-2.5 font-bold text-gray-200 transition flex items-center justify-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> {t.partnerWizard.addOffering.replace("+ ", "")}
          </button>
        </section>

        {/* Actions */}
        <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            disabled={submitting}
            onClick={() => submitPartner(true)}
            className="rounded-2xl border border-white/20 bg-[#2B2C29] hover:bg-white/15 py-3 font-bold text-white transition"
          >
            {t.partnerWizard.saveDraft}
          </button>
          <button
            type="button"
            disabled={submitting || !hasValidAgreement}
            onClick={() => submitPartner(false)}
            className={`rounded-2xl py-3 font-extrabold transition flex items-center justify-center gap-2 ${
              hasValidAgreement
                ? "bg-[#F2C894] text-[#0a1116] hover:bg-white"
                : "bg-[#2B2C29] text-gray-500 cursor-not-allowed"
            }`}
          >
            <Send className="w-4 h-4" />
            {t.partnerWizard.createAndInvite}
          </button>
        </div>

        <p className="text-center text-[11px] text-gray-400">
          {isEs
            ? "Los porcentajes de Alpha Vision están protegidos contra modificaciones no autorizadas por aliados."
            : "Alpha Vision percentages are protected against unauthorized partner overrides."}
        </p>
      </div>
    </div>
  );
}
