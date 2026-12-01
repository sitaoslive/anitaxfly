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
  Package,
  Crown,
  Handshake,
  Percent,
  FileText,
  Globe,
  Bell,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Search,
  Sparkles,
  Plus,
  Sliders,
  DollarSign,
  X,
  Lock,
} from "lucide-react";

export interface BusinessStudioModule {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  route?: string;
  badge?: string;
  badgeColor?: string;
}

export function BusinessStudioOverview({
  onSelectModule,
}: {
  onSelectModule?: (moduleId: string) => void;
}) {
  const [activeModuleModal, setActiveModuleModal] = useState<string | null>(null);
  const [approvalDrawerOpen, setApprovalDrawerOpen] = useState(false);
  const [approvalFeedback, setApprovalFeedback] = useState<string | null>(null);

  const [pendingApprovals, setPendingApprovals] = useState([
    {
      id: "appr-01",
      category: "Piloto Tándem",
      title: "Chicamocha Sky Team · Licencia FAI y Póliza SOAT",
      applicant: "Capitán Carlos Mendoza",
      time: "Hace 20 min",
      status: "pending",
    },
    {
      id: "appr-02",
      category: "Curso Moto",
      title: "Actualización de tarifa: Experiencia Cero a Cien ($620.000 COP)",
      applicant: "Anita (Fundadora)",
      time: "Hace 1 hora",
      status: "pending",
    },
    {
      id: "appr-03",
      category: "Documento Legal",
      title: "Consentimiento informado de vuelo tándem San Félix v2.1",
      applicant: "Asesoría Jurídica",
      time: "Hace 3 horas",
      status: "pending",
    },
  ]);

  const handleApprovalAction = (id: string, title: string, action: "approved" | "reviewed") => {
    setPendingApprovals((prev) => prev.filter((item) => item.id !== id));
    setApprovalFeedback(
      action === "approved"
        ? `Aprobado y publicado: ${title}`
        : `Enviado a revisión con comentarios: ${title}`
    );
    setTimeout(() => setApprovalFeedback(null), 3500);
  };

  const modules: BusinessStudioModule[] = [
    {
      id: "mi_empresa",
      title: "Mi empresa",
      subtitle: "Información legal y financiera",
      icon: Building2,
      route: "/onboarding/founder",
      badge: "NIT / RUT",
    },
    {
      id: "mis_marcas",
      title: "Mis marcas",
      subtitle: "Identidad visual y contenido",
      icon: Flag,
      route: "/admin/gateway",
      badge: "Cero a Cien · Skyfly",
    },
    {
      id: "ride_studio",
      title: "RIDE Studio",
      subtitle: "Cursos, motos y experiencias",
      icon: Bike,
      route: "/admin/precios",
      badge: "Academia",
    },
    {
      id: "fly_studio",
      title: "FLY Studio",
      subtitle: "Vuelos, pilotos y voladeros",
      icon: Wind,
      route: "/admin/voladeros",
      badge: "Parapente",
    },
    {
      id: "mi_equipo",
      title: "Mi equipo",
      subtitle: "Personal y proveedores",
      icon: Users,
      route: "/admin/pilotos",
      badge: "186 Miembros",
    },
    {
      id: "legal_seguridad",
      title: "Legal & Seguridad",
      subtitle: "Documentos y requisitos",
      icon: ShieldCheck,
      route: "/admin/legal",
      badge: "Ley 1581",
    },
    {
      id: "mis_recursos",
      title: "Mis recursos",
      subtitle: "Equipos e inventario",
      icon: Package,
      route: "/admin/voladeros",
      badge: "Flota & Alas",
    },
    {
      id: "membresias",
      title: "Membresías",
      subtitle: "Planes y beneficios",
      icon: Crown,
      route: "/club",
      badge: "Club & Pro",
    },
    {
      id: "alianzas",
      title: "Alianzas",
      subtitle: "Marcas y patrocinadores",
      icon: Handshake,
      route: "/admin/partners",
      badge: "Partners CRM",
    },
    {
      id: "revenue_studio",
      title: "Revenue Studio",
      subtitle: "Precios y comisiones",
      icon: Percent,
      route: "/admin/revenue",
      badge: "Doble Comisión",
    },
    {
      id: "formularios",
      title: "Formularios",
      subtitle: "Requisitos personalizables",
      icon: FileText,
      route: "/admin/forms",
      badge: "No-Code",
    },
    {
      id: "website_studio",
      title: "Website Studio",
      subtitle: "Contenido y publicación",
      icon: Globe,
      route: "/admin/gateway",
      badge: "CMS Dinámico",
    },
  ];

  const handleCardClick = (mod: BusinessStudioModule) => {
    if (onSelectModule) {
      onSelectModule(mod.id);
    } else {
      setActiveModuleModal(mod.id);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto rounded-3xl bg-[#F7F5EE] text-[#19201E] overflow-hidden shadow-2xl border border-[#E6E2D3] font-sans">
      {/* 1. TOP HEADER (EXACTLY MATCHING MOCKUP) */}
      <div className="px-6 py-4 flex items-center justify-between border-b border-[#E6E2D3] bg-[#F7F5EE]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-[#172B21] text-[#F7F5EE] flex items-center justify-center">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#172B21] block leading-none">
              RIDE OR FLY
            </span>
            <span className="text-xs text-[#70887A] font-medium leading-tight">
              Business Studio
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setApprovalDrawerOpen(true)}
          className="relative p-2 rounded-full hover:bg-black/5 text-[#172B21] transition"
          title="Centro de notificaciones y aprobaciones"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#D1B77A] ring-2 ring-[#F7F5EE]" />
        </button>
      </div>

      {/* 2. HERO IMAGE (EXACT WINDING ROAD MOTIF) */}
      <div className="p-6 pb-2">
        <div className="relative h-60 w-full rounded-2xl overflow-hidden shadow-md">
          <img
            src="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1400&q=80"
            alt="Motociclistas en carretera panorámica entre montañas verdes"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <span className="absolute bottom-3 left-3 text-[10px] text-white/70 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded">
            rideorfly.co
          </span>
        </div>
      </div>

      {/* 3. HEADLINE BLOCK (TU NEGOCIO. TUS REGLAS.) */}
      <div className="px-6 pt-4 pb-6">
        <h1 className="text-3xl font-extrabold font-serif text-[#172B21] tracking-tight">
          Tu negocio. Tus reglas.
        </h1>
        <p className="text-sm text-[#70887A] mt-1 font-normal">
          Administra tus marcas, experiencias, equipo, documentos y condiciones comerciales desde un solo lugar.
        </p>
      </div>

      {/* 4. GRID OF 12 MODULE CARDS (EXACT MATCH) */}
      <div className="px-6 pb-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {modules.map((mod) => {
          const Icon = mod.icon;
          return (
            <div
              key={mod.id}
              onClick={() => handleCardClick(mod)}
              className="group cursor-pointer rounded-2xl bg-white p-4 border border-[#EBE7D8] hover:border-[#172B21]/30 hover:shadow-md transition flex items-start gap-3.5"
            >
              <div className="w-9 h-9 rounded-xl bg-[#F7F5EE] text-[#172B21] flex items-center justify-center shrink-0 group-hover:bg-[#172B21] group-hover:text-[#F7F5EE] transition">
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-[#172B21] group-hover:text-[#172B21] transition truncate">
                    {mod.title}
                  </h3>
                  {mod.badge && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#172B21]/5 text-[#70887A]">
                      {mod.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#70887A] mt-0.5 truncate">
                  {mod.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* 5. BOTTOM APPROVAL BANNER (FOREST GREEN WITH GOLD ACCENT) */}
      <div className="p-6 pt-0">
        <div
          onClick={() => setApprovalDrawerOpen(true)}
          className="cursor-pointer rounded-2xl bg-[#172B21] p-4 text-[#F7F5EE] flex items-center justify-between hover:bg-[#1f372a] transition shadow-lg"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-[#D1B77A]">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-sm text-white">Centro de aprobaciones</h4>
                <span className="px-2 py-0.2 rounded-full bg-[#D1B77A] text-[#172B21] text-[10px] font-extrabold">
                  {pendingApprovals.length} pendientes
                </span>
              </div>
              <p className="text-xs text-[#88C7A4]">
                Documentos, proveedores, experiencias y cambios pendientes.
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#D1B77A]" />
        </div>
      </div>

      {/* APPROVAL DRAWER MODAL */}
      {approvalDrawerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-[#0f1b22] text-white border border-white/20 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#D1B77A]" />
                <h3 className="text-base font-bold font-serif">Centro de Aprobaciones de Anita</h3>
              </div>
              <button
                type="button"
                onClick={() => setApprovalDrawerOpen(false)}
                className="p-1 rounded-full text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {approvalFeedback && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-300">
                {approvalFeedback}
              </div>
            )}

            <div className="space-y-3">
              {pendingApprovals.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-[#0a1116] p-6 text-center text-xs text-emerald-400">
                  ¡Todo al día! No hay solicitudes pendientes de aprobación.
                </div>
              ) : (
                pendingApprovals.map((appr) => (
                  <div
                    key={appr.id}
                    className="p-4 rounded-2xl bg-[#0a1116] border border-white/10 space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded bg-[#D1B77A]/20 text-[#D1B77A] text-[10px] font-bold">
                        {appr.category}
                      </span>
                      <span className="text-gray-400 text-[10px]">{appr.time}</span>
                    </div>
                    <h4 className="font-bold text-white text-sm">{appr.title}</h4>
                    <p className="text-gray-400 text-xs">Solicitado por: <span className="text-gray-200">{appr.applicant}</span></p>

                    <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => handleApprovalAction(appr.id, appr.title, "approved")}
                        className="flex-1 py-1.5 rounded-lg bg-emerald-400 text-[#0a1116] font-bold text-xs hover:bg-emerald-300 transition"
                      >
                        Aprobar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApprovalAction(appr.id, appr.title, "reviewed")}
                        className="px-3 py-1.5 rounded-lg border border-white/15 text-gray-300 hover:text-white text-xs transition"
                      >
                        Revisar
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <button
              type="button"
              onClick={() => setApprovalDrawerOpen(false)}
              className="w-full py-2.5 rounded-xl bg-white/10 text-white font-bold text-xs hover:bg-white/20 transition"
            >
              Cerrar Centro de Aprobaciones
            </button>
          </div>
        </div>
      )}

      {/* MODULE DETAIL MODAL */}
      {activeModuleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-[#0f1b22] text-white border border-white/20 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-base font-bold font-serif text-[#D1B77A]">
                {modules.find((m) => m.id === activeModuleModal)?.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModuleModal(null)}
                className="p-1 rounded-full text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed">
              Módulo conectado a la base de datos de producción. Puedes configurar legal entities, catálogo, equipo, precios y documentos sin requerir cambios de código fuente.
            </p>

            <div className="pt-2 flex flex-col gap-2">
              <Link
                href={modules.find((m) => m.id === activeModuleModal)?.route || "/admin/super"}
                className="w-full py-2.5 rounded-xl bg-[#D1B77A] text-[#0a1116] font-bold text-xs text-center hover:bg-[#e4c98f] transition"
              >
                Abrir Módulo de Configuración
              </Link>
              <button
                type="button"
                onClick={() => setActiveModuleModal(null)}
                className="w-full py-2 rounded-xl text-gray-400 hover:text-white text-xs transition"
              >
                Volver
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
