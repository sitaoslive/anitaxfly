"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  TrendingUp,
  Users,
  Calendar,
  Wallet,
  Brain,
  Settings,
  CheckCircle2,
  XCircle,
  PauseCircle,
  ShieldCheck,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { LanguageSwitcher } from "@/components/design-system/LanguageSwitcher";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type {
  AdSpendRecommendation,
  GrowthBudgetPolicy,
  ProviderMatchResult,
  SixAgentMarketingProposal,
  UnitEconomicsRow,
} from "@/lib/domain/growth-os-engine";

interface GrowthSnapshot {
  policy: GrowthBudgetPolicy;
  recommendations: AdSpendRecommendation[];
  proposals: SixAgentMarketingProposal[];
  unitEconomics: UnitEconomicsRow[];
  expansionPhases: Array<{
    phase: string;
    titleEn: string;
    titleEs: string;
    detailEn: string;
    detailEs: string;
  }>;
  integrationsStatus: {
    metaMarketingApi: boolean;
    googleAdsApi: boolean;
    ga4: boolean;
    ghl: boolean;
    n8n: boolean;
  };
}

export default function AdminGrowthOsPage() {
  const { locale } = useI18n();
  const isEn = locale === "en";

  const [snapshot, setSnapshot] = useState<GrowthSnapshot | null>(null);
  const [explicitMode, setExplicitMode] = useState<string>("");
  const [distributionResults, setDistributionResults] = useState<ProviderMatchResult[]>([]);
  const [generatingProposal, setGeneratingProposal] = useState(false);

  const loadSnapshot = async () => {
    const res = await fetch("/api/growth/os");
    const json = await res.json();
    if (json.ok) {
      setSnapshot(json);
    }
  };

  const runDistribution = async (explicitId: string) => {
    const res = await fetch("/api/growth/os", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "distribute_booking",
        requiredLanguage: "en",
        explicitProviderId: explicitId || null,
      }),
    });
    const json = await res.json();
    if (json.ok) {
      setDistributionResults(json.ranked);
    }
  };

  useEffect(() => {
    loadSnapshot();
    runDistribution("");
  }, []);

  const handleGenerateProposal = async (serviceId: string) => {
    setGeneratingProposal(true);
    try {
      await fetch("/api/growth/os", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "generate_ai_proposal", serviceId }),
      });
      await loadSnapshot();
    } finally {
      setGeneratingProposal(false);
    }
  };

  const handleProposalDecision = async (proposalId: string, decision: "approve" | "reject") => {
    await fetch("/api/growth/os", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "approve_or_reject_proposal", proposalId, decision }),
    });
    await loadSnapshot();
  };

  const ecosystemPillars = [
    { icon: Users, title: "Supply Engine", sub: isEn ? "Instructors, operators, brands and sponsors" : "Instructores, operadores, marcas y sponsors" },
    { icon: TrendingUp, title: "Demand Engine", sub: isEn ? "Advertising, SEO, creators and partnerships" : "Pauta, SEO, creadores y alianzas" },
    { icon: Calendar, title: "Booking Engine", sub: isEn ? "Availability, payments and customer acquisition" : "Disponibilidad, pagos y adquisición" },
    { icon: Wallet, title: "Revenue Engine", sub: isEn ? "Commissions, marketing budgets and payouts" : "Comisiones, presupuestos y liquidaciones" },
    { icon: Brain, title: "Intelligence Engine", sub: isEn ? "AI optimization, forecasting and recommendations" : "Optimización IA, proyección y recomendaciones" },
    { icon: Settings, title: "Operations Engine", sub: isEn ? "Support, quality, safety and customer experience" : "Soporte, calidad, seguridad y experiencia" },
  ];

  return (
    <AdminShell
      title={isEn ? "Fly or Ride Growth OS & AI Advertising" : "Growth OS y Departamento de Pauta IA"}
      subtitle={
        isEn
          ? "10-factor ad budget allocation, 6-agent AI creative & media department, intelligent booking distribution, and unit economics"
          : "Distribución inteligente de pauta, 6 agentes IA de marketing, asignación inteligente de instructores y economía unitaria"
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
            href="/admin/control-center"
            className="rounded-full border border-[#60BEDA]/35 bg-[#60BEDA]/15 px-4 py-2 text-xs font-bold text-[#60BEDA]"
          >
            Control Center (16)
          </Link>
        </div>
        <LanguageSwitcher compact />
      </div>

      {/* 1. Complete Fly or Ride Business Ecosystem Diagram */}
      <section className="mb-8 rounded-3xl border border-white/10 bg-[#0f1b22]/85 p-6">
        <div className="mb-4 rounded-2xl border border-[#60BEDA]/30 bg-gradient-to-r from-[#0a1c26] to-[#0f2938] p-5 text-center">
          <h2 className="font-display text-2xl font-extrabold tracking-wide text-white">FLY OR RIDE</h2>
          <p className="mt-1 text-xs text-[#E6EEF2]/80">
            {isEn
              ? "Global Adventure Marketplace · Anita: Strategy, partnerships and expansion"
              : "Marketplace Global de Aventura · Anita: Estrategia, alianzas y expansión"}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {ecosystemPillars.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="rounded-2xl border border-white/10 bg-[#0a1116] p-4 text-xs">
                <Icon className="mb-2 h-4 w-4 text-[#F2C894]" />
                <p className="font-bold text-white">{p.title}</p>
                <p className="mt-1 text-[#E6EEF2]/65">{p.sub}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. 10-Factor Ad Budget Distribution + 6-Agent AI Approval Queue */}
      <section className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/85 p-6 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-white">
              {isEn ? "10-Factor Ad Budget Distribution" : "Distribución Inteligente de Pauta (10 Factores)"}
            </h3>
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold text-[#F2C894]">
              Cap: ${snapshot?.policy.maxDailyBudgetUsd ?? 100}/day
            </span>
          </div>
          <div className="space-y-3 text-xs">
            {(snapshot?.recommendations ?? []).map((rec) => (
              <div key={rec.serviceId} className="rounded-2xl border border-white/10 bg-[#0a1116] p-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-white">{rec.experienceTitle}</p>
                    <p className="text-[11px] text-[#E6EEF2]/65">{rec.destination}</p>
                  </div>
                  {rec.pausedDueToAvailabilityOrWeather ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 px-3 py-1 font-bold text-rose-200">
                      <PauseCircle className="h-3.5 w-3.5" />
                      {isEn ? "Paused ($0)" : "Pausada ($0)"}
                    </span>
                  ) : (
                    <span className="rounded-full bg-emerald-500/20 px-3 py-1 font-bold text-emerald-300">
                      ${rec.recommendedDailyBudgetUsd}/day · {rec.score}/100
                    </span>
                  )}
                </div>
                <p className="mt-2 text-[#E6EEF2]/75">{isEn ? rec.reasonEn : rec.reasonEs}</p>
                {!rec.pausedDueToAvailabilityOrWeather && (
                  <button
                    type="button"
                    disabled={generatingProposal}
                    onClick={() => handleGenerateProposal(rec.serviceId)}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#60BEDA]/40 bg-[#60BEDA]/15 px-3 py-1.5 font-bold text-[#60BEDA] hover:bg-[#60BEDA]/25"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {isEn ? "Generate 6-Agent AI Proposal" : "Generar Propuesta 6 Agentes IA"}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/85 p-6 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-white">
              {isEn ? "6-Agent AI Proposals (Human Gate)" : "Propuestas 6 Agentes IA (Aprobación Anita)"}
            </h3>
            <span className="text-[11px] text-[#E6EEF2]/65">
              Meta API: {snapshot?.integrationsStatus.metaMarketingApi ? "Connected" : "Awaiting Token"} · Google Ads:{" "}
              {snapshot?.integrationsStatus.googleAdsApi ? "Connected" : "Awaiting Token"}
            </span>
          </div>
          <div className="space-y-3 text-xs">
            {(snapshot?.proposals ?? []).slice(0, 3).map((prop) => (
              <div key={prop.proposalId} className="rounded-2xl border border-white/10 bg-[#0a1116] p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#F2C894]">{prop.destination}</span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
                    {prop.approvalStatus}
                  </span>
                </div>
                <p className="text-white font-semibold">
                  EN: {prop.agents.creative.headlineEn} | ES: {prop.agents.creative.headlineEs}
                </p>
                <p className="text-[#E6EEF2]/70">
                  Media Buyer: ${prop.agents.mediaBuyer.suggestedDailyBudgetUsd}/day (Max ${prop.agents.mediaBuyer.monthlyCapUsd}/mo) ·
                  Projected Net Contribution: ${prop.agents.revenue.projectedNetContributionPerBookingUsd}/booking
                </p>
                {prop.approvalStatus === "pending_anita_approval" && (
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleProposalDecision(prop.proposalId, "approve")}
                      className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3.5 py-1.5 font-extrabold text-[#0a1116]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {isEn ? "Approve Campaign" : "Aprobar Campaña"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleProposalDecision(prop.proposalId, "reject")}
                      className="inline-flex items-center gap-1 rounded-full border border-rose-400/40 px-3.5 py-1.5 font-bold text-rose-200"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      {isEn ? "Reject" : "Rechazar"}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Intelligent Booking Distribution (Matching 3rd mockup) */}
      <section className="mb-8 rounded-3xl border border-white/10 bg-[#0f1b22]/85 p-6 text-xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold text-white">
              {isEn ? "Intelligent Booking Distribution" : "Distribución Inteligente de Reservas"}
            </h3>
            <p className="text-[#E6EEF2]/65">
              {isEn
                ? "Paid advertising NEVER overrides safety qualifications or a customer's explicit instructor selection."
                : "La pauta pagada NUNCA invalida requisitos de seguridad ni la elección explícita de instructor del cliente."}
            </p>
          </div>
          <select
            value={explicitMode}
            onChange={(e) => {
              setExplicitMode(e.target.value);
              runDistribution(e.target.value);
            }}
            className="rounded-full border border-white/15 bg-[#0a1116] px-4 py-2 font-semibold text-white"
          >
            <option value="">{isEn ? "Find the best available instructor" : "Buscar mejor instructor disponible"}</option>
            <option value="inst-c">{isEn ? "Explicit Choice: Instructor C" : "Elección Explícita: Instructor C"}</option>
          </select>
        </div>

        <div className="space-y-3">
          {distributionResults.map((cand) => (
            <div key={cand.providerId} className="rounded-2xl border border-white/10 bg-[#0a1116] p-4">
              <div className="flex items-center justify-between">
                <p className="font-bold text-white">{cand.providerName}</p>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    cand.badge === "Best match" || cand.badge === "Explicit selection"
                      ? "bg-emerald-500/20 text-emerald-300"
                      : cand.eligible
                        ? "bg-[#60BEDA]/20 text-[#60BEDA]"
                        : "bg-white/10 text-white/50"
                  }`}
                >
                  {cand.eligible ? `${cand.matchPct}% · ${cand.badge}` : cand.badge}
                </span>
              </div>
              <p className="mt-1 text-[#E6EEF2]/65">{cand.reason}</p>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  style={{ width: `${cand.matchPct}%` }}
                  className={`h-full rounded-full ${
                    cand.badge === "Best match" || cand.badge === "Explicit selection"
                      ? "bg-emerald-400"
                      : "bg-[#60BEDA]"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Illustrative Unit Economics & 5-Phase Launch Roadmap */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 text-xs">
        <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/85 p-6 lg:col-span-7 overflow-x-auto">
          <div className="mb-3 flex items-center gap-2 text-[#F2C894] font-bold uppercase tracking-wider">
            <ShieldCheck className="h-4 w-4" />
            {isEn ? "Illustrative Unit Economics (Configurable · Not a Forecast)" : "Economía Unitaria Ilustrativa (Configurable · No es Proyección)"}
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10 text-[#E6EEF2]/65">
                <th className="py-2">Monthly Bookings</th>
                <th className="py-2">GMV</th>
                <th className="py-2">Fly or Ride (20%)</th>
                <th className="py-2">Alpha Vision (5%)</th>
                <th className="py-2">Contribution Profit</th>
              </tr>
            </thead>
            <tbody>
              {(snapshot?.unitEconomics ?? []).map((row) => (
                <tr key={row.monthlyBookings} className="border-b border-white/5 text-white">
                  <td className="py-2 font-mono">{row.monthlyBookings.toLocaleString()}</td>
                  <td className="py-2 font-mono">${row.marketplaceSalesUsd.toLocaleString()}</td>
                  <td className="py-2 font-mono text-[#60BEDA]">${row.flyOrRideRevenueUsd.toLocaleString()}</td>
                  <td className="py-2 font-mono text-[#F2C894]">${row.alphaVisionRevenueUsd.toLocaleString()}</td>
                  <td className="py-2 font-mono font-bold text-emerald-300">
                    ${row.flyOrRideContributionProfitUsd.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/85 p-6 lg:col-span-5">
          <h3 className="mb-3 font-display text-lg font-bold text-white">
            {isEn ? "5-Phase Destination Rollout" : "Plan de Lanzamiento en 5 Fases"}
          </h3>
          <div className="space-y-2.5">
            {(snapshot?.expansionPhases ?? []).map((ph) => (
              <div key={ph.phase} className="rounded-2xl border border-white/10 bg-[#0a1116] p-3">
                <span className="font-mono text-[11px] font-bold text-[#F2C894]">PHASE {ph.phase}</span>
                <p className="font-bold text-white">{isEn ? ph.titleEn : ph.titleEs}</p>
                <p className="mt-0.5 text-[#E6EEF2]/65">{isEn ? ph.detailEn : ph.detailEs}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </AdminShell>
  );
}
