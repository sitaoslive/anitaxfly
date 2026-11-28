"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Plus,
  Trash2,
  Sliders,
  CheckCircle2,
  ArrowLeft,
  Eye,
  Save,
  Tag,
  Copy,
  ChevronDown,
  Layers,
  Sparkles,
  ShieldAlert,
  UserCheck,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";

export interface FormFieldItem {
  id: string;
  label: string;
  type: "text" | "number" | "select" | "yes_no" | "file" | "emergency_contact";
  required: boolean;
  helpText?: string;
  condition?: {
    dependsOnFieldId: string;
    showIfValue: string;
  };
}

export interface CustomFormTemplate {
  id: string;
  title: string;
  activityType: "fly" | "ride" | "tour" | "global";
  description: string;
  fields: FormFieldItem[];
}

const DEFAULT_TEMPLATES: CustomFormTemplate[] = [
  {
    id: "form-fly-01",
    title: "Cuestionario de Salud & Peso para Vuelo Tándem",
    activityType: "fly",
    description: "Requisitos obligatorios antes del despegue en San Félix o Cocorná. Cumple con la Ley 1581 de protección de datos de salud.",
    fields: [
      { id: "f1", label: "Peso declarado (kg)", type: "number", required: true, helpText: "Rango seguro del equipo tándem: 40 a 110 kg" },
      { id: "f2", label: "¿Tienes EPS colombiana o seguro internacional?", type: "select", required: true },
      {
        id: "f3",
        label: "Nombre de tu EPS colombiana",
        type: "text",
        required: true,
        condition: { dependsOnFieldId: "f2", showIfValue: "EPS Colombiana" },
      },
      {
        id: "f4",
        label: "Número de póliza de asistencia internacional",
        type: "text",
        required: true,
        condition: { dependsOnFieldId: "f2", showIfValue: "Seguro Internacional" },
      },
      { id: "f5", label: "Contacto de emergencia (Nombre y teléfono)", type: "emergency_contact", required: true },
      { id: "f6", label: "¿Presentas alguna condición cardíaca, cirugía reciente o embarazo?", type: "yes_no", required: true },
    ],
  },
  {
    id: "form-ride-01",
    title: "Ficha de Protección & Habilidades para Academia de Moto",
    activityType: "ride",
    description: "Evaluación previa de equipamiento de protección y nivel de experiencia para Cero a Cien.",
    fields: [
      { id: "r1", label: "Estatura (cm)", type: "number", required: true, helpText: "Para asignar la moto de escuela adecuada" },
      { id: "r2", label: "¿Cuentas con casco propio certificado ECE 22.06 / DOT?", type: "yes_no", required: true },
      { id: "r3", label: "¿Tomas el curso con moto propia o moto de la academia?", type: "select", required: true },
      { id: "r4", label: "Contacto de emergencia familiar", type: "emergency_contact", required: true },
    ],
  },
];

