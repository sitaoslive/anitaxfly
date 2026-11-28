"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Users,
  UserPlus,
  Clock,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  Send,
  Building,
  Shield,
  Eye,
  Filter,
  Layers,
  Phone,
  Mail,
  ExternalLink,
  ChevronRight,
  X,
  CreditCard,
  Settings2,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import {
  INITIAL_PARTNER_ATTENTION_QUEUE,
  PartnerQueueItem,
  dispatchPartnerAction,
} from "@/lib/domain/partner-engine";

export default function PartnerActivationCenterPage() {
  const [partners, setPartners] = useState<PartnerQueueItem[]>(INITIAL_PARTNER_ATTENTION_QUEUE);
  const [selectedPartner, setSelectedPartner] = useState<PartnerQueueItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [actionNotification, setActionNotification] = useState<string | null>(null);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteForm, setInviteForm] = useState({
    name: "",
    businessName: "",
    role: "pilot",
    contact: "",
  });

  const filteredPartners = partners.filter((p) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "pilots") return p.role === "pilot";
    if (activeFilter === "instructors") return p.role === "motorcycle_academy" || p.role === "motorcycle_instructor";
    if (activeFilter === "brands") return p.role === "brand";
    if (activeFilter === "operators") return p.role === "tour_operator";
    if (activeFilter === "sponsors") return p.role === "sponsor";
    return true;
  });

  const handleAction = (
    partnerId: string,
    actionType: "send_reminder" | "delegate_review" | "request_correction" | "approve_requirement" | "activate_partner",
    payload?: { channel?: "whatsapp" | "email"; notes?: string; reviewerEmail?: string; requirementKey?: string }
  ) => {
    const res = dispatchPartnerAction(partnerId, actionType, payload);
    setActionNotification(res.message);

    if (actionType === "activate_partner") {
      setPartners((prev) =>
        prev.map((p) =>
          p.id === partnerId
            ? { ...p, status: "active", completionPercentage: 100, pendingItemSummary: "Totalmente activado" }
            : p
        )
      );
    } else if (actionType === "approve_requirement" && selectedPartner) {
      setPartners((prev) =>
        prev.map((p) =>
          p.id === partnerId
            ? {
                ...p,
                completionPercentage: Math.min(100, p.completionPercentage + 15),
                documents: p.documents.map((d) =>
                  d.name === payload?.requirementKey ? { ...d, status: "approved" } : d
                ),
              }
            : p
        )
      );
      setSelectedPartner((prev) =>
        prev
          ? {
              ...prev,
              completionPercentage: Math.min(100, prev.completionPercentage + 15),
              documents: prev.documents.map((d) =>
                d.name === payload?.requirementKey ? { ...d, status: "approved" } : d
              ),
            }
          : null
      );
    }

    setTimeout(() => setActionNotification(null), 4500);
  };

  return (
    <div className="min-h-screen bg-[#19201E] text-[#F7F5EE] py-8 px-4 sm:px-6 font-sans">
      <DemoDisclaimerStrip context="RIDE OR FLY · SUPER ADMIN — Mis Aliados & Partner Activation Center (Master Prompt 15)" />

      {/* Action Notification Banner */}
      {actionNotification && (
        <div className="fixed top-4 right-4 z-50 bg-[#2D5A43] text-white px-5 py-3 rounded-2xl shadow-2xl border border-[#488265] flex items-center gap-3 animate-fade-in text-sm font-medium">
          <CheckCircle2 className="w-5 h-5 text-[#88C7A4]" />
          <span>{actionNotification}</span>
          <button onClick={() => setActionNotification(null)} className="ml-2 hover:opacity-75">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Top Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <Link
                href="/admin/studio"
                className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Business Studio
              </Link>
              <span className="text-gray-600">/</span>
              <span className="text-xs text-[#88C7A4] font-mono uppercase tracking-wider">
                Super Admin
              </span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              Mis aliados
            </h1>
            <p className="text-sm text-gray-400 mt-1">
              Centro centralizado de activación, verificación de requisitos y habilitación comercial de proveedores.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin/onboarding-templates"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-[#252E2B] text-xs font-semibold text-gray-300 hover:text-white hover:border-[#488265] transition"
            >
              <Settings2 className="w-4 h-4 text-[#88C7A4]" />
              Plantillas de Requisitos
            </Link>
            <button
              onClick={() => setIsInviteModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2D5A43] hover:bg-[#386d52] text-white text-xs font-bold transition shadow-lg shadow-[#2D5A43]/20"
            >
              <UserPlus className="w-4 h-4" />
              + Invitar aliado
            </button>
          </div>
        </div>

        {/* Section 7 Metrics Header */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-[#252E2B] border border-white/5 rounded-2xl p-5">
            <div className="flex items-center justify-between text-gray-400 text-xs font-medium">
              <span>Solicitudes</span>
              <Users className="w-4 h-4 text-[#88C7A4]" />
            </div>
            <div className="text-3xl font-black text-white mt-2">24</div>
            <p className="text-[11px] text-gray-500 mt-1">Registros recibidos este mes</p>
          </div>

          <div className="bg-[#252E2B] border border-white/5 rounded-2xl p-5">
            <div className="flex items-center justify-between text-gray-400 text-xs font-medium">
              <span>En configuración</span>
              <Clock className="w-4 h-4 text-[#E5A93C]" />
            </div>
            <div className="text-3xl font-black text-[#E5A93C] mt-2">12</div>
            <p className="text-[11px] text-gray-500 mt-1">Completando datos y perfil</p>
          </div>

          <div className="bg-[#252E2B] border border-white/5 rounded-2xl p-5">
            <div className="flex items-center justify-between text-gray-400 text-xs font-medium">
              <span>Por aprobar</span>
              <AlertTriangle className="w-4 h-4 text-[#FF7A59]" />
            </div>
            <div className="text-3xl font-black text-[#FF7A59] mt-2">6</div>
            <p className="text-[11px] text-gray-500 mt-1">Requieren revisión de Anita</p>
          </div>

          <div className="bg-[#252E2B] border border-white/5 rounded-2xl p-5">
            <div className="flex items-center justify-between text-gray-400 text-xs font-medium">
              <span>Activos</span>
              <CheckCircle2 className="w-4 h-4 text-[#488265]" />
            </div>
            <div className="text-3xl font-black text-[#88C7A4] mt-2">48</div>
            <p className="text-[11px] text-gray-500 mt-1">Publicados y recibiendo pagos</p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Network Growth & Filters Header */}
        <div className="bg-[#252E2B] border border-white/5 rounded-2xl p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/5">
            <div>
              <span className="text-[11px] font-bold text-[#88C7A4] tracking-widest uppercase font-mono">
                CRECIMIENTO DE LA RED
              </span>
              <h2 className="text-xl font-bold text-white mt-0.5">
                Tu comunidad comercial
              </h2>
              <p className="text-xs text-gray-400">
                Pilotos · Instructores · Marcas · Operadores
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: "all", label: "Todos" },
                { id: "pilots", label: "Pilotos" },
                { id: "instructors", label: "Instructores" },
                { id: "brands", label: "Marcas" },
                { id: "operators", label: "Operadores" },
                { id: "sponsors", label: "Patrocinadores" },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                    activeFilter === f.id
                      ? "bg-[#2D5A43] text-white shadow-md"
                      : "bg-[#19201E] text-gray-400 hover:text-white"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Attention Queue (Section 7) */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-gray-200 uppercase tracking-wide flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#E5A93C]" />
                Requieren tu atención
              </h3>
              <span className="text-xs text-gray-400">
                {filteredPartners.length} aliados pendientes
              </span>
            </div>

            <div className="space-y-3">
              {filteredPartners.map((partner) => (
                <div
                  key={partner.id}
                  onClick={() => setSelectedPartner(partner)}
                  className="bg-[#1D2522] hover:bg-[#202926] border border-white/5 hover:border-[#488265]/40 rounded-2xl p-4 sm:p-5 transition cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#2D5A43]/20 border border-[#488265]/30 flex items-center justify-center font-bold text-[#88C7A4] text-sm shrink-0">
                      {partner.businessName.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5">
                        <h4 className="font-bold text-white group-hover:text-[#88C7A4] transition text-base">
                          {partner.businessName}
                        </h4>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-white/5 text-gray-300">
                          {partner.category}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {partner.applicantName} · {partner.submittedAt}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 pt-3 sm:pt-0 border-white/5">
                    {/* Completion bar */}
                    <div className="w-36 text-right">
                      <div className="flex justify-between items-center text-xs mb-1">
                        <span className="text-gray-400 text-[11px] font-medium">
                          {partner.pendingItemSummary}
                        </span>
                        <span className="font-bold text-white font-mono">
                          {partner.completionPercentage}%
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-[#252E2B] rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            partner.completionPercentage >= 90
                              ? "bg-[#88C7A4]"
                              : partner.completionPercentage >= 70
                              ? "bg-[#E5A93C]"
                              : "bg-[#FF7A59]"
                          }`}
                          style={{ width: `${partner.completionPercentage}%` }}
                        />
                      </div>
                    </div>

                    <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-white transition group-hover:translate-x-1" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Partner Detail Drawer Modal (Section 7) */}
      {selectedPartner && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-xl bg-[#252E2B] h-full shadow-2xl p-6 overflow-y-auto border-l border-white/10 flex flex-col justify-between">
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <span className="text-[11px] font-mono text-[#88C7A4] uppercase tracking-wider font-bold">
                    Ficha de Activación · {selectedPartner.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-1">
                    {selectedPartner.businessName}
                  </h3>
                  <p className="text-xs text-gray-400">
                    Responsable: {selectedPartner.applicantName} ({selectedPartner.phone})
                  </p>
                </div>
                <button
                  onClick={() => setSelectedPartner(null)}
                  className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Progress & Plan */}
              <div className="grid grid-cols-2 gap-3 my-5">
                <div className="bg-[#19201E] p-3.5 rounded-xl border border-white/5">
                  <div className="text-[11px] text-gray-400">Estado de avance</div>
                  <div className="text-xl font-bold text-white mt-1">
                    {selectedPartner.completionPercentage}%
                  </div>
                  <div className="text-[10px] text-[#E5A93C] mt-0.5">
                    {selectedPartner.pendingItemSummary}
                  </div>
                </div>
                <div className="bg-[#19201E] p-3.5 rounded-xl border border-white/5">
                  <div className="text-[11px] text-gray-400">Membresía comercial</div>
                  <div className="text-base font-bold text-[#88C7A4] mt-1">
                    {selectedPartner.membershipPlan}
                  </div>
                  <div className="text-[10px] text-gray-400 mt-0.5">
                    Pagos: {selectedPartner.financialSetupStatus === "connected" ? "Conectados (Wompi)" : "Pendiente cuenta"}
                  </div>
                </div>
              </div>

              {/* Requirements & Documents Checklist */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-[#88C7A4]" />
                  Requisitos y Documentos Sometidos
                </h4>

                <div className="space-y-2.5">
                  {selectedPartner.documents.map((doc, idx) => (
                    <div
                      key={idx}
                      className="bg-[#19201E] border border-white/5 rounded-xl p-3 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        {doc.status === "approved" ? (
                          <CheckCircle2 className="w-4 h-4 text-[#88C7A4] shrink-0" />
                        ) : doc.status === "pending" ? (
                          <Clock className="w-4 h-4 text-[#E5A93C] shrink-0" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-[#FF7A59] shrink-0" />
                        )}
                        <span className="font-medium text-gray-200">{doc.name}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            doc.status === "approved"
                              ? "bg-[#2D5A43]/40 text-[#88C7A4]"
                              : doc.status === "pending"
                              ? "bg-[#E5A93C]/20 text-[#E5A93C]"
                              : "bg-[#FF7A59]/20 text-[#FF7A59]"
                          }`}
                        >
                          {doc.status === "approved"
                            ? "Aprobado"
                            : doc.status === "pending"
                            ? "Por revisar"
                            : "Faltante"}
                        </span>

                        {doc.status === "pending" && (
                          <button
                            onClick={() =>
                              handleAction(selectedPartner.id, "approve_requirement", {
                                requirementKey: doc.name,
                              })
                            }
                            className="text-[10px] bg-[#2D5A43] hover:bg-[#386d52] text-white px-2 py-1 rounded font-bold transition"
                          >
                            Aprobar
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Communication Actions (Section 7) */}
              <div className="mt-6 pt-5 border-t border-white/10 space-y-3">
                <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider">
                  Acciones Rápidas con el Aliado
                </h4>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <button
                    onClick={() =>
                      handleAction(selectedPartner.id, "send_reminder", { channel: "whatsapp" })
                    }
                    className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-[#25D366]/20 border border-[#25D366]/30 text-[#25D366] font-bold hover:bg-[#25D366]/30 transition"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Recordatorio WhatsApp
                  </button>

                  <button
                    onClick={() =>
                      handleAction(selectedPartner.id, "send_reminder", { channel: "email" })
                    }
                    className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 font-bold hover:bg-white/10 transition"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Recordatorio Correo
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <button
                    onClick={() =>
                      handleAction(selectedPartner.id, "request_correction", {
                        notes: "Por favor cargar foto nítida de póliza vigente.",
                      })
                    }
                    className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-[#E5A93C]/10 border border-[#E5A93C]/20 text-[#E5A93C] font-semibold hover:bg-[#E5A93C]/20 transition"
                  >
                    Solicitar correcciones
                  </button>

                  <button
                    onClick={() =>
                      handleAction(selectedPartner.id, "delegate_review", {
                        reviewerEmail: "operaciones@rideorfly.co",
                      })
                    }
                    className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 font-semibold hover:bg-white/10 transition"
                  >
                    Delegar revisión
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Final Activation */}
            <div className="pt-6 border-t border-white/10">
              <button
                onClick={() => handleAction(selectedPartner.id, "activate_partner")}
                className="w-full py-3.5 rounded-xl bg-[#2D5A43] hover:bg-[#386d52] text-white font-bold text-sm shadow-xl shadow-[#2D5A43]/30 transition flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5 text-[#88C7A4]" />
                Aprobar y Activar en Vivo en Ride or Fly
              </button>
              <p className="text-[11px] text-gray-500 text-center mt-2">
                Habilita su página pública de reservas y dispersiones automáticas.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Invite Partner Modal */}
      {isInviteModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#252E2B] rounded-3xl border border-white/10 p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-[#88C7A4]" /> Invitar Nuevo Aliado
              </h3>
              <button
                onClick={() => setIsInviteModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 my-5 text-xs">
              <div>
                <label className="block text-gray-300 font-semibold mb-1">
                  Nombre comercial o empresa
                </label>
                <input
                  type="text"
                  placeholder="Ej. Parapente Sopó Extremo"
                  value={inviteForm.businessName}
                  onChange={(e) => setInviteForm({ ...inviteForm, businessName: e.target.value })}
                  className="w-full bg-[#19201E] border border-white/10 rounded-xl px-3 py-2 text-white outline-none focus:border-[#488265]"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">
                  Categoría de aliado
                </label>
                <select
                  value={inviteForm.role}
                  onChange={(e) => setInviteForm({ ...inviteForm, role: e.target.value })}
                  className="w-full bg-[#19201E] border border-white/10 rounded-xl px-3 py-2 text-white outline-none focus:border-[#488265]"
                >
                  <option value="pilot">Piloto Tándem</option>
                  <option value="paragliding_instructor">Instructor de Parapente</option>
                  <option value="motorcycle_instructor">Instructor / Academia Moto</option>
                  <option value="tour_operator">Guía u Operador de Tours</option>
                  <option value="brand">Marca / Tienda</option>
                  <option value="sponsor">Patrocinador</option>
                  <option value="club">Club de Aventura</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">
                  WhatsApp o Correo del contacto
                </label>
                <input
                  type="text"
                  placeholder="+57310... o correo@empresa.com"
                  value={inviteForm.contact}
                  onChange={(e) => setInviteForm({ ...inviteForm, contact: e.target.value })}
                  className="w-full bg-[#19201E] border border-white/10 rounded-xl px-3 py-2 text-white outline-none focus:border-[#488265]"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-3 border-t border-white/10">
              <button
                onClick={() => setIsInviteModalOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-white/5 text-gray-300 font-semibold hover:bg-white/10 transition text-xs"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  setActionNotification(`Invitación enviada con éxito a ${inviteForm.businessName || "nuevo aliado"}.`);
                  setIsInviteModalOpen(false);
                  setTimeout(() => setActionNotification(null), 4000);
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#2D5A43] hover:bg-[#386d52] text-white font-bold transition text-xs"
              >
                Enviar invitación
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}