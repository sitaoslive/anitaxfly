"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Store,
  PlusCircle,
  ShieldCheck,
  ExternalLink,
  Layers,
  Scale,
  CheckCircle2,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { LanguageSwitcher } from "@/components/design-system/LanguageSwitcher";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type {
  AttributionPolicyConfig,
  PartnerDigitalBusinessKit,
  PartnerGrowthPlan,
  PlanCode,
} from "@/lib/domain/partner-distribution-os";

interface DistributionSnapshot {
  kits: PartnerDigitalBusinessKit[];
  plans: Record<PlanCode, PartnerGrowthPlan>;
  attributionPolicy: AttributionPolicyConfig;
}

export default function AdminPartnerDistributionPage() {
  const { locale } = useI18n();
  const isEn = locale === "en";

  const [snapshot, setSnapshot] = useState<DistributionSnapshot | null>(null);
  const [newName, setNewName] = useState("");
  const [newCity, setNewCity] = useState("Medellín");
  const [newPlan, setNewPlan] = useState<PlanCode>("marketplace");
  const [provisioning, setProvisioning] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [scenarioResult, setScenarioResult] = useState<{
    scenario: string;
    flyOrRideUsd: number;
    alphaVisionUsd: number;
    referringPartnerUsd: number;
    providerUsd: number;
    source: string;
  } | null>(null);

  const loadSnapshot = async () => {
    const res = await fetch("/api/distribution/os");
    const json = await res.json();
    if (json.ok) {
      setSnapshot(json);
    }
  };

  useEffect(() => {
    loadSnapshot();
  }, []);

  const handleProvision = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setProvisioning(true);
    try {
      const slug = newName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const res = await fetch("/api/distribution/os", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "provision_kit",
          partnerId: `ptr-${slug}`,
          businessName: newName,
          slug,
          city: newCity,
          planCode: newPlan,
        }),
      });
      const json = await res.json();
      if (json.ok) {
        setToast(`✓ Kit provisioned for ${newName}: ${json.kit.urls.storefrontMain}`);
        setNewName("");
        await loadSnapshot();
      }
    } finally {
      setProvisioning(false);
    }
  };

  const runScenarioTest = async (label: string, payload: Record<string, unknown>) => {
    const res = await fetch("/api/distribution/os", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "preview_attribution_split", grossAmountCents: 20000, ...payload }),
    });
    const json = await res.json();
    if (json.ok) {
      setScenarioResult({
        scenario: label,
        flyOrRideUsd: json.split.flyOrRideCents / 100,
        alphaVisionUsd: json.split.alphaVisionCents / 100,
        referringPartnerUsd: json.split.referringPartnerCents / 100,
        providerUsd: json.split.fulfillingProviderCents / 100,
        source: json.split.acquisitionSource,
      });
    }
  };

  return (
    <AdminShell
      title={isEn ? "Partner Growth & Distribution" : "Crecimiento y Distribución de Aliados"}
      subtitle={
        isEn
          ? "Automatic Digital Business Kits, Personal Storefronts, Dynamic QR/Links, Growth Plans & Source-Based Attribution"
          : "Kits Digitales Automáticos, Vitrinas Personales, Enlaces/QR Dinámicos, Planes de Crecimiento y Atribución por Fuente"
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
            href="/admin/growth-os"
            className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-4 py-2 text-xs font-bold text-emerald-300"
          >
            Growth OS (AI Ads)
          </Link>
        </div>
        <LanguageSwitcher compact />
      </div>

      {toast && (
        <div className="mb-6 flex items-center gap-2 rounded-2xl border border-emerald-400/35 bg-emerald-500/15 p-3 text-xs text-emerald-200">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* 1. Provision New Partner Digital Business Kit + 5 Demo Partners */}
      <section className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12 text-xs">
        <form
          onSubmit={handleProvision}
          className="rounded-3xl border border-[#F2C894]/35 bg-[#0f1b22]/90 p-6 space-y-4 lg:col-span-4"
        >
          <p className="flex items-center gap-2 font-bold uppercase tracking-wider text-[#F2C894]">
            <PlusCircle className="h-4 w-4" />
            {isEn ? "Auto-Provision Partner Kit" : "Provisionar Kit Digital"}
          </p>
          <input
            type="text"
            required
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder={isEn ? "Partner / Company Name" : "Nombre del Aliado o Escuela"}
            className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2.5 text-white"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={newCity}
              onChange={(e) => setNewCity(e.target.value)}
              className="rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2.5 text-white"
            />
            <select
              value={newPlan}
              onChange={(e) => setNewPlan(e.target.value as PlanCode)}
              className="rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2.5 text-white"
            >
              <option value="marketplace">Marketplace</option>
              <option value="growth_partner">Growth Partner</option>
              <option value="strategic_partner">Strategic Partner</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={provisioning}
            className="w-full rounded-full bg-[#F2C894] py-2.5 font-extrabold text-[#0a1116] hover:bg-white transition"
          >
            {provisioning
              ? isEn ? "Provisioning..." : "Provisionando..."
              : isEn ? "Provision Storefront, QR & Links" : "Generar Vitrina, QR y Enlaces"}
          </button>
        </form>

        <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/85 p-6 lg:col-span-8">
          <div className="mb-3 flex items-center justify-between">
            <p className="flex items-center gap-2 font-bold uppercase tracking-wider text-[#60BEDA]">
              <Store className="h-4 w-4" />
              {isEn ? "Active Partner Storefronts & Demo Ecosystem" : "Vitrinas Activas y Ecosistema Demo"}
            </p>
            <span className="text-[#E6EEF2]/60">{snapshot?.kits.length ?? 0} Kits</span>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {(snapshot?.kits ?? []).map((kit) => (
              <div key={kit.partnerId} className="rounded-2xl border border-white/10 bg-[#0a1116] p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{kit.storefront.businessName}</span>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase text-[#F2C894]">
                    {kit.planCode}
                  </span>
                </div>
                <p className="text-[11px] text-[#E6EEF2]/65">
                  {kit.storefront.city} · Ref: {kit.storefront.stableReferralCode}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <Link
                    href={kit.urls.storefrontMain}
                    target="_blank"
                    className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-white/20"
                  >
                    Storefront <ExternalLink className="h-3 w-3" />
                  </Link>
                  <Link
                    href={kit.urls.linkInBio}
                    target="_blank"
                    className="inline-flex items-center gap-1 rounded-full bg-[#60BEDA]/15 px-2.5 py-1 text-[11px] font-bold text-[#60BEDA]"
                  >
                    /go <ExternalLink className="h-3 w-3" />
                  </Link>
                  <Link
                    href={`/widget/${kit.widgets[0]?.widgetId}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold text-emerald-300"
                  >
                    Widget <ExternalLink className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Commercial Growth Plans & Attribution Scenarios */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 text-xs">
        <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/85 p-6 lg:col-span-6">
          <p className="mb-3 flex items-center gap-2 font-bold uppercase tracking-wider text-[#F2C894]">
            <Layers className="h-4 w-4" />
            {isEn ? "Dynamic Partner Growth Plans (30+ Entitlements)" : "Planes Dinámicos de Crecimiento (30+ Permisos)"}
          </p>
          <div className="space-y-3">
            {snapshot &&
              Object.values(snapshot.plans).map((plan) => (
                <div key={plan.planCode} className="rounded-2xl border border-white/10 bg-[#0a1116] p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{isEn ? plan.nameEn : plan.nameEs}</span>
                    <span className="rounded-full bg-[#60BEDA]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#60BEDA]">
                      {plan.commercialModel}
                    </span>
                  </div>
                  <p className="mt-1 text-[#E6EEF2]/65">
                    Custom Branding: {plan.entitlements["storefront.custom_branding"].enabled ? "✓" : "—"} · AI Assistant:{" "}
                    {plan.entitlements["marketing.ai_assistant"].enabled ? "✓" : "—"} · Custom Domain:{" "}
                    {plan.entitlements["storefront.custom_domain"].enabled ? "✓" : "—"}
                  </p>
                </div>
              ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/85 p-6 lg:col-span-6">
          <p className="mb-3 flex items-center gap-2 font-bold uppercase tracking-wider text-emerald-300">
            <Scale className="h-4 w-4" />
            {isEn ? "Illustrative Acquisition Attribution & Commission Tester ($200)" : "Simulador Ilustrativo de Atribución y Comisiones ($200)"}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => runScenarioTest("Scenario A — Marketplace Generated", { firstRecordedSource: null, latestReferralPartnerId: null })}
              className="rounded-full border border-white/15 bg-[#0a1116] px-3 py-1.5 font-bold text-white hover:border-[#F2C894]"
            >
              Scenario A (Marketplace 20%)
            </button>
            <button
              type="button"
              onClick={() =>
                runScenarioTest("Scenario B — Instructor Generated", {
                  latestReferralPartnerId: "demo-carlos-paragliding",
                  latestReferralPartnerRole: "flight_instructor",
                })
              }
              className="rounded-full border border-white/15 bg-[#0a1116] px-3 py-1.5 font-bold text-white hover:border-[#60BEDA]"
            >
              Scenario B (Instructor 8%)
            </button>
            <button
              type="button"
              onClick={() =>
                runScenarioTest("Scenario C — Hotel Referral", {
                  latestReferralPartnerId: "demo-casa-medellin-hotel",
                  latestReferralPartnerRole: "hotel_referral",
                })
              }
              className="rounded-full border border-white/15 bg-[#0a1116] px-3 py-1.5 font-bold text-white hover:border-emerald-300"
            >
              Scenario C (Hotel Referral)
            </button>
          </div>

          {scenarioResult && (
            <div className="mt-4 rounded-2xl border border-emerald-400/30 bg-[#0a1116] p-4 space-y-1.5">
              <p className="font-bold text-white">{scenarioResult.scenario}</p>
              <p className="text-[#60BEDA]">Source: {scenarioResult.source}</p>
              <p className="text-white">
                Fly or Ride: <strong>${scenarioResult.flyOrRideUsd}</strong> · Alpha Vision:{" "}
                <strong>${scenarioResult.alphaVisionUsd}</strong> · Referring Partner:{" "}
                <strong>${scenarioResult.referringPartnerUsd}</strong> · Fulfilling Provider:{" "}
                <strong className="text-emerald-300">${scenarioResult.providerUsd}</strong>
              </p>
              <p className="flex items-center gap-1 text-[10px] text-[#E6EEF2]/60 pt-1">
                <ShieldCheck className="h-3 w-3" /> Illustrative scenario only. Real rules come from approved Commercial Agreements.
              </p>
            </div>
          )}
        </div>
      </section>
    </AdminShell>
  );
}
