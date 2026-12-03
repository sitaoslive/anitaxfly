"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Award,
  CheckCircle2,
  Sparkles,
  Wind,
  Bike,
  MapPin,
  X,
  ExternalLink,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { Navbar } from "@/components/design-system/Navbar";
import { EXPERIENCES_CATALOG } from "@/lib/data/demo-catalog";
import { INITIAL_TOURS_CATALOG } from "@/lib/domain/tours-and-upsells";
import { formatCop } from "@/lib/domain/types";
import {
  INITIAL_LIVE_SPONSORSHIPS,
  LiveSponsorshipDeal,
  STORAGE_KEYS,
  SponsorshipTargetType,
  mergeById,
  readClientMirror,
  writeClientMirror,
} from "@/lib/data/live-platform-store";

interface SponsorableInventoryItem {
  id: string;
  targetType: SponsorshipTargetType;
  title: string;
  city: string;
  suggestedBudgetCop: number;
  audienceEstimate: string;
  imageUrl: string;
  deliverables: string[];
}

export default function SponsorshipMarketplacePage() {
  const [deals, setDeals] = useState<LiveSponsorshipDeal[]>(INITIAL_LIVE_SPONSORSHIPS);
  const [filterType, setFilterType] = useState<"all" | SponsorshipTargetType>("all");
  const [selectedTarget, setSelectedTarget] = useState<SponsorableInventoryItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [form, setForm] = useState({
    sponsorBrandName: "",
    sponsorContactName: "",
    sponsorEmail: "",
    tier: "title_sponsor" as LiveSponsorshipDeal["tier"],
    budgetCop: 3000000,
    badgeText: "",
    participantPerk: "Regalo o descuento exclusivo para los participantes",
    autoActivate: true,
  });

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4500);
  };

  useEffect(() => {
    const localDeals = readClientMirror<LiveSponsorshipDeal[]>(STORAGE_KEYS.sponsorships, INITIAL_LIVE_SPONSORSHIPS);
    setDeals(localDeals);

    fetch("/api/sponsorships")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.deals)) {
          const merged = mergeById(data.deals, localDeals);
          setDeals(merged);
          writeClientMirror(STORAGE_KEYS.sponsorships, merged);
        }
      })
      .catch(() => {});
  }, []);

  // Build real sponsorable inventory from Tours, Moto Classes & Flights
  const inventory: SponsorableInventoryItem[] = [
    ...INITIAL_TOURS_CATALOG.map((t) => ({
      id: t.id,
      targetType: "tour" as SponsorshipTargetType,
      title: t.title,
      city: `${t.originCity} → ${t.destinationCity}`,
      suggestedBudgetCop: 4000000,
      audienceEstimate: "25-40 riders presenciales + 35,000 alcance digital",
      imageUrl: t.coverImageUrl,
      deliverables: ["Sello oficial en la página del Tour", "Presencia de marca en ruta y camisetas", "Cápsula Reels 4K"],
    })),
    ...EXPERIENCES_CATALOG.slice(0, 6).map((e) => ({
      id: e.id,
      targetType: (e.brand === "skyfly" ? "flight" : "moto_class") as SponsorshipTargetType,
      title: e.title,
      city: e.city,
      suggestedBudgetCop: e.brand === "skyfly" ? 3200000 : 2800000,
      audienceEstimate: "120+ participantes/mes + Adventure Passport",
      imageUrl:
        e.brand === "skyfly"
          ? "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&w=800&q=80"
          : "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80",
      deliverables: [
        "Badge de patrocinador oficial en ficha y checkout",
        "Activación física en pista o voladero",
        "Cupón exclusivo enviado en Adventure Passport",
      ],
    })),
  ];

  const filteredInventory = inventory.filter(
    (item) => filterType === "all" || item.targetType === filterType
  );

  const handleOpenSponsorModal = (item: SponsorableInventoryItem) => {
    setSelectedTarget(item);
    setForm((prev) => ({
      ...prev,
      budgetCop: item.suggestedBudgetCop,
      badgeText: prev.sponsorBrandName ? `Patrocinado por ${prev.sponsorBrandName}` : "",
    }));
  };

  const handleSubmitSponsorship = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTarget) return;

    const res = await fetch("/api/sponsorships", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        targetType: selectedTarget.targetType,
        targetId: selectedTarget.id,
        targetTitle: selectedTarget.title,
        targetCity: selectedTarget.city,
        sponsorBrandName: form.sponsorBrandName,
        sponsorContactName: form.sponsorContactName,
        sponsorEmail: form.sponsorEmail,
        tier: form.tier,
        budgetCop: form.budgetCop,
        badgeText: form.badgeText.trim() || `Patrocinado por ${form.sponsorBrandName}`,
        participantPerk: form.participantPerk,
        deliverables: selectedTarget.deliverables,
        autoActivate: form.autoActivate,
      }),
    });

    const data = await res.json();
    if (res.ok && data.deal) {
      const updated = [data.deal, ...deals];
      setDeals(updated);
      writeClientMirror(STORAGE_KEYS.sponsorships, updated);
      setSelectedTarget(null);
      notify(
        form.autoActivate
          ? `¡Patrocinio ACTIVADO en vivo! Ya puedes ver el sello de ${data.deal.sponsorBrandName} en /tours y /explore.`
          : `Propuesta enviada a Anita para aprobación.`
      );
    }
  };

  const handleToggleDealStatus = async (deal: LiveSponsorshipDeal, nextStatus: LiveSponsorshipDeal["status"]) => {
    const updated = deals.map((d) => (d.id === deal.id ? { ...d, status: nextStatus } : d));
    setDeals(updated);
    writeClientMirror(STORAGE_KEYS.sponsorships, updated);
    await fetch("/api/sponsorships", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: deal.id, status: nextStatus }),
    }).catch(() => {});
    notify(nextStatus === "active" ? `Patrocinio "${deal.sponsorBrandName}" activado en la web.` : "Patrocinio actualizado.");
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Sponsorship Marketplace · Patrocina Tours, Clases de Moto o Vuelos específicos con sellos en vivo." />
      <Navbar variant="ecosystem" />

      {toast && (
        <div className="fixed top-20 right-4 z-50 rounded-2xl border border-emerald-500/40 bg-[#172B21] px-5 py-3 text-xs font-bold text-emerald-300 shadow-2xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Hero */}
      <section className="border-b border-white/10 bg-[#0f1b22] py-12 px-6">
        <div className="mx-auto max-w-6xl text-center space-y-4">
          <span className="rounded-full bg-[#DCCA8C]/20 border border-[#DCCA8C]/40 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#DCCA8C]">
            Patrocinios Dirigidos por Experiencia
          </span>
          <h1 className="text-3xl md:text-5xl font-bold font-serif text-white">
            SPONSORSHIP MARKETPLACE
          </h1>
          <p className="text-xs md:text-sm text-gray-300 max-w-2xl mx-auto">
            Elige exactamente qué <strong>Tour en Moto</strong>, <strong>Clase de Cero a Cien</strong> o <strong>Vuelo de Skyfly</strong> quieres patrocinar. Una vez aprobado, tu marca aparece en vivo con beneficios exclusivos para cada participante.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/sponsor/dashboard" className="rounded-full bg-[#F2C894] px-5 py-2.5 text-xs font-extrabold text-[#0a1116] hover:bg-white">
              Abrir Sponsor OS (/sponsor/dashboard) →
            </Link>
            <Link href="/advertise" className="rounded-full border border-[#60BEDA]/40 bg-[#60BEDA]/10 px-5 py-2.5 text-xs font-bold text-[#60BEDA] hover:bg-[#60BEDA] hover:text-[#0a1116]">
              Media Kit &amp; Banners (/advertise)
            </Link>
            <Link href="/brand/dashboard" className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10">
              Ir a Brand OS →
            </Link>
            <Link href="/tours" className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10">
              Ver Sellos en Tours (/tours)
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 py-8 space-y-10">
        {/* SECTION 1: ACTIVE & PROPOSED DEALS */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold font-serif text-white">Patrocinios Activos & Propuestas ({deals.length})</h2>
            <span className="text-[11px] font-mono text-emerald-400">Sincronizado con /tours y /explore</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {deals.map((deal) => (
              <div key={deal.id} className="rounded-2xl border border-white/10 bg-[#0f1b22] p-4 space-y-2.5 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#F2C894]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#F2C894] uppercase">
                      {deal.targetType}
                    </span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      deal.status === "active" ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-500/20 text-amber-300"
                    }`}>
                      {deal.status === "active" ? "ACTIVO EN VIVO" : "PROPUESTO"}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-white">{deal.targetTitle}</h3>
                  <p className="text-[#60BEDA] font-bold">Marca: {deal.sponsorBrandName}</p>
                  <p className="text-emerald-300 text-[11px]">🏆 {deal.badgeText}</p>
                  <p className="text-gray-400 text-[11px]">Beneficio: {deal.participantPerk}</p>
                </div>
                <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                  <span className="font-mono font-bold text-[#F2C894]">{formatCop(deal.budgetCop)}</span>
                  {deal.status !== "active" ? (
                    <button
                      type="button"
                      onClick={() => handleToggleDealStatus(deal, "active")}
                      className="rounded-full bg-emerald-500 px-3 py-1 text-[10px] font-extrabold text-[#0a1116] hover:bg-emerald-400"
                    >
                      ✓ Aprobar y Activar
                    </button>
                  ) : (
                    <Link
                      href={deal.targetType === "tour" ? "/tours" : "/explore"}
                      className="text-[11px] font-bold text-emerald-400 hover:underline inline-flex items-center gap-1"
                    >
                      Ver en Vivo <ExternalLink className="w-3 h-3" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: CHOOSE A SPECIFIC TOUR, CLASS OR FLIGHT TO SPONSOR */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-xl font-bold font-serif text-white">
              Elige un Tour, Clase de Moto o Vuelo para Patrocinar
            </h2>
            <div className="flex gap-2 text-xs font-bold">
              {[
                { id: "all", label: "Todos" },
                { id: "tour", label: "Tours Multi-Día" },
                { id: "moto_class", label: "Clases Moto" },
                { id: "flight", label: "Vuelos Parapente" },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilterType(f.id as "all" | SponsorshipTargetType)}
                  className={`rounded-full px-3.5 py-1.5 transition ${
                    filterType === f.id
                      ? "bg-[#F2C894] text-[#0a1116]"
                      : "bg-[#0f1b22] text-gray-300 border border-white/10"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-xs">
            {filteredInventory.map((item) => {
              const activeDeal = deals.find((d) => d.targetId === item.id && d.status === "active");
              return (
                <div key={item.id} className="rounded-3xl border border-white/10 bg-[#0f1b22] overflow-hidden flex flex-col justify-between shadow-xl">
                  <div>
                    <div className="relative h-44 w-full">
                      <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                      <span className="absolute top-3 left-3 rounded-full bg-black/75 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#60BEDA]">
                        {item.targetType === "tour" ? "TOUR" : item.targetType === "flight" ? "VUELO SKYFLY" : "CLASE CERO A CIEN"}
                      </span>
                      {activeDeal && (
                        <span className="absolute bottom-3 left-3 rounded-full bg-emerald-500 px-3 py-1 text-[10px] font-extrabold text-[#0a1116]">
                          🏆 {activeDeal.badgeText}
                        </span>
                      )}
                    </div>
                    <div className="p-5 space-y-2">
                      <span className="text-[10px] text-gray-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#F2C894]" /> {item.city}
                      </span>
                      <h3 className="font-bold text-base font-serif text-white">{item.title}</h3>
                      <p className="text-[11px] text-gray-400">Alcance: {item.audienceEstimate}</p>
                      <ul className="list-disc pl-4 text-[11px] text-gray-300 space-y-0.5 pt-1">
                        {item.deliverables.map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-5 pt-3 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-500 block">Inversión sugerida</span>
                      <span className="font-mono font-bold text-sm text-[#F2C894]">{formatCop(item.suggestedBudgetCop)}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleOpenSponsorModal(item)}
                      className="rounded-full bg-[#F2C894] hover:bg-white text-[#0a1116] px-4 py-2 font-extrabold transition"
                    >
                      Patrocinar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* SPONSOR MODAL */}
      {selectedTarget && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <form onSubmit={handleSubmitSponsorship} className="w-full max-w-md rounded-3xl border border-[#F2C894]/40 bg-[#0f1b22] p-6 text-xs space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase text-[#F2C894] font-bold">NUEVO PATROCINIO</span>
                <h3 className="text-base font-bold font-serif text-white">{selectedTarget.title}</h3>
              </div>
              <button type="button" onClick={() => setSelectedTarget(null)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block mb-1 text-gray-300 font-semibold">Nombre de tu Marca / Empresa *</label>
              <input
                type="text"
                required
                value={form.sponsorBrandName}
                onChange={(e) => setForm({ ...form, sponsorBrandName: e.target.value })}
                placeholder="Ej: Red Bull, KTM, Motul, GoPro..."
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block mb-1 text-gray-300 font-semibold">Representante *</label>
                <input
                  type="text"
                  required
                  value={form.sponsorContactName}
                  onChange={(e) => setForm({ ...form, sponsorContactName: e.target.value })}
                  placeholder="Tu nombre"
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block mb-1 text-gray-300 font-semibold">Presupuesto (COP)</label>
                <input
                  type="number"
                  required
                  min={500000}
                  step={100000}
                  value={form.budgetCop}
                  onChange={(e) => setForm({ ...form, budgetCop: Number(e.target.value) })}
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-[#F2C894] font-mono font-bold"
                />
              </div>
            </div>

            <div>
              <label className="block mb-1 text-gray-300 font-semibold">Sello visible en la experiencia</label>
              <input
                type="text"
                value={form.badgeText}
                onChange={(e) => setForm({ ...form, badgeText: e.target.value })}
                placeholder={`Patrocinado por ${form.sponsorBrandName || "Tu Marca"}`}
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-300 font-semibold">Beneficio para los clientes inscritos</label>
              <input
                type="text"
                value={form.participantPerk}
                onChange={(e) => setForm({ ...form, participantPerk: e.target.value })}
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
              />
            </div>

            <label className="flex items-center gap-2 text-emerald-300 cursor-pointer">
              <input
                type="checkbox"
                checked={form.autoActivate}
                onChange={(e) => setForm({ ...form, autoActivate: e.target.checked })}
                className="accent-emerald-400"
              />
              <span>Activar de inmediato para ver el sello en vivo (Demo)</span>
            </label>

            <button
              type="submit"
              className="w-full rounded-full bg-[#F2C894] py-3 font-extrabold text-[#0a1116] hover:bg-white transition"
            >
              Confirmar Patrocinio
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
