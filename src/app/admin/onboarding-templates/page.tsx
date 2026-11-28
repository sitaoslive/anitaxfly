"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Settings2,
  ShieldAlert,
  ShieldCheck,
  Plus,
  Copy,
  Layers,
  CheckCircle2,
  FileText,
  Sliders,
  Check,
  AlertCircle,
  HelpCircle,
  Trash2,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import {
  BASE_ONBOARDING_MODULES,
  OnboardingTemplateModule,
  validateTemplateModifications,
} from "@/lib/domain/partner-engine";

interface CategoryDefinition {
  id: string;
  name: string;
  vertical: string;
  description: string;
}

const CATEGORIES: CategoryDefinition[] = [
  { id: "pilot", name: "Piloto Tándem", vertical: "Vuelo", description: "Vuelos biplaza comerciales y experiencias térmicas" },
  { id: "paragliding_school", name: "Escuela de Parapente", vertical: "Vuelo", description: "Formación de pilotos y cursos de progresión" },
  { id: "motorcycle_academy", name: "Academia de Moto", vertical: "Moto", description: "Cursos de iniciación, pistas cerradas y curvas" },
  { id: "tour_operator", name: "Operador de Tours", vertical: "Tours", description: "Expediciones todoterreno y viajes organizados" },
  { id: "brand", name: "Marca o Tienda", vertical: "Comercio", description: "Venta de equipamiento, cascos y accesorios" },
  { id: "sponsor", name: "Patrocinador", vertical: "Publicidad", description: "Activaciones de marca y acuerdos de co-branding" },
  { id: "club", name: "Club de Aventura", vertical: "Comunidad", description: "Comunidades de moteros y salidas grupales" },
  { id: "motorcycle_rental", name: "Alquiler de Motos", vertical: "Expansión", description: "Renta de motocicletas adventure y touring" },
  { id: "adventure_photographer", name: "Fotógrafo de Aventura", vertical: "Expansión", description: "Fotografía y video profesional en ruta" },
  { id: "camping_operator", name: "Glamping / Camping", vertical: "Expansión", description: "Alojamiento boutique en zonas remotas" },
  { id: "hotel", name: "Hotel o Albergue", vertical: "Expansión", description: "Puntos de descanso y kiosko de reservas" },
  { id: "workshop", name: "Taller Mecánico", vertical: "Expansión", description: "Servicios preventivos y rescate técnico" },
];

export default function OnboardingTemplateBuilderPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("pilot");
  const [modules, setModules] = useState<OnboardingTemplateModule[]>(BASE_ONBOARDING_MODULES);
  const [customRequirementName, setCustomRequirementName] = useState("");
  const [customRequirementCategory, setCustomRequirementCategory] = useState("general");
  const [notification, setNotification] = useState<string | null>(null);
  const [isCopying, setIsCopying] = useState(false);
  const [targetCategory, setTargetCategory] = useState("motorcycle_rental");

  const validation = validateTemplateModifications(modules);

  const toggleModuleRequired = (id: string) => {
    const mod = modules.find((m) => m.id === id);
    if (mod?.isProtected) {
      setNotification("Este requisito está protegido por normativa aeronáutica/legal y no puede ser desactivado.");
      setTimeout(() => setNotification(null), 4000);
      return;
    }
    setModules((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isRequired: !m.isRequired } : m))
    );
  };

  const removeModule = (id: string) => {
    const mod = modules.find((m) => m.id === id);
    if (mod?.isProtected) {
      setNotification("No es posible eliminar requisitos protegidos de seguridad y cumplimiento legal.");
      setTimeout(() => setNotification(null), 4000);
      return;
    }
    setModules((prev) => prev.filter((m) => m.id !== id));
  };

  const addCustomRequirement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customRequirementName.trim()) return;

    const newMod: OnboardingTemplateModule = {
      id: `custom_${Date.now()}`,
      name: customRequirementName.trim(),
      description: "Requisito complementario específico configurado por Super Admin.",
      isProtected: false,
      isRequired: true,
      category: customRequirementCategory,
      componentType: "form",
    };

    setModules((prev) => [...prev, newMod]);
    setCustomRequirementName("");
    setNotification("Requisito añadido a la plantilla.");
    setTimeout(() => setNotification(null), 3500);
  };

  const copyTemplate = () => {
    setIsCopying(true);
    setTimeout(() => {
      setIsCopying(false);
      setNotification(`Plantilla copiada exitosamente a la categoría ${targetCategory}.`);
      setSelectedCategory(targetCategory);
      setTimeout(() => setNotification(null), 4000);
    }, 600);
  };

  const currentCatObj = CATEGORIES.find((c) => c.id === selectedCategory) || CATEGORIES[0];

  return (
    <div className="min-h-screen bg-[#19201E] text-[#F7F5EE] py-8 px-4 sm:px-6 font-sans">
      <DemoDisclaimerStrip context="RIDE OR FLY · SUPER ADMIN — Onboarding Template Builder (Master Prompt 15 · Section 6)" />

      {/* Floating Notification */}
      {notification && (
        <div className="fixed top-4 right-4 z-50 bg-[#2D5A43] text-white px-5 py-3 rounded-2xl shadow-2xl border border-[#488265] flex items-center gap-3 text-sm font-medium animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-[#88C7A4]" />
          <span>{notification}</span>
        </div>
      )}

      <div className="max-w-5xl mx-auto mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Link
                href="/admin/partners"
                className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Mis aliados
              </Link>
              <span className="text-gray-600">/</span>
              <span className="text-xs text-[#88C7A4] font-mono uppercase tracking-wider">
                Configuración Universal
              </span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              Onboarding Template Builder
            </h1>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">
              Diseña y personaliza los requisitos de ingreso para cualquier tipo de negocio o aliado sin modificar código fuente.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={copyTemplate}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-semibold text-gray-200 transition"
            >
              <Copy className="w-3.5 h-3.5 text-[#88C7A4]" />
              {isCopying ? "Copiando..." : "Copiar configuración de plantilla"}
            </button>
          </div>
        </div>

        {/* Category Picker (Section 6) */}
        <div className="bg-[#252E2B] border border-white/5 rounded-2xl p-5 mt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <span className="text-[11px] font-bold text-[#88C7A4] uppercase tracking-wider font-mono">
                Categoría de Aliado
              </span>
              <h2 className="text-base font-bold text-white mt-0.5">
                {currentCatObj.name} ({currentCatObj.vertical})
              </h2>
            </div>
            <span className="text-xs text-gray-400">
              Total módulos activos: <strong className="text-white font-mono">{modules.length}</strong>
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                  selectedCategory === cat.id
                    ? "bg-[#2D5A43] text-white shadow-md border border-[#488265]"
                    : "bg-[#19201E] text-gray-400 hover:text-white border border-white/5"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Modules List & Protected Invariant Banner */}
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Protected Notice (Section 6 Requirement) */}
        <div className="bg-[#1D2522] border border-[#88C7A4]/20 rounded-2xl p-4 flex items-start gap-3.5 text-xs text-gray-300">
          <ShieldAlert className="w-5 h-5 text-[#88C7A4] shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-white">
              Regla de Seguridad Aérea y Cumplimiento Legal (Protegido por Backend)
            </p>
            <p className="text-gray-400 mt-0.5 leading-relaxed">
              Los requisitos de cualificación oficial, seguro de responsabilidad civil, zonas de vuelo/pistas autorizadas y acuerdo comercial son validados estrictamente por el backend y <strong>no pueden ser removidos</strong> mediante edición ordinaria de plantillas.
            </p>
          </div>
        </div>

        {/* Modules Table */}
        <div className="bg-[#252E2B] border border-white/5 rounded-2xl p-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/5">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#88C7A4]" />
              Módulos Base de Onboarding
            </h3>
            <span className="text-xs font-mono text-gray-400">
              {modules.filter((m) => m.isProtected).length} protegidos · {modules.filter((m) => !m.isProtected).length} configurables
            </span>
          </div>

          <div className="divide-y divide-white/5 mt-2">
            {modules.map((mod) => (
              <div
                key={mod.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <h4 className="font-bold text-sm text-white">{mod.name}</h4>
                    {mod.isProtected ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-[#88C7A4]/15 text-[#88C7A4] border border-[#88C7A4]/30">
                        <ShieldCheck className="w-3 h-3" /> Protegido
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 text-gray-400">
                        Configurable
                      </span>
                    )}
                    <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 bg-black/30 rounded text-gray-400">
                      {mod.componentType}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400">{mod.description}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    onClick={() => toggleModuleRequired(mod.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      mod.isRequired
                        ? "bg-[#2D5A43] text-white"
                        : "bg-white/5 text-gray-400 hover:text-white"
                    }`}
                  >
                    {mod.isRequired ? "Obligatorio" : "Opcional"}
                  </button>

                  {!mod.isProtected && (
                    <button
                      onClick={() => removeModule(mod.id)}
                      className="p-1.5 rounded-lg text-gray-500 hover:text-[#FF7A59] hover:bg-white/5 transition"
                      title="Eliminar requisito"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Add Custom Requirement (Section 6) */}
          <form
            onSubmit={addCustomRequirement}
            className="mt-6 pt-6 border-t border-white/5 flex flex-col sm:flex-row gap-3"
          >
            <input
              type="text"
              placeholder="Nombre del nuevo requisito (Ej. Certificado de Primeros Auxilios)"
              value={customRequirementName}
              onChange={(e) => setCustomRequirementName(e.target.value)}
              className="flex-1 bg-[#19201E] border border-white/10 rounded-xl px-4 py-2 text-xs text-white outline-none focus:border-[#488265]"
            />
            <select
              value={customRequirementCategory}
              onChange={(e) => setCustomRequirementCategory(e.target.value)}
              className="bg-[#19201E] border border-white/10 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#488265]"
            >
              <option value="safety">Seguridad</option>
              <option value="legal">Legal & Fiscal</option>
              <option value="commercial">Comercial</option>
              <option value="operations">Operaciones</option>
              <option value="general">General</option>
            </select>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#2D5A43] hover:bg-[#386d52] text-white text-xs font-bold transition shrink-0"
            >
              <Plus className="w-4 h-4" /> Agregar requisito
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}