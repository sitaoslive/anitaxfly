"use client";

import React, { useState } from "react";
import { Building2, CheckCircle2, Gift, Users } from "lucide-react";
import { Navbar } from "@/components/design-system/Navbar";
import { Footer } from "@/components/design-system/Footer";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";

export default function CorporateHubPage() {
  const [company, setCompany] = useState("");
  const [teamSize, setTeamSize] = useState(12);
  const [productType, setProductType] = useState("Team Building Ride & Fly");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA]">
      <DemoDisclaimerStrip context="Corporate Adventure Hub (B2B · Wave 04) · Las propuestas corporativas requieren aprobación de capacidad antes de bloquear flota." />
      <Navbar variant="ecosystem" />

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F2C894]">
              <Building2 className="h-4 w-4" /> Corporate Adventure Hub
            </span>
            <h1 className="font-display text-3xl font-extrabold sm:text-5xl">
              Experiencias memorables para equipos y regalos empresariales
            </h1>
            <p className="text-sm leading-relaxed text-[#BDCCD4]">
              Diseña jornadas corporativas con Cero a Cien Academy, vuelos grupales en XKY FLY o paquetes múltiples de bonos regalo con trazabilidad centralizada.
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#0f1b22] p-4 text-xs">
                <Users className="h-5 w-5 text-[#60BEDA]" />
                <p className="mt-2 font-bold text-white">Team Building & Privados</p>
                <p className="mt-1 text-[#BDCCD4]">Validación previa de instructores, motos y pilotos disponibles.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#0f1b22] p-4 text-xs">
                <Gift className="h-5 w-5 text-[#F2C894]" />
                <p className="mt-2 font-bold text-white">Compra múltiple de bonos</p>
                <p className="mt-1 text-[#BDCCD4]">Códigos únicos por colaborador y control de redención.</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/15 bg-[#0f1b22] p-6 sm:p-8 lg:col-span-6">
            <h2 className="font-display text-xl font-bold text-white">
              Solicitar propuesta corporativa (WF-082)
            </h2>
            <div className="mt-5 space-y-4 text-xs">
              <div>
                <label className="mb-1 block text-[#BDCCD4]">Empresa / Organización</label>
                <input
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Nombre de la empresa"
                  className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3.5 py-2.5 text-white"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[#BDCCD4]">Modalidad</label>
                  <select
                    value={productType}
                    onChange={(e) => setProductType(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2.5 text-white"
                  >
                    <option>Team Building Ride &amp; Fly</option>
                    <option>Bonos Regalo Corporativos</option>
                    <option>Evento Privado Academia</option>
                    <option>Grupo XKY FLY</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[#BDCCD4]">Participantes estimados</label>
                  <input
                    type="number"
                    min={4}
                    max={100}
                    value={teamSize}
                    onChange={(e) => setTeamSize(Math.max(4, Number(e.target.value) || 4))}
                    className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2.5 text-white"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className="w-full rounded-full bg-[#F2C894] py-3 font-bold text-[#0a1116]"
              >
                Enviar solicitud de propuesta
              </button>

              {submitted && (
                <div className="flex items-start gap-2 rounded-2xl border border-emerald-400/35 bg-emerald-500/15 p-4 text-emerald-100">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  <span>
                    Oportunidad B2B registrada para {company || "tu empresa"} ({teamSize} personas · {productType}). Pendiente revisión de capacidad y aprobación comercial.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
