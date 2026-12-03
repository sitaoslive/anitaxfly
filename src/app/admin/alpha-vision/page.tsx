"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, Lock, ShieldCheck, CheckCircle2 } from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { formatCop } from "@/lib/domain/types";
import {
  AlphaVisionMasterAgreement,
  BalancedFinancialSubledger,
  CommercialRuleSpec,
  calculateHierarchicalAllocations,
} from "@/lib/domain/commercial-commission-engine";

export default function AlphaVisionFinancialAuditPage() {
  const [sampleSaleUsd, setSampleSaleUsd] = useState(1000);
  const [flyOrRidePct, setFlyOrRidePct] = useState(20);
  const [alphaOption, setAlphaOption] = useState<"option_a_tx_value" | "option_b_platform_commission">(
    "option_a_tx_value"
  );
  const [alphaPct, setAlphaPct] = useState(5);

  const rule: CommercialRuleSpec = {
    id: "sandbox-rule-01",
    version: 1,
    level: "partner_level",
    partnerId: "ptr-demo-flight-01",
    status: "approved",
    currency: "USD",
    formulaType: "percentage",
    flyOrRidePercent: flyOrRidePct,
    effectiveDate: "2026-01-01",
  };

  const master: AlphaVisionMasterAgreement = {
    id: "av-master-sandbox",
    version: 1,
    option: alphaOption,
    percent: alphaPct,
    status: "approved",
    lockedByAlphaVision: true,
  };

  const alloc = calculateHierarchicalAllocations({
    grossAmountMinor: sampleSaleUsd * 100,
    currency: "USD",
    partnerRule: rule,
    alphaVisionAgreement: master,
  });

  const ledger = new BalancedFinancialSubledger();
  if (alloc.valid) {
    ledger.recordAllocation("ORD-SANDBOX-1000", "ptr-demo-flight-01", alloc, "idem-sandbox-01");
  }

  const handleDownloadStatement = () => {
    const csv = [
      "Order,Currency,Gross_USD,FlyOrRide_USD,AlphaVision_USD,Provider_USD,Option,Balanced",
      `ORD-SANDBOX-1000,USD,${sampleSaleUsd},${(alloc.flyOrRideMinor / 100).toFixed(2)},${(alloc.alphaVisionMinor / 100).toFixed(2)},${(alloc.providerNetMinor / 100).toFixed(2)},${alphaOption},${ledger.isBalanced("ORD-SANDBOX-1000")}`,
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `alpha-vision-audit-statement-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Alpha Vision Method LLC · Financial Audit & Master Agreement Console (Sandbox Illustration — Not Agreed Production Rates)." />

      <div className="mx-auto max-w-5xl px-6 py-8 space-y-6 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
          <div>
            <Link
              href="/admin/super"
              className="inline-flex items-center gap-1.5 text-gray-400 hover:text-white font-bold mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Super Admin
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold font-serif text-white flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-[#60BEDA]" /> Alpha Vision Financial Audit Console
            </h1>
            <p className="text-gray-400 mt-1">
              Independent financial visibility, immutable ledger verification, and Option A / Option B agreement simulator.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadStatement}
            className="inline-flex items-center gap-2 rounded-full bg-[#F2C894] px-5 py-2.5 font-extrabold text-[#0a1116] hover:bg-white transition"
          >
            <Download className="w-4 h-4" /> Export Audit CSV
          </button>
        </div>

        {/* Sandbox Test Scenario (Part G Section 25) */}
        <div className="rounded-3xl border border-[#60BEDA]/35 bg-[#0f1b22] p-6 space-y-5 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#60BEDA] font-bold">
                SANDBOX COMMISSION SCENARIO — TESTING ONLY
              </span>
              <h2 className="text-lg font-bold font-serif text-white">
                Hierarchical Commission &amp; Balanced Subledger Verifier
              </h2>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-3 py-1 text-[10px] font-bold text-emerald-300">
              <Lock className="w-3 h-3" /> Master Agreement Protected
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="block mb-1 text-gray-300 font-semibold">Experience Price (USD)</label>
              <input
                type="number"
                value={sampleSaleUsd}
                onChange={(e) => setSampleSaleUsd(Number(e.target.value))}
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 font-mono text-white"
              />
            </div>
            <div>
              <label className="block mb-1 text-gray-300 font-semibold">Fly or Ride (%)</label>
              <input
                type="number"
                value={flyOrRidePct}
                onChange={(e) => setFlyOrRidePct(Number(e.target.value))}
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 font-mono text-[#F2C894]"
              />
            </div>
            <div>
              <label className="block mb-1 text-gray-300 font-semibold">Alpha Vision Option</label>
              <select
                value={alphaOption}
                onChange={(e) =>
                  setAlphaOption(e.target.value as "option_a_tx_value" | "option_b_platform_commission")
                }
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
              >
                <option value="option_a_tx_value">Option A (% of sale)</option>
                <option value="option_b_platform_commission">Option B (% of Fly or Ride fee)</option>
              </select>
            </div>
            <div>
              <label className="block mb-1 text-gray-300 font-semibold">Alpha Vision (%)</label>
              <input
                type="number"
                value={alphaPct}
                onChange={(e) => setAlphaPct(Number(e.target.value))}
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 font-mono text-[#60BEDA]"
              />
            </div>
          </div>

          {alloc.valid ? (
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 font-mono">
              <div className="rounded-2xl bg-black/45 border border-white/10 p-4">
                <span className="text-[10px] text-gray-400 block">Gross Sale (USD)</span>
                <strong className="text-xl text-white">${(alloc.grossAmountMinor / 100).toFixed(2)}</strong>
              </div>
              <div className="rounded-2xl bg-black/45 border border-[#F2C894]/30 p-4">
                <span className="text-[10px] text-[#F2C894] block">Fly or Ride Net</span>
                <strong className="text-xl text-[#F2C894]">${(alloc.flyOrRideMinor / 100).toFixed(2)}</strong>
              </div>
              <div className="rounded-2xl bg-black/45 border border-[#60BEDA]/30 p-4">
                <span className="text-[10px] text-[#60BEDA] block">Alpha Vision LLC</span>
                <strong className="text-xl text-[#60BEDA]">${(alloc.alphaVisionMinor / 100).toFixed(2)}</strong>
              </div>
              <div className="rounded-2xl bg-black/45 border border-emerald-500/30 p-4">
                <span className="text-[10px] text-emerald-300 block">Provider Net</span>
                <strong className="text-xl text-emerald-400">${(alloc.providerNetMinor / 100).toFixed(2)}</strong>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-rose-500/40 bg-rose-950/30 p-4 text-rose-200 font-bold">
              {alloc.error}
            </div>
          )}

          <div className="rounded-2xl bg-black/40 border border-white/10 p-4 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-emerald-300 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              Balanced Subledger Check (Debits == Credits):{" "}
              {alloc.valid && ledger.isBalanced("ORD-SANDBOX-1000") ? "PASS" : "BLOCKED"}
            </span>
            <span className="text-gray-400 font-mono">
              COP Equivalent (@4,000): {formatCop(Math.round((alloc.alphaVisionMinor / 100) * 4000))} Alpha Vision
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
