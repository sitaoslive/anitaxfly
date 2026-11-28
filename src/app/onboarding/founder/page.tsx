"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Compass,
  Building2,
  Flag,
  Bike,
  Wind,
  Users,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  DollarSign,
  FileText,
  Upload,
  Check,
  Zap,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { formatCop } from "@/lib/domain/types";

interface FounderOnboardingState {
  // Step 1: Legal
  legalName: string;
  nit: string;
  rutUploaded: boolean;
  bankName: string;
  accountType: string;
  accountNumber: string;
  // Step 2: Brands
  primaryBrand: string;
  brandColors: {
    forest: string;
    champagne: string;
    sage: string;
  };
  hasLogo: boolean;
  // Step 3: Catalogs & Locations
  voladeros: string[];
  trackLocations: string[];
  initialCoursesCount: number;
  initialFlightsCount: number;
  // Step 4: Team
  invitedPilots: string[];
  invitedInstructors: string[];
  newInviteName: string;
  newInviteRole: "pilot" | "instructor";
  newInvitePhone: string;
  // Step 5: Commercial & Dual Take-rate
  providerProMonthlyCop: number;
  clubMembershipCop: number;
  alphaVisionRecoveryActive: boolean;
  // Step 6: Launch
  checklistConfirmed: boolean;
}

