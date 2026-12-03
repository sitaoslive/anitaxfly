"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import {
  Link2,
  CheckCircle2,
  Calendar,
  Wallet,
  Store,
  FileCheck,
  Rocket,
  Globe,
  ShieldCheck,
} from "lucide-react";
import type { OnboardingChecklistStep } from "@/lib/domain/universal-connect-engine";

export default function FlyOrRideConnectOnboardingPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = use(params);
  const [locale, setLocale] = useState<"en" | "es">("en");
  const [recipientName, setRecipientName] = useState("Carlos Vuelo Libre (Demo)");
  const [steps, setSteps] = useState<OnboardingChecklistStep[]>([]);
  const [payoutLabel, setPayoutLabel] = useState("Wompi Pagos a Terceros / Whop");
  const [actionMsg, setActionMsg] = useState<string | null>(null);
  const isEn = locale === "en";

  useEffect(() => {
    fetch(`/api/connect/os?token=${encodeURIComponent(token)}`)
      .then((r) => r.json())
      .then((json) => {
        if (json.ok) {
          setRecipientName(json.invitation.recipientName);
          setSteps(json.checklist);
          setPayoutLabel(isEn ? json.payoutRail.labelEn : json.payoutRail.labelEs);
        }
      })
      .catch(() => {});
  }, [token, isEn]);

  const doneCount = steps.filter((s) => s.status === "done").length;
  const progressPct = steps.length > 0 ? Math.round((doneCount / steps.length) * 100) : 25;

  const iconForStep = (key: string) => {
    switch (key) {
      case "calendar":
        return Calendar;
      case "payments":
        return Wallet;
      case "profile":
        return Store;
      case "documents":
      case "agreement":
        return FileCheck;
      default:
        return Rocket;
    }
  };

  const handleStepAction = async (stepKey: string) => {
    setActionMsg(null);
    if (stepKey === "calendar") {
      const res = await fetch("/api/connect/os", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "initiate_calendar_oauth", vendor: "google" }),
      });
      const json = await res.json();
      if (json.oauth?.ready && json.oauth?.authorizationUrl) {
        window.location.href = json.oauth.authorizationUrl;
        return;
      }
      setActionMsg(
        isEn
          ? "Google Calendar OAuth awaits GOOGLE_CLIENT_ID in Vercel. You can still use native Manual Availability in Provider OS."
          : "Google Calendar OAuth espera GOOGLE_CLIENT_ID en Vercel. Puedes usar Disponibilidad Manual nativa en Provider OS."
      );
      return;
    }

    if (stepKey === "payments") {
      setActionMsg(
        isEn
          ? `Payout rail selected automatically: ${payoutLabel}. Live bank verification activates once Wompi/Whop production keys are connected.`
          : `Ruta de pago asignada automáticamente: ${payoutLabel}. La verificación bancaria en vivo se activa al conectar llaves Wompi/Whop.`
      );
      return;
    }

    setSteps((prev) =>
      prev.map((s) => (s.stepKey === stepKey ? { ...s, status: "done" } : s))
    );
  };

  return (
    <div className="min-h-screen bg-[#0a1116] px-4 py-10 text-[#F7F9FA] font-sans">
      <div className="mx-auto max-w-xl rounded-3xl border border-white/10 bg-[#0f1b22]/90 p-6 shadow-2xl space-y-6">
        {/* Header matching mockup */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#178FAF]/20 border border-[#60BEDA]/30 text-[#60BEDA]">
              <Link2 className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-xl font-extrabold text-white">
                {isEn ? "Fly or Ride Connect" : "Conecta con Fly or Ride"}
              </h1>
              <p className="text-xs text-[#E6EEF2]/70">
                {isEn
                  ? `Welcome ${recipientName}. Let's get your business ready to receive bookings.`
                  : `Bienvenido ${recipientName}. Dejemos tu negocio listo para recibir reservas.`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLocale((l) => (l === "en" ? "es" : "en"))}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 text-[11px] font-bold text-white"
            >
              <Globe className="h-3 w-3 text-[#60BEDA]" />
              {isEn ? "ES" : "EN"}
            </button>
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold text-[#F2C894]">
              Demo
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-[#E6EEF2]/80">
              {isEn ? "Your onboarding progress" : "Tu progreso de activación"}
            </span>
            <span className="font-mono font-bold text-emerald-300">{progressPct}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              style={{ width: `${progressPct}%` }}
              className="h-full rounded-full bg-emerald-400 transition-all"
            />
          </div>
        </div>

        {/* Role-adaptive Checklist */}
        <div className="divide-y divide-white/10">
          {steps.map((step) => {
            const Icon = iconForStep(step.stepKey);
            const isDone = step.status === "done";
            return (
              <div key={step.stepKey} className="flex items-center justify-between gap-3 py-4 text-xs">
                <div className="flex items-start gap-3">
                  {isDone ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  ) : (
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#E6EEF2]/60" />
                  )}
                  <div>
                    <p className="font-bold text-white">{isEn ? step.titleEn : step.titleEs}</p>
                    <p className="text-[#E6EEF2]/65">{isEn ? step.descriptionEn : step.descriptionEs}</p>
                  </div>
                </div>

                {isDone ? (
                  <span className="text-[11px] font-semibold text-[#E6EEF2]/60">
                    {isEn ? "Done" : "Listo"}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleStepAction(step.stepKey)}
                    className="shrink-0 rounded-full border border-white/20 bg-[#0a1116] px-4 py-1.5 font-bold text-white hover:border-[#F2C894] transition"
                  >
                    {isEn ? step.actionLabelEn : step.actionLabelEs}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {actionMsg && (
          <div className="rounded-2xl border border-[#60BEDA]/35 bg-[#60BEDA]/10 p-3 text-xs text-[#E6EEF2]">
            {actionMsg}
          </div>
        )}

        <div className="flex flex-col gap-3 pt-2">
          <Link
            href="/provider/dashboard"
            className="inline-flex w-full items-center justify-center rounded-full bg-white/10 py-3 text-xs font-bold text-white hover:bg-[#F2C894] hover:text-[#0a1116] transition"
          >
            {isEn ? "Open Provider Portal" : "Abrir Portal de Aliado"}
          </Link>
          <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#E6EEF2]/50">
            <ShieldCheck className="h-3.5 w-3.5" />
            {isEn
              ? "Role-adaptive onboarding. Irrelevant steps are automatically hidden."
              : "Activación adaptada a tu rol. Nunca mostramos pasos innecesarios."}
          </p>
        </div>
      </div>
    </div>
  );
}
