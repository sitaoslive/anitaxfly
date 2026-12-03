"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Award,
  BarChart3,
  CheckCircle2,
  Download,
  Eye,
  Megaphone,
  PauseCircle,
  PlayCircle,
  PlusCircle,
  Sparkles,
  ExternalLink,
  Target,
  TrendingUp,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { SponsorShowcaseBanner } from "@/components/public/SponsorShowcaseBanner";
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

type SponsorTab = "campanas" | "preview" | "reportes";

export default function SponsorOSDashboardPage() {
  const [deals, setDeals] = useState<LiveSponsorshipDeal[]>(INITIAL_LIVE_SPONSORSHIPS);
  const [tab, setTab] = useState<SponsorTab>("campanas");
  const [selectedSponsorFilter, setSelectedSponsorFilter] = useState<string>("all");
  const [toast, setToast] = useState<string | null>(null);
  const [bannerRefreshKey, setBannerRefreshKey] = useState(0);

  // Create Campaign Form
  const [form, setForm] = useState({
    sponsorBrandName: "Red Bull Adventure / Marca Aliada",
    sponsorContactName: "Dirección de Marketing",
    sponsorEmail: "sponsorships@marca-aliada.com",
    targetId: INITIAL_TOURS_CATALOG[0]?.id || "tour-antioquia-vuelo",
    targetTitle: INITIAL_TOURS_CATALOG[0]?.title || "Travesía Antioquia & Vuelo Tándem",
    targetType: "tour" as SponsorshipTargetType,
    targetCity: "Medellín → Jericó",
    tier: "title_sponsor" as LiveSponsorshipDeal["tier"],
    budgetCop: 4200000,
    badgeText: "",
    participantPerk: "Kit oficial de hidratación + 15% OFF exclusivo en tienda",
    autoActivate: true,
  });

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4500);
  };

  useEffect(() => {
    const localDeals = readClientMirror<LiveSponsorshipDeal[]>(
      STORAGE_KEYS.sponsorships,
      INITIAL_LIVE_SPONSORSHIPS
    );
    setDeals(localDeals);

    fetch("/api/sponsorships")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.deals)) {
          const merged = mergeById(d.deals, localDeals);
          setDeals(merged);
          writeClientMirror(STORAGE_KEYS.sponsorships, merged);
        }
      })
      .catch(() => {});
  }, []);

  const sponsorableOptions = [
    ...INITIAL_TOURS_CATALOG.map((t) => ({
      type: "tour" as SponsorshipTargetType,
      id: t.id,
      title: t.title,
      city: `${t.originCity} → ${t.destinationCity}`,
    })),
    ...EXPERIENCES_CATALOG.map((e) => ({
      type: (e.brand === "skyfly" ? "flight" : "moto_class") as SponsorshipTargetType,
      id: e.id,
      title: e.title,
      city: e.city,
    })),
    {
      type: "brand_store" as SponsorshipTargetType,
      id: "placement-global-banner",
      title: "Banner Global Marketplace + Web App (/explore, /shop, /app)",
      city: "Colombia & Worldwide",
    },
    {
      type: "event" as SponsorshipTargetType,
      id: "placement-4k-reels",
      title: "Cápsulas Video 4K de Vuelos y Rodadas (Branding Viral)",
      city: "Instagram / TikTok / Passport",
    },
  ];

  const sponsorBrands = Array.from(new Set(deals.map((d) => d.sponsorBrandName)));

  const visibleDeals =
    selectedSponsorFilter === "all"
      ? deals
      : deals.filter((d) => d.sponsorBrandName === selectedSponsorFilter);

  const activeDeals = visibleDeals.filter((d) => d.status === "active");
  const totalBudgetCop = visibleDeals.reduce((sum, d) => sum + d.budgetCop, 0);
  const estimatedImpressions = activeDeals.length * 42500 + visibleDeals.length * 8000;
  const estimatedRedemptions = activeDeals.length * 118 + 34;

  const handleCreateCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.sponsorBrandName.trim()) return;

    const res = await fetch("/api/sponsorships", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        badgeText: form.badgeText.trim() || `Patrocinado por ${form.sponsorBrandName}`,
        deliverables: [
          "Banner rotativo en vivo en /explore, /shop, /tours y /app",
          "Sello oficial en experiencia patrocinada",
          "Reporte mensual de impresiones y canjes",
        ],
      }),
    });

    const data = await res.json();
    if (res.ok && data.deal) {
      const updated = [data.deal, ...deals];
      setDeals(updated);
      writeClientMirror(STORAGE_KEYS.sponsorships, updated);
      setBannerRefreshKey((k) => k + 1);
      notify(
        form.autoActivate
          ? `¡Campaña "${data.deal.sponsorBrandName}" ACTIVADA! Ya rota en vivo en los banners del cliente.`
          : `Campaña "${data.deal.sponsorBrandName}" enviada a Super Admin (Anita) para aprobación.`
      );
    }
  };

  const handleToggleStatus = async (
    deal: LiveSponsorshipDeal,
    nextStatus: LiveSponsorshipDeal["status"]
  ) => {
    const updated = deals.map((d) => (d.id === deal.id ? { ...d, status: nextStatus } : d));
    setDeals(updated);
    writeClientMirror(STORAGE_KEYS.sponsorships, updated);
    setBannerRefreshKey((k) => k + 1);

    await fetch("/api/sponsorships", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: deal.id, status: nextStatus }),
    }).catch(() => {});

    notify(
      nextStatus === "active"
        ? `Campaña "${deal.sponsorBrandName}" activada en vivo en la web y app.`
        : `Campaña "${deal.sponsorBrandName}" pausada temporalmente.`
    );
  };

  const handleDownloadCsvReport = () => {
    const header = "ID,Marca,Tipo,Experiencia,Ciudad,Nivel,Estado,Inversion_COP,Impresiones_Est,Canjes_Est\n";
    const rows = visibleDeals
      .map((d, idx) => {
        const imp = d.status === "active" ? 42500 + idx * 4200 : 8000;
        const red = d.status === "active" ? 118 + idx * 17 : 0;
        return `"${d.id}","${d.sponsorBrandName}","${d.targetType}","${d.targetTitle}","${d.targetCity}","${d.tier}","${d.status}",${d.budgetCop},${imp},${red}`;
      })
      .join("\n");

    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `ride-or-fly-sponsor-report-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    notify("Reporte CSV de rendimiento e inversiones descargado.");
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Sponsor OS · Panel de Patrocinadores y Anunciantes · Campañas en Vivo en Banners, Tours, Clases y Vuelos." />

      {toast && (
        <div className="fixed top-4 right-4 z-50 rounded-2xl border border-emerald-500/40 bg-[#172B21] px-5 py-3 text-xs font-bold text-emerald-300 shadow-2xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0f1b22]/95 backdrop-blur-xl px-6 py-4 shadow-xl">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-[#F2C894] to-[#D1B77A] flex items-center justify-center text-[#0a1116] font-extrabold shadow-lg">
              <Megaphone className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#F2C894] font-bold">
                  RIDE OR FLY · SPONSOR OS
                </span>
                <span className="rounded-full bg-emerald-500/20 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                  {activeDeals.length} ACTIVAS EN VIVO
                </span>
              </div>
              <h1 className="text-xl font-bold font-serif text-white">
                Centro de Patrocinadores &amp; Publicidad
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedSponsorFilter}
              onChange={(e) => setSelectedSponsorFilter(e.target.value)}
              className="rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-xs text-white font-semibold"
            >
              <option value="all">Todas las Marcas ({deals.length})</option>
              {sponsorBrands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            <Link
              href="/advertise"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#F2C894]/40 bg-[#F2C894]/10 px-3.5 py-2 text-xs font-bold text-[#F2C894] hover:bg-[#F2C894] hover:text-[#0a1116] transition"
            >
              Media Kit (/advertise) <ExternalLink className="w-3 h-3" />
            </Link>
            <Link
              href="/sponsorships"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/10 transition"
            >
              Marketplace Patrocinios
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8 space-y-8">
        {/* TOP KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5 space-y-1">
            <span className="text-gray-400">Campañas Activas en Vivo</span>
            <p className="text-3xl font-extrabold font-mono text-emerald-400">{activeDeals.length}</p>
            <span className="text-[10px] text-gray-500">De {visibleDeals.length} campañas registradas</span>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5 space-y-1">
            <span className="text-gray-400">Inversión Comprometida</span>
            <p className="text-2xl font-extrabold font-mono text-[#F2C894]">{formatCop(totalBudgetCop)}</p>
            <span className="text-[10px] text-gray-500">Tours, clases, vuelos y banners</span>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5 space-y-1">
            <span className="text-gray-400">Impresiones Estimadas (Demo)</span>
            <p className="text-3xl font-extrabold font-mono text-[#60BEDA]">
              {estimatedImpressions.toLocaleString("es-CO")}
            </p>
            <span className="text-[10px] text-emerald-300">Web + Desktop App + Reels 4K</span>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5 space-y-1">
            <span className="text-gray-400">Canjes de Beneficio (Demo)</span>
            <p className="text-3xl font-extrabold font-mono text-white">{estimatedRedemptions}</p>
            <span className="text-[10px] text-gray-500">Cupones en Adventure Passport</span>
          </div>
        </div>

        {/* NAVIGATION TABS */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 border-b border-white/10 text-xs font-bold">
          {[
            { id: "campanas", label: `Mis Campañas & Nuevo Patrocinio (${visibleDeals.length})`, icon: Award },
            { id: "preview", label: "Vista Previa del Banner en Vivo", icon: Eye },
            { id: "reportes", label: "Rendimiento & Reporte CSV", icon: BarChart3 },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as SponsorTab)}
                className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 transition whitespace-nowrap ${
                  tab === item.id
                    ? "bg-[#F2C894] text-[#0a1116] font-extrabold shadow-lg"
                    : "bg-[#0f1b22] text-gray-300 border border-white/10 hover:border-white/25"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: CAMPAIGNS & CREATE */}
        {tab === "campanas" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
            {/* Create Campaign Form */}
            <form
              onSubmit={handleCreateCampaign}
              className="lg:col-span-5 rounded-3xl border border-[#F2C894]/35 bg-[#0f1b22] p-6 space-y-4 shadow-xl"
            >
              <div>
                <span className="text-[10px] font-mono uppercase text-[#F2C894] font-bold">
                  LANZAR NUEVA CAMPAÑA
                </span>
                <h2 className="text-lg font-bold font-serif text-white mt-0.5">
                  Patrocinar Tour, Clase, Vuelo o Banner Global
                </h2>
                <p className="text-gray-400 text-[11px]">
                  Al activar, el sello y banner aparecen automáticamente en la Web y Desktop App del Cliente.
                </p>
              </div>

              <div>
                <label className="block mb-1 text-gray-300 font-semibold">Nombre de tu Marca *</label>
                <input
                  type="text"
                  required
                  value={form.sponsorBrandName}
                  onChange={(e) => setForm({ ...form, sponsorBrandName: e.target.value })}
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
                />
              </div>

              <div>
                <label className="block mb-1 text-gray-300 font-semibold">Espacio o Experiencia Objetivo *</label>
                <select
                  value={form.targetId}
                  onChange={(e) => {
                    const found = sponsorableOptions.find((o) => o.id === e.target.value);
                    if (found) {
                      setForm({
                        ...form,
                        targetId: found.id,
                        targetTitle: found.title,
                        targetType: found.type,
                        targetCity: found.city,
                      });
                    }
                  }}
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
                >
                  {sponsorableOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      [{opt.type.toUpperCase()}] {opt.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-gray-300 font-semibold">Nivel / Formato</label>
                  <select
                    value={form.tier}
                    onChange={(e) => setForm({ ...form, tier: e.target.value as LiveSponsorshipDeal["tier"] })}
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
                  >
                    <option value="title_sponsor">Title Sponsor (Principal)</option>
                    <option value="gear_sponsor">Gear / Equipamiento</option>
                    <option value="media_sponsor">Cápsula Video 4K</option>
                    <option value="vip_lounge">Hidratación / VIP</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-1 text-gray-300 font-semibold">Inversión (COP)</label>
                  <input
                    type="number"
                    min={500000}
                    step={250000}
                    value={form.budgetCop}
                    onChange={(e) => setForm({ ...form, budgetCop: Number(e.target.value) })}
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-[#F2C894] font-mono font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 text-gray-300 font-semibold">Texto del Sello / Banner</label>
                <input
                  type="text"
                  value={form.badgeText}
                  onChange={(e) => setForm({ ...form, badgeText: e.target.value })}
                  placeholder={`Patrocinado por ${form.sponsorBrandName}`}
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
                />
              </div>

              <div>
                <label className="block mb-1 text-gray-300 font-semibold">Beneficio Exclusivo para Clientes</label>
                <input
                  type="text"
                  value={form.participantPerk}
                  onChange={(e) => setForm({ ...form, participantPerk: e.target.value })}
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
                />
              </div>

              <label className="flex items-center gap-2 text-emerald-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.autoActivate}
                  onChange={(e) => setForm({ ...form, autoActivate: e.target.checked })}
                  className="accent-emerald-400"
                />
                <span>Activar inmediatamente en vivo (Modo Demo)</span>
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-[#F2C894] py-3 font-extrabold text-[#0a1116] hover:bg-white transition inline-flex items-center justify-center gap-2"
              >
                <PlusCircle className="w-4 h-4" /> Publicar Campaña Ahora
              </button>
            </form>

            {/* Campaigns List */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold font-serif text-white">
                  Campañas Registradas ({visibleDeals.length})
                </h2>
                <span className="text-[11px] font-mono text-emerald-400">
                  Sincronizado con Super Admin &amp; Banners Cliente
                </span>
              </div>

              {visibleDeals.map((deal) => (
                <div
                  key={deal.id}
                  className="rounded-2xl border border-white/10 bg-[#0f1b22] p-5 space-y-3 shadow-lg"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#60BEDA]/20 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#60BEDA]">
                        {deal.targetType}
                      </span>
                      <span className="font-bold text-white text-sm">{deal.sponsorBrandName}</span>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                        deal.status === "active"
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                          : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                      }`}
                    >
                      {deal.status === "active" ? "ACTIVO EN VIVO" : "PAUSADO / PENDIENTE"}
                    </span>
                  </div>

                  <div>
                    <p className="font-bold text-white">{deal.targetTitle}</p>
                    <p className="text-emerald-300 text-[11px] mt-0.5">🏆 {deal.badgeText}</p>
                    <p className="text-gray-400 text-[11px]">Beneficio: {deal.participantPerk}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10">
                    <span className="font-mono font-bold text-[#F2C894] text-sm">
                      {formatCop(deal.budgetCop)}
                    </span>
                    <div className="flex items-center gap-2">
                      {deal.status === "active" ? (
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(deal, "proposed")}
                          className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/10 px-3.5 py-1.5 font-bold text-amber-300 hover:bg-amber-500/20"
                        >
                          <PauseCircle className="w-3.5 h-3.5" /> Pausar
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(deal, "active")}
                          className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3.5 py-1.5 font-extrabold text-[#0a1116] hover:bg-emerald-400"
                        >
                          <PlayCircle className="w-3.5 h-3.5" /> Activar en Vivo
                        </button>
                      )}
                      <Link
                        href={deal.targetType === "tour" ? "/tours" : "/explore"}
                        className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-bold text-white hover:bg-white/10"
                      >
                        Ver en Cliente <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: LIVE PLACEMENT PREVIEW */}
        {tab === "preview" && (
          <div className="space-y-6 text-xs">
            <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#60BEDA] font-bold">
                    VISTA EN VIVO DEL CLIENTE
                  </span>
                  <h2 className="text-lg font-bold font-serif text-white">
                    Así ven los clientes tu marca ahora mismo en /explore, /shop, /tours y /app
                  </h2>
                </div>
                <div className="flex gap-2">
                  <Link href="/explore" className="rounded-full bg-white/10 px-3.5 py-1.5 font-bold text-white hover:bg-white/20">
                    Abrir /explore →
                  </Link>
                  <Link href="/app" className="rounded-full bg-[#F2C894] px-3.5 py-1.5 font-extrabold text-[#0a1116] hover:bg-white">
                    Abrir Desktop Web App →
                  </Link>
                </div>
              </div>

              <div key={bannerRefreshKey}>
                <SponsorShowcaseBanner contextLabel="Vista Previa Oficial Sponsor OS" />
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: REPORTS & CSV EXPORT */}
        {tab === "reportes" && (
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-5 text-xs shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <h2 className="text-lg font-bold font-serif text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-400" /> Reporte de Rendimiento &amp; Canjes
                </h2>
                <p className="text-gray-400">
                  Métricas ilustrativas de demostración por campaña; exportables en CSV para tu equipo de marketing.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadCsvReport}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 font-extrabold text-[#0a1116] hover:bg-white transition shrink-0"
              >
                <Download className="w-4 h-4" /> Descargar Reporte CSV
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-[10px] font-mono uppercase text-gray-400">
                    <th className="py-2.5 pr-4">Marca</th>
                    <th className="py-2.5 pr-4">Experiencia / Espacio</th>
                    <th className="py-2.5 pr-4">Estado</th>
                    <th className="py-2.5 pr-4">Inversión</th>
                    <th className="py-2.5 pr-4">Impresiones (Demo)</th>
                    <th className="py-2.5">Canjes (Demo)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {visibleDeals.map((d, idx) => (
                    <tr key={d.id} className="hover:bg-white/5">
                      <td className="py-3 pr-4 font-bold text-white">{d.sponsorBrandName}</td>
                      <td className="py-3 pr-4 text-gray-300">{d.targetTitle}</td>
                      <td className="py-3 pr-4">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                            d.status === "active"
                              ? "bg-emerald-500/20 text-emerald-300"
                              : "bg-amber-500/20 text-amber-300"
                          }`}
                        >
                          {d.status}
                        </span>
                      </td>
                      <td className="py-3 pr-4 font-mono font-bold text-[#F2C894]">{formatCop(d.budgetCop)}</td>
                      <td className="py-3 pr-4 font-mono text-[#60BEDA]">
                        {(d.status === "active" ? 42500 + idx * 4200 : 8000).toLocaleString("es-CO")}
                      </td>
                      <td className="py-3 font-mono text-emerald-300">
                        {d.status === "active" ? 118 + idx * 17 : 0}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