export default function FounderOnboardingPage() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const [state, setState] = useState<FounderOnboardingState>({
    legalName: "Ride or Fly S.A.S. (En estructuración)",
    nit: "901.849.201-4",
    rutUploaded: true,
    bankName: "Bancolombia",
    accountType: "Ahorros",
    accountNumber: "912-882104-55",
    primaryBrand: "Cero a Cien × Skyfly",
    brandColors: {
      forest: "#172B21",
      champagne: "#D1B77A",
      sage: "#88C7A4",
    },
    hasLogo: true,
    voladeros: ["San Félix (Bello/Medellín)", "Cañón del Chicamocha (Santander)", "Sopó (Cundinamarca)"],
    trackLocations: ["Territorio Moto Pista Medellín", "Pista Off-Road Llanogrande"],
    initialCoursesCount: 4,
    initialFlightsCount: 3,
    invitedPilots: ["Capitán Carlos Mendoza", "Andrea Restrepo"],
    invitedInstructors: ["Mateo Gaviria", "Sebastián Henao"],
    newInviteName: "",
    newInviteRole: "pilot",
    newInvitePhone: "",
    providerProMonthlyCop: 79900,
    clubMembershipCop: 29900,
    alphaVisionRecoveryActive: true,
    checklistConfirmed: true,
  });

  const steps = [
    { number: 1, title: "Entidad Legal", desc: "NIT, RUT y Cuenta Bancaria", icon: Building2 },
    { number: 2, title: "Marcas & ADN", desc: "Cero a Cien, Skyfly y Paleta", icon: Flag },
    { number: 3, title: "Catálogo & Sedes", desc: "Voladeros, pistas y cursos", icon: Wind },
    { number: 4, title: "Equipo & Pilotos", desc: "Instructores y staff FAI", icon: Users },
    { number: 5, title: "Modelo Comercial", desc: "Comisión dual y Alpha Vision", icon: DollarSign },
    { number: 6, title: "Lanzamiento", desc: "Auditoría final y activación", icon: Sparkles },
  ];

  const handleAddTeamMember = () => {
    if (!state.newInviteName.trim()) return;
    if (state.newInviteRole === "pilot") {
      setState((prev) => ({
        ...prev,
        invitedPilots: [...prev.invitedPilots, prev.newInviteName],
        newInviteName: "",
        newInvitePhone: "",
      }));
    } else {
      setState((prev) => ({
        ...prev,
        invitedInstructors: [...prev.invitedInstructors, prev.newInviteName],
        newInviteName: "",
        newInvitePhone: "",
      }));
    }
  };

  const handleCompleteLaunch = async () => {
    setIsSaving(true);
    try {
      // Disparar sincronización hacia el backend y n8n
      await fetch("/api/n8n/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventType: "founder.onboarding.completed",
          entityId: "anita-onboarding-01",
          data: {
            legalName: state.legalName,
            nit: state.nit,
            primaryBrand: state.primaryBrand,
            pilotsCount: state.invitedPilots.length,
            instructorsCount: state.invitedInstructors.length,
            voladeros: state.voladeros,
            completedAt: new Date().toISOString(),
          },
        }),
      }).catch(() => {});

      setIsCompleted(true);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#19201E] text-[#F7F5EE] py-10 px-4 sm:px-6 font-sans">
      <DemoDisclaimerStrip context="Founder Onboarding Wizard · Configuración Guiada Inicial de Negocio para Anita." />

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#172B21] border border-[#D1B77A]/40 flex items-center justify-center text-[#D1B77A] font-bold text-lg shadow-lg">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-[#D1B77A] font-bold tracking-widest uppercase">
                ADVENTURE OS · FOUNDER STUDIO
              </span>
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-white">
                Bienvenida, Anita. Configuremos tu Ecosistema.
              </h1>
            </div>
          </div>

          <Link
            href="/admin/super"
            className="text-xs text-gray-400 hover:text-white transition flex items-center gap-1 self-start md:self-auto"
          >
            Ir a Super Admin <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Stepper Bar */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
          {steps.map((s) => {
            const Icon = s.icon;
            const isCurrent = currentStep === s.number;
            const isDone = currentStep > s.number || isCompleted;
            return (
              <button
                key={s.number}
                type="button"
                onClick={() => setCurrentStep(s.number)}
                className={`p-3 rounded-2xl text-left border transition ${
                  isCurrent
                    ? "bg-[#D1B77A] text-[#172B21] border-[#D1B77A] shadow-lg font-bold"
                    : isDone
                    ? "bg-[#172B21] text-[#88C7A4] border-[#88C7A4]/30 hover:border-[#88C7A4]"
                    : "bg-white/5 text-gray-400 border-white/5 hover:border-white/10"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono font-bold">PASO 0{s.number}</span>
                  {isDone ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Icon className="w-3.5 h-3.5 opacity-60" />
                  )}
                </div>
                <div className="text-xs font-semibold truncate">{s.title}</div>
                <div className="text-[10px] opacity-75 truncate">{s.desc}</div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Step Content */}
        {!isCompleted ? (
          <div className="bg-[#172B21]/90 rounded-3xl border border-white/15 p-6 md:p-8 shadow-2xl backdrop-blur-md space-y-6">
            {/* PASO 1: Entidad Legal */}
            {currentStep === 1 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-white/10 pb-4">
                  <h2 className="text-xl font-bold font-serif text-white">01. Estructura Legal y Financiera</h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Configura la persona jurídica titular para la recaudación mediante Wompi, liquidaciones bancarias y facturación electrónica.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-gray-400 font-mono mb-1">Razón Social / Titular</label>
                    <input
                      type="text"
                      value={state.legalName}
                      onChange={(e) => setState({ ...state, legalName: e.target.value })}
                      className="w-full bg-black/40 border border-white/15 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#D1B77A]"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 font-mono mb-1">NIT / Cédula de Ciudadanía</label>
                    <input
                      type="text"
                      value={state.nit}
                      onChange={(e) => setState({ ...state, nit: e.target.value })}
                      className="w-full bg-black/40 border border-white/15 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#D1B77A]"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 font-mono mb-1">Banco Receptor de Liquidaciones</label>
                    <input
                      type="text"
                      value={state.bankName}
                      onChange={(e) => setState({ ...state, bankName: e.target.value })}
                      className="w-full bg-black/40 border border-white/15 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#D1B77A]"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 font-mono mb-1">Número de Cuenta</label>
                    <input
                      type="text"
                      value={state.accountNumber}
                      onChange={(e) => setState({ ...state, accountNumber: e.target.value })}
                      className="w-full bg-black/40 border border-white/15 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#D1B77A]"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-black/30 border border-dashed border-[#88C7A4]/40 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-[#88C7A4]" />
                    <div>
                      <div className="text-xs font-bold text-white">RUT Actualizado (PDF)</div>
                      <div className="text-[10px] text-gray-400">Verificado: Responsable de IVA régimen común</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                    ADJUNTADO
                  </span>
                </div>
              </div>
            )}

            {/* PASO 2: Marcas & Identidad */}
            {currentStep === 2 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-white/10 pb-4">
                  <h2 className="text-xl font-bold font-serif text-white">02. Identidad de Marcas y Universo Visual</h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Ride or Fly integra dos mundos complementarios bajo el sistema de diseño Adventure Editorial Luxury.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Bike className="w-4 h-4 text-[#88C7A4]" />
                        <span className="text-xs font-bold text-white">Cero a Cien Academy</span>
                      </div>
                      <span className="text-[10px] font-mono text-[#88C7A4]">RIDE</span>
                    </div>
                    <p className="text-[11px] text-gray-300">
                      Tierra, exploración, asfalto y off-road. Formación técnica en moto de principiante a avanzado.
                    </p>
                    <div className="flex gap-2">
                      <div className="w-6 h-6 rounded-full bg-[#172B21] border border-white/20" title="Forest #172B21" />
                      <div className="w-6 h-6 rounded-full bg-[#88C7A4]" title="Sage #88C7A4" />
                      <div className="w-6 h-6 rounded-full bg-[#19201E]" title="Carbon #19201E" />
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Wind className="w-4 h-4 text-[#BCDCE8]" />
                        <span className="text-xs font-bold text-white">Skyfly Paragliding</span>
                      </div>
                      <span className="text-[10px] font-mono text-[#BCDCE8]">FLY</span>
                    </div>
                    <p className="text-[11px] text-gray-300">
                      Cielo, aire y libertad. Vuelos panorámicos tándem y expediciones térmicas en los mejores voladeros.
                    </p>
                    <div className="flex gap-2">
                      <div className="w-6 h-6 rounded-full bg-[#BCDCE8]" title="Sky #BCDCE8" />
                      <div className="w-6 h-6 rounded-full bg-[#D1B77A]" title="Champagne #D1B77A" />
                      <div className="w-6 h-6 rounded-full bg-[#F5F2E9]" title="Ivory #F5F2E9" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* PASO 3: Catálogo & Sedes */}
            {currentStep === 3 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-white/10 pb-4">
                  <h2 className="text-xl font-bold font-serif text-white">03. Voladeros Oficiales y Pistas Autorizadas</h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Ubicaciones físicas verificadas con coordenadas de despegue y aterrizaje para operaciones reales.
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <span className="text-[10px] font-mono text-[#D1B77A] uppercase font-bold block">
                    VOLADEROS ACTIVOS SKYFLY
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {state.voladeros.map((v, i) => (
                      <div key={i} className="p-3 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
                        <span className="font-semibold text-white">{v}</span>
                        <Check className="w-3.5 h-3.5 text-[#88C7A4]" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 text-xs pt-2">
                  <span className="text-[10px] font-mono text-[#88C7A4] uppercase font-bold block">
                    PISTAS & CIRCUITOS CERO A CIEN
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {state.trackLocations.map((t, i) => (
                      <div key={i} className="p-3 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
                        <span className="font-semibold text-white">{t}</span>
                        <Check className="w-3.5 h-3.5 text-[#88C7A4]" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* PASO 4: Equipo & Pilotos */}
            {currentStep === 4 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-white/10 pb-4">
                  <h2 className="text-xl font-bold font-serif text-white">04. Equipo Operativo y Pilotos FAI</h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Invita a los primeros profesionales certificados con acceso restringido a sus cockpits operativos.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="md:col-span-1">
                    <label className="block text-gray-400 font-mono mb-1">Nombre Completo</label>
                    <input
                      type="text"
                      placeholder="Ej. Juan Pérez"
                      value={state.newInviteName}
                      onChange={(e) => setState({ ...state, newInviteName: e.target.value })}
                      className="w-full bg-black/40 border border-white/15 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-[#D1B77A]"
                    />
                  </div>

                  <div className="md:col-span-1">
                    <label className="block text-gray-400 font-mono mb-1">Rol Operativo</label>
                    <select
                      value={state.newInviteRole}
                      onChange={(e) => setState({ ...state, newInviteRole: e.target.value as any })}
                      className="w-full bg-black/40 border border-white/15 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-[#D1B77A]"
                    >
                      <option value="pilot">Piloto Tándem (Skyfly Cockpit)</option>
                      <option value="instructor">Instructor de Moto (Cero a Cien OS)</option>
                    </select>
                  </div>

                  <div className="md:col-span-1 flex items-end">
                    <button
                      type="button"
                      onClick={handleAddTeamMember}
                      className="w-full py-2 bg-[#D1B77A] text-[#172B21] rounded-xl font-bold text-xs hover:bg-[#c4a96b] transition"
                    >
                      + Invitar al Equipo
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                    <span className="text-[10px] font-mono text-[#D1B77A] font-bold uppercase">
                      PILOTOS TÁNDEM ({state.invitedPilots.length})
                    </span>
                    {state.invitedPilots.map((p, idx) => (
                      <div key={idx} className="flex items-center justify-between py-1 border-b border-white/5">
                        <span className="text-gray-200">{p}</span>
                        <span className="text-[10px] text-emerald-400 font-mono">Licencia FAI OK</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                    <span className="text-[10px] font-mono text-[#88C7A4] font-bold uppercase">
                      INSTRUCTORES CERO A CIEN ({state.invitedInstructors.length})
                    </span>
                    {state.invitedInstructors.map((ins, idx) => (
                      <div key={idx} className="flex items-center justify-between py-1 border-b border-white/5">
                        <span className="text-gray-200">{ins}</span>
                        <span className="text-[10px] text-emerald-400 font-mono">Certificado Instructor</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* PASO 5: Modelo Comercial */}
            {currentStep === 5 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-white/10 pb-4">
                  <h2 className="text-xl font-bold font-serif text-white">05. Comisiones Duales y Alianza Tecnológica</h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Reglas transparentes de take-rate según la procedencia del cliente y tracking automatizado de la alianza con Alpha Vision.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-1">
                    <span className="text-[10px] font-mono text-gray-400 font-bold uppercase">ADVENTURE PARTNER</span>
                    <div className="text-lg font-bold text-white">$0 / mes</div>
                    <div className="text-[11px] text-[#88C7A4]">18% Marketplace · 8% Directo</div>
                  </div>

                  <div className="p-4 rounded-2xl bg-black/40 border border-[#D1B77A]/50 space-y-1">
                    <span className="text-[10px] font-mono text-[#D1B77A] font-bold uppercase">ADVENTURE PRO</span>
                    <div className="text-lg font-bold text-white">$79.900 COP / mes</div>
                    <div className="text-[11px] text-[#D1B77A]">10% Marketplace · 4% Directo</div>
                  </div>

                  <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-1">
                    <span className="text-[10px] font-mono text-gray-400 font-bold uppercase">ADVENTURE BUSINESS</span>
                    <div className="text-lg font-bold text-white">$249.900 COP / mes</div>
                    <div className="text-[11px] text-gray-300">6% Marketplace · 2% Directo</div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-gradient-to-r from-[#172B21] to-[#201d33] border border-indigo-500/30 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-indigo-400" /> Alianza Alpha Vision Method LLC
                    </div>
                    <div className="text-[11px] text-gray-300 mt-0.5">
                      Fase de Recuperación Activa: Participación del 8% al 50% según línea hasta alcanzar $60.000.000 COP.
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-1 rounded bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30">
                    CONECTADO
                  </span>
                </div>
              </div>
            )}

            {/* PASO 6: Lanzamiento & Auditoría */}
            {currentStep === 6 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-white/10 pb-4">
                  <h2 className="text-xl font-bold font-serif text-white">06. Verificación Final de Lanzamiento</h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Confirmación de los 32 puntos de control operacional, seguridad aérea, privacidad y conciliación.
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <label className="flex items-start gap-3 p-3 rounded-2xl bg-black/30 border border-white/10 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={state.checklistConfirmed}
                      onChange={(e) => setState({ ...state, checklistConfirmed: e.target.checked })}
                      className="mt-1 rounded text-[#D1B77A] focus:ring-0"
                    />
                    <div>
                      <span className="font-bold text-white block">
                        Confirmo que las tarifas, pólizas de seguro y políticas legales han sido revisadas.
                      </span>
                      <span className="text-[11px] text-gray-400">
                        La autorización de vuelos y entrenamientos dependerá siempre del checklist humano en voladero y pista.
                      </span>
                    </div>
                  </label>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                  <div className="text-xs">
                    <div className="font-bold text-emerald-300">Ecosistema Listo para Despliegue en Producción</div>
                    <div className="text-[11px] text-gray-300">
                      Al hacer clic abajo, se sincronizará la configuración inicial en el Super Admin Cockpit.
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <button
                type="button"
                disabled={currentStep === 1}
                onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-300 hover:text-white transition disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" /> Anterior
              </button>

              {currentStep < 6 ? (
                <button
                  type="button"
                  onClick={() => setCurrentStep((prev) => Math.min(6, prev + 1))}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-[#D1B77A] text-[#172B21] hover:bg-[#c4a96b] transition flex items-center gap-2 shadow-lg"
                >
                  Siguiente <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!state.checklistConfirmed || isSaving}
                  onClick={handleCompleteLaunch}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-emerald-500 text-black hover:bg-emerald-400 transition flex items-center gap-2 shadow-lg disabled:opacity-40"
                >
                  {isSaving ? "Activando Ecosistema..." : "Completar Onboarding y Lanzar"} <Sparkles className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Success Screen */
          <div className="bg-[#172B21] rounded-3xl border border-[#D1B77A]/40 p-8 text-center space-y-6 shadow-2xl animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-[#D1B77A]/20 border border-[#D1B77A] text-[#D1B77A] flex items-center justify-center mx-auto text-2xl">
              <Sparkles className="w-8 h-8" />
            </div>

            <div className="space-y-2 max-w-md mx-auto">
              <h2 className="text-2xl font-bold font-serif text-white">¡Ecosistema Configurado con Éxito!</h2>
              <p className="text-xs text-gray-300 leading-relaxed">
                Anita, tu plataforma Ride or Fly está lista. Todos los voladeros, marcas, tarifas de membresía y cockpits de pilotos han sido sincronizados.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <Link
                href="/admin/super"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#D1B77A] text-[#172B21] font-bold text-xs hover:bg-[#c4a96b] transition shadow-lg text-center"
              >
                Abrir Super Admin Cockpit
              </Link>
              <Link
                href="/admin/studio"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-black/40 border border-white/20 text-white font-bold text-xs hover:bg-black/60 transition text-center"
              >
                Abrir Business Studio (Tu Negocio)
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
