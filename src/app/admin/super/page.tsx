"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldAlert,
  Send,
  Users,
  Compass,
  DollarSign,
  Layers,
  Sparkles,
  TrendingUp,
  MapPin,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  PhoneCall,
  Search,
  MessageSquare,
  Clock,
  ArrowRight,
  PlusCircle,
  Building2,
  Store,
  Tag,
  Wind,
  ShieldCheck,
  Activity,
  FileCheck,
  Lock,
  BookOpen,
  ExternalLink,
  Rocket,
  Bike,
  UserCheck,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { formatCop } from "@/lib/domain/types";
import { LaunchControlMaster } from "@/components/admin/LaunchControlMaster";
import { MasterFlowVisualizer } from "@/components/admin/MasterFlowVisualizer";
import { SuperAdminCatalogEditor } from "@/components/admin/SuperAdminCatalogEditor";
import { BusinessStudioOverview } from "@/components/admin/BusinessStudioOverview";
import { LiveBookingsDispatchPanel } from "@/components/ops/LiveBookingsDispatchPanel";
import { AddNewPartnerWizard } from "@/components/admin/AddNewPartnerWizard";
import { LanguageSwitcher } from "@/components/design-system/LanguageSwitcher";
import { useI18n } from "@/lib/i18n/I18nProvider";
import {
  INITIAL_LIVE_APPLICATIONS,
  INITIAL_LIVE_SPONSORSHIPS,
  LiveSponsorshipDeal,
  PartnerApplicationRecord,
  PartnerInviteRecord,
  STORAGE_KEYS,
  mergeById,
  readClientMirror,
  writeClientMirror,
} from "@/lib/data/live-platform-store";

interface QuickCommandItem {
  id: string;
  label: string;
  category: string;
  tab?: string;
  href?: string;
}

const SUPER_ADMIN_COMMANDS: QuickCommandItem[] = [
  { id: "cmd-studio", label: "Abrir Business Studio (Tu negocio. Tus reglas.)", category: "Super Admin", tab: "business_studio" },
  { id: "cmd-overview", label: "Ver Executive Dashboard & Ingresos", category: "Super Admin", tab: "overview" },
  { id: "cmd-catalog", label: "Editar Catálogo, Precios e Imágenes (Permanente)", category: "Super Admin", tab: "tours_catalogo" },
  { id: "cmd-checklist", label: "Ver Control Maestro de Lanzamiento (32/32)", category: "Super Admin", tab: "checklist" },
  { id: "cmd-flow", label: "Ver Flujo Interactivo del Ecosistema (8 Niveles)", category: "Super Admin", tab: "flujo_ecosistema" },
  { id: "cmd-inbox", label: "Abrir Business Inbox / Excepciones", category: "Super Admin", tab: "inbox" },
  { id: "cmd-zones", label: "Gestionar Ciudades & Voladeros (Clima)", category: "Super Admin", tab: "ciudades_voladeros" },
  { id: "cmd-providers", label: "Aprobar Proveedores & Pilotos", category: "Super Admin", tab: "proveedores" },
  { id: "cmd-flags", label: "Configurar Feature Flags", category: "Super Admin", tab: "configuracion" },
  { id: "cmd-pilot", label: "Demo: Pilot Cockpit (Skyfly)", category: "Portales Demo", href: "/pilot" },
  { id: "cmd-instructor", label: "Demo: Instructor OS (Cero a Cien)", category: "Portales Demo", href: "/instructor" },
  { id: "cmd-brand", label: "Demo: Brand OS (Marcas & Tiendas)", category: "Portales Demo", href: "/brand/dashboard" },
  { id: "cmd-sponsor", label: "Demo: Sponsor OS (Patrocinadores & Campañas)", category: "Portales Demo", href: "/sponsor/dashboard" },
  { id: "cmd-advertise", label: "Demo: Anunciar & Media Kit Global (/advertise)", category: "Portales Demo", href: "/advertise" },
  { id: "cmd-provider-os", label: "Demo: Provider / Tour Guide OS", category: "Portales Demo", href: "/provider/dashboard" },
  { id: "cmd-partner-join", label: "Demo: Onboarding de Aliados (/partners/join)", category: "Portales Demo", href: "/partners/join" },
  { id: "cmd-passport", label: "Demo: Customer Adventure Passport", category: "Portales Demo", href: "/passport" },
  { id: "cmd-founder", label: "Founder Business Launch Studio (6 Pasos)", category: "Herramientas Admin", href: "/onboarding/founder" },
  { id: "cmd-revenue", label: "Revenue Studio & Alpha Vision OS", category: "Herramientas Admin", href: "/admin/revenue" },
  { id: "cmd-partners-center", label: "Partner Activation Center", category: "Herramientas Admin", href: "/admin/partners" },
  { id: "cmd-legal", label: "Legal & Safety Center (Waivers & Cláusulas)", category: "Herramientas Admin", href: "/admin/legal" },
  { id: "cmd-forms", label: "Dynamic Form Builder (Sin Código)", category: "Herramientas Admin", href: "/admin/forms" },
  { id: "cmd-readiness", label: "Client Readiness Dashboard", category: "Herramientas Admin", href: "/admin/readiness" },
  { id: "cmd-tutorial", label: "Guía Completa & Script de Demo (/tutorial)", category: "Tutorial", href: "/tutorial" },
];

