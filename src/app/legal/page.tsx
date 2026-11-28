"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  FileText,
  Lock,
  CloudSun,
  Crown,
  CreditCard,
  Gift,
  Building2,
  ChevronRight,
  Download,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  Compass,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";

export default function PublicLegalCenterPage() {
  const [activeTab, setActiveTab] = useState<
    | "terms"
    | "privacy"
    | "cancellations"
    | "weather_policy"
    | "memberships"
    | "gift_vouchers"
    | "providers"
  >("terms");

  const legalTabs = [
    { id: "terms", title: "Términos y Condiciones", subtitle: "Uso de plataforma y reservas", icon: FileText },
    { id: "privacy", title: "Privacidad (Ley 1581)", subtitle: "Tratamiento de datos personales", icon: Lock },
    { id: "cancellations", title: "Cancelaciones y Reembolsos", subtitle: "Políticas de desistimiento", icon: CreditCard },
    { id: "weather_policy", title: "Política de Clima", subtitle: "Reagendamiento y seguridad aérea", icon: CloudSun },
    { id: "memberships", title: "Membresía Club", subtitle: "Condiciones de suscripción", icon: Crown },
    { id: "gift_vouchers", title: "Bonos de Regalo", subtitle: "Vigencia y redención", icon: Gift },
    { id: "providers", title: "Términos para Proveedores", subtitle: "Marketplace y comisiones", icon: Building2 },
  ];

  return (
    <div className="min-h-screen bg-[#19201E] text-[#FCFBF7] py-12 px-4 sm:px-6 font-sans">
      <DemoDisclaimerStrip context="Centro Legal Público · Ride or Fly · Términos, Privacidad Ley 1581 y Políticas Operativas Vigentes." />

      <main className="max-w-5xl mx-auto space-y-8">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" /> Volver al Inicio
          </Link>
          <div className="flex items-center gap-2 text-xs font-mono text-[#D1B77A]">
            <ShieldCheck className="w-4 h-4" /> Marco Legal Colombia · Vigencia 2026
          </div>
        </div>

        {/* Header */}
        <div className="space-y-3">
          <span className="text-[10px] font-mono text-[#D1B77A] uppercase font-bold tracking-widest block">
            CENTRO LEGAL Y DE TRANSPARENCIA
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-tight">
            Términos, Privacidad y Políticas
          </h1>
          <p className="text-xs md:text-sm text-gray-300 max-w-2xl leading-relaxed">
            Consulta los documentos vigentes aplicables a reservas, membresías, formación en moto y vuelos en parapente en Colombia.
          </p>
        </div>

        {/* 2-Column Layout: Sidebar Navigation + Document Viewer */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Sidebar */}
          <div className="md:col-span-4 space-y-2">
            <span className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-wider block px-2 mb-2">
              DOCUMENTOS OFICIALES VIGENTES
            </span>
            {legalTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition flex items-center justify-between group ${
                    isActive
                      ? "bg-[#D1B77A] text-[#172B21] border-[#D1B77A] shadow-lg font-bold"
                      : "bg-[#172B21]/80 text-gray-300 border-white/10 hover:border-white/20 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3 truncate">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-[#172B21]" : "text-[#D1B77A]"}`} />
                    <div className="truncate">
                      <div className="text-xs font-semibold truncate">{tab.title}</div>
                      <div className={`text-[10px] truncate ${isActive ? "text-[#172B21]/80" : "text-gray-400"}`}>
                        {tab.subtitle}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 shrink-0 transition ${isActive ? "translate-x-1" : "opacity-40"}`} />
                </button>
              );
            })}

            <div className="pt-4 px-2">
              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2 text-[11px] text-gray-400">
                <span className="font-bold text-white block">Titular de Operación:</span>
                <div>Cero a Cien Academy S.A.S.</div>
                <div>NIT: 901.849.201-4 · Medellín, Colombia</div>
                <div className="text-[10px] font-mono text-[#88C7A4]">RNT Ministerio de Comercio: Activo</div>
              </div>
            </div>
          </div>

          {/* Document Content Viewer */}
          <div className="md:col-span-8 rounded-3xl border border-white/15 bg-[#172B21]/90 backdrop-blur-xl p-6 md:p-8 shadow-2xl space-y-6">
            {/* TERMS */}
            {activeTab === "terms" && (
              <div className="space-y-6 text-xs text-gray-300 leading-relaxed animate-fadeIn">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[10px] font-mono text-[#D1B77A] font-bold">VERSIÓN 2.4 · VIGENCIA 2026</span>
                    <h2 className="text-xl font-bold font-serif text-white mt-0.5">Términos y Condiciones Generales</h2>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold border border-emerald-500/30">
                    VIGENTE
                  </span>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-white text-sm">1. Objeto y Alcance del Ecosistema</h3>
                  <p>
                    Ride or Fly es un ecosistema comercial y tecnológico que conecta entusiastas con experiencias de aventura, formación en moto (Cero a Cien) y vuelo en parapente (Skyfly), así como con operadores y marcas aliadas debidamente certificados en el territorio colombiano.
                  </p>

                  <h3 className="font-bold text-white text-sm">2. Reservas y Asignación de Recursos</h3>
                  <p>
                    Toda reserva efectuada a través de la plataforma constituye una orden de servicio sujeta a confirmación de disponibilidad técnica, verificación de condiciones climáticas y cumplimiento de los requisitos de aptitud física de cada disciplina.
                  </p>

                  <h3 className="font-bold text-white text-sm">3. Declaración de Riesgo y Consentimiento</h3>
                  <p>
                    Las actividades de motociclismo de pista / off-road y los deportes aéreos conllevan riesgos inherentes. Antes de iniciar cualquier sesión, el participante debe haber suscrito el correspondiente consentimiento informado y acreditado su cobertura de asistencia médica o EPS.
                  </p>
                </div>
              </div>
            )}

            {/* PRIVACY */}
            {activeTab === "privacy" && (
              <div className="space-y-6 text-xs text-gray-300 leading-relaxed animate-fadeIn">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[10px] font-mono text-[#88C7A4] font-bold">LEY ESTATUTARIA 1581 DE 2012</span>
                    <h2 className="text-xl font-bold font-serif text-white mt-0.5">Política de Privacidad y Tratamiento de Datos</h2>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold border border-emerald-500/30">
                    REGULATORIO
                  </span>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-white text-sm">1. Tratamiento y Finalidades</h3>
                  <p>
                    Ride or Fly trata los datos personales de sus usuarios con la finalidad exclusiva de gestionar reservas, emitir comprobantes de pago, coordinar la logística con pilotos e instructores, y enviar información operativa crucial sobre el estado de sus actividades.
                  </p>

                  <h3 className="font-bold text-white text-sm">2. Protección Estricta de Datos Sensibles de Salud</h3>
                  <div className="p-4 rounded-2xl bg-black/40 border border-[#88C7A4]/40 space-y-1">
                    <span className="text-white font-bold block">Aislamiento por Diseño:</span>
                    <p className="text-[11px] text-gray-400">
                      La información médica y de salud (EPS, seguro internacional, alergias, peso) es clasificada como sensible. Se almacena bajo cifrado de extremo a extremo y jamás es compartida con plataformas de pauta, CRM comercial o redes publicitarias.
                    </p>
                  </div>

                  <h3 className="font-bold text-white text-sm">3. Derechos Habeas Data (ARCO)</h3>
                  <p>
                    Todo titular de datos puede consultar, actualizar, rectificar o solicitar la supresión de su información personal escribiendo al correo oficial de privacidad: <code className="text-[#D1B77A]">privacidad@rideorfly.co</code>.
                  </p>
                </div>
              </div>
            )}

            {/* CANCELLATIONS */}
            {activeTab === "cancellations" && (
              <div className="space-y-6 text-xs text-gray-300 leading-relaxed animate-fadeIn">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[10px] font-mono text-[#D1B77A] font-bold">ESTATUTO DEL CONSUMIDOR (LEY 1480)</span>
                    <h2 className="text-xl font-bold font-serif text-white mt-0.5">Política de Cancelaciones y Reembolsos</h2>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold border border-emerald-500/30">
                    VIGENTE
                  </span>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-white text-sm">1. Derecho de Retracto Legal</h3>
                  <p>
                    Para compras no presenciales realizadas a través de la web o app, el comprador podrá ejercer el derecho de retracto dentro de los cinco (5) días hábiles siguientes a la compra, siempre que el servicio no haya comenzado a ejecutarse.
                  </p>

                  <h3 className="font-bold text-white text-sm">2. Cancelación Voluntaria por el Cliente</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="p-3 rounded-xl bg-black/30 border border-white/10">
                      <div className="font-bold text-white">Más de 48 horas antes:</div>
                      <div className="text-[11px] text-emerald-400 mt-1">Reembolso del 100% o crédito sin penalidad</div>
                    </div>
                    <div className="p-3 rounded-xl bg-black/30 border border-white/10">
                      <div className="font-bold text-white">Menos de 24 horas:</div>
                      <div className="text-[11px] text-amber-400 mt-1">Cargo administrativo del 20% o reagendamiento</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* WEATHER POLICY */}
            {activeTab === "weather_policy" && (
              <div className="space-y-6 text-xs text-gray-300 leading-relaxed animate-fadeIn">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[10px] font-mono text-[#BCDCE8] font-bold">SEGURIDAD OPERACIONAL AÉREA</span>
                    <h2 className="text-xl font-bold font-serif text-white mt-0.5">Política de Reagendamiento por Clima</h2>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 text-[10px] font-mono font-bold border border-sky-500/30">
                    AERONÁUTICA
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <p className="text-[11px] text-amber-200">
                      La seguridad de los pasajeros y pilotos es la prioridad absoluta. Ningún sistema automático puede forzar un despegue si las condiciones de viento, visibilidad o lluvia no son óptimas.
                    </p>
                  </div>

                  <h3 className="font-bold text-white text-sm">1. Suspensión por Decisión del Piloto</h3>
                  <p>
                    Si por ráfagas superiores a 25 km/h, nubosidad baja o lluvia se suspende la actividad en el voladero (San Félix, Chicamocha, Sopó o Roldanillo), el cliente tendrá derecho inmediato a:
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Reagendar sin costo en cualquier fecha dentro de los siguientes 365 días.</li>
                    <li>Transferir el voucher de vuelo a otra persona de su elección.</li>
                    <li>Solicitar reembolso si no puede reprogramar durante su estadía (para turistas internacionales).</li>
                  </ul>
                </div>
              </div>
            )}

            {/* MEMBERSHIPS */}
            {activeTab === "memberships" && (
              <div className="space-y-6 text-xs text-gray-300 leading-relaxed animate-fadeIn">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[10px] font-mono text-[#D1B77A] font-bold">RIDE OR FLY CLUB</span>
                    <h2 className="text-xl font-bold font-serif text-white mt-0.5">Términos de Membresía y Suscripciones</h2>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#D1B77A]/20 text-[#D1B77A] text-[10px] font-mono font-bold border border-[#D1B77A]/30">
                    CLUB
                  </span>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-white text-sm">1. Cuota Mensual y Anual</h3>
                  <p>
                    La membresía Ride or Fly Club tiene un valor de $29.900 COP / mes o $249.000 COP / año. Los cobros recurrentes pueden ser cancelados en cualquier momento sin permanencia mínima desde el perfil del usuario.
                  </p>

                  <h3 className="font-bold text-white text-sm">2. Beneficios y Descuentos Exclusivos</h3>
                  <p>
                    Las tarifas de miembro aplican exclusivamente a reservas activas realizadas por el titular de la cuenta suscrita en los servicios, cursos, vuelos y productos participantes.
                  </p>
                </div>
              </div>
            )}

            {/* GIFT VOUCHERS */}
            {activeTab === "gift_vouchers" && (
              <div className="space-y-6 text-xs text-gray-300 leading-relaxed animate-fadeIn">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[10px] font-mono text-gray-400 font-bold">BONOS & CERTIFICADOS DIGITALES</span>
                    <h2 className="text-xl font-bold font-serif text-white mt-0.5">Términos de Bonos de Regalo</h2>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-white text-sm">1. Vigencia y Transferibilidad</h3>
                  <p>
                    Todos los bonos de regalo de vuelo y formación en moto tienen una vigencia mínima de un (1) año calendario a partir de la fecha de expedición y son libremente transferibles presentando el código seguro alfanumérico.
                  </p>
                </div>
              </div>
            )}

            {/* PROVIDERS */}
            {activeTab === "providers" && (
              <div className="space-y-6 text-xs text-gray-300 leading-relaxed animate-fadeIn">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[10px] font-mono text-[#D1B77A] font-bold">MARKETPLACE & OPERADORES</span>
                    <h2 className="text-xl font-bold font-serif text-white mt-0.5">Términos para Proveedores y Vendedores</h2>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-white text-sm">1. Esquema de Comisión Dual</h3>
                  <p>
                    Los proveedores certificados operan bajo el modelo transparente de doble comisión: tasa preferencial reducida para ventas directas mediante su enlace personalizado de reservas (4% a 8%), y tasa de marketplace para clientes descubiertos a través de la plataforma (6% a 18%).
                  </p>

                  <h3 className="font-bold text-white text-sm">2. Obligaciones y Documentación Válida</h3>
                  <p>
                    Todo piloto tándem e instructor debe mantener vigente su licencia deportiva FAI / Fedeaéreos, SOAT y póliza de responsabilidad civil. La expiración de documentos suspende temporalmente la visibilidad de reservas.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
