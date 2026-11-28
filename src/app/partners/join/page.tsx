"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Compass,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Wind,
  Bike,
  MapPin,
  ShoppingBag,
  Flag,
  Users,
  QrCode,
  DollarSign,
  Copy,
  Check,
  Send,
  Building2,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { formatCop } from "@/lib/domain/types";
import {
  PartnerRole,
  OperatingStructure,
  PARTNER_JOURNEYS,
  recommendPartnerPlan,
  generateDirectBookingTools,
} from "@/lib/domain/partner-engine";

export default function PartnerJoinPage() {
  const [selectedRole, setSelectedRole] = useState<PartnerRole | null>(null);
  const [step, setStep] = useState<"discovery" | "journey" | "quickstart" | "calculator" | "direct_tools" | "success">("discovery");

  // Quickstart Form State
  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Medellín");
  const [operatingStructure, setOperatingStructure] = useState<OperatingStructure>("independent");

  // Calculator State
  const [monthlyVolumeCop, setMonthlyVolumeCop] = useState<number>(4000000);
  const [directRatio, setDirectRatio] = useState<number>(0.50);

  // Copied state
  const [copiedLink, setCopiedLink] = useState(false);

  const planRecommendation = recommendPartnerPlan({
    role: selectedRole || "pilot",
    monthlyBookingVolumeCop: monthlyVolumeCop,
    providerGeneratedSalesRatio: directRatio,
    locationsCount: 1,
    instructorsOrPilotsCount: 1,
  });

  const directTools = generateDirectBookingTools(
    businessName || "mi-negocio-adventure",
    planRecommendation.recommendedPlanId === "business"
      ? "business"
      : planRecommendation.recommendedPlanId === "pro"
      ? "pro"
      : "partner"
  );

  const roles = [
    {
      id: "pilot" as PartnerRole,
      title: "Soy piloto",
      subtitle: "Ofrece vuelos y experiencias.",
      image: "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "motorcycle_instructor" as PartnerRole,
      title: "Soy instructor",
      subtitle: "Crea cursos y gestiona alumnos.",
      image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "tour_operator" as PartnerRole,
      title: "Soy guía u operador",
      subtitle: "Publica y vende tus tours.",
      image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "brand" as PartnerRole,
      title: "Tengo una marca",
      subtitle: "Abre tu tienda digital.",
      image: "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "sponsor" as PartnerRole,
      title: "Soy patrocinador",
      subtitle: "Conecta con una comunidad.",
      image: "https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "club" as PartnerRole,
      title: "Tengo un club",
      subtitle: "Haz crecer tu comunidad.",
      image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80",
    },
  ];

  const handleSelectRole = (roleId: PartnerRole) => {
    setSelectedRole(roleId);
    setStep("journey");
  };

  const handleQuickstartSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("calculator");
  };

  const handleAcceptPlan = () => {
    setStep("direct_tools");
  };

  const handleCompleteRegistration = async () => {
    try {
      await fetch("/api/n8n/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventType: "partner.onboarding.completed",
          entityId: `prov-${Date.now()}`,
          data: {
            fullName,
            businessName,
            email,
            phone,
            city,
            role: selectedRole,
            operatingStructure,
            recommendedPlan: planRecommendation.recommendedPlanName,
            directUrl: directTools.directUrl,
          },
        }),
      }).catch(() => {});
    } finally {
      setStep("success");
    }
  };

  return (
    <div className="min-h-screen bg-[#19201E] text-[#FCFBF7] font-sans pb-24">
      <DemoDisclaimerStrip context="Universal Partner Launch Studio · Onboarding de Proveedores, Pilotos, Marcas y Operadores." />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition font-medium"
          >
            <ArrowLeft className="w-4 h-4" /> Volver a Ride or Fly
          </Link>
          <span className="text-[10px] font-mono text-[#D1B77A] font-bold tracking-widest uppercase">
            RIDE OR FLY · PARTNER NETWORK
          </span>
        </div>

        {/* ==================================================== */}
        {/* STEP 1: ROLE DISCOVERY (EXACT MATCH TO UPLOADED IMG) */}
        {/* ==================================================== */}
        {step === "discovery" && (
          <div className="bg-[#F5F2E9] text-[#172B21] rounded-3xl overflow-hidden shadow-2xl border border-white/20 animate-fadeIn">
            {/* Top Scenic Banner */}
            <div className="relative h-64 md:h-72 w-full overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80"
                alt="Motorcycles in mountain mist"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-4">
                <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-black/60 text-white backdrop-blur-sm">
                  RIDE OR FLY · PARTNER NETWORK
                </span>
              </div>
            </div>

            {/* Editorial Header */}
            <div className="p-6 md:p-8 space-y-3 border-b border-[#172B21]/10">
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-[#172B21] tracking-tight leading-tight">
                Convierte tu pasión en nuevas oportunidades.
              </h1>
              <p className="text-xs md:text-sm text-[#172B21]/75 leading-relaxed font-sans">
                Crea tu negocio digital, llega a nuevos clientes y administra todo desde un solo lugar.
              </p>
            </div>

            {/* Role Selection Grid */}
            <div className="p-6 md:p-8 space-y-4">
              <h2 className="text-base font-bold font-serif text-[#172B21]">
                ¿Cómo quieres formar parte?
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {roles.map((r) => (
                  <div
                    key={r.id}
                    onClick={() => handleSelectRole(r.id)}
                    className="cursor-pointer group rounded-2xl overflow-hidden border border-[#172B21]/15 bg-white shadow-sm hover:shadow-xl hover:border-[#172B21] transition duration-300"
                  >
                    <div className="h-32 w-full overflow-hidden relative">
                      <img
                        src={r.image}
                        alt={r.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    </div>
                    <div className="p-3.5 space-y-0.5">
                      <h3 className="text-xs font-bold text-[#172B21] group-hover:text-[#20392C] transition">
                        {r.title}
                      </h3>
                      <p className="text-[11px] text-[#172B21]/70 leading-snug">
                        {r.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Value Card (Exact Match to Image 8) */}
            <div className="p-6 pt-0">
              <div className="rounded-2xl bg-[#172B21] text-[#F5F2E9] p-5 space-y-1.5 shadow-lg">
                <h3 className="text-sm font-bold font-serif text-white">
                  Tu negocio. Tu propia página.
                </h3>
                <p className="text-[11px] text-gray-300 leading-relaxed font-sans">
                  Reservas, pagos, clientes, promociones y herramientas profesionales en una sola plataforma.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* STEP 1.5: ROLE-SPECIFIC DESTINATION JOURNEY (SEC 05) */}
        {/* ==================================================== */}
        {step === "journey" && selectedRole && (
          <div className="bg-[#172B21] border border-white/15 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6 animate-fadeIn">
            {(() => {
              const journey =
                PARTNER_JOURNEYS[selectedRole] ||
                PARTNER_JOURNEYS.pilot;

              return (
                <>
                  <div className="border-b border-white/10 pb-4">
                    <button
                      type="button"
                      onClick={() => setStep("discovery")}
                      className="text-xs text-gray-400 hover:text-white flex items-center gap-1 mb-2"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Elegir otro rol
                    </button>
                    <span className="text-[10px] font-mono text-[#D1B77A] font-bold uppercase tracking-wider">
                      RUTA DE INCORPORACIÓN PERSONALIZADA
                    </span>
                    <h2 className="text-2xl font-bold font-serif text-white mt-1">
                      {journey.roleTitle}
                    </h2>
                    <p className="text-xs text-gray-300 mt-0.5">
                      {journey.subtitle}
                    </p>
                  </div>

                  {/* Destination Overview Box */}
                  <div className="rounded-2xl bg-[#20392C] border border-[#D1B77A]/20 p-5 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#D1B77A] uppercase font-mono">
                      <Sparkles className="w-4 h-4" /> Destino Final de tu Negocio
                    </div>
                    <div className="text-base font-bold text-white">
                      {journey.destinationTitle}
                    </div>
                    <p className="text-xs text-gray-300">
                      Ruta del portal: <code className="text-[#88C7A4] font-mono">{journey.destinationPage}</code>
                    </p>
                  </div>

                  {/* Revenue Streams Box */}
                  <div className="bg-[#111F18] border border-white/5 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
                      <DollarSign className="w-4 h-4 text-[#88C7A4]" /> Fuentes de Ingresos Habilitadas
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {journey.revenueStreams.map((rev, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-gray-200">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#88C7A4] shrink-0" />
                          <span>{rev}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sequential Steps Pipeline */}
                  <div className="space-y-3">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">
                      Tus {journey.steps.length} Pasos Hacia la Activación
                    </div>
                    <div className="divide-y divide-white/5 bg-[#111F18] border border-white/5 rounded-2xl p-4">
                      {journey.steps.map((st, idx) => (
                        <div key={st.id} className="py-2.5 flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-[#20392C] border border-[#D1B77A]/30 text-[#D1B77A] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 font-mono">
                            {idx + 1}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-white">{st.title}</div>
                            <div className="text-[11px] text-gray-400">{st.description}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Advance Button */}
                  <button
                    onClick={() => setStep("quickstart")}
                    className="w-full py-4 rounded-2xl bg-[#D1B77A] hover:bg-[#c4a96b] text-[#172B21] font-bold text-sm shadow-xl transition flex items-center justify-center gap-2"
                  >
                    Comenzar mi negocio digital como {journey.roleTitle}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </>
              );
            })()}
          </div>
        )}

        {/* ==================================================== */}
        {/* STEP 2: QUICK START PROFILE FORM (SECTION 09)       */}
        {/* ==================================================== */}
        {step === "quickstart" && (
          <div className="bg-[#172B21] border border-white/15 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6 animate-fadeIn">
            <div className="border-b border-white/10 pb-4">
              <button
                type="button"
                onClick={() => setStep("discovery")}
                className="text-xs text-gray-400 hover:text-white flex items-center gap-1 mb-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Cambiar rol
              </button>
              <span className="text-[10px] font-mono text-[#D1B77A] font-bold uppercase tracking-wider">
                PASO 01 · REGISTRO RÁPIDO
              </span>
              <h2 className="text-xl font-bold font-serif text-white mt-0.5">
                Configura tu negocio digital
              </h2>
            </div>

            <form onSubmit={handleQuickstartSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 mb-1">Nombre Completo</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Capitán Carlos Mendoza"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-black/40 border border-white/15 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#D1B77A]"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-1">Nombre de tu Negocio / Marca</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Skyfly San Félix / Cero a Cien"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full bg-black/40 border border-white/15 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#D1B77A]"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-1">Correo Electrónico</label>
                  <input
                    type="email"
                    required
                    placeholder="carlos@ejemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-black/40 border border-white/15 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#D1B77A]"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-1">Teléfono / WhatsApp</label>
                  <input
                    type="tel"
                    required
                    placeholder="+57 300 123 4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-black/40 border border-white/15 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#D1B77A]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-gray-300 mb-1">¿Cómo operas tu negocio?</label>
                  <select
                    value={operatingStructure}
                    onChange={(e) => setOperatingStructure(e.target.value as any)}
                    className="w-full bg-black/40 border border-white/15 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#D1B77A]"
                  >
                    <option value="independent">Soy profesional independiente (Piloto / Instructor / Guía)</option>
                    <option value="company">Tengo una empresa legalmente constituida</option>
                    <option value="academy">Tengo una academia de formación</option>
                    <option value="represents_brand">Represento una marca o tienda de equipamiento</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#D1B77A] text-[#172B21] font-bold text-xs rounded-xl hover:bg-[#c4a96b] transition flex items-center gap-2 shadow-lg"
                >
                  Continuar a Calculadora de Rentabilidad <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ==================================================== */}
        {/* STEP 3: SMART PLAN RECOMMENDATION (MATCHING IMAGE 5) */}
        {/* ==================================================== */}
        {step === "calculator" && (
          <div className="bg-[#172B21] border border-white/15 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6 animate-fadeIn">
            <div className="border-b border-white/10 pb-4">
              <button
                type="button"
                onClick={() => setStep("quickstart")}
                className="text-xs text-gray-400 hover:text-white flex items-center gap-1 mb-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Volver a datos
              </button>
              <span className="text-[10px] font-mono text-[#88C7A4] font-bold uppercase tracking-wider">
                PASO 02 · ECONOMÍA DEL PROVEEDOR
              </span>
              <h2 className="text-xl font-bold font-serif text-white mt-0.5">
                ¿Qué membresía es más rentable para ti?
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                La innovación clave de Ride or Fly: comisiones duales (10% en marketplace vs 4% en ventas directas mediante tu propio link).
              </p>
            </div>

            {/* Interactive Sliders */}
            <div className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <div className="flex justify-between font-mono">
                  <span className="text-gray-300">Volumen mensual estimado de reservas:</span>
                  <span className="text-white font-bold">{formatCop(monthlyVolumeCop)}</span>
                </div>
                <input
                  type="range"
                  min="500000"
                  max="12000000"
                  step="500000"
                  value={monthlyVolumeCop}
                  onChange={(e) => setMonthlyVolumeCop(Number(e.target.value))}
                  className="w-full accent-[#88C7A4]"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between font-mono">
                  <span className="text-gray-300">Ventas mediante tus propios canales / WhatsApp / Instagram:</span>
                  <span className="text-white font-bold">{Math.round(directRatio * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0.10"
                  max="0.90"
                  step="0.05"
                  value={directRatio}
                  onChange={(e) => setDirectRatio(Number(e.target.value))}
                  className="w-full accent-[#D1B77A]"
                />
              </div>
            </div>

            {/* Recommendation Result Box (Exact Match to Image 5) */}
            <div className="p-5 rounded-2xl bg-black/40 border border-[#88C7A4]/50 space-y-3">
              <span className="text-[10px] font-mono text-gray-400 uppercase font-bold block">
                PLAN RECOMENDADO BAJO ESTOS SUPUESTOS
              </span>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-white">
                    {planRecommendation.recommendedPlanName}
                  </h3>
                  <div className="text-xs text-gray-300">
                    Suscripción: {planRecommendation.monthlySubscriptionCop > 0 ? `${formatCop(planRecommendation.monthlySubscriptionCop)} / mes` : "Sin costo fijo mensual"}
                  </div>
                </div>

                {planRecommendation.monthlySavingsComparedToFreeCop > 0 && (
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-gray-400 block">Ahorro mensual potencial:</span>
                    <span className="text-xl font-mono font-bold text-emerald-400">
                      +{formatCop(planRecommendation.monthlySavingsComparedToFreeCop)}
                    </span>
                  </div>
                )}
              </div>

              <p className="text-[11px] text-gray-300 border-t border-white/10 pt-2 leading-relaxed">
                {planRecommendation.recommendationReason}
              </p>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={handleAcceptPlan}
                className="px-6 py-2.5 bg-[#88C7A4] text-[#172B21] font-bold text-xs rounded-xl hover:bg-[#78b393] transition flex items-center gap-2 shadow-lg"
              >
                Generar mis Herramientas de Venta Directa <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* STEP 4: DIRECT TOOLS & ATTRIBUTION (SECTION 41)     */}
        {/* ==================================================== */}
        {step === "direct_tools" && (
          <div className="bg-[#172B21] border border-white/15 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6 animate-fadeIn">
            <div className="border-b border-white/10 pb-4">
              <button
                type="button"
                onClick={() => setStep("calculator")}
                className="text-xs text-gray-400 hover:text-white flex items-center gap-1 mb-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Volver al comparador
              </button>
              <span className="text-[10px] font-mono text-[#D1B77A] font-bold uppercase tracking-wider">
                PASO 03 · TUS HERRAMIENTAS DIRECTAS
              </span>
              <h2 className="text-xl font-bold font-serif text-white mt-0.5">
                Tu enlace personalizado y código QR
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                Comparte este enlace en tus redes o WhatsApp. Todas las reservas generadas aquí aplican a la comisión reducida directa del {directTools.directRate * 100}%.
              </p>
            </div>

            {/* Direct Booking Link Display */}
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2 text-xs">
              <span className="text-gray-400 font-mono text-[10px] uppercase font-bold block">
                TU ENLACE OFICIAL DE RESERVAS DIRECTAS
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={directTools.directUrl}
                  className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(directTools.directUrl);
                    setCopiedLink(true);
                    setTimeout(() => setCopiedLink(false), 2000);
                  }}
                  className="px-4 py-2 bg-[#D1B77A] text-[#172B21] font-bold text-xs rounded-xl hover:bg-[#c4a96b] transition shrink-0 flex items-center gap-1.5"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedLink ? "Copiado" : "Copiar"}
                </button>
              </div>
            </div>

            {/* QR Code and Widget Snippet */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-white p-2 flex items-center justify-center shrink-0">
                  <QrCode className="w-12 h-12 text-[#172B21]" />
                </div>
                <div>
                  <div className="font-bold text-white">Código QR para Mostrador</div>
                  <div className="text-[10px] text-gray-400 mt-0.5">
                    Imprímelo en tu voladero, pista o tienda para reservas inmediatas.
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-1">
                <div className="font-bold text-white flex items-center gap-1.5">
                  <ExternalLink className="w-3.5 h-3.5 text-[#88C7A4]" /> Widget para tu Web
                </div>
                <div className="text-[10px] font-mono text-gray-400 truncate bg-black/60 p-2 rounded-lg">
                  {directTools.embedWidgetSnippet}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex justify-end">
              <button
                type="button"
                onClick={handleCompleteRegistration}
                className="px-6 py-2.5 bg-emerald-500 text-black font-bold text-xs rounded-xl hover:bg-emerald-400 transition flex items-center gap-2 shadow-lg"
              >
                Completar y Abrir Mi Dashboard <CheckCircle2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* STEP 5: SUCCESS LAUNCHPAD (SECTION 47)               */}
        {/* ==================================================== */}
        {step === "success" && (
          <div className="bg-[#172B21] border border-[#88C7A4]/40 rounded-3xl p-8 text-center space-y-6 shadow-2xl animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-[#88C7A4]/20 border border-[#88C7A4] text-[#88C7A4] flex items-center justify-center mx-auto text-2xl">
              <Sparkles className="w-8 h-8" />
            </div>

            <div className="space-y-2 max-w-md mx-auto">
              <h2 className="text-2xl font-bold font-serif text-white">
                Tu negocio digital está listo para comenzar.
              </h2>
              <p className="text-xs text-gray-300 leading-relaxed font-sans">
                ¡Felicidades, {fullName || businessName}! Tu cuenta de proveedor ha sido creada y tus herramientas de reserva directa están activadas con la tasa reducida del {directTools.directRate * 100}%.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <Link
                href={selectedRole === "pilot" ? "/pilot" : selectedRole === "motorcycle_instructor" ? "/instructor" : "/explore"}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#D1B77A] text-[#172B21] font-bold text-xs hover:bg-[#c4a96b] transition shadow-lg text-center"
              >
                Abrir Cockpit Operativo
              </Link>
              <Link
                href="/explore"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-black/40 border border-white/20 text-white font-bold text-xs hover:bg-black/60 transition text-center"
              >
                Ver Mi Página en el Marketplace
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
