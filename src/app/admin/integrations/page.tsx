"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  CheckCircle2,
  AlertCircle,
  CircleDashed,
  Send,
  RefreshCw,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { LanguageSwitcher } from "@/components/design-system/LanguageSwitcher";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { IntegrationAuditItem, UniversalPartnerRole } from "@/lib/domain/universal-connect-engine";

interface ConnectSnapshot {
  summary: { healthy: number; needsAttention: number; notConfigured: number };
  register: IntegrationAuditItem[];
  systemResponsibilityMatrix: Array<{ domain: string; owner: string }>;
  communicationOwnershipMatrix: Array<{ messageType: string; primarySender: string }>;
}

export default function AdminIntegrationsCommandCenterPage() {
  const { locale } = useI18n();
  const isEn = locale === "en";

  const [snapshot, setSnapshot] = useState<ConnectSnapshot | null>(null);
  const [diagResults, setDiagResults] = useState<Array<{ key: string; status: string; detail: string }>>([]);
  const [runningDiag, setRunningDiag] = useState(false);

  // 1-Link Partner Invitation Generator
  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<UniversalPartnerRole>("flight_instructor");
  const [inviteCountry, setInviteCountry] = useState("Colombia");
  const [generatedInvitePath, setGeneratedInvitePath] = useState<string | null>(null);

  const loadSnapshot = async () => {
    const res = await fetch("/api/connect/os");
    const json = await res.json();
    if (json.ok) {
      setSnapshot(json);
    }
  };

  useEffect(() => {
    loadSnapshot();
  }, []);

  const handleRunDiagnostics = async () => {
    setRunningDiag(true);
    try {
      const res = await fetch("/api/connect/os", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "run_diagnostics" }),
      });
      const json = await res.json();
      if (json.ok) {
        setDiagResults(json.checks);
      }
    } finally {
      setRunningDiag(false);
    }
  };

  const handleCreateInvitation = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/connect/os", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create_invitation",
        recipientName: inviteName,
        recipientEmail: inviteEmail,
        roles: [inviteRole],
        country: inviteCountry,
        preferredLocale: locale,
      }),
    });
    const json = await res.json();
    if (json.ok) {
      setGeneratedInvitePath(json.invitation.invitePath);
      setInviteName("");
      setInviteEmail("");
    }
  };

  return (
    <AdminShell
      title={isEn ? "Connections & Integrations Health" : "Conexiones y Salud de Integraciones"}
      subtitle={
        isEn
          ? "Real-time integration audit register, read-only diagnostics, and 1-link role-adaptive partner invitations"
          : "Auditoría real de integraciones, diagnósticos en vivo de solo lectura e invitaciones de 1 clic por rol"
      }
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/super"
            className="rounded-full border border-white/15 bg-[#0f1b22] px-4 py-2 text-xs font-bold text-white hover:border-[#F2C894]"
          >
            ← Super Admin
          </Link>
          <Link
            href="/connect/demo"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#60BEDA]/40 bg-[#60BEDA]/15 px-4 py-2 text-xs font-bold text-[#60BEDA]"
          >
            <span>{isEn ? "Preview Partner Connect UI" : "Ver Portal Fly or Ride Connect"}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSwitcher compact />
          <button
            type="button"
            onClick={handleRunDiagnostics}
            disabled={runningDiag}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F2C894] px-4 py-2 text-xs font-extrabold text-[#0a1116] hover:bg-white transition"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${runningDiag ? "animate-spin" : ""}`} />
            {runningDiag ? (isEn ? "Running..." : "Analizando...") : isEn ? "Run Diagnostics" : "Ejecutar Diagnóstico"}
          </button>
        </div>
      </div>

      {/* Summary Counters matching mockup */}
      <section className="mb-6 grid grid-cols-3 gap-4 rounded-3xl border border-white/10 bg-[#0f1b22]/90 p-6">
        <div>
          <p className="text-xs text-[#E6EEF2]/65">{isEn ? "Healthy / Verified" : "Saludable / Verificado"}</p>
          <p className="mt-1 font-display text-3xl font-extrabold text-emerald-400">
            {snapshot?.summary.healthy ?? 0}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#E6EEF2]/65">{isEn ? "Needs attention" : "Requiere atención"}</p>
          <p className="mt-1 font-display text-3xl font-extrabold text-amber-400">
            {snapshot?.summary.needsAttention ?? 0}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#E6EEF2]/65">{isEn ? "Not configured" : "No configurado"}</p>
          <p className="mt-1 font-display text-3xl font-extrabold text-white/60">
            {snapshot?.summary.notConfigured ?? 0}
          </p>
        </div>
      </section>

      {diagResults.length > 0 && (
        <section className="mb-6 rounded-3xl border border-emerald-400/30 bg-emerald-500/10 p-5 text-xs">
          <p className="mb-2 font-bold text-emerald-300">
            {isEn ? "Read-Only Live Diagnostic Results" : "Resultados Diagnóstico en Vivo (Solo Lectura)"}
          </p>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
            {diagResults.map((d) => (
              <div key={d.key} className="rounded-xl bg-[#0a1116] p-3">
                <p className="font-bold text-white uppercase">{d.key}: {d.status}</p>
                <p className="text-[#E6EEF2]/70">{d.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Integration Health List + 1-Link Partner Invitation */}
      <section className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12 text-xs">
        <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/90 p-6 lg:col-span-8">
          <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-bold text-white">
            <Activity className="h-4 w-4 text-[#60BEDA]" />
            {isEn ? "Integration Health Register (Truthful Status)" : "Registro de Salud de Integraciones"}
          </h2>
          <div className="divide-y divide-white/10">
            {(snapshot?.register ?? []).map((item) => (
              <div key={item.key} className="flex flex-wrap items-center justify-between gap-2 py-3.5">
                <div className="flex items-start gap-3">
                  {item.healthy ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : item.classification === "Not configured" ? (
                    <CircleDashed className="mt-0.5 h-4 w-4 shrink-0 text-white/40" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  )}
                  <div>
                    <p className="font-bold text-white">{item.name}</p>
                    <p className="text-[#E6EEF2]/65">{isEn ? item.purposeEn : item.purposeEs}</p>
                    {!item.healthy && (
                      <p className="mt-0.5 text-[11px] text-amber-200/90">
                        {isEn ? item.actionRequiredEn : item.actionRequiredEs}
                      </p>
                    )}
                  </div>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                    item.healthy
                      ? "bg-emerald-500/15 text-emerald-300"
                      : item.classification === "Not configured"
                        ? "bg-white/10 text-white/60"
                        : "bg-amber-500/20 text-amber-200"
                  }`}
                >
                  {item.classification}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 1-Link Partner Invitation Generator */}
        <div className="space-y-6 lg:col-span-4">
          <form
            onSubmit={handleCreateInvitation}
            className="rounded-3xl border border-[#F2C894]/35 bg-[#0f1b22]/90 p-6 space-y-3"
          >
            <p className="flex items-center gap-2 font-bold uppercase tracking-wider text-[#F2C894]">
              <Send className="h-4 w-4" />
              {isEn ? "One-Link Partner Invitation" : "Invitación de 1 Enlace"}
            </p>
            <input
              type="text"
              required
              value={inviteName}
              onChange={(e) => setInviteName(e.target.value)}
              placeholder={isEn ? "Partner / Company Name" : "Nombre del Aliado"}
              className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
            />
            <input
              type="email"
              required
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="correo@aliado.com"
              className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
            />
            <select
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value as UniversalPartnerRole)}
              className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
            >
              <option value="flight_instructor">Flight Instructor</option>
              <option value="motorcycle_instructor">Motorcycle Instructor</option>
              <option value="tour_operator">Tour Operator</option>
              <option value="hotel">Hotel Referral Partner</option>
              <option value="sponsor">Sponsor</option>
              <option value="physical_product_vendor">Physical Product Vendor</option>
            </select>
            <input
              type="text"
              value={inviteCountry}
              onChange={(e) => setInviteCountry(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-[#F2C894] py-2.5 font-extrabold text-[#0a1116] hover:bg-white transition"
            >
              {isEn ? "Generate Secure Invitation" : "Generar Invitación Segura"}
            </button>

            {generatedInvitePath && (
              <div className="rounded-xl border border-emerald-400/30 bg-[#0a1116] p-3 space-y-1">
                <p className="font-bold text-emerald-300">Invite URL (Zero PII):</p>
                <Link href={generatedInvitePath} target="_blank" className="block break-all font-mono text-[11px] text-[#60BEDA] underline">
                  https://anitaxfly-phi.vercel.app{generatedInvitePath}
                </Link>
              </div>
            )}
          </form>

          <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/85 p-5 space-y-2">
            <p className="flex items-center gap-2 font-bold text-white">
              <ShieldCheck className="h-4 w-4 text-[#60BEDA]" />
              {isEn ? "System Ownership Matrix" : "Matriz de Responsabilidad"}
            </p>
            {(snapshot?.systemResponsibilityMatrix ?? []).map((row) => (
              <div key={row.domain} className="rounded-xl bg-[#0a1116] p-2.5">
                <p className="font-semibold text-white">{row.domain}</p>
                <p className="text-[11px] text-[#F2C894]">{row.owner}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </AdminShell>
  );
}
