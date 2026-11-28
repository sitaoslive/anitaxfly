"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ShieldCheck,
  Building,
  CreditCard,
  Phone,
  Server,
  Calendar,
  Lock,
  Layers,
  Sparkles,
  ExternalLink,
  ChevronRight,
  RefreshCw,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";

export default function ClientReadinessDashboardPage() {
  const [activeTab, setActiveTab] = useState<"founder" | "tech" | "third_party">("founder");

  const founderItems = [
    {
      id: "fnd-01",
      title: "RUT y Certificación Bancaria de la Empresa",
      description: "Documentos legales para habilitar la cuenta recaudadora de Wompi (Bancolombia/PSE) a nombre de su empresa legal.",
      responsible: "Anita (Fundadora)",
      status: "pending",
      actionText: "Subir en Mi Empresa",
      actionUrl: "/admin/super",
      badge: "Requerido para cobrar",
    },
    {
      id: "fnd-02",
      title: "Línea Corporativa limpia para WhatsApp API",
      description: "Número móvil corporativo sin WhatsApp personal activo para vincular a Meta Cloud API y autorizar confirmaciones automáticas.",
      responsible: "Anita (Fundadora)",
      status: "pending",
      actionText: "Asignar número",
      actionUrl: "/admin/automatizaciones",
      badge: "Canal oficial",
    },
    {
      id: "fnd-03",
      title: "Visto Bueno de Términos y Consentimiento Médico",
      description: "Validación por parte de su abogado de los textos legales de vuelo tándem, academia de moto y Ley 1581 de protección de datos.",
      responsible: "Asesor Legal / Anita",
      status: "in_progress",
      actionText: "Revisar en Centro Legal",
      actionUrl: "/admin/legal",
      badge: "Ley 1581",
    },
    {
      id: "fnd-04",
      title: "Ratificación de Tarifas y Precios de Catálogo",
      description: "Confirmar en el Super Admin si las tarifas de demostración ($240.000 COP vuelo estándar, $29.900 COP Club) quedan aprobadas.",
      responsible: "Anita (Fundadora)",
      status: "approved",
      actionText: "Ver catálogo editable",
      actionUrl: "/admin/super",
      badge: "Precios configurables",
    },
    {
      id: "fnd-05",
      title: "Firma del Acuerdo Bilateral de Alianza Tecnológica",
      description: "Firma electrónica del modelo de licenciamiento y recuperación de inversión tecnológica con Alpha Vision Method LLC.",
      responsible: "Anita (Fundadora)",
      status: "pending",
      actionText: "Consultar términos",
      actionUrl: "/admin/revenue",
      badge: "Contrato bilateral",
    },
  ];

  const techItems = [
    {
      id: "tch-01",
      title: "Base de Datos Supabase & 13 Migraciones SQL",
      description: "88+ tablas relacionales, 110+ políticas de seguridad RLS multi-inquilino y disparador outbox transaccional.",
      responsible: "Alpha Vision Method LLC",
      status: "completed",
      badge: "100% Implementado",
    },
    {
      id: "tch-02",
      title: "Google Calendar Sync Engine & Wizard OAuth",
      description: "Sincronización en tiempo real (Modos A, B y C) en zona horaria America/Bogota con resiliencia ante caídas de Google.",
      responsible: "Alpha Vision Method LLC",
      status: "completed",
      badge: "100% Implementado",
    },
    {
      id: "tch-03",
      title: "Despachador Outbox Idempotente & Cola DLQ",
      description: "Aislamiento estricto de datos de salud e idempotencia para eventos n8n (booking.created, weather.alert).",
      responsible: "Alpha Vision Method LLC",
      status: "completed",
      badge: "100% Implementado",
    },
    {
      id: "tch-04",
      title: "Onboarding Template Builder & Activation Center",
      description: "Permite a Anita crear nuevas categorías de aliados y activar proveedores desde un solo panel sin tocar código.",
      responsible: "Alpha Vision Method LLC",
      status: "completed",
      badge: "100% Implementado",
    },
    {
      id: "tch-05",
      title: "Despliegue de Producción Vercel & CI/CD",
      description: "92 rutas pre-renderizadas, compilación Next.js 15 limpia y 66 pruebas automatizadas aprobadas.",
      responsible: "Alpha Vision Method LLC",
      status: "completed",
      badge: "100% Implementado",
    },
  ];

  const thirdPartyItems = [
    {
      id: "tp-01",
      title: "Aprobación de Cuenta de Recaudo Wompi (Bancolombia)",
      description: "Underwriting comercial de la pasarela de pagos para turismo de aventura y cursos de motociclismo.",
      provider: "Wompi Colombia",
      status: "waiting_approval",
      badge: "GATE C (Pagos reales)",
    },
    {
      id: "tp-02",
      title: "Aprobación de Plantillas WhatsApp WABA de Meta",
      description: "Aprobación de las plantillas de confirmación transaccional (booking_confirmed, weather_alert, qr_checkin).",
      provider: "Meta Business",
      status: "waiting_approval",
      badge: "GATE C (Mensajes reales)",
    },
    {
      id: "tp-03",
      title: "Verificación de App en Google Cloud OAuth",
      description: "Certificación de la app de sincronización de calendarios para proveedores externos y academias.",
      provider: "Google Cloud",
      status: "in_review",
      badge: "Modo Prueba Activo",
    },
  ];

  return (
    <div className="min-h-screen bg-[#19201E] text-[#F7F5EE] py-8 px-4 sm:px-6 font-sans">
      <DemoDisclaimerStrip context="RIDE OR FLY · SUPER ADMIN — Centro de Preparación y Lanzamiento (Master Prompt 16 · Section 69)" />

      {/* Header */}
      <div className="max-w-5xl mx-auto mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Link
                href="/admin/studio"
                className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Volver a Business Studio
              </Link>
              <span className="text-gray-600">/</span>
              <span className="text-xs text-[#88C7A4] font-mono uppercase tracking-wider">
                Producción 2026
              </span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white mt-1">
              Estamos preparando tu plataforma para salir al mundo.
            </h1>
            <p className="text-sm text-gray-400 mt-1">
              Monitoreo transparente y en tiempo real de los requisitos comerciales, técnicos y de terceros para la activación en vivo.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-[#2D5A43]/40 border border-[#488265] text-[#88C7A4] text-xs font-bold font-mono">
              ESTADO: CONDITIONAL GO
            </span>
          </div>
        </div>

        {/* 3 Master Tabs (Section 69) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
          <button
            onClick={() => setActiveTab("founder")}
            className={`p-4 rounded-2xl border text-left transition ${
              activeTab === "founder"
                ? "bg-[#252E2B] border-[#88C7A4] shadow-lg shadow-[#2D5A43]/20"
                : "bg-[#1D2522] border-white/5 text-gray-400 hover:text-white"
            }`}
          >
            <div className="flex items-center justify-between text-xs font-bold mb-1">
              <span className="text-[#88C7A4] font-mono">01. DE ANITA</span>
              <Building className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-white">Lo que necesitamos de ti</h3>
            <p className="text-[11px] text-gray-400 mt-1">Documentos y autorizaciones de negocio</p>
          </button>

          <button
            onClick={() => setActiveTab("tech")}
            className={`p-4 rounded-2xl border text-left transition ${
              activeTab === "tech"
                ? "bg-[#252E2B] border-[#88C7A4] shadow-lg shadow-[#2D5A43]/20"
                : "bg-[#1D2522] border-white/5 text-gray-400 hover:text-white"
            }`}
          >
            <div className="flex items-center justify-between text-xs font-bold mb-1">
              <span className="text-[#88C7A4] font-mono">02. ALPHA VISION</span>
              <Server className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-white">Lo que está haciendo Alpha Vision</h3>
            <p className="text-[11px] text-gray-400 mt-1">Implementación técnica e integraciones</p>
          </button>

          <button
            onClick={() => setActiveTab("third_party")}
            className={`p-4 rounded-2xl border text-left transition ${
              activeTab === "third_party"
                ? "bg-[#252E2B] border-[#88C7A4] shadow-lg shadow-[#2D5A43]/20"
                : "bg-[#1D2522] border-white/5 text-gray-400 hover:text-white"
            }`}
          >
            <div className="flex items-center justify-between text-xs font-bold mb-1">
              <span className="text-[#88C7A4] font-mono">03. TERCEROS</span>
              <Clock className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-white">Lo que esperamos de terceros</h3>
            <p className="text-[11px] text-gray-400 mt-1">Wompi, Meta y Google Cloud</p>
          </button>
        </div>
      </div>

      {/* Main Tab Content */}
      <div className="max-w-5xl mx-auto space-y-4">
        {activeTab === "founder" && (
          <div className="space-y-3">
            {founderItems.map((item) => (
              <div
                key={item.id}
                className="bg-[#252E2B] border border-white/5 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 max-w-2xl">
                  <div className="flex items-center gap-2.5">
                    {item.status === "approved" ? (
                      <CheckCircle2 className="w-5 h-5 text-[#88C7A4] shrink-0" />
                    ) : item.status === "in_progress" ? (
                      <Clock className="w-5 h-5 text-[#E5A93C] shrink-0" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-[#FF7A59] shrink-0" />
                    )}
                    <h4 className="font-bold text-white text-base">{item.title}</h4>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-gray-300">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed pl-7">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0 pl-7 sm:pl-0">
                  <span className="text-xs text-gray-400 font-medium">
                    {item.responsible}
                  </span>
                  <Link
                    href={item.actionUrl}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2D5A43] hover:bg-[#386d52] text-white text-xs font-bold transition shadow-md"
                  >
                    {item.actionText} <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "tech" && (
          <div className="space-y-3">
            {techItems.map((item) => (
              <div
                key={item.id}
                className="bg-[#252E2B] border border-white/5 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 max-w-2xl">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#88C7A4] shrink-0" />
                    <h4 className="font-bold text-white text-base">{item.title}</h4>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#2D5A43]/40 text-[#88C7A4] border border-[#488265]/40 font-bold">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed pl-7">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0 pl-7 sm:pl-0 text-xs font-mono text-[#88C7A4]">
                  <span>{item.responsible}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "third_party" && (
          <div className="space-y-3">
            {thirdPartyItems.map((item) => (
              <div
                key={item.id}
                className="bg-[#252E2B] border border-white/5 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 max-w-2xl">
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-5 h-5 text-[#E5A93C] shrink-0" />
                    <h4 className="font-bold text-white text-base">{item.title}</h4>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#E5A93C]/20 text-[#E5A93C] border border-[#E5A93C]/30 font-bold">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed pl-7">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0 pl-7 sm:pl-0 text-xs font-mono text-gray-300">
                  <span>Proveedor: {item.provider}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}