"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Compass,
  Building2,
  Flag,
  Bike,
  Wind,
  MapPin,
  Users,
  ShieldCheck,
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
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  DollarSign,
  Upload,
  Check,
  Zap,
  Sliders,
  Laptop,
  Smartphone,
  Tablet,
  Eye,
  FileSpreadsheet,
  Plus,
  Send,
  Lock,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { formatCop } from "@/lib/domain/types";
import {
  OnboardingSpace,
  OnboardingModuleId,
  OnboardingModuleState,
  calculateOnboardingProgress,
  createDelegationInvite,
  DelegationInvite,
  DelegateRole,
  extractStructuredCatalogFromText,
  evaluateContentCompleteness,
  evaluateDualLaunchGates,
} from "@/lib/domain/onboarding-engine";

export default function FounderBusinessLaunchStudioPage() {
  const [currentSpace, setCurrentSpace] = useState<OnboardingSpace>("configuracion");
  const [activeModuleModal, setActiveModuleModal] = useState<OnboardingModuleId | null>(null);

  // Assisted Import Modal
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [importText, setImportText] = useState("");
  const [extractedProposals, setExtractedProposals] = useState<any[]>([]);

  // Collaborative Delegation Modal
  const [delegateModalOpen, setDelegateModalOpen] = useState(false);
  const [delegateName, setDelegateName] = useState("");
  const [delegateEmail, setDelegateEmail] = useState("");
  const [delegateRole, setDelegateRole] = useState<DelegateRole>("accountant");
  const [delegateModules, setDelegateModules] = useState<OnboardingModuleId[]>(["empresa"]);
  const [delegations, setDelegations] = useState<DelegationInvite[]>([
    {
      inviteId: "inv-01",
      delegateName: "Dra. Natalia Gómez",
      delegateEmail: "natalia@asesoresjuridicos.co",
      delegateRole: "legal_adviser",
      assignedModules: ["legal"],
      invitedBy: "Anita (Fundadora)",
      expiresAt: "2026-12-05T00:00:00Z",
      status: "pending",
    },
    {
      inviteId: "inv-02",
      delegateName: "Carlos Restrepo",
      delegateEmail: "carlos@contadores.co",
      delegateRole: "accountant",
      assignedModules: ["empresa", "pagos"],
      invitedBy: "Anita (Fundadora)",
      expiresAt: "2026-12-05T00:00:00Z",
      status: "accepted",
    },
  ]);

  // Preview Switcher State
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile" | "tablet">("desktop");
  const [previewPersona, setPreviewPersona] = useState<"guest" | "club_member" | "moto_student" | "fly_customer">("club_member");

  // Dual Launch Gates State
  const [businessLaunchApproved, setBusinessLaunchApproved] = useState(false);
  const [technicalGateApproved, setTechnicalGateApproved] = useState(false);

  // Canonical Form Inputs
  const [legalName, setLegalName] = useState("Ride or Fly S.A.S. (Cero a Cien × Skyfly)");
  const [nit, setNit] = useState("901.849.201-4");
  const [bankAccount, setBankAccount] = useState("Bancolombia Ahorros 912-882104-55");
  const [primaryBrandName, setPrimaryBrandName] = useState("Cero a Cien × Skyfly");
  const [hasLogo, setHasLogo] = useState(true);
  const [coursesCount, setCoursesCount] = useState(4);
  const [flightsCount, setFlightsCount] = useState(3);
  const [voladerosCount, setVoladerosCount] = useState(3);
  const [hasLegalConsent, setHasLegalConsent] = useState(true);

  // 16 Business Modules State
  const [modules, setModules] = useState<Record<OnboardingModuleId, OnboardingModuleState>>({
    empresa: { id: "empresa", title: "Mi Empresa", category: "core", isMandatory: true, status: "configurado", completionScore: 100 },
    marcas: { id: "marcas", title: "Mis Marcas", category: "core", isMandatory: true, status: "configurado", completionScore: 100 },
    ride: { id: "ride", title: "RIDE Studio", category: "operations", isMandatory: true, status: "configurado", completionScore: 100 },
    fly: { id: "fly", title: "FLY Studio", category: "operations", isMandatory: true, status: "configurado", completionScore: 100 },
    tours: { id: "tours", title: "Tours & Rutas", category: "operations", isMandatory: false, status: "en_progreso", completionScore: 60 },
    equipo: { id: "equipo", title: "Mi Equipo", category: "operations", isMandatory: true, status: "en_progreso", completionScore: 75 },
    recursos: { id: "recursos", title: "Equipos & Motos", category: "operations", isMandatory: false, status: "guardado", completionScore: 50 },
    tienda: { id: "tienda", title: "Mi Tienda", category: "commercial", isMandatory: false, status: "guardado", completionScore: 40 },
    partners: { id: "partners", title: "Alianzas & Marcas", category: "commercial", isMandatory: false, status: "guardado", completionScore: 50 },
    membresias: { id: "membresias", title: "Membresías Club", category: "commercial", isMandatory: true, status: "configurado", completionScore: 100 },
    comercial: { id: "comercial", title: "Comisiones & Tarifas", category: "commercial", isMandatory: true, status: "aprobado", completionScore: 100 },
    legal: { id: "legal", title: "Legal & Seguridad", category: "compliance", isMandatory: true, status: "configurado", completionScore: 100 },
    pagos: { id: "pagos", title: "Mis Pagos", category: "compliance", isMandatory: true, status: "en_progreso", completionScore: 70 },
    canales: { id: "canales", title: "Canales & WhatsApp", category: "growth", isMandatory: false, status: "guardado", completionScore: 50 },
    website: { id: "website", title: "Website & App CMS", category: "growth", isMandatory: true, status: "configurado", completionScore: 100 },
    lanzamiento: { id: "lanzamiento", title: "Centro de Lanzamiento", category: "core", isMandatory: true, status: "pendiente_revision", completionScore: 80 },
  });

  const progress = useMemo(() => calculateOnboardingProgress(modules), [modules]);

  const completenessAudit = useMemo(() => {
    return evaluateContentCompleteness({
      legalName,
      nit,
      hasLogo,
      coursesCount,
      flightsCount,
      voladerosCount,
      hasLegalConsent,
      hasBankInfo: Boolean(bankAccount),
    });
  }, [legalName, nit, hasLogo, coursesCount, flightsCount, voladerosCount, hasLegalConsent, bankAccount]);

  const dualGates = useMemo(() => {
    return evaluateDualLaunchGates(businessLaunchApproved, technicalGateApproved, completenessAudit.issues);
  }, [businessLaunchApproved, technicalGateApproved, completenessAudit.issues]);

  const handleRunExtract = () => {
    if (!importText.trim()) return;
    const extracted = extractStructuredCatalogFromText(importText);
    setExtractedProposals(extracted);
  };

  const handleMergeProposals = () => {
    setCoursesCount((prev) => prev + extractedProposals.length);
    alert(`¡Éxito! Se han incorporado ${extractedProposals.length} servicios al catálogo de Cero a Cien.`);
    setImportModalOpen(false);
    setImportText("");
    setExtractedProposals([]);
  };

  const handleCreateDelegation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!delegateName || !delegateEmail) return;

    const newInvite = createDelegationInvite(
      delegateName,
      delegateEmail,
      delegateRole,
      delegateModules,
      "Anita (Fundadora)"
    );

    setDelegations((prev) => [...prev, newInvite]);
    setDelegateModalOpen(false);
    setDelegateName("");
    setDelegateEmail("");
    alert(`Invitación de colaboración segura enviada a ${delegateEmail} con acceso exclusivo a los módulos seleccionados.`);
  };

  return (
    <div className="min-h-screen bg-[#19201E] text-[#FCFBF7] font-sans pb-24">
      <DemoDisclaimerStrip context="Founder Business Launch Studio · Ride or Fly × Alpha Vision Method LLC." />

      {/* TOP HEADER */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#172B21]/95 backdrop-blur-xl px-6 py-4 shadow-xl">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#D1B77A] text-[#172B21] flex items-center justify-center font-bold text-lg shadow-md border border-[#D1B77A]/40">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg md:text-xl font-bold font-serif text-white">Founder Launch Studio</h1>
                <span className="rounded-full bg-[#88C7A4]/20 text-[#88C7A4] border border-[#88C7A4]/30 px-2.5 py-0.5 text-[10px] font-mono font-bold">
                  {progress.overallPercentage}% COMPLETADO
                </span>
              </div>
              <p className="text-xs text-gray-400">
                Bienvenida, Anita. Construye el futuro de tu negocio.
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setImportModalOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-black/40 border border-white/15 text-xs text-gray-200 hover:text-white hover:border-[#D1B77A] transition flex items-center gap-1.5"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-[#D1B77A]" /> Importar Todo
            </button>
            <button
              type="button"
              onClick={() => setDelegateModalOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-black/40 border border-white/15 text-xs text-gray-200 hover:text-white hover:border-[#88C7A4] transition flex items-center gap-1.5"
            >
              <Users className="w-3.5 h-3.5 text-[#88C7A4]" /> Delegar Tareas
            </button>
            <Link
              href="/admin/super"
              className="px-4 py-2 rounded-xl bg-[#D1B77A] text-[#172B21] font-bold text-xs hover:bg-[#c4a96b] transition flex items-center gap-1.5 shadow-md"
            >
              Super Admin <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* 5 PRINCIPAL SPACES TABS (SECTION 06) */}
      <div className="border-b border-white/10 bg-[#12221A] px-6 py-2">
        <div className="mx-auto max-w-7xl flex items-center gap-2 overflow-x-auto no-scrollbar">
          {[
            { id: "configuracion", label: "Mi Configuración", icon: Sliders, badge: "16 Módulos" },
            { id: "equipo", label: "Mi Equipo & Delegación", icon: Users, badge: `${delegations.length} Invitados` },
            { id: "plataforma", label: "Mi Plataforma (Live Preview)", icon: Eye, badge: "Desktop / Móvil" },
            { id: "alpha_vision", label: "Alpha Vision Progress", icon: Sparkles, badge: "7 Tracks" },
            { id: "lanzamiento", label: "Mi Lanzamiento (Go-Live)", icon: Rocket, badge: dualGates.canGoLive ? "LISTO" : "PENDIENTE" },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = currentSpace === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCurrentSpace(tab.id as any)}
                className={`px-4 py-2 rounded-2xl whitespace-nowrap transition flex items-center gap-2 text-xs font-semibold ${
                  isActive
                    ? "bg-[#D1B77A] text-[#172B21] font-bold shadow-lg"
                    : "bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                  isActive ? "bg-black text-[#D1B77A]" : "bg-black/40 text-gray-400"
                }`}>
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* ==================================================== */}
        {/* SPACE 1: MI CONFIGURACIÓN (16 MÓDULOS EMPRESARIALES) */}
        {/* ==================================================== */}
        {currentSpace === "configuracion" && (
          <div className="space-y-8 animate-fadeIn">
            {/* Banner de bienvenida Anita */}
            <div className="rounded-3xl border border-[#D1B77A]/30 bg-gradient-to-r from-[#172B21] via-[#20392C] to-[#172B21] p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[url('https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center opacity-20 pointer-events-none" />
              <div className="max-w-2xl space-y-3 relative z-10">
                <span className="text-[10px] font-mono text-[#D1B77A] uppercase font-bold tracking-widest block">
                  ADVENTURE OS · FOUNDER EXPERIENCE
                </span>
                <h2 className="text-2xl md:text-4xl font-serif font-bold text-white leading-tight">
                  Bienvenida, Anita. Hoy comenzamos a construir el futuro de tu negocio.
                </h2>
                <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                  Aquí podrás configurar tus marcas, experiencias, equipo, productos y toda la información necesaria para poner en marcha tu nueva plataforma. Alpha Vision se encargará de acompañarte en la parte tecnológica.
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <span className="text-xs text-[#88C7A4] font-mono flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> {progress.mandatoryCompletedCount} de {progress.mandatoryTotalCount} módulos obligatorios listos
                  </span>
                </div>
              </div>
            </div>

            {/* Grid de 16 Módulos */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold font-serif text-white uppercase tracking-wider">
                  Módulos de Configuración de Negocio (16)
                </h3>
                <span className="text-[11px] font-mono text-gray-400">
                  Autosave activo · Sincronización continua
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { id: "empresa", title: "01. Mi Empresa", desc: "NIT, RUT y Cuenta Bancaria", icon: Building2, status: modules.empresa.status },
                  { id: "marcas", title: "02. Mis Marcas", desc: "Cero a Cien, Skyfly y Paleta", icon: Flag, status: modules.marcas.status },
                  { id: "ride", title: "03. RIDE Studio", desc: "Cursos, motos y pistas", icon: Bike, status: modules.ride.status },
                  { id: "fly", title: "04. FLY Studio", desc: "Vuelos tándem y voladeros", icon: Wind, status: modules.fly.status },
                  { id: "tours", title: "05. Tours & Rutas", desc: "Itinerarios y guías de ruta", icon: MapPin, status: modules.tours.status },
                  { id: "equipo", title: "06. Mi Equipo", desc: "Pilotos FAI e instructores", icon: Users, status: modules.equipo.status },
                  { id: "recursos", title: "07. Equipos & Motos", desc: "Flota, paracaídas y taller", icon: Package, status: modules.recursos.status },
                  { id: "tienda", title: "08. Mi Tienda", desc: "Jerseys, cascos y accesorios", icon: ShoppingBag, status: modules.tienda.status },
                  { id: "partners", title: "09. Alianzas & Marcas", desc: "Concesionarios y marcas", icon: Handshake, status: modules.partners.status },
                  { id: "membresias", title: "10. Membresías Club", desc: "Explorer $0 y Club $29.900", icon: Crown, status: modules.membresias.status },
                  { id: "comercial", title: "11. Comisiones", desc: "Take-rate dual (10%/4%)", icon: Percent, status: modules.comercial.status },
                  { id: "legal", title: "12. Legal & Seguridad", desc: "Términos, Ley 1581 y pólizas", icon: FileText, status: modules.legal.status },
                  { id: "pagos", title: "13. Mis Pagos", desc: "Wompi, Whop y liquidaciones", icon: CreditCard, status: modules.pagos.status },
                  { id: "canales", title: "14. Canales", desc: "WhatsApp Oficial y Meta", icon: MessageSquare, status: modules.canales.status },
                  { id: "website", title: "15. Website & App", desc: "CMS visual y hero media", icon: Globe, status: modules.website.status },
                  { id: "lanzamiento", title: "16. Lanzamiento", desc: "Auditoría final y Go-Live", icon: Rocket, status: modules.lanzamiento.status },
                ].map((m) => {
                  const Icon = m.icon;
                  const isDone = m.status === "configurado" || m.status === "aprobado";
                  return (
                    <div
                      key={m.id}
                      onClick={() => setActiveModuleModal(m.id as any)}
                      className="cursor-pointer group rounded-2xl border border-white/10 bg-[#172B21]/80 hover:bg-[#172B21] hover:border-[#D1B77A] p-4 transition space-y-3 shadow-lg flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between">
                        <div className="w-9 h-9 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center text-[#D1B77A] group-hover:scale-105 transition">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                          isDone
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                            : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                        }`}>
                          {m.status.toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white group-hover:text-[#D1B77A] transition">{m.title}</h4>
                        <p className="text-[11px] text-gray-400 mt-0.5 line-clamp-1">{m.desc}</p>
                      </div>
                      <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-400 group-hover:text-white">
                        <span>Configurar</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* SPACE 2: MI EQUIPO & DELEGACIÓN COLABORATIVA         */}
        {/* ==================================================== */}
        {currentSpace === "equipo" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] font-mono text-[#88C7A4] font-bold uppercase">
                  CENTRO DE COLABORACIÓN Y DELEGACIÓN
                </span>
                <h2 className="text-xl font-bold font-serif text-white">Equipo e Invitaciones con Acceso Acotado</h2>
                <p className="text-xs text-gray-400 mt-0.5">
                  Anita no tiene que llenar todo sola. Invita a tu contador, abogado o jefe de pista a completar únicamente su sección.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setDelegateModalOpen(true)}
                className="px-4 py-2.5 rounded-xl bg-[#88C7A4] text-[#172B21] font-bold text-xs hover:bg-[#78b393] transition flex items-center gap-1.5 self-start md:self-auto shadow-lg"
              >
                <Plus className="w-4 h-4" /> Asignar Nueva Tarea
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {delegations.map((del) => (
                <div key={del.inviteId} className="p-4 rounded-2xl bg-[#172B21] border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-white">{del.delegateName}</h4>
                      <p className="text-[11px] text-gray-400">{del.delegateEmail}</p>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                      ROL: {del.delegateRole.toUpperCase()}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
                    <span className="text-[10px] font-mono text-gray-400 block">Módulos Asignados (Acceso Restringido):</span>
                    <div className="flex flex-wrap gap-1.5">
                      {del.assignedModules.map((mod) => (
                        <span key={mod} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-white">
                          /{mod}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-gray-400 font-mono pt-1">
                    <span>Expira: {new Date(del.expiresAt).toLocaleDateString()}</span>
                    <span className="text-emerald-400 font-bold">ESTADO: {del.status.toUpperCase()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* SPACE 3: MI PLATAFORMA (LIVE PREVIEW STUDIO)        */}
        {/* ==================================================== */}
        {currentSpace === "plataforma" && (
          <div className="space-y-6 animate-fadeIn">
            {/* Toolbar Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#172B21] border border-white/10">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white">Dispositivo:</span>
                <div className="flex rounded-xl bg-black/40 p-1 border border-white/10">
                  <button
                    type="button"
                    onClick={() => setPreviewDevice("desktop")}
                    className={`p-1.5 rounded-lg text-xs flex items-center gap-1 ${
                      previewDevice === "desktop" ? "bg-[#D1B77A] text-[#172B21] font-bold" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <Laptop className="w-3.5 h-3.5" /> Desktop
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewDevice("tablet")}
                    className={`p-1.5 rounded-lg text-xs flex items-center gap-1 ${
                      previewDevice === "tablet" ? "bg-[#D1B77A] text-[#172B21] font-bold" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <Tablet className="w-3.5 h-3.5" /> Tablet
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewDevice("mobile")}
                    className={`p-1.5 rounded-lg text-xs flex items-center gap-1 ${
                      previewDevice === "mobile" ? "bg-[#D1B77A] text-[#172B21] font-bold" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" /> Móvil
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white">Visualizar como:</span>
                <select
                  value={previewPersona}
                  onChange={(e) => setPreviewPersona(e.target.value as any)}
                  className="bg-black/40 border border-white/15 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#D1B77A]"
                >
                  <option value="guest">Visitante no registrado</option>
                  <option value="club_member">Miembro Ride or Fly Club (Tarifas con descuento)</option>
                  <option value="moto_student">Estudiante Academia Cero a Cien</option>
                  <option value="fly_customer">Pasajero Tándem Skyfly</option>
                </select>
              </div>
            </div>

            {/* Embedded Live Preview Container */}
            <div className={`mx-auto transition-all duration-300 rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-black ${
              previewDevice === "mobile"
                ? "max-w-sm h-[680px]"
                : previewDevice === "tablet"
                ? "max-w-2xl h-[700px]"
                : "w-full h-[720px]"
            }`}>
              <iframe
                src="/explore"
                title="Live Platform Preview"
                className="w-full h-full border-none"
              />
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* SPACE 4: ALPHA VISION TECHNICAL PROGRESS CENTER      */}
        {/* ==================================================== */}
        {currentSpace === "alpha_vision" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="border-b border-white/10 pb-4">
              <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase">
                CENTRO DE PROGRESO TÉCNICO · ALPHA VISION METHOD LLC
              </span>
              <h2 className="text-xl font-bold font-serif text-white">Estado de la Infraestructura en Tiempo Real</h2>
              <p className="text-xs text-gray-400 mt-0.5">
                Claridad absoluta entre lo que le corresponde a Anita y lo que Alpha Vision está ejecutando en backend.
              </p>
            </div>

            {/* 3 Columns: Mis Pendientes vs Pendientes Alpha Vision vs Terceros */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              {/* Mis Pendientes (Anita) */}
              <div className="p-5 rounded-2xl bg-[#172B21] border border-[#88C7A4]/40 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#88C7A4]" /> Mis Pendientes (Anita)
                  </h4>
                  <span className="text-[10px] font-mono text-[#88C7A4] font-bold">1 PENDIENTE</span>
                </div>
                <div className="space-y-2">
                  <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-white">Confirmar tarifas oficiales</div>
                      <div className="text-[10px] text-gray-400">Catálogo Cero a Cien ($620k)</div>
                    </div>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-white">Autorizar WhatsApp Business</div>
                      <div className="text-[10px] text-amber-400">Acceso a Meta Business Manager</div>
                    </div>
                    <span className="text-[10px] font-mono text-amber-400">ACCIÓN REQUERIDA</span>
                  </div>
                </div>
              </div>

              {/* Pendientes Alpha Vision */}
              <div className="p-5 rounded-2xl bg-[#172B21] border border-indigo-500/40 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-indigo-400" /> Alpha Vision Method
                  </h4>
                  <span className="text-[10px] font-mono text-indigo-400 font-bold">ACTIVO</span>
                </div>
                <div className="space-y-2">
                  <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-white">Supabase Migrations</div>
                      <div className="text-[10px] text-emerald-400">10 Migraciones / 100+ Tablas</div>
                    </div>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-white">Vitest Automated Suites</div>
                      <div className="text-[10px] text-emerald-400">53 Pruebas 100% Pasadas</div>
                    </div>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-white">Vercel Edge Deployment</div>
                      <div className="text-[10px] text-emerald-400">89 Rutas Compiladas</div>
                    </div>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                </div>
              </div>

              {/* Pendientes de Terceros */}
              <div className="p-5 rounded-2xl bg-[#172B21] border border-amber-500/40 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white flex items-center gap-1.5">
                    <CreditCard className="w-4 h-4 text-amber-400" /> Terceros & Pasarelas
                  </h4>
                  <span className="text-[10px] font-mono text-amber-400 font-bold">GATE C</span>
                </div>
                <div className="space-y-2">
                  <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-white">Wompi Merchant KYC</div>
                      <div className="text-[10px] text-amber-300">En revisión por Bancolombia</div>
                    </div>
                    <span className="text-[10px] font-mono text-gray-400">EN COLA</span>
                  </div>
                  <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-white">Meta WhatsApp WABA</div>
                      <div className="text-[10px] text-amber-300">Aprobación de plantillas HSM</div>
                    </div>
                    <span className="text-[10px] font-mono text-gray-400">EN COLA</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* SPACE 5: MI LANZAMIENTO (GO-LIVE & DUAL GATES)       */}
        {/* ==================================================== */}
        {currentSpace === "lanzamiento" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="border-b border-white/10 pb-4">
              <span className="text-[10px] font-mono text-[#D1B77A] font-bold uppercase">
                CENTRO DE LANZAMIENTO Y APROBACIÓN DE COMPUERTAS
              </span>
              <h2 className="text-xl md:text-2xl font-bold font-serif text-white">
                Tu próxima gran aventura comienza aquí.
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">
                Para activar ventas reales con dinero en vivo, se requiere la doble aprobación: Comercial (Anita) y Técnica (Alpha Vision).
              </p>
            </div>

            {/* Content Completeness Guardian Audit */}
            <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-3">
              <h4 className="text-xs font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#88C7A4]" /> Content Completeness Guardian
              </h4>
              {completenessAudit.issues.length === 0 ? (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300">
                  ¡Excelente! Todos los requisitos obligatorios de contenido de Cero a Cien y Skyfly han sido completados.
                </div>
              ) : (
                <div className="space-y-2">
                  {completenessAudit.issues.map((iss, i) => (
                    <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        {iss.severity === "blocker" ? (
                          <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                        )}
                        <span className="text-gray-200">{iss.friendlyMessage}</span>
                      </div>
                      <Link href={iss.actionRoute} className="text-[10px] font-mono text-[#D1B77A] hover:underline shrink-0">
                        Completar
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* DUAL GATES BOX */}
            <div className="p-6 rounded-3xl bg-[#172B21] border border-[#D1B77A]/40 space-y-6 shadow-2xl">
              <h3 className="text-sm font-bold font-serif text-white">Compuertas de Lanzamiento a Producción</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Gate 1: Business Approval Anita */}
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">Compuerta 1: Aprobación Comercial (Anita)</span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                      businessLaunchApproved ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-500/20 text-amber-300"
                    }`}>
                      {businessLaunchApproved ? "APROBADA" : "PENDIENTE"}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-400">
                    Confirmo que los precios, cursos de Cero a Cien, vuelos de Skyfly y términos comerciales han sido revisados y autorizo su puesta en marcha.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBusinessLaunchApproved(!businessLaunchApproved)}
                    className={`w-full py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
                      businessLaunchApproved
                        ? "bg-emerald-500 text-black hover:bg-emerald-400"
                        : "bg-[#D1B77A] text-[#172B21] hover:bg-[#c4a96b]"
                    }`}
                  >
                    {businessLaunchApproved ? "Aprobación Comercial Firmada ✓" : "Firmar Aprobación Comercial"}
                  </button>
                </div>

                {/* Gate 2: Alpha Vision Technical Gate */}
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">Compuerta 2: Compuerta Técnica (Alpha Vision)</span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                      technicalGateApproved ? "bg-emerald-500/20 text-emerald-300" : "bg-indigo-500/20 text-indigo-300"
                    }`}>
                      {technicalGateApproved ? "CERTIFICADA" : "VERIFICADA PARA STAGING"}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-400">
                    53 pruebas pasadas, 89 rutas estables, RLS activo y protección de datos de salud en vigor.
                  </p>
                  <button
                    type="button"
                    onClick={() => setTechnicalGateApproved(!technicalGateApproved)}
                    className="w-full py-2.5 rounded-xl bg-indigo-500 text-white font-bold text-xs hover:bg-indigo-400 transition"
                  >
                    {technicalGateApproved ? "Certificación Técnica Lista ✓" : "Certificar Compuerta Técnica"}
                  </button>
                </div>
              </div>

              {/* Status Banner */}
              <div className={`p-4 rounded-2xl border flex items-center justify-between ${
                dualGates.canGoLive
                  ? "bg-emerald-500/20 border-emerald-500 text-emerald-200"
                  : "bg-black/60 border-white/10 text-gray-300"
              }`}>
                <div>
                  <div className="font-bold text-sm">
                    {dualGates.canGoLive ? "¡Plataforma Habilitada para Ventas en Producción!" : "Lanzamiento en Modo Preview Controlado"}
                  </div>
                  <div className="text-xs text-gray-400 mt-0.5">
                    {dualGates.canGoLive
                      ? "Ambas compuertas han sido firmadas. Las transacciones comerciales reales están activadas."
                      : "La navegación, catálogo y reservas en staging están activas; pasarelas de dinero en vivo en espera de Gate C."}
                  </div>
                </div>
                {dualGates.canGoLive && (
                  <Sparkles className="w-6 h-6 text-emerald-400 animate-pulse" />
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ==================================================== */}
      {/* MODAL: ASSISTED IMPORT (SECTION 08)                  */}
      {/* ==================================================== */}
      {importModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#172B21] border border-white/20 rounded-3xl max-w-2xl w-full p-6 space-y-4 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-[#D1B77A]" />
                <h3 className="font-serif font-bold text-white text-base">Importar Todo Inteligentemente</h3>
              </div>
              <button
                type="button"
                onClick={() => setImportModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-gray-300">
              Pega aquí el texto de un folleto, PDF o lista de precios. Nuestro motor estructurará las propuestas para que tú solo tengas que confirmar o corregir antes de guardar en el catálogo.
            </p>

            <textarea
              rows={4}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="Ejemplo:
Experiencia Cero a Cien: $620.000 COP
Programa Cero a Cien con moto propia: $2.600.000
Vuelo Panorámico Skyfly San Félix: $240.000"
              className="w-full bg-black/50 border border-white/15 rounded-2xl p-3 text-xs text-white focus:outline-none focus:border-[#D1B77A] font-mono"
            />

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleRunExtract}
                className="px-4 py-2 bg-[#D1B77A] text-[#172B21] font-bold text-xs rounded-xl hover:bg-[#c4a96b] transition"
              >
                Estructurar y Detectar Precios
              </button>
            </div>

            {extractedProposals.length > 0 && (
              <div className="space-y-3 pt-2 border-t border-white/10">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">Servicios Detectados ({extractedProposals.length}):</span>
                  <span className="text-[10px] text-amber-300 font-mono">Requiere Confirmación</span>
                </div>
                <div className="max-h-48 overflow-y-auto space-y-2">
                  {extractedProposals.map((prop, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between text-xs">
                      <div>
                        <div className="font-semibold text-white">{prop.courseName}</div>
                        <div className="text-[10px] text-gray-400">{prop.durationHours} horas estimadas</div>
                      </div>
                      <div className="font-mono font-bold text-[#88C7A4]">
                        {formatCop(prop.estimatedPriceCop)}
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleMergeProposals}
                  className="w-full py-2.5 bg-emerald-500 text-black font-bold text-xs rounded-xl hover:bg-emerald-400 transition"
                >
                  Confirmar e Incorporar al Catálogo Oficial
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODAL: COLLABORATIVE DELEGATION (SECTION 20 & 21)    */}
      {/* ==================================================== */}
      {delegateModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <form onSubmit={handleCreateDelegation} className="bg-[#172B21] border border-white/20 rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[#88C7A4]" />
                <h3 className="font-serif font-bold text-white text-base">Delegar Tarea con Acceso Acotado</h3>
              </div>
              <button
                type="button"
                onClick={() => setDelegateModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-gray-300">
              La persona invitada recibirá un enlace exclusivo y solo podrá ver y editar los módulos que tú le autorices.
            </p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-gray-400 mb-1">Nombre Completo</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Dr. Andrés Jurado"
                  value={delegateName}
                  onChange={(e) => setDelegateName(e.target.value)}
                  className="w-full bg-black/50 border border-white/15 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#88C7A4]"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-1">Correo Electrónico</label>
                <input
                  type="email"
                  required
                  placeholder="andres@ejemplo.com"
                  value={delegateEmail}
                  onChange={(e) => setDelegateEmail(e.target.value)}
                  className="w-full bg-black/50 border border-white/15 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#88C7A4]"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-1">Rol Operativo</label>
                <select
                  value={delegateRole}
                  onChange={(e) => setDelegateRole(e.target.value as any)}
                  className="w-full bg-black/50 border border-white/15 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#88C7A4]"
                >
                  <option value="accountant">Contador (Módulos Empresa & Pagos)</option>
                  <option value="legal_adviser">Asesor Jurídico (Módulo Legal & Pólizas)</option>
                  <option value="academy_manager">Jefe de Academia (Módulo RIDE & Cursos)</option>
                  <option value="pilot">Piloto Federado (Módulo FLY & Voladeros)</option>
                  <option value="designer">Diseñador (Módulo Marcas & Website CMS)</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={() => setDelegateModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs text-gray-300 hover:text-white"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#88C7A4] text-[#172B21] font-bold text-xs hover:bg-[#78b393] transition flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" /> Enviar Invitación
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
