"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Compass,
  Building2,
  Flag,
  Bike,
  Wind,
  MapPin,
  Users,
  Package,
  ShoppingBag,
  Handshake,
  Crown,
  Percent,
  FileText,
  CreditCard,
  MessageSquare,
  Globe,
  Rocket,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Save,
  Copy,
  Check,
  ExternalLink,
  X,
  Plus,
  Laptop,
  Smartphone,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import {
  DEFAULT_FOUNDER_DATA,
  FounderOnboardingData,
  STORAGE_KEYS,
  readClientMirror,
  writeClientMirror,
} from "@/lib/data/live-platform-store";

interface FounderModuleDef {
  id: string;
  num: string;
  title: string;
  whereItGoes: string;
  shortDesc: string;
  deepLink: string;
  deepLinkLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  checkComplete: (d: FounderOnboardingData) => boolean;
}

const FOUNDER_MODULES: FounderModuleDef[] = [
  {
    id: "empresa",
    num: "01",
    title: "Mi Empresa (Legal & Banco)",
    whereItGoes: "Aparece en facturas, contratos y liquidaciones Wompi",
    shortDesc: "Razón social, NIT, RUT y cuenta bancaria principal",
    deepLink: "/admin/super",
    deepLinkLabel: "Ver en Super Admin",
    icon: Building2,
    checkComplete: (d) => Boolean(d.legalName && d.nit && d.bankAccountNumber),
  },
  {
    id: "marcas",
    num: "02",
    title: "Mis Marcas & Identidad",
    whereItGoes: "Se publica en la Home (/), Cero a Cien y Skyfly",
    shortDesc: "Nombres, eslóganes, Instagram y WhatsApp oficial",
    deepLink: "/admin/gateway",
    deepLinkLabel: "Abrir Gateway CMS",
    icon: Flag,
    checkComplete: (d) => Boolean(d.primaryBrandName && d.ceroACienTagline && d.skyflyTagline),
  },
  {
    id: "ride",
    num: "03",
    title: "RIDE Studio (Cursos Moto)",
    whereItGoes: "Se publica en /cero-a-cien y /explore",
    shortDesc: "Catálogo de cursos de moto, niveles y precios",
    deepLink: "/admin/super",
    deepLinkLabel: "Editar Precios en Catálogo",
    icon: Bike,
    checkComplete: (d) => Boolean(d.coursesSummary.trim()),
  },
  {
    id: "fly",
    num: "04",
    title: "FLY Studio (Vuelos & Voladeros)",
    whereItGoes: "Se publica en /skyfly y fichas de voladeros",
    shortDesc: "Vuelos tándem, voladeros habilitados y clima",
    deepLink: "/admin/voladeros",
    deepLinkLabel: "Gestionar Voladeros",
    icon: Wind,
    checkComplete: (d) => Boolean(d.flightsSummary.trim() && d.voladerosList.trim()),
  },
  {
    id: "tours",
    num: "05",
    title: "Tours & Expediciones",
    whereItGoes: "Se publica en /tours y /explore",
    shortDesc: "Rutas guiadas de varios días e itinerarios",
    deepLink: "/tours",
    deepLinkLabel: "Ver Tours Públicos",
    icon: MapPin,
    checkComplete: (d) => Boolean(d.toursSummary.trim()),
  },
  {
    id: "equipo",
    num: "06",
    title: "Mi Equipo (Pilotos & Instructores)",
    whereItGoes: "Habilita accesos a /pilot, /instructor y /admin/partners",
    shortDesc: "Invitar pilotos, instructores y guías de ruta",
    deepLink: "/admin/partners",
    deepLinkLabel: "Invitar y Aprobar Equipo",
    icon: Users,
    checkComplete: (d) => d.teamCount > 0,
  },
  {
    id: "recursos",
    num: "07",
    title: "Equipos, Motos & Velas",
    whereItGoes: "Control de capacidad real para evitar dobles reservas",
    shortDesc: "Flota de motos escuela, velas biplaza y cascos",
    deepLink: "/instructor",
    deepLinkLabel: "Ver Flota en Instructor OS",
    icon: Package,
    checkComplete: (d) => Boolean(d.fleetSummary.trim()),
  },
  {
    id: "tienda",
    num: "08",
    title: "Mi Tienda & Productos de Marcas",
    whereItGoes: "Se vende en /shop, /explore y la App (/app)",
    shortDesc: "Activar tienda oficial y catálogo de marcas",
    deepLink: "/brand/dashboard",
    deepLinkLabel: "Agregar Productos en Brand OS",
    icon: ShoppingBag,
    checkComplete: (d) => d.storeEnabled,
  },
  {
    id: "partners",
    num: "09",
    title: "Alianzas, Marcas & Patrocinios",
    whereItGoes: "Aparece en /sponsorships, /brands y sellos de tours",
    shortDesc: "Patrocinio de tours, clases y vuelos",
    deepLink: "/sponsorships",
    deepLinkLabel: "Abrir Sponsorship Marketplace",
    icon: Handshake,
    checkComplete: () => true,
  },
  {
    id: "membresias",
    num: "10",
    title: "Ride or Fly Club (Membresías)",
    whereItGoes: "Se vende en /club y aplica descuento en /checkout",
    shortDesc: "Tarifa mensual del Club y % de descuento automático",
    deepLink: "/club",
    deepLinkLabel: "Ver Página del Club",
    icon: Crown,
    checkComplete: (d) => d.clubMonthlyFeeCop > 0 && d.clubDiscountPct > 0,
  },
  {
    id: "comercial",
    num: "11",
    title: "Comisiones & Revenue OS",
    whereItGoes: "Calcula liquidaciones a aliados y sociedad Alpha Vision",
    shortDesc: "Comisión Marketplace vs Directa y meta COP 60M",
    deepLink: "/admin/revenue",
    deepLinkLabel: "Abrir Revenue Studio",
    icon: Percent,
    checkComplete: (d) => d.marketplaceCommissionPct > 0,
  },
  {
    id: "legal",
    num: "12",
    title: "Legal, Waivers & Salud (Ley 1581)",
    whereItGoes: "Exigido antes de pagar y en /health-pass y /legal",
    shortDesc: "Consentimientos informados y correo de privacidad",
    deepLink: "/admin/legal",
    deepLinkLabel: "Abrir Legal Center",
    icon: FileText,
    checkComplete: (d) => Boolean(d.waiverVersion && d.privacyEmail),
  },
  {
    id: "pagos",
    num: "13",
    title: "Pasarelas de Pago (Wompi & Whop)",
    whereItGoes: "Conecta cobros reales en /checkout y /club",
    shortDesc: "Estado de llaves Wompi Colombia y Whop Global",
    deepLink: "/admin/readiness",
    deepLinkLabel: "Ver Client Readiness",
    icon: CreditCard,
    checkComplete: (d) => Boolean(d.wompiMerchantStatus),
  },
  {
    id: "canales",
    num: "14",
    title: "WhatsApp, Correo & n8n",
    whereItGoes: "Envía confirmaciones con QR y alertas de clima",
    shortDesc: "Conexión Meta WhatsApp Cloud API y automatizaciones",
    deepLink: "/admin/automatizaciones",
    deepLinkLabel: "Abrir Automation Center",
    icon: MessageSquare,
    checkComplete: (d) => Boolean(d.whatsappOfficial),
  },
  {
    id: "website",
    num: "15",
    title: "Website & App CMS",
    whereItGoes: "Titular principal y experiencia móvil en / y /app",
    shortDesc: "Personalización visual sin tocar código",
    deepLink: "/admin/gateway",
    deepLinkLabel: "Editar Gateway Visual",
    icon: Globe,
    checkComplete: (d) => Boolean(d.websiteHeroHeadline),
  },
  {
    id: "lanzamiento",
    num: "16",
    title: "Publicación & Go-Live",
    whereItGoes: "Habilita el paso de Staging a Producción Comercial",
    shortDesc: "Verificación final de Anita + Alpha Vision",
    deepLink: "/admin/readiness",
    deepLinkLabel: "Ver Panel Go-Live",
    icon: Rocket,
    checkComplete: (d) => Boolean(d.legalName && d.nit && d.whatsappOfficial),
  },
];

