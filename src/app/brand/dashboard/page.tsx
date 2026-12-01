"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Store,
  Target,
  Award,
  CheckCircle2,
  Sparkles,
  PlusCircle,
  BarChart3,
  Users,
  Truck,
  Trash2,
  ExternalLink,
  X,
  Package,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { DEMO_BRANDS } from "@/lib/domain/commercial-ecosystem";
import { EXPERIENCES_CATALOG } from "@/lib/data/demo-catalog";
import { INITIAL_TOURS_CATALOG } from "@/lib/domain/tours-and-upsells";
import { formatCop } from "@/lib/domain/types";
import {
  INITIAL_LIVE_PRODUCTS,
  INITIAL_LIVE_SPONSORSHIPS,
  LiveBrandProduct,
  LiveSponsorshipDeal,
  STORAGE_KEYS,
  SponsorshipTargetType,
  mergeById,
  readClientMirror,
  writeClientMirror,
} from "@/lib/data/live-platform-store";

type BrandTab = "overview" | "comercio" | "pedidos" | "patrocinios" | "leads";

const PRODUCT_IMAGE_PRESETS = [
  { label: "Casco Adventure", url: "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=800&q=80" },
  { label: "Chaqueta / Moto", url: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80" },
  { label: "Guantes / Accesorios", url: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80" },
  { label: "Equipo Parapente", url: "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&w=800&q=80" },
];

export default function BrandDashboardPage() {
  const [selectedBrandId, setSelectedBrandId] = useState<string>(DEMO_BRANDS[0]?.id || "brand-re");
  const [tab, setTab] = useState<BrandTab>("comercio");
  const [toast, setToast] = useState<string | null>(null);

  // Live Products State
  const [products, setProducts] = useState<LiveBrandProduct[]>(INITIAL_LIVE_PRODUCTS);
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [newProd, setNewProd] = useState({
    title: "",
    category: "cascos" as LiveBrandProduct["category"],
    priceCop: 450000,
    stock: 15,
    variants: "S, M, L, XL",
    shippingInfo: "Envío nacional 24-48h con garantía oficial",
    imageUrl: PRODUCT_IMAGE_PRESETS[0].url,
    description: "",
    isSponsored: false,
  });

  // Live Sponsorships State
  const [sponsorships, setSponsorships] = useState<LiveSponsorshipDeal[]>(INITIAL_LIVE_SPONSORSHIPS);
  const [sponsorForm, setSponsorForm] = useState({
    targetType: "tour" as SponsorshipTargetType,
    targetTitle: INITIAL_TOURS_CATALOG[0]?.title || "Travesía Antioquia & Vuelo Tándem",
    targetId: INITIAL_TOURS_CATALOG[0]?.id || "tour-antioquia-vuelo",
    targetCity: "Medellín",
    tier: "title_sponsor" as LiveSponsorshipDeal["tier"],
    budgetCop: 3500000,
    badgeText: "",
    participantPerk: "15% OFF en equipamiento oficial para los inscritos",
    autoActivate: true,
  });

  // Live Orders State
  const [orders, setOrders] = useState([
    { id: "ORD-8821", customer: "Camilo Rodríguez", item: "Casco Dual Sport Carbono", totalCop: 980000, status: "paid", tracking: "" },
    { id: "ORD-8819", customer: "Valeria Gómez", item: "Guantes Cuero Protecciones CE", totalCop: 240000, status: "shipped", tracking: "SERVIENTREGA-9981204" },
  ]);
  const [trackingInputs, setTrackingInputs] = useState<Record<string, string>>({});

  // Test Rides State
  const [testRides, setTestRides] = useState([
    { id: "tr-1", model: "Royal Enfield Himalayan 450", city: "Medellín · Sede Poblado", slotsLeft: 6, booked: 14 },
    { id: "tr-2", model: "Royal Enfield Scram 411", city: "Bogotá · Sede Norte", slotsLeft: 4, booked: 11 },
  ]);

  const brand = DEMO_BRANDS.find((b) => b.id === selectedBrandId) || DEMO_BRANDS[0];

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4500);
  };

  useEffect(() => {
    const localProds = readClientMirror<LiveBrandProduct[]>(STORAGE_KEYS.products, INITIAL_LIVE_PRODUCTS);
    const localDeals = readClientMirror<LiveSponsorshipDeal[]>(STORAGE_KEYS.sponsorships, INITIAL_LIVE_SPONSORSHIPS);
    setProducts(localProds);
    setSponsorships(localDeals);

    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.products)) {
          const merged = mergeById(d.products, localProds);
          setProducts(merged);
          writeClientMirror(STORAGE_KEYS.products, merged);
        }
      })
      .catch(() => {});

    fetch("/api/sponsorships")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.deals)) {
          const merged = mergeById(d.deals, localDeals);
          setSponsorships(merged);
          writeClientMirror(STORAGE_KEYS.sponsorships, merged);
        }
      })
      .catch(() => {});
  }, []);

  // Sponsorable targets from real catalog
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
  ];

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProd.title.trim()) return;

    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        brandId: brand.id,
        brandName: brand.name,
        ...newProd,
      }),
    });
    const data = await res.json();
    if (res.ok && data.product) {
      const updated = [data.product, ...products];
      setProducts(updated);
      writeClientMirror(STORAGE_KEYS.products, updated);
      setProductModalOpen(false);
      setNewProd({
        title: "",
        category: "cascos",
        priceCop: 450000,
        stock: 15,
        variants: "S, M, L, XL",
        shippingInfo: "Envío nacional 24-48h con garantía oficial",
        imageUrl: PRODUCT_IMAGE_PRESETS[0].url,
        description: "",
        isSponsored: false,
      });
      notify(`¡"${data.product.title}" ya está EN VENTA en /shop, /explore y la App del Cliente (/app)!`);
    }
  };

  const handleAdjustStock = async (prod: LiveBrandProduct, delta: number) => {
    const nextStock = Math.max(0, prod.stock + delta);
    const updated = products.map((p) => (p.id === prod.id ? { ...p, stock: nextStock } : p));
    setProducts(updated);
    writeClientMirror(STORAGE_KEYS.products, updated);
    await fetch("/api/products", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: prod.id, stock: nextStock }),
    }).catch(() => {});
  };

  const handleDeleteProduct = async (id: string) => {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    writeClientMirror(STORAGE_KEYS.products, updated);
    await fetch(`/api/products?id=${encodeURIComponent(id)}`, { method: "DELETE" }).catch(() => {});
    notify("Producto retirado del catálogo público.");
  };

  const handleCreateSponsorship = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/sponsorships", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...sponsorForm,
        sponsorBrandName: brand.name,
        sponsorContactName: `Equipo Comercial ${brand.name}`,
        sponsorEmail: `alianzas@${brand.slug || "marca"}.co`,
        badgeText: sponsorForm.badgeText.trim() || `Patrocinado por ${brand.name}`,
      }),
    });
    const data = await res.json();
    if (res.ok && data.deal) {
      const updated = [data.deal, ...sponsorships];
      setSponsorships(updated);
      writeClientMirror(STORAGE_KEYS.sponsorships, updated);
      notify(
        sponsorForm.autoActivate
          ? `¡Patrocinio ACTIVO! El sello de ${brand.name} ya aparece en "${data.deal.targetTitle}" (/tours y /explore).`
          : `Propuesta de patrocinio enviada a Super Admin para aprobación.`
      );
    }
  };

  const handleDispatchOrder = (orderId: string) => {
    const code = trackingInputs[orderId] || `ENVIA-${Date.now().toString().slice(-6)}`;
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: "shipped", tracking: code } : o))
    );
    notify(`Pedido ${orderId} marcado como despachado con guía ${code}.`);
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Brand OS · Carga productos en vivo a la Tienda (/shop), Marketplace (/explore), App (/app) y Patrocina Tours/Clases/Vuelos." />

      {toast && (
        <div className="fixed top-4 right-4 z-50 rounded-2xl border border-emerald-500/40 bg-[#172B21] px-5 py-3 text-xs font-bold text-emerald-300 shadow-2xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* HEADER CORPORATIVO */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0f1b22]/95 backdrop-blur-md px-6 py-4">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#60BEDA] font-extrabold text-[#0a1116] shadow">
              B-OS
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold font-serif">{brand.name}</h1>
                <span className="rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] font-bold">
                  TIENDA ACTIVA
                </span>
              </div>
              <p className="text-xs text-gray-400">
                Portal de Marcas, Productos y Patrocinios · Conectado a /shop, /explore y /app
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedBrandId}
              onChange={(e) => setSelectedBrandId(e.target.value)}
              className="text-xs font-semibold rounded-xl bg-black/40 border border-white/10 px-3 py-2 text-white"
            >
              {DEMO_BRANDS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>

            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#F2C894]/40 bg-[#F2C894]/10 px-3 py-2 text-xs font-bold text-[#F2C894] hover:bg-[#F2C894] hover:text-[#0a1116] transition"
            >
              <Store className="w-3.5 h-3.5" />
              <span>Ver Tienda (/shop)</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
            <Link
              href="/explore"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-white hover:bg-white/10 transition"
            >
              Marketplace (/explore)
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-8">
        {/* TABS */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar text-xs font-bold border-b border-white/10 mb-8">
          {[
            { id: "comercio", label: `Mis Productos en Venta (${products.length})`, icon: Store },
            { id: "patrocinios", label: `Patrocinar Tours/Clases/Vuelos (${sponsorships.length})`, icon: Award },
            { id: "pedidos", label: `Pedidos & Envíos (${orders.length})`, icon: Truck },
            { id: "leads", label: "Test Rides & Prospectos", icon: Users },
            { id: "overview", label: "Resumen Financiero", icon: BarChart3 },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as BrandTab)}
                className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 transition whitespace-nowrap ${
                  active
                    ? "bg-[#60BEDA] text-[#0a1116] shadow-lg font-extrabold"
                    : "bg-[#0f1b22] text-gray-300 border border-white/10 hover:border-white/20"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: PRODUCT STUDIO (LIVE SYNC TO /shop, /explore, /app) */}
        {tab === "comercio" && (
          <div className="space-y-6 text-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-[#F2C894]/30 bg-[#0f1b22] p-5">
              <div>
                <h2 className="text-lg font-bold font-serif text-white">Catálogo de Productos Oficiales (Sincronizado en Vivo)</h2>
                <p className="text-gray-300 mt-0.5">
                  Cada producto que agregues aquí se publica de inmediato en la <strong>Tienda (/shop)</strong>, el <strong>Marketplace (/explore)</strong> y la <strong>App del Cliente (/app)</strong>.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setProductModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F2C894] px-5 py-3 font-extrabold text-[#0a1116] hover:bg-white transition shadow-lg shrink-0"
              >
                <PlusCircle className="w-4 h-4" />
                <span>+ Agregar Nuevo Producto</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {products.map((prod) => {
                const netPayout = Math.round(prod.priceCop * (1 - prod.commissionPct / 100));
                return (
                  <div key={prod.id} className="rounded-3xl border border-white/10 bg-[#0f1b22] overflow-hidden flex flex-col justify-between shadow-xl">
                    <div>
                      <div className="relative h-44 w-full">
                        <img src={prod.imageUrl} alt={prod.title} className="w-full h-full object-cover" />
                        <span className="absolute top-3 left-3 rounded-full bg-black/70 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#60BEDA]">
                          {prod.category}
                        </span>
                        {prod.isSponsored && (
                          <span className="absolute top-3 right-3 rounded-full bg-[#F2C894] px-2.5 py-0.5 text-[10px] font-extrabold text-[#0a1116]">
                            Destacado
                          </span>
                        )}
                      </div>
                      <div className="p-4 space-y-2">
                        <p className="text-[10px] font-mono text-gray-400">{prod.brandName}</p>
                        <h3 className="font-bold text-sm text-white font-serif">{prod.title}</h3>
                        <p className="text-[11px] text-gray-400 line-clamp-2">{prod.description}</p>
                        <div className="rounded-xl bg-black/40 border border-white/10 p-2.5 space-y-1 font-mono text-[11px]">
                          <div className="flex justify-between">
                            <span className="text-gray-400">Precio Público:</span>
                            <strong className="text-[#F2C894]">{formatCop(prod.priceCop)}</strong>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Precio Club (-15%):</span>
                            <strong className="text-emerald-300">{formatCop(prod.clubPriceCop)}</strong>
                          </div>
                          <div className="flex justify-between border-t border-white/10 pt-1">
                            <span className="text-gray-400">Tu Ingreso Neto ({100 - prod.commissionPct}%):</span>
                            <strong className="text-white">{formatCop(netPayout)}</strong>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 pt-0 flex items-center justify-between gap-2 border-t border-white/10 mt-2 pt-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] text-gray-400">Stock:</span>
                        <button
                          type="button"
                          onClick={() => handleAdjustStock(prod, -1)}
                          className="w-6 h-6 rounded bg-white/10 font-bold text-white hover:bg-white/20"
                        >
                          -
                        </button>
                        <span className="font-mono font-bold text-white px-1">{prod.stock}</span>
                        <button
                          type="button"
                          onClick={() => handleAdjustStock(prod, 1)}
                          className="w-6 h-6 rounded bg-white/10 font-bold text-white hover:bg-white/20"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(prod.id)}
                        className="rounded-lg p-1.5 text-red-400 hover:bg-red-500/20 transition"
                        title="Retirar producto"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: SPONSOR TOURS, CLASSES OR FLIGHTS */}
        {tab === "patrocinios" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
            <form onSubmit={handleCreateSponsorship} className="lg:col-span-5 rounded-3xl border border-[#F2C894]/35 bg-[#0f1b22] p-6 space-y-4 shadow-xl">
              <div>
                <span className="text-[10px] font-mono uppercase text-[#F2C894] font-bold">SPONSOR DEAL ROOM</span>
                <h2 className="text-lg font-bold font-serif text-white mt-0.5">Patrocinar un Tour, Clase o Vuelo Específico</h2>
                <p className="text-gray-400 text-[11px]">
                  Selecciona exactamente qué experiencia quieres patrocinar con {brand.name}.
                </p>
              </div>

              <div>
                <label className="block mb-1 text-gray-300 font-semibold">Experiencia a Patrocinar *</label>
                <select
                  value={sponsorForm.targetId}
                  onChange={(e) => {
                    const found = sponsorableOptions.find((o) => o.id === e.target.value);
                    if (found) {
                      setSponsorForm({
                        ...sponsorForm,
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
                      [{opt.type === "tour" ? "TOUR" : opt.type === "flight" ? "VUELO" : "CLASE MOTO"}] {opt.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-gray-300 font-semibold">Nivel de Patrocinio</label>
                  <select
                    value={sponsorForm.tier}
                    onChange={(e) => setSponsorForm({ ...sponsorForm, tier: e.target.value as LiveSponsorshipDeal["tier"] })}
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
                  >
                    <option value="title_sponsor">Title Sponsor (Principal)</option>
                    <option value="gear_sponsor">Gear / Equipamiento</option>
                    <option value="media_sponsor">Cápsulas Video 4K</option>
                    <option value="vip_lounge">Hidratación / VIP</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-1 text-gray-300 font-semibold">Presupuesto (COP)</label>
                  <input
                    type="number"
                    min={500000}
                    step={250000}
                    value={sponsorForm.budgetCop}
                    onChange={(e) => setSponsorForm({ ...sponsorForm, budgetCop: Number(e.target.value) })}
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-[#F2C894] font-mono font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 text-gray-300 font-semibold">Texto del Sello Público</label>
                <input
                  type="text"
                  value={sponsorForm.badgeText}
                  onChange={(e) => setSponsorForm({ ...sponsorForm, badgeText: e.target.value })}
                  placeholder={`Patrocinado por ${brand.name}`}
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
                />
              </div>

              <div>
                <label className="block mb-1 text-gray-300 font-semibold">Beneficio Exclusivo para los Participantes</label>
                <input
                  type="text"
                  value={sponsorForm.participantPerk}
                  onChange={(e) => setSponsorForm({ ...sponsorForm, participantPerk: e.target.value })}
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
                />
              </div>

              <label className="flex items-center gap-2 text-emerald-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={sponsorForm.autoActivate}
                  onChange={(e) => setSponsorForm({ ...sponsorForm, autoActivate: e.target.checked })}
                  className="accent-emerald-400"
                />
                <span>Activar inmediatamente para ver el sello en vivo en /tours y /explore (Modo Demo)</span>
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-[#F2C894] py-3 font-extrabold text-[#0a1116] hover:bg-white transition"
              >
                Publicar Patrocinio Ahora
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold font-serif text-white">Patrocinios Activos & Propuestas</h3>
                <Link href="/sponsorships" className="text-[#60BEDA] font-bold hover:underline">
                  Ver Marketplace de Patrocinios →
                </Link>
              </div>
              {sponsorships.map((deal) => (
                <div key={deal.id} className="rounded-2xl border border-white/10 bg-[#0f1b22] p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#F2C894]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#F2C894] uppercase">
                      {deal.targetType} · {deal.sponsorBrandName}
                    </span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      deal.status === "active" ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-500/20 text-amber-300"
                    }`}>
                      {deal.status === "active" ? "ACTIVO EN WEB" : "EN REVISIÓN"}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-white">{deal.targetTitle}</h4>
                  <p className="text-emerald-300 text-[11px]">🏆 {deal.badgeText} — {deal.participantPerk}</p>
                  <p className="font-mono text-gray-300">Presupuesto: <strong className="text-white">{formatCop(deal.budgetCop)}</strong></p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ORDERS & FULFILLMENT */}
        {tab === "pedidos" && (
          <div className="space-y-4 text-xs">
            <h2 className="text-lg font-bold font-serif text-white">Pedidos de Clientes & Despachos</h2>
            {orders.map((ord) => (
              <div key={ord.id} className="rounded-2xl border border-white/10 bg-[#0f1b22] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[#60BEDA] font-bold">{ord.id}</span>
                  <h3 className="font-bold text-sm text-white">{ord.item}</h3>
                  <p className="text-gray-400">Cliente: {ord.customer} · Total: <strong className="text-[#F2C894]">{formatCop(ord.totalCop)}</strong></p>
                  {ord.tracking && <p className="text-emerald-300 font-mono mt-1">Guía de envío: {ord.tracking}</p>}
                </div>
                {ord.status === "shipped" ? (
                  <span className="rounded-full bg-emerald-500/20 px-4 py-2 font-bold text-emerald-300">✓ Despachado</span>
                ) : (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Número de guía..."
                      value={trackingInputs[ord.id] || ""}
                      onChange={(e) => setTrackingInputs({ ...trackingInputs, [ord.id]: e.target.value })}
                      className="rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
                    />
                    <button
                      type="button"
                      onClick={() => handleDispatchOrder(ord.id)}
                      className="rounded-full bg-[#F2C894] px-4 py-2 font-extrabold text-[#0a1116]"
                    >
                      Despachar
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: TEST RIDES */}
        {tab === "leads" && (
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold font-serif text-white">Test Rides & Prospectos de Concesionario</h2>
              <button
                type="button"
                onClick={() => {
                  setTestRides((prev) => prev.map((t, i) => (i === 0 ? { ...t, slotsLeft: t.slotsLeft + 5 } : t)));
                  notify("Se agregaron 5 nuevos cupos de Test Ride en /test-rides.");
                }}
                className="rounded-full bg-[#60BEDA] px-4 py-2 font-extrabold text-[#0a1116]"
              >
                + Abrir 5 Cupos Test Ride
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {testRides.map((tr) => (
                <div key={tr.id} className="rounded-2xl border border-white/10 bg-[#0f1b22] p-5 space-y-2">
                  <h3 className="font-bold text-sm text-white">{tr.model}</h3>
                  <p className="text-gray-400">{tr.city}</p>
                  <div className="flex gap-4 pt-2 font-mono">
                    <span className="text-emerald-300">Cupos disponibles: <strong>{tr.slotsLeft}</strong></span>
                    <span className="text-[#F2C894]">Inscritos: <strong>{tr.booked}</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: FINANCIAL OVERVIEW */}
        {tab === "overview" && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
            <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5">
              <span className="text-gray-400">Productos Activos en Tienda</span>
              <p className="text-2xl font-bold font-mono text-white mt-1">{products.length}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5">
              <span className="text-gray-400">Patrocinios Activos</span>
              <p className="text-2xl font-bold font-mono text-emerald-400 mt-1">
                {sponsorships.filter((s) => s.status === "active").length}
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5">
              <span className="text-gray-400">Valor Inventario Publicado</span>
              <p className="text-xl font-bold font-mono text-[#F2C894] mt-1">
                {formatCop(products.reduce((acc, p) => acc + p.priceCop * p.stock, 0))}
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5">
              <span className="text-gray-400">Inversión en Patrocinios</span>
              <p className="text-xl font-bold font-mono text-[#60BEDA] mt-1">
                {formatCop(sponsorships.reduce((acc, s) => acc + s.budgetCop, 0))}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* ADD PRODUCT MODAL */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateProduct}
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl border border-[#F2C894]/40 bg-[#0f1b22] p-6 text-xs space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="text-base font-bold font-serif text-white">Publicar Producto en Tienda & App</h3>
                <p className="text-[11px] text-gray-400">Marca: {brand.name}</p>
              </div>
              <button type="button" onClick={() => setProductModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block mb-1 text-gray-300 font-semibold">Nombre del Producto *</label>
              <input
                type="text"
                required
                value={newProd.title}
                onChange={(e) => setNewProd({ ...newProd, title: e.target.value })}
                placeholder="Ej: Chaqueta Adventure Impermeable Protecciones CE"
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block mb-1 text-gray-300 font-semibold">Categoría</label>
                <select
                  value={newProd.category}
                  onChange={(e) => setNewProd({ ...newProd, category: e.target.value as LiveBrandProduct["category"] })}
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
                >
                  <option value="cascos">Cascos</option>
                  <option value="chaquetas">Chaquetas</option>
                  <option value="guantes">Guantes</option>
                  <option value="accesorios_moto">Accesorios Moto</option>
                  <option value="equipo_parapente">Equipo Parapente</option>
                  <option value="camaras">Cámaras & Audio</option>
                  <option value="merch">Ropa & Merch</option>
                </select>
              </div>
              <div>
                <label className="block mb-1 text-gray-300 font-semibold">Precio Público (COP) *</label>
                <input
                  type="number"
                  required
                  min={10000}
                  step={5000}
                  value={newProd.priceCop}
                  onChange={(e) => setNewProd({ ...newProd, priceCop: Number(e.target.value) })}
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-[#F2C894] font-mono font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block mb-1 text-gray-300 font-semibold">Stock Disponible</label>
                <input
                  type="number"
                  min={1}
                  value={newProd.stock}
                  onChange={(e) => setNewProd({ ...newProd, stock: Number(e.target.value) })}
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white font-mono"
                />
              </div>
              <div>
                <label className="block mb-1 text-gray-300 font-semibold">Tallas / Variantes</label>
                <input
                  type="text"
                  value={newProd.variants}
                  onChange={(e) => setNewProd({ ...newProd, variants: e.target.value })}
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
                />
              </div>
            </div>

            <div>
              <label className="block mb-1 text-gray-300 font-semibold">Imagen del Producto (Elige preset o pega URL)</label>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {PRODUCT_IMAGE_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setNewProd({ ...newProd, imageUrl: preset.url })}
                    className={`rounded-lg px-2.5 py-1 text-[10px] font-bold border ${
                      newProd.imageUrl === preset.url
                        ? "border-[#F2C894] bg-[#F2C894]/20 text-[#F2C894]"
                        : "border-white/10 bg-white/5 text-gray-300"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <input
                type="url"
                value={newProd.imageUrl}
                onChange={(e) => setNewProd({ ...newProd, imageUrl: e.target.value })}
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-300 font-semibold">Descripción Comercial</label>
              <textarea
                rows={2}
                value={newProd.description}
                onChange={(e) => setNewProd({ ...newProd, description: e.target.value })}
                placeholder="Certificación, materiales, garantía y tiempos de entrega..."
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
              />
            </div>

            <div className="rounded-2xl bg-black/40 border border-white/10 p-3 flex justify-between font-mono text-[11px]">
              <span className="text-gray-400">Precio Club (-15%): <strong className="text-emerald-300">{formatCop(Math.round(newProd.priceCop * 0.85))}</strong></span>
              <span className="text-gray-400">Neto Marca (88%): <strong className="text-white">{formatCop(Math.round(newProd.priceCop * 0.88))}</strong></span>
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#F2C894] py-3 font-extrabold text-[#0a1116] hover:bg-white transition"
            >
              Publicar en Tienda (/shop), Marketplace y App
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