export default function SuperAdminCommandCenter3Page() {
  const router = useRouter();
  const { t } = useI18n();
  const [activeArea, setActiveArea] = useState<string>("business_studio");
  const [searchCommand, setSearchCommand] = useState<string>("");
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [quickInviteModal, setQuickInviteModal] = useState<boolean>(false);
  const [addPartnerWizardOpen, setAddPartnerWizardOpen] = useState<boolean>(false);
  const [inviteeName, setInviteeName] = useState("");
  const [inviteeRole, setInviteeRole] = useState("pilot");
  const [inviteeContact, setInviteeContact] = useState("");
  const [inviteSuccess, setInviteSuccess] = useState(false);
  const [generatedInviteUrl, setGeneratedInviteUrl] = useState<string>("");
  const [liveSponsorships, setLiveSponsorships] = useState<LiveSponsorshipDeal[]>(INITIAL_LIVE_SPONSORSHIPS);
  const [livePartnerApps, setLivePartnerApps] = useState<PartnerApplicationRecord[]>(INITIAL_LIVE_APPLICATIONS);
  const [addZoneOpen, setAddZoneOpen] = useState(false);
  const [newZoneForm, setNewZoneForm] = useState({
    name: "",
    municipality: "",
    altitude: "2,200 msnm",
    windSpeed: "10 km/h NE",
  });
  const [waChats, setWaChats] = useState([
    { id: "wa-1", phone: "+57 312 456 7890", name: "Alejandro V.", lastMsg: "Hola, quiero saber si hay cupos para volar este sábado en San Félix.", mode: "bot" as "bot" | "human", replies: [] as string[] },
    { id: "wa-2", phone: "+57 300 987 6543", name: "Camila R.", lastMsg: "¿Tienen el curso de curvas de asfalto en el Autódromo?", mode: "human" as "bot" | "human", replies: [] as string[] },
  ]);
  const [waDrafts, setWaDrafts] = useState<Record<string, string>>({});

  useEffect(() => {
    const localDeals = readClientMirror<LiveSponsorshipDeal[]>(STORAGE_KEYS.sponsorships, INITIAL_LIVE_SPONSORSHIPS);
    const localApps = readClientMirror<PartnerApplicationRecord[]>(STORAGE_KEYS.applications, INITIAL_LIVE_APPLICATIONS);
    setLiveSponsorships(localDeals);
    setLivePartnerApps(localApps);

    fetch("/api/sponsorships")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.deals)) {
          const merged = mergeById(d.deals, localDeals);
          setLiveSponsorships(merged);
          writeClientMirror(STORAGE_KEYS.sponsorships, merged);
        }
      })
      .catch(() => {});

    fetch("/api/providers/onboard")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.applications)) {
          const merged = mergeById(d.applications, localApps);
          setLivePartnerApps(merged);
          writeClientMirror(STORAGE_KEYS.applications, merged);
        }
      })
      .catch(() => {});
  }, []);

  const handleApproveLiveApplication = async (id: string) => {
    const updated = livePartnerApps.map((a) =>
      a.id === id ? { ...a, status: "approved_active" as const, updatedAt: new Date().toISOString() } : a
    );
    setLivePartnerApps(updated);
    writeClientMirror(STORAGE_KEYS.applications, updated);
    await fetch("/api/providers/onboard", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: "approved_active" }),
    }).catch(() => {});
    showToast("¡Aliado aprobado y activado en el Marketplace y en /admin/partners!");
  };

  const handleCreateFlightZone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newZoneForm.name.trim()) return;
    setFlightZones((prev) => [
      {
        id: `zone-${Date.now()}`,
        name: newZoneForm.name.trim(),
        municipality: newZoneForm.municipality.trim() || "Colombia",
        altitude: newZoneForm.altitude.trim() || "2,000 msnm",
        windSpeed: newZoneForm.windSpeed.trim() || "12 km/h",
        windStatus: "ideal",
        humanAuthorized: false,
        dailyFlights: 0,
      },
      ...prev,
    ]);
    setNewZoneForm({ name: "", municipality: "", altitude: "2,200 msnm", windSpeed: "10 km/h NE" });
    setAddZoneOpen(false);
    showToast("Nuevo voladero / pista registrado (pendiente autorización humana de despegue).");
  };

  const handleToggleSponsorshipStatus = async (deal: LiveSponsorshipDeal, nextStatus: LiveSponsorshipDeal["status"]) => {
    const updated = liveSponsorships.map((d) => (d.id === deal.id ? { ...d, status: nextStatus } : d));
    setLiveSponsorships(updated);
    writeClientMirror(STORAGE_KEYS.sponsorships, updated);
    await fetch("/api/sponsorships", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: deal.id, status: nextStatus }),
    }).catch(() => {});
    showToast(
      nextStatus === "active"
        ? `Patrocinio "${deal.sponsorBrandName}" activado en vivo para "${deal.targetTitle}".`
        : `Patrocinio "${deal.sponsorBrandName}" actualizado.`
    );
  };

  const [featureFlags, setFeatureFlags] = useState([
    { id: "ff-mv", name: "Motor Multi-Vendor Ride or Fly", enabled: true, desc: "Habilita registros y ventas de pilotos, academias y operadores terceros" },
    { id: "ff-split", name: "Split Payments Wompi & Liquidación Auditada", enabled: true, desc: "Cálculo determinístico de comisiones y ledger SHA-256 inmutable" },
    { id: "ff-health", name: "Restricted Health Records (Ley 1581)", enabled: true, desc: "Segregación médica estricta y RLS fuera de herramientas de marketing" },
    { id: "ff-media", name: "Cápsulas Digitales Multimedia (4K)", enabled: true, desc: "Entrega automática de fotos y videos post-vuelo en Adventure Passport" },
    { id: "ff-club", name: "Membresías Ride or Fly Club (15% OFF)", enabled: true, desc: "Tarifas preferenciales activas en checkout para miembros del Club" },
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const filteredCommands = useMemo(() => {
    const q = searchCommand.trim().toLowerCase();
    if (!q) return SUPER_ADMIN_COMMANDS.slice(0, 10);
    return SUPER_ADMIN_COMMANDS.filter(
      (c) => c.label.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)
    );
  }, [searchCommand]);

  const handleCommandExecute = (cmd: QuickCommandItem) => {
    setCommandOpen(false);
    setSearchCommand("");
    if (cmd.tab) {
      setActiveArea(cmd.tab);
    } else if (cmd.href) {
      router.push(cmd.href);
    }
  };

  const handleToggleFlag = (flagId: string) => {
    setFeatureFlags((prev) =>
      prev.map((f) => {
        if (f.id === flagId) {
          const nextState = !f.enabled;
          showToast(`${f.name}: ${nextState ? "HABILITADO" : "PAUSADO"}`);
          return { ...f, enabled: nextState };
        }
        return f;
      })
    );
  };

  // Business Inbox: Tareas centralizadas por excepción
  const [inboxTasks, setInboxTasks] = useState([
    {
      id: "task-01",
      title: "Documentación vencida: SOAT Moto #04 Academia Cero a Cien",
      category: "document_review",
      priority: "high",
      status: "open",
      suggestedAction: "Notificar a mantenimiento para actualización de póliza",
      time: "Hace 15 min",
    },
    {
      id: "task-02",
      title: "Nueva solicitud de afiliación: Chicamocha Sky Team",
      category: "provider_approval",
      priority: "medium",
      status: "open",
      suggestedAction: "Revisar licencias de pilotos tándem y aprobar publicación",
      time: "Hace 40 min",
    },
    {
      id: "task-03",
      title: "Reserva #BK-SKY-882 sin piloto asignado (Vuelo mañana 10:00 a. m.)",
      category: "unassigned_booking",
      priority: "critical",
      status: "open",
      suggestedAction: "Asignar piloto de turno en voladero San Félix",
      time: "Hace 1 hora",
    },
  ]);

  // Lista demo de proveedores para el módulo de Proveedores & Personas
  const [providersList, setProvidersList] = useState([
    {
      id: "prov-01",
      name: "Skyfly Oficial",
      type: "Tándem & Formación",
      city: "Medellín / San Félix",
      commissionRate: 15,
      verified: true,
      soatValid: true,
      activePilots: 8,
    },
    {
      id: "prov-02",
      name: "Cero a Cien Academy",
      type: "Academia de Moto",
      city: "Medellín / Pistas",
      commissionRate: 15,
      verified: true,
      soatValid: true,
      activePilots: 5,
    },
    {
      id: "prov-03",
      name: "Chicamocha Sky Team",
      type: "Vuelo de Montaña",
      city: "Bucaramanga / Cañón",
      commissionRate: 8,
      verified: false,
      soatValid: true,
      activePilots: 3,
    },
  ]);

  // Voladeros y Zonas de Operación
  const [flightZones, setFlightZones] = useState([
    {
      id: "zone-01",
      name: "Voladero San Félix",
      municipality: "Bello / Medellín",
      altitude: "2,550 msnm",
      windSpeed: "12 km/h NE",
      windStatus: "ideal",
      humanAuthorized: true,
      dailyFlights: 24,
    },
    {
      id: "zone-02",
      name: "Voladero Sopó",
      municipality: "Cundinamarca",
      altitude: "2,800 msnm",
      windSpeed: "18 km/h E",
      windStatus: "moderate",
      humanAuthorized: true,
      dailyFlights: 16,
    },
    {
      id: "zone-03",
      name: "Cañón del Chicamocha",
      municipality: "Santander",
      altitude: "1,450 msnm",
      windSpeed: "26 km/h N (Térmica Fuerte)",
      windStatus: "warning",
      humanAuthorized: false,
      dailyFlights: 0,
    },
  ]);

  const handleResolveTask = (id: string) => {
    setInboxTasks((prev) => prev.filter((t) => t.id !== id));
    showToast("Tarea resuelta y archivada en Business Inbox.");
  };

  const handleToggleZoneAuth = (id: string) => {
    setFlightZones((prev) =>
      prev.map((z) => {
        if (z.id === id) {
          const nextAuth = !z.humanAuthorized;
          showToast(`${z.name}: ${nextAuth ? "Vuelos habilitados por piloto al mando" : "Operación pausada por seguridad"}`);
          return { ...z, humanAuthorized: nextAuth };
        }
        return z;
      })
    );
  };

  const handleApproveProvider = (id: string) => {
    setProvidersList((prev) =>
      prev.map((p) => (p.id === id ? { ...p, verified: true } : p))
    );
    showToast("Proveedor aprobado y publicado en el Marketplace.");
  };

  const handleSendInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    const mappedRole =
      inviteeRole === "instructor"
        ? "motorcycle_instructor"
        : inviteeRole === "guide"
          ? "tour_operator"
          : inviteeRole;

    try {
      const res = await fetch("/api/providers/onboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_invite",
          inviteeName,
          role: mappedRole,
          contactPhone: inviteeContact,
        }),
      });
      const data = await res.json();
      if (res.ok && data.invite) {
        const inv: PartnerInviteRecord = data.invite;
        const existing = readClientMirror<PartnerInviteRecord[]>(STORAGE_KEYS.invites, []);
        writeClientMirror(STORAGE_KEYS.invites, [inv, ...existing]);
        setGeneratedInviteUrl(inv.inviteUrl);
        setInviteSuccess(true);
        showToast(`Invitación real generada para ${inviteeName}. Comparte o prueba el enlace ahora.`);
      }
    } catch {
      showToast("Error generando invitación.");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Super Admin Command Center 3.0 · Control Maestro de Lanzamiento (32/32), Flujo Ecosistema y Business Inbox." />

      {/* HEADER SUPER ADMIN CON COMMAND BAR */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0f1b22]/95 backdrop-blur-xl px-6 py-4 shadow-xl">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#172B21] to-[#344B38] text-[#DCCA8C] font-extrabold text-xs shadow-md border border-[#DCCA8C]/30">
              HQ
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold font-serif text-white">Super Admin 3.0</h1>
                <span className="rounded-full bg-[#DCCA8C]/20 text-[#DCCA8C] border border-[#DCCA8C]/30 px-2.5 py-0.5 text-[10px] font-extrabold">
                  COMMAND CENTER
                </span>
              </div>
              <p className="text-xs text-gray-400">
                Gobernanza Ride or Fly · Cero a Cien × Skyfly
              </p>
            </div>
          </div>

          {/* AI Command Bar de Búsqueda Rápida */}
          <div className="flex-1 max-w-md relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchCommand}
              onFocus={() => setCommandOpen(true)}
              onBlur={() => setTimeout(() => setCommandOpen(false), 180)}
              onChange={(e) => {
                setSearchCommand(e.target.value);
                setCommandOpen(true);
              }}
              placeholder="Buscar acción o portal: 'piloto', 'brand', 'precios', 'legal'..."
              className="w-full rounded-2xl bg-black/50 border border-white/10 pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#F2C894] transition"
            />
            {commandOpen && (
              <div className="absolute left-0 right-0 top-12 z-50 max-h-80 overflow-y-auto rounded-2xl border border-[#F2C894]/30 bg-[#0a1116]/98 p-2 shadow-2xl backdrop-blur-xl">
                {filteredCommands.length === 0 ? (
                  <p className="px-3 py-2 text-xs text-gray-400">Sin resultados para &ldquo;{searchCommand}&rdquo;</p>
                ) : (
                  filteredCommands.map((cmd) => (
                    <button
                      key={cmd.id}
                      type="button"
                      onMouseDown={() => handleCommandExecute(cmd)}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs text-white hover:bg-[#178FAF]/25 transition"
                    >
                      <span className="font-medium truncate">{cmd.label}</span>
                      <span className="ml-2 shrink-0 rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-[#F2C894]">
                        {cmd.category}
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <LanguageSwitcher compact />
            <Link
              href="/admin/control-center"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#60BEDA]/40 bg-[#60BEDA]/15 px-3.5 py-2 text-xs font-bold text-[#60BEDA] hover:bg-[#60BEDA]/25 transition"
            >
              <span>Control Center (16)</span>
            </Link>
            <Link
              href="/admin/growth-os"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500/25 transition"
            >
              <span>Growth OS (AI Ads)</span>
            </Link>
            <Link
              href="/admin/partner-distribution"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold text-white hover:border-[#F2C894] transition"
            >
              <span>Partner Distribution</span>
            </Link>
            <Link
              href="/admin/integrations"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/15 px-3.5 py-2 text-xs font-bold text-amber-200 hover:bg-amber-500/25 transition"
            >
              <span>Integrations Health</span>
            </Link>
            <button
              type="button"
              onClick={() => setAddPartnerWizardOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F2C894] px-4 py-2 text-xs font-extrabold text-[#0a1116] shadow-lg hover:bg-white transition"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>{t.admin.addPartnerBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => setQuickInviteModal(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/10 transition"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Invitar</span>
            </button>
            <Link
              href="/admin/revenue"
              className="rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/10 transition"
            >
              Revenue OS
            </Link>
            <Link
              href="/admin/alpha-vision"
              className="rounded-full border border-[#60BEDA]/40 bg-[#60BEDA]/10 px-3.5 py-2 text-xs font-bold text-[#60BEDA] hover:bg-[#60BEDA] hover:text-[#0a1116] transition"
            >
              Alpha Vision
            </Link>
            <Link
              href="/tutorial"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCCA8C]/40 bg-[#DCCA8C]/10 px-3.5 py-2 text-xs font-bold text-[#DCCA8C] hover:bg-[#DCCA8C] hover:text-[#0a1116] transition"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Guía Demo</span>
            </Link>
          </div>
        </div>

        {/* BARRA DE ACCESO DIRECTO A TODOS LOS PORTALES (PARA DEMO CON ANITA) */}
        <div className="mx-auto max-w-7xl mt-3 pt-3 border-t border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar text-[11px]">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#60BEDA] shrink-0 mr-1">
            Abrir Portales:
          </span>
          {[
            { label: "Pilot OS", href: "/pilot", icon: Wind },
            { label: "Instructor OS", href: "/instructor", icon: Bike },
            { label: "Tour Guide OS", href: "/provider/dashboard", icon: Building2 },
            { label: "Brand OS", href: "/brand/dashboard", icon: Store },
            { label: "Sponsor OS", href: "/sponsor/dashboard", icon: Tag },
            { label: "Partner Join", href: "/partners/join", icon: UserCheck },
            { label: "Founder Studio", href: "/onboarding/founder", icon: Rocket },
            { label: "Legal Center", href: "/admin/legal", icon: ShieldCheck },
            { label: "Form Builder", href: "/admin/forms", icon: FileCheck },
            { label: "Desktop Web App", href: "/app", icon: Compass },
          ].map((portal) => {
            const Icon = portal.icon;
            return (
              <Link
                key={portal.href}
                href={portal.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/35 px-3 py-1 font-semibold text-gray-200 hover:border-[#F2C894] hover:text-[#F2C894] transition whitespace-nowrap"
              >
                <Icon className="w-3 h-3 text-[#F2C894]" />
                <span>{portal.label}</span>
                <ExternalLink className="w-2.5 h-2.5 opacity-60" />
              </Link>
            );
          })}
        </div>
      </header>

      {toastMessage && (
        <div className="mx-auto max-w-7xl px-6 pt-4">
          <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/15 px-4 py-2.5 text-xs font-semibold text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* 11 GRANDES ÁREAS OPERATIVAS (SUPER ADMIN NAVIGATION) */}
      <div className="mx-auto max-w-7xl px-6 py-4 border-b border-white/10">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar text-xs font-bold">
          {[
            { id: "business_studio", label: "Business Studio", badge: "Tu Negocio", highlight: true },
            { id: "overview", label: "Executive Dashboard", badge: "Live" },
            { id: "checklist", label: "Control Maestro (32/32)", badge: "Puerta" },
            { id: "flujo_ecosistema", label: "Flujo Ecosistema (Diagrama)", isVisual: true },
            { id: "inbox", label: "Business Inbox", badge: inboxTasks.length },
            { id: "ciudades_voladeros", label: "Ciudades & Voladeros" },
            { id: "proveedores", label: "Proveedores & Personas" },
            { id: "tours_catalogo", label: "Catálogo & Imágenes (Editable)" },
            { id: "marketing_marcas", label: "Marcas & Banners" },
            { id: "salud_seguridad", label: "Salud & Seguridad" },
            { id: "finanzas", label: "Finanzas & Ledger" },
            { id: "whatsapp", label: "WhatsApp Inbox" },
            { id: "configuracion", label: "Feature Flags" },
          ].map((area) => (
            <button
              key={area.id}
              type="button"
              onClick={() => setActiveArea(area.id)}
              className={`px-4 py-2 rounded-2xl whitespace-nowrap transition flex items-center gap-2 ${
                activeArea === area.id
                  ? area.highlight
                    ? "bg-[#DCCA8C] text-[#0a1116] shadow-lg font-extrabold scale-102"
                    : "bg-white text-[#0a1116] shadow font-extrabold scale-102"
                  : "bg-[#0f1b22] text-gray-300 border border-white/10 hover:border-white/20"
              }`}
            >
              <span>{area.label}</span>
              {area.badge && (
                <span className={`px-2 py-0.5 rounded-full text-[10px] flex items-center justify-center font-bold ${
                  area.highlight
                    ? "bg-black text-[#DCCA8C]"
                    : "bg-red-500 text-white"
                }`}>
                  {area.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* CONTENIDO PRINCIPAL POR ÁREA */}
      <div className="mx-auto max-w-7xl px-6 py-8">

        {/* 0. UNIVERSAL BUSINESS STUDIO (TU NEGOCIO. TUS REGLAS.) */}
        {activeArea === "business_studio" && (
          <div className="space-y-6 animate-fadeIn">
            <BusinessStudioOverview
              onSelectModule={(moduleId) => {
                if (moduleId === "tours_catalogo" || moduleId === "ride_studio" || moduleId === "fly_studio") {
                  setActiveArea("tours_catalogo");
                } else if (moduleId === "revenue_studio") {
                  setActiveArea("finanzas");
                } else if (moduleId === "mi_equipo" || moduleId === "proveedores") {
                  setActiveArea("proveedores");
                } else if (moduleId === "marketing_marcas" || moduleId === "mis_marcas") {
                  setActiveArea("marketing_marcas");
                } else if (moduleId === "alianzas") {
                  router.push("/admin/partners");
                } else if (moduleId === "legal_seguridad") {
                  router.push("/admin/legal");
                } else if (moduleId === "formularios") {
                  router.push("/admin/forms");
                } else if (moduleId === "mi_empresa") {
                  router.push("/onboarding/founder");
                } else if (moduleId === "mis_recursos") {
                  setActiveArea("ciudades_voladeros");
                } else if (moduleId === "membresias") {
                  router.push("/club");
                } else if (moduleId === "website_studio") {
                  router.push("/admin/gateway");
                } else {
                  setActiveArea("overview");
                }
              }}
            />
          </div>
        )}

        {/* 0.1 EXECUTIVE DASHBOARD (EXACT MATCH TO IMAGE 6) */}
        {activeArea === "overview" && (
          <div className="space-y-6 text-xs animate-fadeIn max-w-3xl mx-auto">
            {/* Header Box Verde Forest */}
            <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-[#172B21] via-[#15271e] to-[#172B21] p-6 md:p-8 space-y-2 shadow-2xl">
              <span className="text-[10px] font-mono text-[#D1B77A] uppercase font-bold tracking-wider block">
                PLATFORM REVENUE · THIS MONTH
              </span>
              <div className="text-4xl md:text-5xl font-extrabold font-mono text-white tracking-tight">
                $38.420.000
              </div>
              <span className="text-xs text-gray-400 block pt-1">
                Demo revenue · Not GMV or profit
              </span>
            </div>

            {/* 4 Métricas Clave (Image 6) */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-[#0f1b22] p-5 space-y-1 shadow-md">
                <span className="text-gray-400 text-[11px] block">Recurring revenue</span>
                <span className="text-2xl font-extrabold font-mono text-white">$14.8M</span>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0f1b22] p-5 space-y-1 shadow-md">
                <span className="text-gray-400 text-[11px] block">Commissions</span>
                <span className="text-2xl font-extrabold font-mono text-[#D1B77A]">$18.2M</span>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0f1b22] p-5 space-y-1 shadow-md">
                <span className="text-gray-400 text-[11px] block">Active partners</span>
                <span className="text-2xl font-extrabold font-mono text-white">186</span>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0f1b22] p-5 space-y-1 shadow-md">
                <span className="text-gray-400 text-[11px] block">Club members</span>
                <span className="text-2xl font-extrabold font-mono text-[#88C7A4]">420</span>
              </div>
            </div>

            {/* Gráfico de Barras: Revenue Performance (Image 6) */}
            <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-6 shadow-xl">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-bold font-serif text-white">Revenue performance</h3>
                <span className="text-[11px] font-mono text-gray-400">$45M target</span>
              </div>

              <div className="h-56 flex items-end justify-between gap-3 pt-6 pb-2 px-2 border-b border-white/10">
                {[
                  { month: "Jul", valCop: 14000000, heightPct: 35 },
                  { month: "Aug", valCop: 17500000, heightPct: 42 },
                  { month: "Sep", valCop: 21800000, heightPct: 53 },
                  { month: "Oct", valCop: 29400000, heightPct: 72 },
                  { month: "Nov", valCop: 38420000, heightPct: 92, current: true },
                ].map((bar, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                    <span className="text-[10px] font-mono text-gray-400 opacity-0 group-hover:opacity-100 transition">
                      ${(bar.valCop / 1000000).toFixed(1)}M
                    </span>
                    <div
                      className={`w-full rounded-t-xl transition-all duration-500 ${
                        bar.current
                          ? "bg-[#2563EB] shadow-lg shadow-blue-500/20"
                          : "bg-[#1E3A8A] hover:bg-[#2563EB]/80"
                      }`}
                      style={{ height: `${bar.heightPct}%` }}
                    />
                    <span className={`text-[11px] font-mono font-bold ${bar.current ? "text-white" : "text-gray-400"}`}>
                      {bar.month}
                    </span>
                  </div>
                ))}
              </div>

              {/* Needs your attention (Image 6) */}
              <div className="pt-2">
                <span className="font-bold text-gray-300 block mb-2">Needs your attention</span>
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs text-gray-300 space-y-0.5">
                    <span className="text-white font-semibold">
                      3 provider approvals · 2 payment exceptions · 4 expiring documents
                    </span>
                    <p className="text-[11px] text-gray-400">
                      Accede directamente a la bandeja de excepciones para resolver cuellos de botella sin dispersión.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveArea("inbox")}
                    className="px-4 py-2 rounded-full bg-[#D1B77A] text-[#19201E] font-bold text-xs hover:bg-white transition shrink-0"
                  >
                    Abrir Inbox →
                  </button>
                </div>
              </div>
            </div>
            {/* LIVE BOOKINGS & ORDERS MONITOR */}
            <LiveBookingsDispatchPanel role="super_admin" />
          </div>
        )}

        {/* 1. CONTROL MAESTRO DE LANZAMIENTO (32 PUNTOS) */}
        {activeArea === "checklist" && (
          <LaunchControlMaster />
        )}

        {/* 2. FLUJO ECOSISTEMA (DIAGRAMA INTERACTIVO DE 8 NIVELES) */}
        {activeArea === "flujo_ecosistema" && (
          <MasterFlowVisualizer />
        )}

        {/* 3. BUSINESS INBOX (ADMINISTRACIÓN POR EXCEPCIONES) */}
        {activeArea === "inbox" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold font-serif">Bandeja Unificada de Excepciones</h2>
                <p className="text-xs text-gray-400">Atención prioritaria de cuellos de botella sin dispersión.</p>
              </div>
              <span className="text-xs font-mono text-gray-400">{inboxTasks.length} pendientes</span>
            </div>

            <div className="space-y-3">
              {inboxTasks.map((task) => (
                <div
                  key={task.id}
                  className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs shadow-lg"
                >
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        task.priority === "critical"
                          ? "bg-red-500/20 text-red-400 border border-red-500/30"
                          : task.priority === "high"
                          ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                          : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                      }`}>
                        {task.priority}
                      </span>
                      <span className="text-gray-400 text-[11px]">{task.time}</span>
                    </div>
                    <h3 className="font-bold text-sm text-white">{task.title}</h3>
                    <p className="text-gray-300 text-[11px]">Acción sugerida: {task.suggestedAction}</p>
                  </div>

                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleResolveTask(task.id)}
                      className="px-4 py-2 rounded-full bg-[#172B21] border border-white/15 text-white font-bold hover:bg-emerald-800 transition"
                    >
                      Resolver
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setInboxTasks((prev) =>
                          prev.map((t) =>
                            t.id === task.id ? { ...t, priority: "critical", status: "escalated" } : t
                          )
                        );
                        showToast(`Tarea "${task.title}" escalada al responsable operativo con prioridad crítica.`);
                      }}
                      className="px-4 py-2 rounded-full bg-white/10 text-gray-300 font-bold hover:bg-white/20 transition"
                    >
                      {task.status === "escalated" ? "Escalada ✓" : "Escalar"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. CIUDADES & VOLADEROS */}
        {activeArea === "ciudades_voladeros" && (
          <div className="space-y-6 text-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold font-serif">Gestor Geográfico de Ciudades & Voladeros</h2>
                <p className="text-gray-400">Supervisión meteorológica y autorización humana de despegues (AGENTS.md).</p>
              </div>
              <button
                type="button"
                onClick={() => setAddZoneOpen((v) => !v)}
                className="px-4 py-2 rounded-full bg-[#F2C894] text-[#0a1116] font-bold self-start sm:self-auto hover:bg-white transition"
              >
                {addZoneOpen ? "Cerrar Formulario" : "+ Registrar Voladero / Pista"}
              </button>
            </div>

            {addZoneOpen && (
              <form
                onSubmit={handleCreateFlightZone}
                className="rounded-3xl border border-[#F2C894]/35 bg-[#0f1b22] p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
              >
                <div>
                  <label className="block mb-1 text-gray-300 font-semibold">Nombre Voladero / Pista *</label>
                  <input
                    type="text"
                    required
                    value={newZoneForm.name}
                    onChange={(e) => setNewZoneForm({ ...newZoneForm, name: e.target.value })}
                    placeholder="Ej: Voladero Roldanillo"
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-gray-300 font-semibold">Ciudad / Región *</label>
                  <input
                    type="text"
                    required
                    value={newZoneForm.municipality}
                    onChange={(e) => setNewZoneForm({ ...newZoneForm, municipality: e.target.value })}
                    placeholder="Ej: Valle del Cauca"
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-gray-300 font-semibold">Altitud / Viento Base</label>
                  <input
                    type="text"
                    value={newZoneForm.altitude}
                    onChange={(e) => setNewZoneForm({ ...newZoneForm, altitude: e.target.value })}
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-emerald-500 py-2.5 px-4 font-extrabold text-[#0a1116] hover:bg-emerald-400"
                >
                  Guardar Zona
                </button>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {flightZones.map((zone) => (
                <div
                  key={zone.id}
                  className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5 space-y-4 shadow-lg"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono text-[#DCCA8C] uppercase font-bold">{zone.municipality}</span>
                      <h3 className="text-base font-bold text-white mt-0.5">{zone.name}</h3>
                      <p className="text-gray-400 text-[11px]">Altitud: {zone.altitude}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase ${
                      zone.windStatus === "ideal"
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                        : zone.windStatus === "moderate"
                        ? "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                        : "bg-red-500/20 text-red-400 border border-red-500/30"
                    }`}>
                      {zone.windStatus}
                    </span>
                  </div>

                  <div className="p-3 rounded-2xl bg-black/40 border border-white/5 space-y-1">
                    <div className="flex items-center gap-1.5 text-gray-300">
                      <Wind className="w-3.5 h-3.5 text-[#60BEDA]" />
                      <span className="font-mono text-[11px]">Viento: {zone.windSpeed}</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-gray-400 pt-1">
                      <span>Vuelos hoy: {zone.dailyFlights}</span>
                      <span>Decisión: Piloto en pista</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="text-[11px] text-gray-300 font-bold">
                      {zone.humanAuthorized ? "Vuelos Habilitados" : "Operación Suspendida"}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleToggleZoneAuth(zone.id)}
                      className={`px-3 py-1.5 rounded-full text-[10px] font-bold transition ${
                        zone.humanAuthorized
                          ? "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30"
                          : "bg-red-500/20 text-red-400 hover:bg-red-500/30"
                      }`}
                    >
                      {zone.humanAuthorized ? "Suspender" : "Habilitar"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. PROVEEDORES & PERSONAS */}
        {activeArea === "proveedores" && (
          <div className="space-y-6 text-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold font-serif">Red de Proveedores & Prestadores Certificados</h2>
                <p className="text-gray-400">Verificación de credenciales, SOAT, pólizas y comisiones.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/admin/partners"
                  className="px-4 py-2 rounded-full border border-white/20 bg-white/5 text-white font-bold hover:bg-white/10"
                >
                  Partner Activation Center
                </Link>
                <Link
                  href="/partners/join"
                  className="px-4 py-2 rounded-full bg-[#F2C894] text-[#0a1116] font-bold"
                >
                  + Nuevo Onboarding
                </Link>
              </div>
            </div>

            {/* Solicitudes Reales de Aliados (Sincronizado con /partners/join y /admin/partners) */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#F2C894] uppercase font-mono">
                Solicitudes en Vivo desde /partners/join ({livePartnerApps.length})
              </h3>
              {livePartnerApps.map((app) => (
                <div
                  key={app.id}
                  className="rounded-3xl border border-[#F2C894]/25 bg-[#0f1b22] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-lg"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#60BEDA]/20 px-2 py-0.5 text-[10px] font-bold uppercase text-[#60BEDA]">
                        {app.role}
                      </span>
                      <h4 className="font-bold text-sm text-white">{app.businessName || app.fullName}</h4>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          app.status === "approved_active"
                            ? "bg-emerald-500/20 text-emerald-300"
                            : "bg-amber-500/20 text-amber-300"
                        }`}
                      >
                        {app.status === "approved_active" ? "APROBADO ACTIVO" : "POR APROBAR"}
                      </span>
                    </div>
                    <p className="text-gray-300 text-[11px]">
                      Contacto: <strong>{app.fullName}</strong> · {app.city} · {app.primaryOfferTitle} ({formatCop(app.primaryOfferPriceCop)})
                    </p>
                    <p className="text-gray-400 font-mono text-[10px]">
                      Plan: {app.selectedPlan.toUpperCase()} · Banco: {app.bankName} · Docs: {app.documentsSubmitted.length} adjuntos
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    {app.status !== "approved_active" && (
                      <button
                        type="button"
                        onClick={() => handleApproveLiveApplication(app.id)}
                        className="px-4 py-2 rounded-full bg-emerald-500 text-[#0a1116] font-extrabold hover:bg-emerald-400 transition"
                      >
                        ✓ Aprobar y Activar
                      </button>
                    )}
                    <Link
                      href="/admin/partners"
                      className="px-4 py-2 rounded-full bg-white/10 text-white font-bold hover:bg-white/20 transition"
                    >
                      Revisar Documentos
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-sm font-bold text-gray-400 uppercase font-mono">
                Operadores Base de la Red ({providersList.length})
              </h3>
              {providersList.map((prov) => (
                <div
                  key={prov.id}
                  className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-lg"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-sm text-white">{prov.name}</h3>
                      {prov.verified ? (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                          VERIFICADO
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-bold border border-amber-500/30">
                          PENDIENTE APROBACIÓN
                        </span>
                      )}
                    </div>
                    <p className="text-gray-400 text-[11px]">
                      {prov.type} · {prov.city} · {prov.activePilots} instructores/pilotos asignados
                    </p>
                    <p className="text-emerald-400 font-mono text-[10px]">
                      Comisión: {prov.commissionRate}% {prov.commissionRate === 15 ? "(Orgánico Marketplace)" : "(Referido Directo)"}
                    </p>
                  </div>

                  <div className="flex gap-2 shrink-0">
                    {!prov.verified && (
                      <button
                        type="button"
                        onClick={() => handleApproveProvider(prov.id)}
                        className="px-4 py-2 rounded-full bg-emerald-600 text-white font-bold hover:bg-emerald-500 transition"
                      >
                        Aprobar y Activar
                      </button>
                    )}
                    <Link
                      href="/provider/dashboard"
                      className="px-4 py-2 rounded-full bg-white/10 text-gray-300 font-bold hover:bg-white/20 transition"
                    >
                      Ver Provider OS
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. CATÁLOGO, IMÁGENES & TOURS (FULL EDITABLE STUDIO) */}
        {activeArea === "tours_catalogo" && (
          <div className="space-y-6">
            <SuperAdminCatalogEditor />
          </div>
        )}

        {/* 7. MARCAS & BANNERS + APROBACIÓN DE PATROCINIOS EN VIVO */}
        {activeArea === "marketing_marcas" && (
          <div className="space-y-6 text-xs">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <div>
                <h2 className="text-xl font-bold font-serif">Marcas, Patrocinios por Experiencia &amp; Banners</h2>
                <p className="text-gray-400">Aprueba patrocinios para Tours, Clases de Moto o Vuelos; los sellos aparecen en vivo en /tours y /explore.</p>
              </div>
              <div className="flex gap-2">
                <Link
                  href="/sponsorships"
                  className="px-4 py-2 rounded-full border border-white/20 bg-white/5 text-white font-bold hover:bg-white/10"
                >
                  Sponsorship Marketplace
                </Link>
                <Link
                  href="/brand/dashboard"
                  className="px-4 py-2 rounded-full bg-[#F2C894] text-[#0a1116] font-extrabold hover:bg-white"
                >
                  Abrir Brand OS
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {liveSponsorships.map((deal) => (
                <div key={deal.id} className="p-5 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-3 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] text-[#60BEDA] font-mono font-bold uppercase">{deal.targetType}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                        deal.status === "active"
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-amber-500/20 text-amber-300"
                      }`}>
                        {deal.status === "active" ? "ACTIVO EN WEB" : "POR APROBAR"}
                      </span>
                    </div>
                    <h3 className="font-bold text-sm text-white">{deal.sponsorBrandName}</h3>
                    <p className="text-gray-300 text-[11px]">{deal.targetTitle}</p>
                    <p className="text-emerald-300 text-[11px]">🏆 {deal.badgeText}</p>
                    <p className="font-mono text-[#F2C894] font-bold">{formatCop(deal.budgetCop)}</p>
                  </div>
                  <div className="pt-2 border-t border-white/10 flex gap-2">
                    {deal.status !== "active" ? (
                      <button
                        type="button"
                        onClick={() => handleToggleSponsorshipStatus(deal, "active")}
                        className="flex-1 rounded-full bg-emerald-500 py-2 font-extrabold text-[#0a1116] hover:bg-emerald-400"
                      >
                        ✓ Aprobar y Activar
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleToggleSponsorshipStatus(deal, "proposed")}
                        className="flex-1 rounded-full border border-white/15 bg-white/5 py-2 font-bold text-gray-300 hover:bg-white/10"
                      >
                        Pausar Sello
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 8. SALUD & SEGURIDAD */}
        {activeArea === "salud_seguridad" && (
          <div className="space-y-6 text-xs">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold font-serif">Health & Safety Passport Center</h2>
                <p className="text-gray-400">Gestión de fichas médicas individuales con estricta segregación y RLS.</p>
              </div>
              <Link
                href="/health-pass"
                className="px-4 py-2 rounded-full bg-[#F2C894] text-[#0a1116] font-bold"
              >
                Ver Formulario Health Pass
              </Link>
            </div>

            <div className="p-6 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-4">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5" />
                <span>Seguridad de Datos Sensibles (Ley 1581 Colombia)</span>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Los datos médicos de participantes no se sincronizan con herramientas comerciales (GHL, Analytics, WhatsApp).
                El acceso está restringido exclusivamente al piloto o instructor asignado el día de la experiencia.
              </p>
              <div className="flex gap-4 pt-2 font-mono text-[11px] text-gray-400">
                <span>Total Fichas Seguras: 1,420</span>
                <span>Incidentes: 0</span>
                <span>Fugas de datos: 0 (Auditado)</span>
              </div>
            </div>
          </div>
        )}

        {/* 9. FINANZAS & LEDGER */}
        {activeArea === "finanzas" && (
          <div className="space-y-6 text-xs">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold font-serif">Finanzas, Split Payments & Ledger Inmutable</h2>
                <p className="text-gray-400">Transacciones Wompi, comisiones de plataforma y lotes de liquidación.</p>
              </div>
              <Link
                href="/admin/revenue"
                className="px-4 py-2 rounded-full bg-[#F2C894] text-[#0a1116] font-bold"
              >
                Ver Revenue Intelligence Completo
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-1">
                <span className="text-[10px] text-gray-400 uppercase font-bold">GMV Total Procesado</span>
                <p className="text-2xl font-bold font-mono text-white">{formatCop(125400000)}</p>
                <p className="text-[10px] text-emerald-400">+18% este mes</p>
              </div>
              <div className="p-5 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-1">
                <span className="text-[10px] text-gray-400 uppercase font-bold">Comisiones Plataforma (15%/8%)</span>
                <p className="text-2xl font-bold font-mono text-[#DCCA8C]">{formatCop(18810000)}</p>
                <p className="text-[10px] text-gray-400">Retención neta</p>
              </div>
              <div className="p-5 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-1">
                <span className="text-[10px] text-gray-400 uppercase font-bold">Lotes Liquidados a Proveedores</span>
                <p className="text-2xl font-bold font-mono text-emerald-400">{formatCop(106590000)}</p>
                <p className="text-[10px] text-gray-400">0 dispersiones pendientes</p>
              </div>
            </div>
          </div>
        )}

        {/* 10. WHATSAPP INBOX (INTERACTIVO) */}
        {activeArea === "whatsapp" && (
          <div className="space-y-6 text-xs">
            <div>
              <h2 className="text-xl font-bold font-serif">Bandeja Unificada de WhatsApp Business</h2>
              <p className="text-gray-400">Conversaciones comerciales y operativas mediante Meta Cloud API. Responde o alterna Bot / Asesor humano.</p>
            </div>

            <div className="space-y-4">
              {waChats.map((chat) => (
                <div key={chat.id} className="p-5 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-3">
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <div>
                      <p className="font-bold text-white text-sm">{chat.phone} ({chat.name})</p>
                      <p className="text-gray-300 text-xs mt-0.5">&ldquo;{chat.lastMsg}&rdquo;</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setWaChats((prev) =>
                          prev.map((c) =>
                            c.id === chat.id ? { ...c, mode: c.mode === "bot" ? "human" : "bot" } : c
                          )
                        );
                        showToast(`Conversación con ${chat.name} asignada a ${chat.mode === "bot" ? "Asesor Humano" : "Bot IA"}.`);
                      }}
                      className={`px-3 py-1 rounded-full font-bold text-[10px] ${
                        chat.mode === "bot"
                          ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                          : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                      }`}
                    >
                      {chat.mode === "bot" ? "Bot Respondiendo (Clic: Tomar Control)" : "Asesor Humano Activo"}
                    </button>
                  </div>

                  {chat.replies.length > 0 && (
                    <div className="space-y-1.5 pl-3 border-l-2 border-[#F2C894]/40">
                      {chat.replies.map((r, i) => (
                        <p key={i} className="text-[11px] text-emerald-300">
                          <strong>Anita / Equipo:</strong> {r}
                        </p>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder={`Responder a ${chat.name} por WhatsApp...`}
                      value={waDrafts[chat.id] || ""}
                      onChange={(e) => setWaDrafts({ ...waDrafts, [chat.id]: e.target.value })}
                      className="flex-1 rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const text = (waDrafts[chat.id] || "").trim();
                        if (!text) return;
                        setWaChats((prev) =>
                          prev.map((c) =>
                            c.id === chat.id ? { ...c, mode: "human", replies: [...c.replies, text] } : c
                          )
                        );
                        setWaDrafts({ ...waDrafts, [chat.id]: "" });
                        showToast(`Respuesta enviada a ${chat.name} (${chat.phone}).`);
                      }}
                      className="rounded-xl bg-[#F2C894] px-4 py-2 font-extrabold text-[#0a1116] hover:bg-white"
                    >
                      Enviar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 11. FEATURE FLAGS */}
        {activeArea === "configuracion" && (
          <div className="space-y-6 text-xs">
            <div>
              <h2 className="text-xl font-bold font-serif">Feature Flags & Seguridad del Sistema</h2>
              <p className="text-gray-400">Interruptores de módulos en tiempo de ejecución sin redespliegue.</p>
            </div>

            <div className="p-6 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-4">
              {featureFlags.map((flag) => (
                <div key={flag.id} className="flex justify-between items-center gap-4 border-b border-white/5 pb-3 last:border-b-0 last:pb-0">
                  <div>
                    <h4 className="font-bold text-white">{flag.name}</h4>
                    <p className="text-gray-400 text-[11px]">{flag.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggleFlag(flag.id)}
                    className={`px-3.5 py-1.5 rounded-full font-bold font-mono text-[10px] transition shrink-0 ${
                      flag.enabled
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30"
                        : "bg-red-500/20 text-red-300 border border-red-500/30 hover:bg-red-500/30"
                    }`}
                  >
                    {flag.enabled ? "HABILITADO" : "PAUSADO"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* ADD NEW PARTNER GUIDED WIZARD MODAL (NUEVO ALIADO) */}
      {addPartnerWizardOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <AddNewPartnerWizard
            onClose={() => setAddPartnerWizardOpen(false)}
            onCreated={(partner) => {
              showToast(`Aliado "${partner.partnerName}" (${partner.lifecycleState}) registrado.`);
            }}
          />
        </div>
      )}

      {/* MODAL UNIVERSAL INVITATION WIZARD */}
      {quickInviteModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-[#0f1b22] border border-white/20 rounded-3xl p-6 text-xs space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-base font-bold font-serif">Invitación Rápida de Colaborador</h3>
              <button
                type="button"
                onClick={() => setQuickInviteModal(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {!inviteSuccess ? (
              <form onSubmit={handleSendInvite} className="space-y-4">
                <div>
                  <span className="block mb-1 text-gray-400">Nombre del Colaborador:</span>
                  <input
                    type="text"
                    required
                    value={inviteeName}
                    onChange={(e) => setInviteeName(e.target.value)}
                    placeholder="Ej: Daniel Osorio"
                    className="w-full rounded-xl bg-black/40 border border-white/10 p-2.5 text-white placeholder-gray-500"
                  />
                </div>

                <div>
                  <span className="block mb-1 text-gray-400">Rol a Desempeñar:</span>
                  <select
                    value={inviteeRole}
                    onChange={(e) => setInviteeRole(e.target.value)}
                    className="w-full rounded-xl bg-black/40 border border-white/10 p-2.5 text-white"
                  >
                    <option value="pilot">Piloto Tándem (Skyfly)</option>
                    <option value="instructor">Instructor de Moto (Cero a Cien)</option>
                    <option value="guide">Guía de Rutas y Tours</option>
                    <option value="brand">Representante de Marca / Tienda</option>
                    <option value="sponsor">Patrocinador / Anunciante Oficial</option>
                  </select>
                </div>

                <div>
                  <span className="block mb-1 text-gray-400">WhatsApp / Teléfono Móvil:</span>
                  <input
                    type="tel"
                    required
                    value={inviteeContact}
                    onChange={(e) => setInviteeContact(e.target.value)}
                    placeholder="+57 300 000 0000"
                    className="w-full rounded-xl bg-black/40 border border-white/10 p-2.5 text-white placeholder-gray-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#F2C894] text-[#0a1116] font-bold shadow-lg hover:bg-white transition"
                >
                  Generar y Enviar Enlace Seguro
                </button>
              </form>
            ) : (
              <div className="space-y-4 py-2">
                <div className="text-center space-y-1.5">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <p className="font-bold text-white text-sm">¡Enlace de Invitación Listo!</p>
                  <p className="text-gray-300 text-xs">
                    Envía este enlace a <strong>{inviteeName}</strong> para que llene sus licencias, precios, cuenta bancaria y documentos:
                  </p>
                </div>
                <div className="rounded-xl bg-black/60 border border-white/15 p-3 font-mono text-[11px] text-[#F2C894] break-all">
                  {(typeof window !== "undefined" ? window.location.origin : "https://anitaxfly-phi.vercel.app") + generatedInviteUrl}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const full = (typeof window !== "undefined" ? window.location.origin : "https://anitaxfly-phi.vercel.app") + generatedInviteUrl;
                      navigator.clipboard?.writeText(full);
                      showToast("Enlace copiado al portapapeles.");
                    }}
                    className="rounded-full bg-white/10 py-2.5 font-bold text-white hover:bg-white/20"
                  >
                    Copiar Enlace
                  </button>
                  <Link
                    href={generatedInviteUrl || "/partners/join"}
                    onClick={() => setQuickInviteModal(false)}
                    className="rounded-full bg-[#F2C894] py-2.5 text-center font-extrabold text-[#0a1116] hover:bg-white"
                  >
                    Probar Registro →
                  </Link>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setInviteSuccess(false);
                    setInviteeName("");
                    setInviteeContact("");
                    setGeneratedInviteUrl("");
                  }}
                  className="w-full text-center text-[11px] text-gray-400 hover:text-white pt-1"
                >
                  + Generar otra invitación
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
