"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Award,
  TrendingUp,
  Store,
  DollarSign,
  Users,
  Target,
  ArrowRight,
  Shield,
  CheckCircle2,
  Building,
  Layers,
  HelpCircle,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { BrandOrganizationType } from "@/lib/domain/commercial-ecosystem";

export default function BecomeABrandPartnerPage() {
  const [step, setStep] = useState<number>(1);
  const [brandType, setBrandType] = useState<BrandOrganizationType>("motorcycle_manufacturer");
  const [brandName, setBrandName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [targetGoal, setTargetGoal] = useState("ventas_y_test_rides");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Ride or Fly Brand Network · Plataforma B2B para Fabricantes, Marcas, Concesionarios y Patrocinadores." />

      {/* Hero Cinematográfico B2B */}
      <section className="relative overflow-hidden border-b border-white/10 bg-topo-dark py-20 px-6">
        <div className="mx-auto max-w-4xl text-center space-y-6">
          <span className="rounded-full bg-[#DCCA8C]/20 border border-[#DCCA8C]/40 px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-[#DCCA8C]">
            Brand Partnerships & Sponsorship Network
          </span>
          <h1 className="text-3xl md:text-5xl font-bold font-serif leading-tight">
            Conecta tu marca con personas <br className="hidden md:block" />
            <span className="text-[#F2C894]">que viven para la aventura.</span>
          </h1>
          <p className="mx-auto max-w-2xl text-sm md:text-base text-gray-300 leading-relaxed">
            Vende equipamiento oficial, presenta nuevos modelos con Test Rides en vivo, genera prospectos calificados, patrocina eventos icónicos y lidera la comunidad más apasionada de Colombia.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <a
              href="#brand-wizard"
              className="rounded-full bg-[#F2C894] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0a1116] shadow-xl hover:bg-white transition"
            >
              Vincular mi Marca / Empresa
            </a>
            <Link
              href="/brand/dashboard"
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-xs font-bold text-white hover:bg-white/10 transition"
            >
              Acceso a Brand OS
            </Link>
          </div>
        </div>
      </section>

      {/* 5 Pilares de Valor para Marcas */}
      <section className="py-16 px-6 border-b border-white/10 bg-[#0f1b22]/70">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-xs font-extrabold uppercase tracking-widest text-[#60BEDA] mb-3">
            Ecosistema de Crecimiento & Monetización B2B
          </h2>
          <p className="text-center text-2xl font-serif font-bold mb-12">
            Cinco canales de activación comercial bajo un solo techo
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
            <div className="p-6 rounded-3xl border border-white/10 bg-black/40 space-y-3">
              <Store className="w-8 h-8 text-[#F2C894]" />
              <h3 className="font-bold text-base text-white">Official Brand Stores</h3>
              <p className="text-gray-400 leading-relaxed">
                Abre tu tienda oficial en el marketplace. Vende cascos, chaquetas, accesorios o repuestos con logística integrada y liquidación garantizada.
              </p>
            </div>

            <div className="p-6 rounded-3xl border border-white/10 bg-black/40 space-y-3">
              <Target className="w-8 h-8 text-[#60BEDA]" />
              <h3 className="font-bold text-base text-white">Advertising Studio & Takeovers</h3>
              <p className="text-gray-400 leading-relaxed">
                Campañas segmentadas por interés real, ciudad y disciplina. Formatos nativos no invasivos sin tráfico bot ni desperdicio publicitario.
              </p>
            </div>

            <div className="p-6 rounded-3xl border border-white/10 bg-black/40 space-y-3">
              <Award className="w-8 h-8 text-emerald-400" />
              <h3 className="font-bold text-base text-white">Sponsorship Deal Room</h3>
              <p className="text-gray-400 leading-relaxed">
                Encuentra expediciones, pilotos, academias y rodadas que encajen con los valores de tu marca. Contratos, entregables y pagos seguros.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WIZARD DE VINCULACIÓN EMPRESARIAL */}
      <section id="brand-wizard" className="py-16 px-6">
        <div className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-[#0f1b22] p-8 shadow-2xl">
          <div className="border-b border-white/10 pb-6 mb-6">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#F2C894]">
              Paso {step} de 3 · Solicitud Corporativa
            </span>
            <h2 className="text-xl font-bold font-serif mt-1">
              Registro en el Ecosistema Comercial Ride or Fly
            </h2>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6 text-xs">
              {step === 1 && (
                <div className="space-y-4">
                  <label className="font-bold block text-sm">¿Cuál es el perfil de tu organización?</label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: "motorcycle_manufacturer", label: "Fabricante / Ensambladora de Motos" },
                      { id: "paragliding_manufacturer", label: "Marca de Parapente / Deportes Aéreos" },
                      { id: "gear_equipment_brand", label: "Marca de Equipamiento & Protecciones" },
                      { id: "authorized_dealer", label: "Concesionario Autorizado" },
                      { id: "energy_lifestyle_sponsor", label: "Patrocinador Lifestyle / Bebidas" },
                      { id: "corporate_partner", label: "Empresa / Turismo / Hotelería" },
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setBrandType(t.id as BrandOrganizationType)}
                        className={`p-3 rounded-2xl border text-left font-bold transition ${
                          brandType === t.id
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
                    Continuar a Datos de Marca →
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <label className="font-bold block text-sm">Información Corporativa & Contacto</label>
                  <div>
                    <span className="block mb-1 text-gray-400">Nombre de la Marca o Empresa:</span>
                    <input
                      type="text"
                      required
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder="Ej: Royal Enfield Colombia"
                      className="w-full rounded-xl bg-black/40 border border-white/10 p-3 text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="block mb-1 text-gray-400">Nombre del Responsable:</span>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Ej: Carlos Silva (Gerente Mercadeo)"
                        className="w-full rounded-xl bg-black/40 border border-white/10 p-3 text-white"
                      />
                    </div>
                    <div>
                      <span className="block mb-1 text-gray-400">Teléfono Corporativo:</span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+57 310 000 0000"
                        className="w-full rounded-xl bg-black/40 border border-white/10 p-3 text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block mb-1 text-gray-400">Correo Electrónico de Negocios:</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="marcas@tuempresa.com"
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
                      Continuar a Objetivos →
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <label className="font-bold block text-sm">Objetivo Principal de tu Participación</label>
                  <select
                    value={targetGoal}
                    onChange={(e) => setTargetGoal(e.target.value)}
                    className="w-full rounded-xl bg-black/40 border border-white/10 p-3 text-white font-semibold"
                  >
                    <option value="ventas_y_test_rides">Lanzamientos, Test Rides y Ventas Directas</option>
                    <option value="patrocinios_eventos">Patrocinar Eventos, Rodadas y Comunidades</option>
                    <option value="publicidad_awareness">Campañas de Posicionamiento y Publicidad</option>
                    <option value="tienda_equipamiento">Apertura de Tienda Oficial de Equipamiento</option>
                  </select>

                  <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-1.5 text-[11px] text-gray-300">
                    <p className="font-bold text-white text-xs">Garantías del Ecosistema Ride or Fly:</p>
                    <p>✓ Aislamiento estricto de datos frente a marcas competidoras.</p>
                    <p>✓ Facturación corporativa legal con soporte tributario colombiano.</p>
                    <p>✓ Acceso a Brand OS y analítica de desempeño en tiempo real.</p>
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
                      type="submit"
                      className="flex-1 py-3 rounded-full bg-[#60BEDA] text-[#0a1116] font-extrabold shadow-lg"
                    >
                      Radicar Solicitud de Marca 🚀
                    </button>
                  </div>
                </div>
              )}
            </form>
          ) : (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-xl font-bold font-serif">¡Solicitud B2B Radicada!</h3>
              <p className="text-xs text-gray-300 max-w-md mx-auto">
                Tu registro ha sido enviado al equipo comercial de Ride or Fly. Un especialista corporativo se comunicará para agendar la activación de Brand OS.
              </p>
              <Link
                href="/brand/dashboard"
                className="inline-block rounded-full bg-[#F2C894] px-6 py-2.5 text-xs font-bold text-[#0a1116] mt-4"
              >
                Explorar Brand OS (Entorno Demo)
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
