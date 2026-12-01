"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Megaphone,
  Award,
  CheckCircle2,
  Globe,
  Sparkles,
  ArrowRight,
  Store,
  BarChart3,
  Video,
} from "lucide-react";
import { Navbar } from "@/components/design-system/Navbar";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import {
  AD_PLACEMENT_PACKAGES,
  SupportedCurrency,
  formatMultiCurrency,
} from "@/lib/domain/global-growth";
import {
  INITIAL_LIVE_SPONSORSHIPS,
  LiveSponsorshipDeal,
  STORAGE_KEYS,
  readClientMirror,
  writeClientMirror,
} from "@/lib/data/live-platform-store";

export default function AdvertiseWithRideOrFlyPage() {
  const [currency, setCurrency] = useState<SupportedCurrency>("USD");
  const [selectedPkgId, setSelectedPkgId] = useState(AD_PLACEMENT_PACKAGES[0].id);
  const [brandName, setBrandName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [badgeText, setBadgeText] = useState("");
  const [perkText, setPerkText] = useState("15% OFF exclusivo para miembros de Ride or Fly Club");
  const [autoActivate, setAutoActivate] = useState(true);
  const [submittedDeal, setSubmittedDeal] = useState<LiveSponsorshipDeal | null>(null);

  const selectedPkg = AD_PLACEMENT_PACKAGES.find((p) => p.id === selectedPkgId) || AD_PLACEMENT_PACKAGES[0];

  const handleBookAdCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandName.trim()) return;

    const res = await fetch("/api/sponsorships", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        targetType: selectedPkg.id === "ad-4k-media-watermark" ? "flight" : "event",
        targetId: selectedPkg.id,
        targetTitle: selectedPkg.name,
        targetCity: "Colombia & Global Network",
        sponsorBrandName: brandName,
        sponsorContactName: contactName || brandName,
        sponsorEmail: email || "ads@brand.com",
        tier: selectedPkg.id === "ad-4k-media-watermark" ? "media_sponsor" : "title_sponsor",
        budgetCop: selectedPkg.monthlyPriceCop,
        badgeText: badgeText.trim() || `Official Partner: ${brandName}`,
        participantPerk: perkText,
        deliverables: selectedPkg.inclusions,
        autoActivate,
      }),
    });

    const data = await res.json();
    if (res.ok && data.deal) {
      const existing = readClientMirror<LiveSponsorshipDeal[]>(
        STORAGE_KEYS.sponsorships,
        INITIAL_LIVE_SPONSORSHIPS
      );
      writeClientMirror(STORAGE_KEYS.sponsorships, [data.deal, ...existing]);
      setSubmittedDeal(data.deal);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Ride or Fly Global Media Kit & Advertising Portal · Publicidad, Banners y Patrocinios de Experiencias." />
      <Navbar variant="ecosystem" />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-12">
        {/* HERO */}
        <section className="rounded-3xl border border-[#D1B77A]/35 bg-gradient-to-br from-[#172B21] via-[#0f1b22] to-[#0a1116] p-8 sm:p-10 shadow-2xl space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D1B77A]/20 border border-[#D1B77A]/40 px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-widest text-[#D1B77A]">
                <Megaphone className="w-3.5 h-3.5" /> Ride or Fly · Global Advertising &amp; Sponsorships
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight">
                Reach High-Intent Riders, Pilots &amp; Adventure Travelers Worldwide.
              </h1>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Place your brand directly on our client-facing Marketplace banners, sponsor specific motorcycle tours, training classes, and tandem flights, or co-brand viral 4K flight videos shared by customers worldwide.
              </p>
            </div>

            {/* Currency Switcher */}
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4 space-y-2 shrink-0">
              <span className="text-[10px] font-mono uppercase text-gray-400 block">Mostrar tarifas en:</span>
              <div className="flex gap-1.5">
                {(["USD", "EUR", "COP"] as SupportedCurrency[]).map((cur) => (
                  <button
                    key={cur}
                    type="button"
                    onClick={() => setCurrency(cur)}
                    className={`rounded-xl px-4 py-2 font-mono text-xs font-bold transition ${
                      currency === cur ? "bg-[#F2C894] text-[#0a1116]" : "bg-white/5 text-gray-300 hover:text-white"
                    }`}
                  >
                    {cur}
                  </button>
                ))}
              </div>
              <div className="pt-2 flex flex-col gap-1.5 text-[11px]">
                <Link href="/sponsorships" className="text-[#60BEDA] font-bold hover:underline">
                  Sponsor a specific Tour / Class / Flight →
                </Link>
                <Link href="/brand/dashboard" className="text-[#F2C894] font-bold hover:underline">
                  Already a Brand? Open Brand OS →
                </Link>
              </div>
            </div>
          </div>

          {/* 3 Audience Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
            <div className="rounded-2xl bg-black/35 border border-white/10 p-4 flex items-center gap-3">
              <Globe className="w-6 h-6 text-[#60BEDA] shrink-0" />
              <div>
                <p className="font-bold text-white">Colombia + 7 Global Hubs</p>
                <p className="text-gray-400 text-[11px]">LATAM, Europe, North America &amp; Oceania</p>
              </div>
            </div>
            <div className="rounded-2xl bg-black/35 border border-white/10 p-4 flex items-center gap-3">
              <Video className="w-6 h-6 text-[#F2C894] shrink-0" />
              <div>
                <p className="font-bold text-white">Organic 4K Viral Reach</p>
                <p className="text-gray-400 text-[11px]">Every flight &amp; course generates shareable reels</p>
              </div>
            </div>
            <div className="rounded-2xl bg-black/35 border border-white/10 p-4 flex items-center gap-3">
              <BarChart3 className="w-6 h-6 text-emerald-400 shrink-0" />
              <div>
                <p className="font-bold text-white">Direct Commerce &amp; Test Rides</p>
                <p className="text-gray-400 text-[11px]">Turn ad views into instant /shop orders &amp; leads</p>
              </div>
            </div>
          </div>
        </section>

        {/* AD PLACEMENT PACKAGES */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold font-serif text-white">
            Where Your Brand Appears on the Client Website &amp; Web App
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
            {AD_PLACEMENT_PACKAGES.map((pkg) => {
              const isSelected = selectedPkgId === pkg.id;
              return (
                <div
                  key={pkg.id}
                  onClick={() => setSelectedPkgId(pkg.id)}
                  className={`cursor-pointer rounded-3xl border p-6 flex flex-col justify-between space-y-5 transition ${
                    isSelected
                      ? "border-[#F2C894] bg-[#172B21] shadow-2xl"
                      : "border-white/10 bg-[#0f1b22] hover:border-white/25"
                  }`}
                >
                  <div className="space-y-3">
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-mono font-bold text-[#60BEDA]">
                      {pkg.estimatedImpressions}
                    </span>
                    <h3 className="text-lg font-bold font-serif text-white">{pkg.name}</h3>
                    <p className="text-[11px] text-[#F2C894] font-semibold">Ubicación: {pkg.surface}</p>
                    <p className="text-gray-300 text-[11px]">{pkg.bestFor}</p>
                    <ul className="space-y-1.5 pt-2 border-t border-white/10 text-gray-200 text-[11px]">
                      {pkg.inclusions.map((inc, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-400 block">Inversión mensual</span>
                      <span className="font-mono text-lg font-extrabold text-[#F2C894]">
                        {formatMultiCurrency(pkg.monthlyPriceCop, currency)}
                      </span>
                    </div>
                    <span className={`rounded-full px-3 py-1 font-bold text-[10px] ${
                      isSelected ? "bg-[#F2C894] text-[#0a1116]" : "bg-white/10 text-white"
                    }`}>
                      {isSelected ? "✓ Seleccionado" : "Elegir"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* INSTANT CAMPAIGN BOOKING FORM */}
        <section className="rounded-3xl border border-[#F2C894]/35 bg-[#0f1b22] p-6 sm:p-8 shadow-2xl text-xs">
          {submittedDeal ? (
            <div className="text-center py-6 space-y-4 max-w-xl mx-auto">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-2xl font-serif font-bold text-white">
                ¡Campaña Publicitaria Activada para {submittedDeal.sponsorBrandName}!
              </h3>
              <p className="text-gray-300">
                Tu banner <strong>&ldquo;{submittedDeal.badgeText}&rdquo;</strong> ya está rotando en vivo en el banner de patrocinadores del Marketplace (/explore), Tienda (/shop), Tours (/tours) y la Web App del Cliente (/app).
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Link
                  href="/explore"
                  className="rounded-full bg-[#F2C894] px-6 py-2.5 font-extrabold text-[#0a1116] hover:bg-white inline-flex items-center gap-1.5"
                >
                  Ver Mi Banner en Vivo (/explore) <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/app"
                  className="rounded-full border border-white/20 px-6 py-2.5 font-bold text-white hover:bg-white/10"
                >
                  Ver en Desktop Web App (/app)
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleBookAdCampaign} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 space-y-2">
                <span className="text-[10px] font-mono uppercase text-[#F2C894] font-bold">PUBLICACIÓN INMEDIATA</span>
                <h3 className="text-xl font-bold font-serif text-white">
                  Reserva Tu Espacio Publicitario: {selectedPkg.name}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Al activar tu campaña en modo demo, podrás ver el banner de tu marca aparecer instantáneamente en toda la plataforma de clientes.
                </p>
                <p className="font-mono text-base font-extrabold text-[#F2C894] pt-2">
                  Tarifa: {formatMultiCurrency(selectedPkg.monthlyPriceCop, currency)} / mes
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1 text-gray-300 font-semibold">Nombre de la Marca *</label>
                  <input
                    type="text"
                    required
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="Ej: Red Bull, GoPro, Alpinestars, Yamaha..."
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-gray-300 font-semibold">Contacto Comercial *</label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Tu nombre"
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-gray-300 font-semibold">Correo Corporativo</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="marketing@brand.com"
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-gray-300 font-semibold">Texto del Banner / Sello</label>
                  <input
                    type="text"
                    value={badgeText}
                    onChange={(e) => setBadgeText(e.target.value)}
                    placeholder="Ej: Powered by Alpinestars"
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block mb-1 text-gray-300 font-semibold">Oferta / Beneficio para Clientes</label>
                  <input
                    type="text"
                    value={perkText}
                    onChange={(e) => setPerkText(e.target.value)}
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                  />
                </div>
                <label className="sm:col-span-2 flex items-center gap-2 text-emerald-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoActivate}
                    onChange={(e) => setAutoActivate(e.target.checked)}
                    className="accent-emerald-400"
                  />
                  <span>Activar banner inmediatamente en la web del cliente (Modo Demo)</span>
                </label>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#F2C894] py-3 font-extrabold text-[#0a1116] hover:bg-white transition"
                  >
                    Publicar Campaña y Ver Banner en Vivo →
                  </button>
                </div>
              </div>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
