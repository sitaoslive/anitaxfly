"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Award,
  Sparkles,
  MapPin,
  Calendar,
  CheckCircle2,
  DollarSign,
  ArrowRight,
  Shield,
  Users,
  Search,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { DEMO_SPONSORSHIP_OPPORTUNITIES } from "@/lib/domain/commercial-ecosystem";
import { formatCop } from "@/lib/domain/types";

export default function SponsorshipMarketplacePage() {
  const [filterCity, setFilterCity] = useState("all");
  const [selectedOpp, setSelectedOpp] = useState<any | null>(null);
  const [brandContactName, setBrandContactName] = useState("");
  const [brandName, setBrandName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [dealSuccess, setDealSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleOpenSponsorModal = (opp: any) => {
    setSelectedOpp(opp);
    setDealSuccess(false);
    setErrorMessage("");
  };

  const handleSendProposal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOpp) return;

    setSubmitting(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/sponsorships", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: `Patrocinio Oficial: ${selectedOpp.title}`,
          seekerName: selectedOpp.seekerName,
          seekerRole: selectedOpp.seekerRole,
          category: selectedOpp.category,
          requestedBudgetCop: selectedOpp.requestedBudgetCop,
          deliverables: selectedOpp.offeredDeliverables,
          city: selectedOpp.locationCity,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Error al enviar la propuesta de patrocinio");
      }

      // Encolar evento a n8n
      await fetch("/api/n8n/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventType: "sponsorship.deal_proposed",
          entityId: data.deal.opportunityId,
          data: {
            title: selectedOpp.title,
            brandName,
            brandContactName,
            budgetCop: selectedOpp.requestedBudgetCop,
            seekerName: selectedOpp.seekerName,
          },
        }),
      }).catch(() => {});

      setDealSuccess(true);
    } catch (err: any) {
      setErrorMessage(err.message || "Error al conectar con el servidor.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Sponsorship Marketplace & Deal Room · Conexión Bidireccional entre Marcas, Clubes, Academias y Creadores." />

      {/* Hero Cinematográfico */}
      <section className="relative overflow-hidden border-b border-white/10 bg-topo-dark py-14 px-6">
        <div className="mx-auto max-w-5xl text-center space-y-4">
          <span className="rounded-full bg-[#DCCA8C]/20 border border-[#DCCA8C]/40 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#DCCA8C]">
            Mercado Abierto de Patrocinios
          </span>
          <h1 className="text-3xl md:text-5xl font-bold font-serif">
            SPONSORSHIP MARKETPLACE
          </h1>
          <p className="text-xs md:text-sm text-gray-300 max-w-xl mx-auto leading-relaxed">
            Impulsa expediciones de motos, vuelos de altura, becas formativas y rodadas comunitarias con respaldo legal, entregables verificados y pagos seguros.
          </p>

          <div className="flex justify-center gap-4 pt-2">
            <Link
              href="/brand/dashboard"
              className="rounded-full bg-[#F2C894] px-6 py-2.5 font-bold text-xs text-[#0a1116]"
            >
              Publicar Convocatoria de Marca
            </Link>
          </div>
        </div>
      </section>

      {/* Grid de Oportunidades Abiertas */}
      <div className="mx-auto max-w-5xl px-6 py-8">
        <h2 className="text-xl font-bold font-serif mb-6">
          Oportunidades Abiertas para Patrocinio
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DEMO_SPONSORSHIP_OPPORTUNITIES.map((opp) => (
            <div
              key={opp.id}
              className="rounded-3xl border border-white/10 bg-[#0f1b22] overflow-hidden flex flex-col justify-between shadow-xl text-xs space-y-4 p-5 hover:border-white/20 transition"
            >
              <div className="relative h-44 w-full rounded-2xl overflow-hidden">
                <img
                  src={opp.imageUrl}
                  alt={opp.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-[10px] font-bold text-[#DCCA8C]">
                    Match AI: {opp.compatibilityScore}%
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#60BEDA]">
                  {opp.category} · {opp.locationCity}
                </span>
                <h3 className="font-bold text-base font-serif text-white">{opp.title}</h3>
                <p className="text-gray-400 text-[11px]">
                  Organiza: <strong>{opp.seekerName}</strong> ({opp.seekerRole})
                </p>
                <p className="text-gray-300 text-[11px]">
                  Alcance estimado: {opp.audienceReachEstimate}
                </p>
              </div>

              <div className="border-t border-white/10 pt-3 space-y-2">
                <p className="font-bold text-[10px] text-gray-400">Contraprestaciones ofrecidas:</p>
                <ul className="list-disc pl-4 text-[10px] text-gray-300 space-y-0.5">
                  {opp.offeredDeliverables.map((del, i) => (
                    <li key={i}>{del}</li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/10 pt-3 flex items-center justify-between">
                <div>
                  <span className="text-[9px] text-gray-500 block">Presupuesto Requerido</span>
                  <span className="font-mono font-bold text-sm text-[#F2C894]">
                    {formatCop(opp.requestedBudgetCop)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenSponsorModal(opp)}
                  className="rounded-full bg-[#F2C894] hover:bg-white text-[#0a1116] px-5 py-2 font-bold transition shadow-md"
                >
                  Patrocinar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL PROPUESTA DE PATROCINIO DEAL ROOM */}
      {selectedOpp && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-[#0f1b22] border border-white/20 rounded-3xl p-6 text-xs space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-base font-bold font-serif">Proponer Patrocinio: {selectedOpp.title}</h3>
              <button
                type="button"
                onClick={() => setSelectedOpp(null)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {!dealSuccess ? (
              <form onSubmit={handleSendProposal} className="space-y-4 text-xs">
                <div>
                  <span className="block mb-1 text-gray-400">Postulante Receptor:</span>
                  <p className="font-bold text-white">{selectedOpp.seekerName} ({selectedOpp.seekerRole})</p>
                  <p className="font-mono text-[#F2C894] text-[11px]">Monto: {formatCop(selectedOpp.requestedBudgetCop)}</p>
                </div>

                <div>
                  <span className="block mb-1 text-gray-400">Nombre de la Marca / Empresa:</span>
                  <input
                    type="text"
                    required
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="Ej: Red Bull Colombia, Motul, etc."
                    className="w-full rounded-xl bg-black/40 border border-white/10 p-2 text-white"
                  />
                </div>

                <div>
                  <span className="block mb-1 text-gray-400">Nombre del Representante:</span>
                  <input
                    type="text"
                    required
                    value={brandContactName}
                    onChange={(e) => setBrandContactName(e.target.value)}
                    placeholder="Tu nombre y cargo"
                    className="w-full rounded-xl bg-black/40 border border-white/10 p-2 text-white"
                  />
                </div>

                {errorMessage && (
                  <div className="p-2.5 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300 text-[11px]">
                    {errorMessage}
                  </div>
                )}

                <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1 text-[10px] text-gray-400">
                  <p className="font-bold text-gray-300">Garantías Deal Room Ride or Fly:</p>
                  <p>• Contrato comercial con firma digital vinculante.</p>
                  <p>• Desembolso contra entregables multimedia verificados.</p>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-full bg-[#F2C894] hover:bg-white text-[#0a1116] font-extrabold shadow-lg transition disabled:opacity-50"
                >
                  {submitting ? "Transmitiendo Oferta a Deal Room..." : "Enviar Oferta de Patrocinio Formal"}
                </button>
              </form>
            ) : (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h4 className="font-bold text-sm text-white">¡Propuesta Enviada al Deal Room!</h4>
                <p className="text-gray-300 text-xs">
                  Se ha generado el folio de negociación para <strong>{selectedOpp.seekerName}</strong>. Ambas partes recibirán una copia del borrador de acuerdo con firma electrónica.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedOpp(null)}
                  className="mt-2 px-6 py-2 rounded-full bg-white/10 font-bold hover:bg-white/20 transition"
                >
                  Cerrar
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
