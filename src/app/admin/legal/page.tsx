"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  FileText,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  Plus,
  Eye,
  Edit3,
  Save,
  Globe,
  Tag,
  History,
  Lock,
  Download,
  Share2,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";

export interface LegalDocumentRecord {
  id: string;
  title: string;
  category: "terms" | "privacy" | "consent" | "cancellation" | "provider" | "brand";
  scope: "global" | "fly" | "ride" | "marketplace";
  version: string;
  status: "published" | "draft" | "review";
  effectiveDate: string;
  lastEditedBy: string;
  content: string;
  checksum: string;
}

const INITIAL_DOCS: LegalDocumentRecord[] = [
  {
    id: "doc-01",
    title: "Términos y Condiciones Generales de Uso y Reserva",
    category: "terms",
    scope: "global",
    version: "2.4",
    status: "published",
    effectiveDate: "2026-11-28",
    lastEditedBy: "Anita (Fundadora)",
    content: "Términos aplicables a todos los usuarios de la plataforma Ride or Fly. Regula la navegación, reserva, pasarela de pagos, acreditaciones y derechos del consumidor en Colombia bajo la Ley 1480 de 2011.",
    checksum: "sha256_e8f49a1...",
  },
  {
    id: "doc-02",
    title: "Política de Privacidad y Tratamiento de Datos Personales (Ley 1581)",
    category: "privacy",
    scope: "global",
    version: "3.0",
    status: "published",
    effectiveDate: "2026-11-28",
    lastEditedBy: "Asesor Jurídico",
    content: "Autorización expresa para la recolección, almacenamiento y tratamiento de datos personales y sensibles (salud/EPS). Garantiza los derechos de Habeas Data, consulta, actualización y supresión.",
    checksum: "sha256_b1029c4...",
  },
  {
    id: "doc-03",
    title: "Consentimiento Informado de Vuelo en Parapente Biplaza (Skyfly)",
    category: "consent",
    scope: "fly",
    version: "4.1",
    status: "published",
    effectiveDate: "2026-11-28",
    lastEditedBy: "Capitán Alejandro Vélez (Piloto Jefe)",
    content: "Documento de asunción voluntaria de riesgos inherentes al vuelo libre en parapente biplaza. Exonera de responsabilidad civil extracontractual por fuerza mayor o caso fortuito meteorológico y confirma aptitud física declarada.",
    checksum: "sha256_77fa281...",
  },
  {
    id: "doc-04",
    title: "Consentimiento Informado y Reglas de Pista de Moto (Cero a Cien)",
    category: "consent",
    scope: "ride",
    version: "2.2",
    status: "published",
    effectiveDate: "2026-11-28",
    lastEditedBy: "Mateo Ramírez (Instructor Jefe)",
    content: "Normas de seguridad en circuito cerrado, uso obligatorio de elementos de protección personal (casco ECE 22.06, chaqueta, guantes) y declaración de idoneidad física para la conducción de motocicletas.",
    checksum: "sha256_33918da...",
  },
  {
    id: "doc-05",
    title: "Política de Reprogramación Meteorológica y Cancelaciones",
    category: "cancellation",
    scope: "global",
    version: "1.8",
    status: "published",
    effectiveDate: "2026-11-28",
    lastEditedBy: "Anita (Fundadora)",
    content: "Reglas de suspensión operativa por viento o lluvia. El piloto conserva la autoridad absoluta de seguridad; los vuelos suspendidos se reprograman sin penalidad dentro de una vigencia de 12 meses.",
    checksum: "sha256_48ac912...",
  },
  {
    id: "doc-06",
    title: "Acuerdo Marco de Marketplace para Proveedores Independientes",
    category: "provider",
    scope: "marketplace",
    version: "2.0",
    status: "published",
    effectiveDate: "2026-11-28",
    lastEditedBy: "Asesor Comercial",
    content: "Regula las comisiones de intermediación (10% marketplace / 4% directo en plan Pro), dispersión de liquidaciones, retenciones tributarias colombianas y estándares de calidad del servicio.",
    checksum: "sha256_99bba34...",
  },
];