export default function FounderBusinessLaunchStudioPage() {
  const [config, setConfig] = useState<FounderOnboardingData>(DEFAULT_FOUNDER_DATA);
  const [activeTab, setActiveTab] = useState<"modules" | "delegate" | "preview">("modules");
  const [editingModuleId, setEditingModuleId] = useState<string>("empresa");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">("desktop");

  // Team Delegation State
  const [delegations, setDelegations] = useState([
    { id: "del-1", name: "Dra. Natalia Gómez", role: "Abogada", module: "12. Legal & Waivers", email: "natalia@juridico.co", status: "Enviado" },
    { id: "del-2", name: "Carlos Restrepo", role: "Contador", module: "01. Mi Empresa & 13. Pagos", email: "carlos@contadores.co", status: "Completado" },
  ]);
  const [newDelName, setNewDelName] = useState("");
  const [newDelEmail, setNewDelEmail] = useState("");
  const [newDelRole, setNewDelRole] = useState("Contador");
  const [newDelModule, setNewDelModule] = useState("01. Mi Empresa");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    const local = readClientMirror<FounderOnboardingData>(STORAGE_KEYS.founder, DEFAULT_FOUNDER_DATA);
    setConfig(local);
    fetch("/api/founder/onboarding")
      .then((res) => res.json())
      .then((data) => {
        if (data?.config) {
          const merged = { ...data.config, ...local };
          setConfig(merged);
        }
      })
      .catch(() => {});
  }, []);

  const completedCount = useMemo(
    () => FOUNDER_MODULES.filter((m) => m.checkComplete(config)).length,
    [config]
  );
  const progressPct = Math.round((completedCount / FOUNDER_MODULES.length) * 100);

  const handleSaveConfig = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSaving(true);
    const updated = { ...config, updatedAt: new Date().toISOString() };
    setConfig(updated);
    writeClientMirror(STORAGE_KEYS.founder, updated);

    try {
      await fetch("/api/founder/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ config: updated }),
      });
      notify("¡Cambios guardados permanentemente! Tu progreso se sincronizó en toda la plataforma.");
    } catch {
      notify("Guardado localmente en tu sesión.");
    } finally {
      setSaving(false);
    }
  };

  const handleAddDelegation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDelName || !newDelEmail) return;
    const item = {
      id: `del-${Date.now()}`,
      name: newDelName,
      email: newDelEmail,
      role: newDelRole,
      module: newDelModule,
      status: "Invitación lista",
    };
    setDelegations((prev) => [item, ...prev]);
    setNewDelName("");
    setNewDelEmail("");
    notify(`Enlace de delegación creado para ${item.name} (${item.module}).`);
  };

  const activeMod = FOUNDER_MODULES.find((m) => m.id === editingModuleId) || FOUNDER_MODULES[0];

  return (
    <div className="min-h-screen bg-[#19201E] text-[#FCFBF7] font-sans pb-24">
      <DemoDisclaimerStrip context="Founder Business Launch Studio · Todos los 16 módulos son 100% editables con guardado real." />

      {toast && (
        <div className="fixed top-4 right-4 z-50 rounded-2xl border border-emerald-500/40 bg-[#172B21] px-5 py-3 text-xs font-bold text-emerald-300 shadow-2xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#172B21]/95 backdrop-blur-xl px-6 py-4 shadow-xl">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#D1B77A] text-[#172B21] flex items-center justify-center font-bold shadow-md">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg md:text-xl font-bold font-serif text-white">Founder Launch Studio (Anita)</h1>
                <span className="rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] font-mono font-bold">
                  {completedCount}/16 LISTOS ({progressPct}%)
                </span>
              </div>
              <p className="text-xs text-gray-300">
                Haz clic en cualquiera de los 16 bloques a la izquierda para llenar y guardar tus datos reales.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleSaveConfig()}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-extrabold text-[#0a1116] hover:bg-emerald-400 transition"
            >
              <Save className="w-3.5 h-3.5" />
              {saving ? "Guardando..." : "Guardar Todo"}
            </button>
            <Link
              href="/admin/super"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#D1B77A] px-4 py-2 text-xs font-extrabold text-[#172B21] hover:bg-white transition"
            >
              Super Admin <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="border-b border-white/10 bg-[#12221A] px-6 py-2.5">
        <div className="mx-auto max-w-7xl flex items-center gap-2 overflow-x-auto text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab("modules")}
            className={`rounded-xl px-4 py-2 transition ${
              activeTab === "modules" ? "bg-[#D1B77A] text-[#172B21]" : "bg-white/5 text-gray-300 hover:text-white"
            }`}
          >
            1. Configurar los 16 Módulos (Interactivo)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("delegate")}
            className={`rounded-xl px-4 py-2 transition ${
              activeTab === "delegate" ? "bg-[#D1B77A] text-[#172B21]" : "bg-white/5 text-gray-300 hover:text-white"
            }`}
          >
            2. Delegar a Contador / Abogado / Equipo ({delegations.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("preview")}
            className={`rounded-xl px-4 py-2 transition ${
              activeTab === "preview" ? "bg-[#D1B77A] text-[#172B21]" : "bg-white/5 text-gray-300 hover:text-white"
            }`}
          >
            3. Vista Previa en Vivo de Tu Web
          </button>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        {/* TAB 1: SPLIT WORKSPACE (LEFT: 16 MODULES, RIGHT: REAL WORKING EDITOR FOR SELECTED MODULE) */}
        {activeTab === "modules" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT: 16 MODULES CHECKLIST */}
            <div className="lg:col-span-5 space-y-2 max-h-[78vh] overflow-y-auto pr-1">
              {FOUNDER_MODULES.map((mod) => {
                const Icon = mod.icon;
                const isComplete = mod.checkComplete(config);
                const isSelected = editingModuleId === mod.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setEditingModuleId(mod.id)}
                    className={`w-full text-left rounded-2xl border p-3.5 transition flex items-center justify-between gap-3 ${
                      isSelected
                        ? "border-[#D1B77A] bg-[#172B21] shadow-lg"
                        : "border-white/10 bg-black/30 hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected ? "bg-[#D1B77A] text-[#172B21]" : "bg-white/5 text-[#D1B77A]"
                      }`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white truncate">
                          {mod.num}. {mod.title}
                        </p>
                        <p className="text-[11px] text-gray-400 truncate">{mod.shortDesc}</p>
                      </div>
                    </div>
                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase ${
                      isComplete
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-amber-500/20 text-amber-300"
                    }`}>
                      {isComplete ? "LISTO" : "LLENAR"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* RIGHT: WORKING FORM FOR THE SELECTED MODULE */}
            <form
              onSubmit={handleSaveConfig}
              className="lg:col-span-7 sticky top-24 rounded-3xl border border-[#D1B77A]/35 bg-[#172B21] p-6 sm:p-8 shadow-2xl space-y-6 text-xs"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#D1B77A] font-bold">
                    MÓDULO {activeMod.num} DE 16 · GUÍA DE QUÉ LLENAR
                  </span>
                  <h2 className="text-2xl font-serif font-bold text-white mt-1">{activeMod.title}</h2>
                  <p className="text-emerald-300 text-[11px] mt-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <strong>Dónde se refleja:</strong> {activeMod.whereItGoes}
                  </p>
                </div>
                <Link
                  href={activeMod.deepLink}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-black/30 px-3.5 py-2 text-[11px] font-bold text-[#D1B77A] hover:bg-black/50"
                >
                  {activeMod.deepLinkLabel} <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* DYNAMIC INPUT FIELDS PER MODULE */}
              <div className="space-y-4">
                {editingModuleId === "empresa" && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block mb-1 text-gray-300 font-semibold">Razón Social / Empresa *</label>
                        <input
                          type="text"
                          value={config.legalName}
                          onChange={(e) => setConfig({ ...config, legalName: e.target.value })}
                          className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                        />
                      </div>
                      <div>
                        <label className="block mb-1 text-gray-300 font-semibold">NIT *</label>
                        <input
                          type="text"
                          value={config.nit}
                          onChange={(e) => setConfig({ ...config, nit: e.target.value })}
                          className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white font-mono"
                        />
                      </div>
                      <div>
                        <label className="block mb-1 text-gray-300 font-semibold">Ciudad Sede Principal</label>
                        <input
                          type="text"
                          value={config.cityHQ}
                          onChange={(e) => setConfig({ ...config, cityHQ: e.target.value })}
                          className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                        />
                      </div>
                      <div>
                        <label className="block mb-1 text-gray-300 font-semibold">Banco Principal</label>
                        <input
                          type="text"
                          value={config.bankName}
                          onChange={(e) => setConfig({ ...config, bankName: e.target.value })}
                          className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                        />
                      </div>
                      <div>
                        <label className="block mb-1 text-gray-300 font-semibold">Tipo de Cuenta</label>
                        <select
                          value={config.bankAccountType}
                          onChange={(e) => setConfig({ ...config, bankAccountType: e.target.value })}
                          className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                        >
                          <option value="Ahorros">Ahorros</option>
                          <option value="Corriente">Corriente</option>
                        </select>
                      </div>
                      <div>
                        <label className="block mb-1 text-gray-300 font-semibold">Número de Cuenta Bancaria *</label>
                        <input
                          type="text"
                          value={config.bankAccountNumber}
                          onChange={(e) => setConfig({ ...config, bankAccountNumber: e.target.value })}
                          className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white font-mono"
                        />
                      </div>
                    </div>
                  </>
                )}

                {editingModuleId === "marcas" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block mb-1 text-gray-300 font-semibold">Nombre del Ecosistema</label>
                      <input
                        type="text"
                        value={config.primaryBrandName}
                        onChange={(e) => setConfig({ ...config, primaryBrandName: e.target.value })}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                      />
                    </div>
                    <div>
                      <label className="block mb-1 text-gray-300 font-semibold">Eslogan Cero a Cien Academy (RIDE)</label>
                      <input
                        type="text"
                        value={config.ceroACienTagline}
                        onChange={(e) => setConfig({ ...config, ceroACienTagline: e.target.value })}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                      />
                    </div>
                    <div>
                      <label className="block mb-1 text-gray-300 font-semibold">Eslogan Skyfly (FLY)</label>
                      <input
                        type="text"
                        value={config.skyflyTagline}
                        onChange={(e) => setConfig({ ...config, skyflyTagline: e.target.value })}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block mb-1 text-gray-300 font-semibold">Cuentas de Instagram</label>
                        <input
                          type="text"
                          value={config.instagramHandle}
                          onChange={(e) => setConfig({ ...config, instagramHandle: e.target.value })}
                          className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                        />
                      </div>
                      <div>
                        <label className="block mb-1 text-gray-300 font-semibold">WhatsApp Comercial Oficial</label>
                        <input
                          type="text"
                          value={config.whatsappOfficial}
                          onChange={(e) => setConfig({ ...config, whatsappOfficial: e.target.value })}
                          className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {editingModuleId === "ride" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block mb-1 text-gray-300 font-semibold">Cursos de Motociclismo Activos</label>
                      <textarea
                        rows={4}
                        value={config.coursesSummary}
                        onChange={(e) => setConfig({ ...config, coursesSummary: e.target.value })}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                      />
                    </div>
                    <p className="text-gray-300">
                      Para editar precios, fotos, descripciones e inclusiones de cada curso individualmente, abre{" "}
                      <Link href="/admin/super" className="text-[#D1B77A] underline font-bold">
                        Super Admin → Catálogo & Imágenes (Editable)
                      </Link>.
                    </p>
                  </div>
                )}

                {editingModuleId === "fly" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block mb-1 text-gray-300 font-semibold">Paquetes de Vuelo Tándem</label>
                      <textarea
                        rows={3}
                        value={config.flightsSummary}
                        onChange={(e) => setConfig({ ...config, flightsSummary: e.target.value })}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                      />
                    </div>
                    <div>
                      <label className="block mb-1 text-gray-300 font-semibold">Voladeros Habilitados</label>
                      <textarea
                        rows={2}
                        value={config.voladerosList}
                        onChange={(e) => setConfig({ ...config, voladerosList: e.target.value })}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                      />
                    </div>
                  </div>
                )}

                {editingModuleId === "tours" && (
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">Rutas y Expediciones Multi-Día</label>
                    <textarea
                      rows={4}
                      value={config.toursSummary}
                      onChange={(e) => setConfig({ ...config, toursSummary: e.target.value })}
                      className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                    />
                  </div>
                )}

                {editingModuleId === "equipo" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block mb-1 text-gray-300 font-semibold">Cantidad de Pilotos, Instructores y Guías Activos</label>
                      <input
                        type="number"
                        value={config.teamCount}
                        onChange={(e) => setConfig({ ...config, teamCount: Number(e.target.value) })}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white font-mono"
                      />
                    </div>
                    <div className="rounded-2xl bg-black/35 border border-white/10 p-4 space-y-2">
                      <p className="font-bold text-white">¿Cómo invitas a tus pilotos, instructores y marcas?</p>
                      <p className="text-gray-300">
                        Desde el Centro de Aliados generas un enlace personalizado por WhatsApp para que cada uno suba sus licencias, precios y cuenta bancaria.
                      </p>
                      <Link
                        href="/admin/partners"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#D1B77A] px-4 py-2 font-extrabold text-[#172B21]"
                      >
                        Ir a Enviar Invitaciones Ahora →
                      </Link>
                    </div>
                  </div>
                )}

                {editingModuleId === "recursos" && (
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">Inventario de Motos Escuela, Velas y Equipamiento</label>
                    <textarea
                      rows={4}
                      value={config.fleetSummary}
                      onChange={(e) => setConfig({ ...config, fleetSummary: e.target.value })}
                      className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                    />
                  </div>
                )}

                {editingModuleId === "tienda" && (
                  <div className="space-y-4">
                    <label className="flex items-center gap-3 rounded-2xl bg-black/35 border border-white/10 p-4 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={config.storeEnabled}
                        onChange={(e) => setConfig({ ...config, storeEnabled: e.target.checked })}
                        className="accent-[#D1B77A] w-4 h-4"
                      />
                      <div>
                        <p className="font-bold text-white">Habilitar Tienda Oficial y Productos de Marcas en Web y App</p>
                        <p className="text-gray-400 text-[11px]">Los productos agregados en Brand OS se venden automáticamente en /shop, /explore y /app.</p>
                      </div>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      <Link href="/brand/dashboard" className="rounded-full bg-[#D1B77A] px-4 py-2 font-extrabold text-[#172B21]">
                        Agregar Productos (Brand OS) →
                      </Link>
                      <Link href="/shop" className="rounded-full border border-white/20 px-4 py-2 font-bold text-white">
                        Ver Tienda Pública (/shop)
                      </Link>
                    </div>
                  </div>
                )}

                {editingModuleId === "partners" && (
                  <div className="rounded-2xl bg-black/35 border border-white/10 p-5 space-y-3">
                    <p className="font-bold text-white">Patrocinios por Tour, Clase o Vuelo</p>
                    <p className="text-gray-300">
                      Las marcas pueden patrocinar específicamente un tour, una clase de Cero a Cien o un vuelo de Skyfly. Al aprobar el patrocinio, aparece el sello oficial de la marca en esa experiencia.
                    </p>
                    <Link href="/sponsorships" className="inline-flex items-center gap-1.5 rounded-full bg-[#D1B77A] px-4 py-2 font-extrabold text-[#172B21]">
                      Abrir Sponsorship Marketplace →
                    </Link>
                  </div>
                )}

                {editingModuleId === "membresias" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1 text-gray-300 font-semibold">Tarifa Mensual Ride or Fly Club (COP)</label>
                      <input
                        type="number"
                        value={config.clubMonthlyFeeCop}
                        onChange={(e) => setConfig({ ...config, clubMonthlyFeeCop: Number(e.target.value) })}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="block mb-1 text-gray-300 font-semibold">Descuento Miembros Club (%)</label>
                      <input
                        type="number"
                        value={config.clubDiscountPct}
                        onChange={(e) => setConfig({ ...config, clubDiscountPct: Number(e.target.value) })}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white font-mono"
                      />
                    </div>
                  </div>
                )}

                {editingModuleId === "comercial" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1 text-gray-300 font-semibold">Comisión Orgánica Marketplace (%)</label>
                      <input
                        type="number"
                        value={config.marketplaceCommissionPct}
                        onChange={(e) => setConfig({ ...config, marketplaceCommissionPct: Number(e.target.value) })}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="block mb-1 text-gray-300 font-semibold">Comisión Canal Directo del Aliado (%)</label>
                      <input
                        type="number"
                        value={config.directCommissionPct}
                        onChange={(e) => setConfig({ ...config, directCommissionPct: Number(e.target.value) })}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white font-mono"
                      />
                    </div>
                  </div>
                )}

                {editingModuleId === "legal" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1 text-gray-300 font-semibold">Versión de Consentimiento Informado</label>
                      <input
                        type="text"
                        value={config.waiverVersion}
                        onChange={(e) => setConfig({ ...config, waiverVersion: e.target.value })}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                      />
                    </div>
                    <div>
                      <label className="block mb-1 text-gray-300 font-semibold">Correo de Privacidad (Ley 1581)</label>
                      <input
                        type="email"
                        value={config.privacyEmail}
                        onChange={(e) => setConfig({ ...config, privacyEmail: e.target.value })}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                      />
                    </div>
                  </div>
                )}

                {editingModuleId === "pagos" && (
                  <div className="space-y-3">
                    <div>
                      <label className="block mb-1 text-gray-300 font-semibold">Estado Wompi Colombia</label>
                      <input
                        type="text"
                        value={config.wompiMerchantStatus}
                        onChange={(e) => setConfig({ ...config, wompiMerchantStatus: e.target.value })}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                      />
                    </div>
                    <div>
                      <label className="block mb-1 text-gray-300 font-semibold">Estado Whop Membresías</label>
                      <input
                        type="text"
                        value={config.whopAccountStatus}
                        onChange={(e) => setConfig({ ...config, whopAccountStatus: e.target.value })}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                      />
                    </div>
                  </div>
                )}

                {editingModuleId === "canales" && (
                  <div className="space-y-3">
                    <div>
                      <label className="block mb-1 text-gray-300 font-semibold">WhatsApp Business Oficial</label>
                      <input
                        type="text"
                        value={config.whatsappOfficial}
                        onChange={(e) => setConfig({ ...config, whatsappOfficial: e.target.value })}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                      />
                    </div>
                    <div>
                      <label className="block mb-1 text-gray-300 font-semibold">Estado Meta Cloud API</label>
                      <input
                        type="text"
                        value={config.metaWabaStatus}
                        onChange={(e) => setConfig({ ...config, metaWabaStatus: e.target.value })}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                      />
                    </div>
                  </div>
                )}

                {editingModuleId === "website" && (
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">Titular Principal de la Portada</label>
                    <input
                      type="text"
                      value={config.websiteHeroHeadline}
                      onChange={(e) => setConfig({ ...config, websiteHeroHeadline: e.target.value })}
                      className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                    />
                  </div>
                )}

                {editingModuleId === "lanzamiento" && (
                  <div className="rounded-2xl bg-emerald-950/40 border border-emerald-500/35 p-5 space-y-2">
                    <p className="text-sm font-bold text-emerald-300">
                      Progreso General de Configuración: {progressPct}% ({completedCount} de 16 módulos listos)
                    </p>
                    <p className="text-gray-300">
                      Cuando estés conforme con todos tus datos, Alpha Vision conecta tus llaves productivas de Wompi, Whop, Supabase y Meta WhatsApp y activa el dominio oficial.
                    </p>
                  </div>
                )}
              </div>

              {/* Save & Next Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <span className="text-[11px] font-mono text-gray-400">
                  Último guardado: {new Date(config.updatedAt).toLocaleTimeString()}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-2.5 font-extrabold text-[#0a1116] hover:bg-emerald-400 transition"
                  >
                    <Save className="w-4 h-4" />
                    Guardar Módulo
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = FOUNDER_MODULES.findIndex((m) => m.id === editingModuleId);
                      const next = FOUNDER_MODULES[(idx + 1) % FOUNDER_MODULES.length];
                      setEditingModuleId(next.id);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#D1B77A] px-5 py-2.5 font-extrabold text-[#172B21] hover:bg-white transition"
                  >
                    Siguiente Módulo <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* TAB 2: TEAM DELEGATION */}
        {activeTab === "delegate" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
            <form onSubmit={handleAddDelegation} className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#172B21] p-6 space-y-4">
              <h2 className="text-lg font-bold font-serif text-white">Delegar Sección a un Colaborador</h2>
              <p className="text-gray-300">
                No tienes que llenar todo sola. Asigna un módulo específico a tu contador, abogado o coordinador.
              </p>
              <div>
                <label className="block mb-1 text-gray-300">Nombre</label>
                <input
                  type="text"
                  required
                  value={newDelName}
                  onChange={(e) => setNewDelName(e.target.value)}
                  placeholder="Ej: María Fernanda (Contadora)"
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block mb-1 text-gray-300">Correo</label>
                <input
                  type="email"
                  required
                  value={newDelEmail}
                  onChange={(e) => setNewDelEmail(e.target.value)}
                  placeholder="correo@equipo.co"
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-gray-300">Rol</label>
                  <select
                    value={newDelRole}
                    onChange={(e) => setNewDelRole(e.target.value)}
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
                  >
                    <option value="Contador">Contador</option>
                    <option value="Abogado">Abogado</option>
                    <option value="Jefe de Pista">Jefe de Pista</option>
                    <option value="Marketing">Marketing</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-1 text-gray-300">Módulo Asignado</label>
                  <select
                    value={newDelModule}
                    onChange={(e) => setNewDelModule(e.target.value)}
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
                  >
                    {FOUNDER_MODULES.map((m) => (
                      <option key={m.id} value={`${m.num}. ${m.title}`}>
                        {m.num}. {m.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <button type="submit" className="w-full rounded-full bg-[#D1B77A] py-2.5 font-extrabold text-[#172B21] hover:bg-white">
                <Plus className="w-4 h-4 inline mr-1" /> Crear Enlace de Delegación
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {delegations.map((d) => (
                <div key={d.id} className="rounded-2xl border border-white/10 bg-[#172B21] p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-white">{d.name} · <span className="text-[#D1B77A]">{d.role}</span></p>
                    <p className="text-gray-400">{d.email} · Módulo: <strong>{d.module}</strong></p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 text-[10px] font-bold text-emerald-300">
                      {d.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(`https://anitaxfly-phi.vercel.app/onboarding/founder?delegate=${d.id}`);
                        setCopiedId(d.id);
                        setTimeout(() => setCopiedId(null), 2000);
                      }}
                      className="rounded-lg bg-white/10 px-3 py-1.5 font-bold text-white hover:bg-white/20 inline-flex items-center gap-1"
                    >
                      {copiedId === d.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      Copiar Link
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: LIVE PREVIEW */}
        {activeTab === "preview" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#172B21] p-4 text-xs">
              <span className="font-bold text-white">Vista Previa Real de tu Marketplace (/explore)</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewDevice("desktop")}
                  className={`rounded-lg px-3 py-1.5 font-bold flex items-center gap-1 ${previewDevice === "desktop" ? "bg-[#D1B77A] text-[#172B21]" : "bg-white/5 text-gray-300"}`}
                >
                  <Laptop className="w-3.5 h-3.5" /> Desktop
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDevice("mobile")}
                  className={`rounded-lg px-3 py-1.5 font-bold flex items-center gap-1 ${previewDevice === "mobile" ? "bg-[#D1B77A] text-[#172B21]" : "bg-white/5 text-gray-300"}`}
                >
                  <Smartphone className="w-3.5 h-3.5" /> Móvil
                </button>
              </div>
            </div>
            <div className={`mx-auto rounded-3xl overflow-hidden border border-white/20 bg-black shadow-2xl ${previewDevice === "mobile" ? "max-w-sm h-[660px]" : "w-full h-[680px]"}`}>
              <iframe src="/explore" title="Vista Previa Ride or Fly" className="w-full h-full border-none" />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
