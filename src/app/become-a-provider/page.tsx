"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Compass,
  CheckCircle2,
  Shield,
  DollarSign,
  Calendar,
  Users,
  ArrowRight,
  UploadCloud,
  FileCheck,
  CreditCard,
  Building,
  Sparkles,
  HelpCircle,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { ProviderType } from "@/lib/domain/marketplace";

export default function BecomeAProviderPage() {
  const [step, setStep] = useState<number>(1);
  const [providerType, setProviderType] = useState<ProviderType>("moto_academy");
  const [commercialName, setCommercialName] = useState("");
  const [city, setCity] = useState("Medellín");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmitOnboarding = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/providers/onboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          providerType,
          commercialName,
          contactPerson: commercialName,
          city,
          phone,
          email,
          soatValid: true,
          plan: "free",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Error al procesar el registro");
      }

      // Despachar evento asíncrono a n8n
      await fetch("/api/n8n/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventType: "provider.registered",
          entityId: data.provider.organizationId,
          organizationId: data.provider.organizationId,
          data: {
            commercialName,
            providerType,
            city,
            phone,
            email,
          },
        }),
      }).catch(() => {});

      setSubmitted(true);
    } catch (err: any) {
      setErrorMessage(err.message || "Error al conectar con el servidor.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24">
      <DemoDisclaimerStrip context="Ride or Fly Marketplace · Captación y Onboarding Guiado de Proveedores (Multi-Tenant)." />

      {/* Hero Cinematográfico */}
      <section className="relative overflow-hidden border-b border-white/10 bg-topo-dark py-20 px-6">
        <div className="mx-auto max-w-4xl text-center space-y-6">
          <span className="rounded-full bg-[#DCCA8C]/20 border border-[#DCCA8C]/40 px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-[#DCCA8C]">
            Ride or Fly Marketplace Network
          </span>
          <h1 className="text-3xl md:text-5xl font-bold font-serif leading-tight">
            Tú creas las aventuras. <br className="hidden md:block" />
            <span className="text-[#60BEDA]">Nosotros te ayudamos a llenar tu calendario.</span>
          </h1>
          <p className="mx-auto max-w-2xl text-sm md:text-base text-gray-300 leading-relaxed">
            Publica tus cursos de moto, vuelos en parapente, rutas o eventos comunitarios.
            Cobra en línea, automatiza tus reservas y haz crecer tu academia u operación con tecnología de clase mundial.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/partners/join"
              className="rounded-full bg-[#D1B77A] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-[#172B21] shadow-xl hover:bg-white transition flex items-center gap-2"
            >
              <span>Abrir Universal Partner Studio</span>
              <Sparkles className="w-4 h-4" />
            </Link>
            <Link
              href="/provider/dashboard"
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-xs font-bold text-white hover:bg-white/10 transition"
            >
              Acceso a Provider OS
            </Link>
          </div>
        </div>
      </section>

      {/* Beneficios Clave */}
      <section className="py-16 px-6 border-b border-white/10 bg-[#0f1b22]/70">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-xs font-extrabold uppercase tracking-widest text-[#F2C894] mb-3">
            Todo lo que necesitas en una sola plataforma
          </h2>
          <p className="text-center text-2xl font-serif font-bold mb-12">
            Diseñado para operadores que prefieren estar en pista o en el aire
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
            <div className="p-6 rounded-3xl border border-white/10 bg-black/40 space-y-3">
              <CreditCard className="w-8 h-8 text-[#60BEDA]" />
              <h3 className="font-bold text-base text-white">Pagos & Split Automático</h3>
              <p className="text-gray-400 leading-relaxed">
                Recibe pagos con tarjetas, PSE y Nequi. Las liquidaciones se calculan automáticamente y se transfieren a tu cuenta bancaria.
              </p>
            </div>

            <div className="p-6 rounded-3xl border border-white/10 bg-black/40 space-y-3">
              <Calendar className="w-8 h-8 text-[#F2C894]" />
              <h3 className="font-bold text-base text-white">Calendario & Control de Cupos</h3>
              <p className="text-gray-400 leading-relaxed">
                Asigna motos, equipos o instructores sin sobreventas ni fricciones operativas. Integra tu propio widget en tu página web.
              </p>
            </div>

            <div className="p-6 rounded-3xl border border-white/10 bg-black/40 space-y-3">
              <Shield className="w-8 h-8 text-emerald-400" />
              <h3 className="font-bold text-base text-white">Aislamiento Total & Seguridad</h3>
              <p className="text-gray-400 leading-relaxed">
                Tus clientes, datos financieros y estrategias son estrictamente privados. Cero cruce de datos entre proveedores competidores.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ASISTENTE ONBOARDING GUIADO (WIZARD) */}
      <section id="onboarding-wizard" className="py-16 px-6">
        <div className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-[#0f1b22] p-8 shadow-2xl">
          <div className="border-b border-white/10 pb-6 mb-6">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#F2C894]">
              Paso {step} de 4 · Solicitud de Registro
            </span>
            <h2 className="text-xl font-bold font-serif mt-1">
              Únete a la Red Oficial de Proveedores Ride or Fly
            </h2>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmitOnboarding} className="space-y-6 text-xs">
              {step === 1 && (
                <div className="space-y-4">
                  <label className="font-bold block text-sm">¿Qué tipo de proveedor eres?</label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: "moto_academy", label: "Academia de Moto" },
                      { id: "paragliding_school", label: "Escuela / Voladero Parapente" },
                      { id: "independent_instructor", label: "Instructor Independiente" },
                      { id: "independent_pilot", label: "Piloto Tándem" },
                      { id: "moto_club", label: "Club de Motos" },
                      { id: "tour_operator", label: "Operador Turístico / Rutas" },
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setProviderType(t.id as ProviderType)}
                        className={`p-3 rounded-2xl border text-left font-bold transition ${
                          providerType === t.id
                            ? "border-[#F2C894] bg-[#F2C894]/15 text-[#F2C894]"
                            : "border-white/10 bg-black/40 text-gray-300"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="w-full mt-4 py-3 rounded-full bg-[#F2C894] text-[#0a1116] font-bold text-xs"
                  >
                    Continuar al Paso 2 →
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <label className="font-bold block text-sm">Datos Básicos de tu Negocio</label>
                  <div>
                    <span className="block mb-1 text-gray-400">Nombre Comercial o de Marca:</span>
                    <input
                      type="text"
                      required
                      value={commercialName}
                      onChange={(e) => setCommercialName(e.target.value)}
                      placeholder="Ej: Academia Rutas del Café"
                      className="w-full rounded-xl bg-black/40 border border-white/10 p-3 text-white"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="block mb-1 text-gray-400">Ciudad Principal:</span>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full rounded-xl bg-black/40 border border-white/10 p-3 text-white"
                      />
                    </div>
                    <div>
                      <span className="block mb-1 text-gray-400">WhatsApp / Teléfono:</span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+57 300 000 0000"
                        className="w-full rounded-xl bg-black/40 border border-white/10 p-3 text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <span className="block mb-1 text-gray-400">Correo Electrónico de Contacto:</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="contacto@tuorganizacion.co"
                      className="w-full rounded-xl bg-black/40 border border-white/10 p-3 text-white"
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="py-3 px-5 rounded-full border border-white/20 font-bold"
                    >
                      Atrás
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="flex-1 py-3 rounded-full bg-[#F2C894] text-[#0a1116] font-bold"
                    >
                      Continuar a Documentación →
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <label className="font-bold block text-sm">Documentación & Cumplimiento</label>
                  <p className="text-gray-400 text-xs">
                    Para habilitar cobros y reservas, requerimos verificar tu identidad profesional o legal.
                  </p>

                  <div className="space-y-3">
                    <div className="p-3 rounded-xl border border-dashed border-white/20 bg-black/30 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <UploadCloud className="w-5 h-5 text-[#F2C894]" />
                        <span>RUT o Documento de Identificación</span>
                      </div>
                      <span className="text-[10px] text-gray-400">Adjuntar PDF</span>
                    </div>

                    <div className="p-3 rounded-xl border border-dashed border-white/20 bg-black/30 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <UploadCloud className="w-5 h-5 text-[#60BEDA]" />
                        <span>Certificación Bancaria para Liquidaciones</span>
                      </div>
                      <span className="text-[10px] text-gray-400">Adjuntar PDF</span>
                    </div>

                    <div className="p-3 rounded-xl border border-dashed border-white/20 bg-black/30 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <UploadCloud className="w-5 h-5 text-emerald-400" />
                        <span>Póliza o Licencia de Vuelo / Instructor</span>
                      </div>
                      <span className="text-[10px] text-gray-400">Adjuntar PDF</span>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="py-3 px-5 rounded-full border border-white/20 font-bold"
                    >
                      Atrás
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="flex-1 py-3 rounded-full bg-[#F2C894] text-[#0a1116] font-bold"
                    >
                      Revisar y Enviar →
                    </button>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4">
                  <label className="font-bold block text-sm">Confirmación & Acuerdo Comercial</label>
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2 text-xs">
                    <p><strong>Organización:</strong> {commercialName || "Pendiente"}</p>
                    <p><strong>Tipo:</strong> {providerType}</p>
                    <p><strong>Ciudad:</strong> {city}</p>
                    <p><strong>Contacto:</strong> {phone} / {email}</p>
                    <p className="text-[11px] text-[#F2C894] pt-2 border-t border-white/10">
                      Comisión estándar de marketplace: 15% por venta generada. Sin cargos fijos mensuales en el plan inicial.
                    </p>
                  </div>

                  <label className="flex items-start gap-2 text-[11px] text-gray-400">
                    <input type="checkbox" required className="accent-[#F2C894] mt-1" />
                    <span>
                      Acepto los términos de intermediación, las políticas de seguridad de Ride or Fly y autorizo el tratamiento de mis datos de conformidad con la Ley 1581 de Colombia.
                    </span>
                  </label>

                  {errorMessage && (
                    <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300 text-xs">
                      {errorMessage}
                    </div>
                  )}

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => setStep(3)}
                      className="py-3 px-5 rounded-full border border-white/20 font-bold"
                    >
                      Atrás
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 py-3 rounded-full bg-[#60BEDA] text-[#0a1116] font-extrabold shadow-lg hover:bg-white transition disabled:opacity-50"
                    >
                      {submitting ? "Procesando Registro en Red..." : "Enviar Solicitud al Marketplace 🚀"}
                    </button>
                  </div>
                </div>
              )}
            </form>
          ) : (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-xl font-bold font-serif">¡Solicitud Recibida con Éxito!</h3>
              <p className="text-xs text-gray-300 max-w-md mx-auto">
                Tu solicitud ha sido radicada bajo estado <strong>UNDER_REVIEW</strong>. El equipo de Ride or Fly revisará tus documentos en un plazo estimado de 24 a 48 horas.
              </p>
              <Link
                href="/provider/dashboard"
                className="inline-block rounded-full bg-[#F2C894] px-6 py-2.5 text-xs font-bold text-[#0a1116] mt-4"
              >
                Explorar Provider OS (Entorno Demo)
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
