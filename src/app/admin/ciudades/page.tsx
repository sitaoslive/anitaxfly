"use client";

import React, { useState } from "react";
import { Check, MapPin, Plus } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { CITIES_DEMO } from "@/lib/data/demo-catalog";

const WIZARD_STEPS = [
  "1. Territorio",
  "2. Marcas y Sedes",
  "3. Tarifas y Políticas",
  "4. Media y SEO",
  "5. Seguridad y Publicación",
];

export default function AdminCitiesPage() {
  const [cities, setCities] = useState(CITIES_DEMO);
  const [step, setStep] = useState(0);
  const [newCityName, setNewCityName] = useState("Manizales");
  const [newDept, setNewDept] = useState("Caldas");
  const [createdNotice, setCreatedNotice] = useState<string | null>(null);

  const handleSaveDraft = () => {
    setCities((prev) => [
      {
        id: `city-${Date.now()}`,
        name: newCityName,
        department: newDept,
        country: "Colombia",
        timezone: "America/Bogota",
        currency: "COP",
        brandsEnabled: ["cero-a-cien", "skyfly"],
        status: "draft",
        venuesCount: 0,
        flyingSitesCount: 0,
        collaboratorsCount: 0,
      },
      ...prev,
    ]);
    setCreatedNotice(`Borrador generado para ${newCityName} (${newDept}) sin requerir desarrollo.`);
  };

  return (
    <AdminShell
      title="Gestor de Ciudades & Expansión"
      subtitle="Asistente Launch a New City en 5 pasos reutilizables"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Wizard */}
        <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/70 p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-white">
              Asistente: Launch a New City
            </h2>
            <span className="rounded-full bg-[#F2C894]/20 px-3 py-1 text-[10px] font-bold text-[#F2C894]">
              Paso {step + 1} de 5
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {WIZARD_STEPS.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setStep(idx)}
                className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                  step === idx
                    ? "bg-[#F2C894] text-[#0a1116]"
                    : "bg-white/5 text-[#E6EEF2]/70 hover:bg-white/10"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-[#0a1116] p-5 text-xs">
            {step === 0 && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[#E6EEF2]/70">Ciudad</label>
                  <input
                    value={newCityName}
                    onChange={(e) => setNewCityName(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0f1b22] px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[#E6EEF2]/70">Departamento</label>
                  <input
                    value={newDept}
                    onChange={(e) => setNewDept(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0f1b22] px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[#E6EEF2]/70">Zona Horaria</label>
                  <input readOnly value="America/Bogota" className="w-full rounded-xl border border-white/10 bg-[#0f1b22]/60 px-3 py-2 text-[#E6EEF2]" />
                </div>
                <div>
                  <label className="mb-1 block text-[#E6EEF2]/70">Moneda</label>
                  <input readOnly value="COP" className="w-full rounded-xl border border-white/10 bg-[#0f1b22]/60 px-3 py-2 text-[#E6EEF2]" />
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-3">
                <p className="font-semibold text-[#F2C894]">Marcas y recursos habilitados</p>
                <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Cero a Cien Academy (Sedes + Instructores)</label>
                <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> XKY FLY (Voladeros + Operadores + Pilotos)</label>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-3">
                <p className="font-semibold text-[#F2C894]">Tarifas y políticas locales</p>
                <p className="text-[#E6EEF2]/80">Cada ciudad hereda reglas base configurables y permite precios independientes sin tocar código.</p>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-3">
                <p className="font-semibold text-[#F2C894]">Página comercial autogenerada + SEO</p>
                <p className="text-[#E6EEF2]/80">URL amigable generada: <code className="text-[#60BEDA]">/destinos/{newCityName.toLowerCase()}</code></p>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-3">
                <p className="font-semibold text-[#F2C894]">Validaciones antes de publicar</p>
                <p className="flex items-center gap-2"><Check className="h-4 w-4 text-[#F2C894]" /> Medios de pago y políticas locales revisadas</p>
                <p className="flex items-center gap-2"><Check className="h-4 w-4 text-[#F2C894]" /> Estado inicial seguro: Borrador</p>
              </div>
            )}

            <div className="mt-6 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(4, s + 1))}
                className="rounded-full border border-white/20 px-4 py-2 font-semibold hover:bg-white/10"
              >
                Siguiente paso
              </button>
              <button
                type="button"
                onClick={handleSaveDraft}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F2C894] px-5 py-2 font-bold text-[#0a1116]"
              >
                <Plus className="h-4 w-4" /> Guardar borrador de ciudad
              </button>
            </div>
          </div>

          {createdNotice && (
            <p className="mt-4 rounded-xl border border-emerald-400/35 bg-emerald-500/15 p-3 text-xs text-emerald-100">
              {createdNotice}
            </p>
          )}
        </div>

        {/* Configured Cities */}
        <div className="space-y-3 lg:col-span-5">
          <h2 className="font-display text-lg font-bold">Ciudades en ecosistema</h2>
          {cities.map((c) => (
            <div
              key={c.id}
              className="rounded-2xl border border-white/10 bg-[#0f1b22]/60 p-4 text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-bold text-white">
                  <MapPin className="h-3.5 w-3.5 text-[#F2C894]" />
                  {c.name}
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px]">
                  {c.status}
                </span>
              </div>
              <p className="mt-1 text-[#E6EEF2]/70">
                {c.department} · Sedes: {c.venuesCount} · Voladeros: {c.flyingSitesCount}
              </p>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