export default function LegalCenterAdminPage() {
  const [docs, setDocs] = useState<LegalDocumentRecord[]>(INITIAL_DOCS);
  const [selectedDoc, setSelectedDoc] = useState<LegalDocumentRecord | null>(null);
  const [editorContent, setEditorContent] = useState("");
  const [editorTitle, setEditorTitle] = useState("");
  const [editorScope, setEditorScope] = useState<"global" | "fly" | "ride" | "marketplace">("global");
  const [saveToast, setSaveToast] = useState<string | null>(null);

  const handleEditDoc = (doc: LegalDocumentRecord) => {
    setSelectedDoc(doc);
    setEditorTitle(doc.title);
    setEditorContent(doc.content);
    setEditorScope(doc.scope);
  };

  const handleSaveDoc = () => {
    if (!selectedDoc) return;
    const nextVersion = (parseFloat(selectedDoc.version) + 0.1).toFixed(1);
    const updated = docs.map((d) =>
      d.id === selectedDoc.id
        ? {
            ...d,
            title: editorTitle,
            content: editorContent,
            scope: editorScope,
            version: nextVersion,
            effectiveDate: new Date().toISOString().split("T")[0],
            lastEditedBy: "Anita (Fundadora)",
            checksum: `sha256_${Date.now().toString(16)}...`,
          }
        : d
    );
    setDocs(updated);
    setSelectedDoc(null);
    setSaveToast(`Nueva versión v${nextVersion} guardada y publicada.`);
    setTimeout(() => setSaveToast(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Legal & Safety Center 4.0 · Editor Universal de Documentos, Versiones y Asignación de Requisitos." />

      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0f1b22]/95 backdrop-blur-xl px-6 py-4">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin/super" className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#D1B77A]">
                Super Admin · Legal & Seguridad
              </span>
              <h1 className="text-xl font-bold font-serif text-white">Centro Jurídico & Documental</h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold font-mono">
              6 Documentos Publicados
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8 space-y-6">
        {saveToast && (
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#D1B77A] text-[#0a1116] font-bold text-xs shadow-2xl">
            <CheckCircle2 className="w-4 h-4" /> {saveToast}
          </div>
        )}

        {/* EXPLANATORY BANNER */}
        <div className="p-6 rounded-3xl bg-[#0f1b22] border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#D1B77A]" /> Gestión Jurídica sin Código
            </h2>
            <p className="text-xs text-gray-400">
              Anita y su equipo jurídico pueden editar términos, consentimientos informados y políticas de cancelación. Las modificaciones generan una versión inmutable con checksum sin alterar reservas pasadas.
            </p>
          </div>
          <Link
            href="/legal"
            target="_blank"
            className="px-4 py-2.5 rounded-full bg-white/10 text-white font-bold text-xs hover:bg-white/20 transition flex items-center gap-2 shrink-0"
          >
            <Globe className="w-4 h-4" /> Ver Portal Legal Público
          </Link>
        </div>

        {/* DOCUMENT LIST */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {docs.map((doc) => (
            <div
              key={doc.id}
              className="p-5 rounded-3xl bg-[#0f1b22] border border-white/10 hover:border-white/20 transition space-y-3 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[10px] font-mono text-gray-400">
                  <span className="px-2 py-0.5 rounded bg-white/5 text-gray-300 font-bold uppercase">
                    {doc.scope}
                  </span>
                  <span>Versión {doc.version} · {doc.effectiveDate}</span>
                </div>
                <h3 className="font-bold text-sm text-white mt-2 leading-snug">{doc.title}</h3>
                <p className="text-xs text-gray-400 mt-1 line-clamp-3 leading-relaxed">{doc.content}</p>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                <span className="text-[10px] text-gray-500 font-mono">Hash: {doc.checksum}</span>
                <button
                  type="button"
                  onClick={() => handleEditDoc(doc)}
                  className="px-3 py-1.5 rounded-lg bg-[#D1B77A] text-[#0a1116] font-bold text-xs hover:bg-[#e4c98f] transition flex items-center gap-1.5"
                >
                  <Edit3 className="w-3.5 h-3.5" /> Editar Plantilla
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* RICH EDITOR MODAL */}
      {selectedDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="w-full max-w-2xl bg-[#0f1b22] border border-white/20 rounded-3xl p-6 shadow-2xl space-y-4 max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div>
                <span className="text-[10px] text-[#D1B77A] font-bold uppercase font-mono">
                  Editor de Plantilla Legal · Versión Actual v{selectedDoc.version}
                </span>
                <h3 className="text-base font-bold text-white mt-0.5">{selectedDoc.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 overflow-y-auto flex-1 text-xs">
              <div>
                <label className="block text-gray-300 font-bold mb-1">Título del Documento</label>
                <input
                  type="text"
                  value={editorTitle}
                  onChange={(e) => setEditorTitle(e.target.value)}
                  className="w-full p-2.5 bg-[#0a1116] border border-white/15 rounded-xl text-white text-xs focus:border-[#D1B77A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1">Ámbito de Aplicación (Alcance)</label>
                <select
                  value={editorScope}
                  onChange={(e) => setEditorScope(e.target.value as any)}
                  className="w-full p-2.5 bg-[#0a1116] border border-white/15 rounded-xl text-white text-xs focus:border-[#D1B77A] focus:outline-none"
                >
                  <option value="global">Plataforma Global (Todos los servicios)</option>
                  <option value="fly">FLY (Vuelos tándem y parapente)</option>
                  <option value="ride">RIDE (Cursos de moto y pista)</option>
                  <option value="marketplace">Marketplace & Proveedores</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1">
                  Texto del Documento / Cláusulas Legales
                </label>
                <textarea
                  rows={8}
                  value={editorContent}
                  onChange={(e) => setEditorContent(e.target.value)}
                  className="w-full p-3 bg-[#0a1116] border border-white/15 rounded-xl text-white text-xs leading-relaxed focus:border-[#D1B77A] focus:outline-none font-sans"
                />
              </div>

              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-400/20 text-amber-200 text-[11px]">
                <span className="font-bold">Regla de Versión Inmutable:</span> Al guardar se creará la versión{" "}
                <strong>v{(parseFloat(selectedDoc.version) + 0.1).toFixed(1)}</strong> con firma criptográfica. Los clientes con reservas previas conservarán la versión aceptada en su momento.
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                className="px-4 py-2 rounded-xl text-gray-400 hover:text-white text-xs"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleSaveDoc}
                className="px-5 py-2.5 rounded-xl bg-[#D1B77A] text-[#0a1116] font-extrabold text-xs hover:bg-[#e4c98f] transition flex items-center gap-1.5"
              >
                <Save className="w-4 h-4" /> Guardar y Publicar Nueva Versión
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