export default function CustomFormBuilderPage() {
  const [templates, setTemplates] = useState<CustomFormTemplate[]>(DEFAULT_TEMPLATES);
  const [activeTemplate, setActiveTemplate] = useState<CustomFormTemplate>(DEFAULT_TEMPLATES[0]);
  const [saveToast, setSaveToast] = useState<string | null>(null);

  // Field being added
  const [newFieldLabel, setNewFieldLabel] = useState("");
  const [newFieldType, setNewFieldType] = useState<FormFieldItem["type"]>("text");
  const [newFieldRequired, setNewFieldRequired] = useState(true);

  const handleAddField = () => {
    if (!newFieldLabel.trim()) return;
    const newField: FormFieldItem = {
      id: `fld-${Date.now()}`,
      label: newFieldLabel,
      type: newFieldType,
      required: newFieldRequired,
    };
    setActiveTemplate({
      ...activeTemplate,
      fields: [...activeTemplate.fields, newField],
    });
    setNewFieldLabel("");
  };

  const handleRemoveField = (id: string) => {
    setActiveTemplate({
      ...activeTemplate,
      fields: activeTemplate.fields.filter((f) => f.id !== id),
    });
  };

  const handleSaveForm = () => {
    setTemplates((prev) =>
      prev.map((t) => (t.id === activeTemplate.id ? activeTemplate : t))
    );
    setSaveToast(`Formulario "${activeTemplate.title}" guardado con éxito.`);
    setTimeout(() => setSaveToast(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Form Builder 4.0 · Constructor Visual de Cuestionarios, Salud y Requisitos Personalizados." />

      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0f1b22]/95 backdrop-blur-xl px-6 py-4">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin/super" className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#D1B77A]">
                Super Admin · Formularios
              </span>
              <h1 className="text-xl font-bold font-serif text-white">Constructor de Requisitos & Salud</h1>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSaveForm}
            className="px-4 py-2 rounded-full bg-[#D1B77A] text-[#0a1116] font-extrabold text-xs hover:bg-[#e4c98f] transition flex items-center gap-1.5 shadow-lg"
          >
            <Save className="w-4 h-4" /> Guardar Formulario
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8 space-y-6">
        {saveToast && (
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#D1B77A] text-[#0a1116] font-bold text-xs shadow-2xl">
            <CheckCircle2 className="w-4 h-4" /> {saveToast}
          </div>
        )}

        {/* TEMPLATE SWITCHER */}
        <div className="flex gap-2 border-b border-white/10 pb-4 overflow-x-auto text-xs">
          {templates.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => setActiveTemplate(tpl)}
              className={`px-4 py-2 rounded-2xl whitespace-nowrap transition font-bold ${
                activeTemplate.id === tpl.id
                  ? "bg-[#D1B77A] text-[#0a1116]"
                  : "bg-[#0f1b22] text-gray-300 border border-white/10 hover:border-white/20"
              }`}
            >
              {tpl.title}
            </button>
          ))}
        </div>

        {/* 2-COLUMN BUILDER & LIVE PREVIEW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-xs">
          {/* LEFT: FIELD BUILDER (COL 1-7) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 rounded-3xl bg-[#0f1b22] border border-white/10 space-y-4">
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#D1B77A]" /> Configuración del Formulario
              </h3>

              <div>
                <label className="block text-gray-300 font-bold mb-1">Nombre del Cuestionario</label>
                <input
                  type="text"
                  value={activeTemplate.title}
                  onChange={(e) => setActiveTemplate({ ...activeTemplate, title: e.target.value })}
                  className="w-full p-2.5 bg-[#0a1116] border border-white/15 rounded-xl text-white text-xs focus:border-[#D1B77A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1">Instrucciones para el Cliente</label>
                <textarea
                  rows={2}
                  value={activeTemplate.description}
                  onChange={(e) => setActiveTemplate({ ...activeTemplate, description: e.target.value })}
                  className="w-full p-2.5 bg-[#0a1116] border border-white/15 rounded-xl text-white text-xs focus:border-[#D1B77A] focus:outline-none"
                />
              </div>
            </div>

            {/* FIELD LIST */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Campos Activos ({activeTemplate.fields.length})
              </h4>

              {activeTemplate.fields.map((fld, idx) => (
                <div
                  key={fld.id}
                  className="p-4 rounded-2xl bg-[#0f1b22] border border-white/10 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center font-mono text-[10px] text-gray-400">
                      {idx + 1}
                    </span>
                    <div className="truncate">
                      <p className="font-bold text-white text-xs truncate">{fld.label}</p>
                      <div className="flex items-center gap-2 text-[10px] text-gray-400 mt-0.5">
                        <span className="uppercase font-mono text-[#D1B77A]">{fld.type}</span>
                        {fld.required && <span className="text-amber-300">· Obligatorio</span>}
                        {fld.condition && (
                          <span className="text-emerald-400">· Condicional activo</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveField(fld.id)}
                    className="p-1.5 rounded-lg text-gray-500 hover:text-rose-400 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* ADD FIELD FORM */}
            <div className="p-5 rounded-3xl bg-[#0a1116] border border-dashed border-white/20 space-y-3">
              <h4 className="font-bold text-white text-xs flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#D1B77A]" /> Agregar Nuevo Campo al Cuestionario
              </h4>

              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <input
                    type="text"
                    placeholder="Pregunta o etiqueta del campo..."
                    value={newFieldLabel}
                    onChange={(e) => setNewFieldLabel(e.target.value)}
                    className="w-full p-2.5 bg-[#0f1b22] border border-white/15 rounded-xl text-white text-xs placeholder-gray-500 focus:outline-none focus:border-[#D1B77A]"
                  />
                </div>
                <div>
                  <select
                    value={newFieldType}
                    onChange={(e) => setNewFieldType(e.target.value as any)}
                    className="w-full p-2.5 bg-[#0f1b22] border border-white/15 rounded-xl text-white text-xs focus:outline-none focus:border-[#D1B77A]"
                  >
                    <option value="text">Texto corto</option>
                    <option value="number">Número</option>
                    <option value="select">Selección desplegable</option>
                    <option value="yes_no">Sí / No</option>
                    <option value="file">Subir archivo / foto</option>
                    <option value="emergency_contact">Contacto de emergencia</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-gray-300">
                  <input
                    type="checkbox"
                    checked={newFieldRequired}
                    onChange={(e) => setNewFieldRequired(e.target.checked)}
                    className="rounded accent-[#D1B77A]"
                  />
                  <span>Campo obligatorio para participar</span>
                </label>

                <button
                  type="button"
                  onClick={handleAddField}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-[#D1B77A] hover:text-[#0a1116] text-white font-bold transition"
                >
                  + Agregar Campo
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: LIVE PREVIEW (COL 8-12) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-3xl bg-[#0f1b22] border border-[#D1B77A]/30 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-gray-400 font-bold flex items-center gap-1.5 text-xs">
                  <Eye className="w-4 h-4 text-[#D1B77A]" /> Vista Previa del Cliente
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">100% Interactivo</span>
              </div>

              <div>
                <h4 className="font-bold text-white text-base font-serif">{activeTemplate.title}</h4>
                <p className="text-gray-400 text-xs mt-1 leading-relaxed">{activeTemplate.description}</p>
              </div>

              {/* MOCK CLIENT FORM RENDER */}
              <div className="space-y-3 pt-2">
                {activeTemplate.fields.map((fld) => (
                  <div key={fld.id} className="space-y-1">
                    <label className="block text-gray-300 text-xs font-semibold">
                      {fld.label} {fld.required && <span className="text-rose-400">*</span>}
                    </label>

                    {fld.type === "text" && (
                      <input
                        type="text"
                        placeholder="Escribe tu respuesta aquí..."
                        className="w-full p-2.5 rounded-xl bg-[#0a1116] border border-white/10 text-white text-xs placeholder-gray-600 focus:outline-none"
                      />
                    )}

                    {fld.type === "number" && (
                      <input
                        type="number"
                        placeholder="0"
                        className="w-full p-2.5 rounded-xl bg-[#0a1116] border border-white/10 text-white text-xs placeholder-gray-600 focus:outline-none font-mono"
                      />
                    )}

                    {fld.type === "select" && (
                      <select className="w-full p-2.5 rounded-xl bg-[#0a1116] border border-white/10 text-white text-xs focus:outline-none">
                        <option>EPS Colombiana (SURA, Sanitas, Compensar...)</option>
                        <option>Seguro de Asistencia Internacional / Viajero</option>
                        <option>Medicina Prepagada</option>
                      </select>
                    )}

                    {fld.type === "yes_no" && (
                      <div className="flex gap-2">
                        <button type="button" className="flex-1 py-1.5 rounded-lg border border-white/10 text-gray-300 text-xs">
                          Sí
                        </button>
                        <button type="button" className="flex-1 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-bold">
                          No
                        </button>
                      </div>
                    )}

                    {fld.type === "emergency_contact" && (
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="Nombre familiar"
                          className="p-2.5 rounded-xl bg-[#0a1116] border border-white/10 text-white text-xs placeholder-gray-600 focus:outline-none"
                        />
                        <input
                          type="tel"
                          placeholder="+57 300 123 4567"
                          className="p-2.5 rounded-xl bg-[#0a1116] border border-white/10 text-white text-xs placeholder-gray-600 focus:outline-none font-mono"
                        />
                      </div>
                    )}

                    {fld.helpText && (
                      <span className="text-[10px] text-gray-500 block">{fld.helpText}</span>
                    )}
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-white/10">
                <span className="text-[10px] text-gray-500 block leading-tight">
                  Tus respuestas quedan cifradas y solo serán revisadas por el personal operativo autorizado antes de la actividad.
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
