"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Building2,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Sliders,
  Zap,
  RefreshCw,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { LanguageSwitcher } from "@/components/design-system/LanguageSwitcher";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type {
  AnitaSetupChecklistItem,
  OperationalResource,
  OrganizationRecord,
  ResourceCalendarConnection,
} from "@/lib/domain/marketplace-operations-os";

interface EngineSnapshot {
  organizations: OrganizationRecord[];
  resources: OperationalResource[];
  calendarConnections: ResourceCalendarConnection[];
  manualBlocksCount: number;
  setupSummary: {
    total: number;
    verified: number;
    requiresAnita: number;
    requiresPartner: number;
    requiresAlphaVision: number;
    requiresExternalApproval: number;
  };
  setupChecklist: AnitaSetupChecklistItem[];
}

export default function AnitaControlCenterPage() {
  const { locale } = useI18n();
  const isEn = locale === "en";

  const [snapshot, setSnapshot] = useState<EngineSnapshot | null>(null);
  const [anitaContext, setAnitaContext] = useState<"marketplace_admin" | "my_businesses" | "personal_services">("marketplace_admin");
  const [ownerFilter, setOwnerFilter] = useState<string>("all");
  const [availResult, setAvailResult] = useState<{
    effectiveCapacity: number;
    bottleneckResourceType: string | null;
    effectiveBookingMode: string;
    calendarHealthWarning: string | null;
  } | null>(null);
  const [checkingAvail, setCheckingAvail] = useState(false);

  const loadSnapshot = async () => {
    const res = await fetch("/api/operations/engine");
    const json = await res.json();
    if (json.ok) {
      setSnapshot(json);
    }
  };

  useEffect(() => {
    loadSnapshot();
  }, []);

  const runLiveAvailabilityCheck = async () => {
    setCheckingAvail(true);
    try {
      const res = await fetch("/api/operations/engine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "check_availability",
          serviceId: "exp-cero-a-cien-1",
          organizationId: "org-anita-cero-a-cien",
          slotStartIso: "2026-12-12T14:00:00-05:00",
          slotEndIso: "2026-12-12T16:00:00-05:00",
        }),
      });
      const json = await res.json();
      if (json.ok) {
        setAvailResult(json.availability);
      }
    } finally {
      setCheckingAvail(false);
    }
  };

  const filteredChecklist = (snapshot?.setupChecklist ?? []).filter((item) =>
    ownerFilter === "all" ? true : item.owner === ownerFilter
  );

  const ownerBadge = (owner: AnitaSetupChecklistItem["owner"]) => {
    switch (owner) {
      case "verified":
        return "bg-emerald-500/20 text-emerald-300 border-emerald-400/30";
      case "requires_anita":
        return "bg-[#F2C894]/20 text-[#F2C894] border-[#F2C894]/40";
      case "requires_partner":
        return "bg-[#60BEDA]/20 text-[#60BEDA] border-[#60BEDA]/40";
      case "requires_alpha_vision":
        return "bg-indigo-500/20 text-indigo-200 border-indigo-400/30";
      case "requires_external_approval":
        return "bg-amber-500/20 text-amber-200 border-amber-400/30";
    }
  };

  const ownerLabel = (owner: AnitaSetupChecklistItem["owner"]) => {
    if (isEn) {
      return {
        verified: "Verified",
        requires_anita: "Requires Anita",
        requires_partner: "Requires Partner",
        requires_alpha_vision: "Requires Alpha Vision",
        requires_external_approval: "External Approval",
      }[owner];
    }
    return {
      verified: "Verificado",
      requires_anita: "Requiere Anita",
      requires_partner: "Requiere Aliado",
      requires_alpha_vision: "Requiere Alpha Vision",
      requires_external_approval: "Aprobación Externa",
    }[owner];
  };

  return (
    <AdminShell
      title={isEn ? "Anita Control Center & My Businesses" : "Centro de Control de Anita y Mis Negocios"}
      subtitle={
        isEn
          ? "Unified multi-organization operations, cross-business calendar guard, and 16-item Launch Setup Center"
          : "Operaciones multi-organización, bloqueo cruzado de calendarios y Centro de Configuración de 16 pasos"
      }
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/super"
            className="rounded-full border border-white/15 bg-[#0f1b22] px-4 py-2 text-xs font-bold text-white hover:border-[#F2C894]"
          >
            ← {isEn ? "Back to Super Admin" : "Volver a Super Admin"}
          </Link>
          <Link
            href="/checkin"
            className="rounded-full border border-[#60BEDA]/30 bg-[#60BEDA]/10 px-4 py-2 text-xs font-bold text-[#60BEDA] hover:bg-[#60BEDA]/20"
          >
            {isEn ? "Open QR Check-In" : "Abrir Check-In QR"}
          </Link>
          <Link
            href="/provider/today"
            className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500/20"
          >
            {isEn ? "My Day at a Glance" : "Mi Día de un Vistazo"}
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSwitcher compact />
          <button
            type="button"
            onClick={loadSnapshot}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0f1b22] px-3 py-2 text-xs font-semibold text-white hover:border-white/40"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            {isEn ? "Refresh" : "Actualizar"}
          </button>
        </div>
      </div>

      {/* Anita 3-Role Context Switcher (Section 51) */}
      <div className="mb-6 flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-[#0f1b22]/80 p-2 text-xs">
        {[
          { id: "marketplace_admin", labelEn: "Marketplace Administration", labelEs: "Administración del Marketplace" },
          { id: "my_businesses", labelEn: "My Business Operations (Cero a Cien & Skyfly)", labelEs: "Mis Negocios (Cero a Cien y Skyfly)" },
          { id: "personal_services", labelEn: "My Personal Services (Cross-Business Lock)", labelEs: "Mis Servicios Personales (Bloqueo Cruzado)" },
        ].map((ctx) => (
          <button
            key={ctx.id}
            type="button"
            onClick={() => setAnitaContext(ctx.id as typeof anitaContext)}
            className={`rounded-xl px-4 py-2 font-bold transition ${
              anitaContext === ctx.id
                ? "bg-[#F2C894] text-[#0a1116]"
                : "text-[#E6EEF2]/75 hover:bg-white/5"
            }`}
          >
            {isEn ? ctx.labelEn : ctx.labelEs}
          </button>
        ))}
      </div>

      {/* Section 1: My Businesses / Mis Negocios */}
      <section className="mb-8">
        <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F2C894]">
          <Building2 className="h-4 w-4" />
          {isEn ? "My Businesses & Marketplace Organizations" : "Mis Negocios y Organizaciones del Marketplace"}
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {(snapshot?.organizations ?? [])
            .filter((org) => (anitaContext === "my_businesses" ? org.isFounderBusiness : true))
            .map((org) => (
            <div
              key={org.id}
              className="rounded-3xl border border-white/10 bg-[#0f1b22]/80 p-5 text-xs"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                    org.isFounderBusiness
                      ? "bg-[#F2C894]/20 text-[#F2C894]"
                      : "bg-[#60BEDA]/20 text-[#60BEDA]"
                  }`}
                >
                  {org.isFounderBusiness
                    ? isEn ? "Founder Business (0% Platform Fee)" : "Negocio Propio Anita (0% Comisión)"
                    : isEn ? "Marketplace Partner" : "Aliado Comercial"}
                </span>
                <span className="text-[11px] text-emerald-300">{org.status}</span>
              </div>
              <h2 className="mt-3 font-display text-lg font-bold text-white">{org.name}</h2>
              <p className="mt-1 text-[#E6EEF2]/70">
                {org.city} · {org.orgTypes.join(", ")}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Calendar Health + Live Availability Engine */}
      <section className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/80 p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#60BEDA]">
              <Calendar className="h-4 w-4" />
              {isEn ? "Calendar Sync Health & Cross-Business Lock" : "Salud de Calendarios y Bloqueo Cruzado"}
            </p>
            <span className="text-[11px] text-[#E6EEF2]/65">America/Bogota</span>
          </div>
          <div className="space-y-3">
            {(snapshot?.calendarConnections ?? []).map((conn) => (
              <div
                key={conn.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#0a1116] p-4 text-xs"
              >
                <div>
                  <p className="font-bold text-white">{conn.accountEmail}</p>
                  <p className="text-[11px] text-[#E6EEF2]/65">
                    {conn.vendor.toUpperCase()} · {conn.syncMode}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-bold ${
                    conn.healthStatus === "connected"
                      ? "bg-emerald-500/15 text-emerald-300"
                      : "bg-amber-500/20 text-amber-200"
                  }`}
                >
                  {conn.healthStatus === "connected" ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <AlertTriangle className="h-3.5 w-3.5" />
                  )}
                  {conn.healthStatus}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/80 p-6 lg:col-span-5">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F2C894]">
            <Zap className="h-4 w-4" />
            {isEn ? "Central Booking Engine Probe" : "Prueba del Motor Central de Reservas"}
          </p>
          <h3 className="mt-2 font-display text-lg font-bold text-white">
            {isEn ? "Resource-Constrained Capacity" : "Capacidad Real por Recursos"}
          </h3>
          <p className="mt-1 text-xs text-[#E6EEF2]/70">
            {isEn
              ? "Computes exact slot capacity across instructors, motorcycles, manual blocks, and calendar health."
              : "Calcula capacidad exacta cruzando instructores, motos, bloqueos manuales y salud de calendario."}
          </p>
          <button
            type="button"
            onClick={runLiveAvailabilityCheck}
            disabled={checkingAvail}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F2C894] py-2.5 text-xs font-extrabold text-[#0a1116] hover:bg-white transition"
          >
            <Sliders className="h-4 w-4" />
            {checkingAvail
              ? isEn ? "Calculating..." : "Calculando..."
              : isEn ? "Run Live Capacity Check (Cero a Cien)" : "Calcular Capacidad Real (Cero a Cien)"}
          </button>

          {availResult && (
            <div className="mt-4 space-y-1.5 rounded-2xl border border-[#60BEDA]/30 bg-[#0a1116] p-4 text-xs">
              <p className="text-white">
                <span className="text-[#E6EEF2]/65">{isEn ? "Effective Capacity:" : "Capacidad Real:"}</span>{" "}
                <strong className="text-[#F2C894]">{availResult.effectiveCapacity} cupos</strong>
              </p>
              <p className="text-white">
                <span className="text-[#E6EEF2]/65">{isEn ? "Bottleneck:" : "Cuello de botella:"}</span>{" "}
                <strong>{availResult.bottleneckResourceType ?? "N/A"}</strong>
              </p>
              <p className="text-white">
                <span className="text-[#E6EEF2]/65">{isEn ? "Booking Mode:" : "Modo Reserva:"}</span>{" "}
                <strong className="text-[#60BEDA]">{availResult.effectiveBookingMode}</strong>
              </p>
              {availResult.calendarHealthWarning && (
                <p className="mt-1 text-amber-300">{availResult.calendarHealthWarning}</p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Section 3: 16-Item Required Anita Setup Center */}
      <section className="rounded-3xl border border-white/10 bg-[#0f1b22]/85 p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <ShieldCheck className="h-4 w-4" />
              {isEn ? "Founder Launch Readiness (16 Required Steps)" : "Centro de Configuración Inicial (16 Pasos)"}
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-white">
              {snapshot
                ? `${snapshot.setupSummary.verified}/${snapshot.setupSummary.total} ${
                    isEn ? "Verified Live" : "Verificados en Vivo"
                  }`
                : "..."}
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 text-[11px]">
            {[
              { id: "all", label: isEn ? "All (16)" : "Todos (16)" },
              { id: "requires_anita", label: isEn ? "Anita" : "Anita" },
              { id: "requires_partner", label: isEn ? "Partner" : "Aliado" },
              { id: "requires_alpha_vision", label: "Alpha Vision" },
              { id: "requires_external_approval", label: isEn ? "External" : "Externo" },
              { id: "verified", label: isEn ? "Verified" : "Verificado" },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setOwnerFilter(f.id)}
                className={`rounded-full px-3 py-1 font-bold transition ${
                  ownerFilter === f.id
                    ? "bg-[#F2C894] text-[#0a1116]"
                    : "border border-white/15 bg-[#0a1116] text-white/75 hover:border-white/40"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {filteredChecklist.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-3 rounded-2xl border border-white/10 bg-[#0a1116] p-4 text-xs"
            >
              <div>
                <span className="font-mono text-[11px] font-bold text-[#60BEDA]">#{item.number}</span>
                <h3 className="mt-0.5 font-bold text-white">
                  {isEn ? item.titleEn : item.titleEs}
                </h3>
                <p className="mt-1 text-[#E6EEF2]/65">
                  {isEn ? item.detailEn : item.detailEs}
                </p>
              </div>
              <span
                className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${ownerBadge(item.owner)}`}
              >
                {ownerLabel(item.owner)}
              </span>
            </div>
          ))}
        </div>
      </section>
    </AdminShell>
  );
}
