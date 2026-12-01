"use client";

import React, { useState, useEffect } from "react";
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
  Copy,
  Check,
  ExternalLink,
  X,
  CreditCard,
  Settings2,
  ShieldCheck,
  Link2,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { formatCop } from "@/lib/domain/types";
import {
  INITIAL_LIVE_APPLICATIONS,
  PartnerApplicationRecord,
  PartnerInviteRecord,
  PartnerOnboardingRole,
  STORAGE_KEYS,
  mergeById,
  readClientMirror,
  writeClientMirror,
} from "@/lib/data/live-platform-store";

const ROLE_LABELS: Record<PartnerOnboardingRole, string> = {
  pilot: "Piloto Tándem",
  motorcycle_instructor: "Instructor Moto",
  paragliding_instructor: "Instructor Parapente",
  tour_operator: "Guía / Operador Tours",
  brand: "Marca / Tienda Oficial",
  sponsor: "Patrocinador",
  club: "Club / Comunidad",
};

export default function PartnerActivationCenterPage() {
  const [applications, setApplications] = useState<PartnerApplicationRecord[]>(INITIAL_LIVE_APPLICATIONS);
  const [invites, setInvites] = useState<PartnerInviteRecord[]>([]);
  const [selectedApp, setSelectedApp] = useState<PartnerApplicationRecord | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [toast, setToast] = useState<string | null>(null);

  // Invite Modal State
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteForm, setInviteForm] = useState({
    inviteeName: "",
    businessName: "",
    role: "pilot" as PartnerOnboardingRole,
    contactPhone: "",
    email: "",
  });
  const [latestGeneratedInvite, setLatestGeneratedInvite] = useState<PartnerInviteRecord | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4500);
  };

  useEffect(() => {
    const localApps = readClientMirror<PartnerApplicationRecord[]>(
      STORAGE_KEYS.applications,
      INITIAL_LIVE_APPLICATIONS
    );
    const localInvites = readClientMirror<PartnerInviteRecord[]>(STORAGE_KEYS.invites, []);
    setApplications(localApps);
    setInvites(localInvites);

    fetch("/api/providers/onboard")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.applications)) {
          const mergedApps = mergeById(data.applications, localApps);
          setApplications(mergedApps);
          writeClientMirror(STORAGE_KEYS.applications, mergedApps);
        }
        if (Array.isArray(data.invites)) {
          const inviteMap = new Map<string, PartnerInviteRecord>();
          for (const inv of data.invites) inviteMap.set(inv.inviteCode, inv);
          for (const inv of localInvites) inviteMap.set(inv.inviteCode, inv);
          const mergedInvites = Array.from(inviteMap.values());
          setInvites(mergedInvites);
          writeClientMirror(STORAGE_KEYS.invites, mergedInvites);
        }
      })
      .catch(() => {});
  }, []);

  const handleCreateInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/providers/onboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_invite",
          ...inviteForm,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error creando invitación");

      const newInvite: PartnerInviteRecord = data.invite;
      const updatedInvites = [newInvite, ...invites];
      setInvites(updatedInvites);
      writeClientMirror(STORAGE_KEYS.invites, updatedInvites);
      setLatestGeneratedInvite(newInvite);
      notify(`Invitación generada para ${newInvite.inviteeName}. Copia o abre el enlace para completar el registro.`);
    } catch (err: any) {
      notify(err?.message || "No se pudo crear la invitación.");
    }
  };

  const handleUpdateApplication = async (
    id: string,
    updates: { status?: PartnerApplicationRecord["status"]; approveDocumentName?: string; reviewNotes?: string }
  ) => {
    const updatedList = applications.map((app) => {
      if (app.id !== id) return app;
      const nextDocs = updates.approveDocumentName
        ? app.documentsSubmitted.map((d) =>
            d.name === updates.approveDocumentName ? { ...d, status: "approved" as const } : d
          )
        : app.documentsSubmitted;
      return {
        ...app,
        status: updates.status || app.status,
        reviewNotes: updates.reviewNotes ?? app.reviewNotes,
        documentsSubmitted: nextDocs,
        updatedAt: new Date().toISOString(),
      };
    });

    setApplications(updatedList);
    writeClientMirror(STORAGE_KEYS.applications, updatedList);
    if (selectedApp?.id === id) {
      setSelectedApp(updatedList.find((a) => a.id === id) || null);
    }

    await fetch("/api/providers/onboard", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...updates }),
    }).catch(() => {});

    if (updates.status === "approved_active") {
      notify("¡Aliado aprobado y activado en el Marketplace!");
    } else if (updates.approveDocumentName) {
      notify(`Documento "${updates.approveDocumentName}" aprobado.`);
    } else if (updates.status === "changes_requested") {
      notify("Solicitud de corrección enviada al aliado.");
    }
  };

  const copyInviteFullUrl = (invite: PartnerInviteRecord) => {
    const origin = typeof window !== "undefined" ? window.location.origin : "https://anitaxfly-phi.vercel.app";
    const full = `${origin}${invite.inviteUrl}`;
    navigator.clipboard?.writeText(full);
    setCopiedCode(invite.inviteCode);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const filteredApps = applications.filter((a) => {
    if (activeFilter === "all") return true;
    return a.role === activeFilter;
  });

  const pendingCount = applications.filter((a) => a.status === "under_review").length;
  const activeCount = applications.filter((a) => a.status === "approved_active").length;

  return (
    <div className="min-h-screen bg-[#19201E] text-[#F7F5EE] py-8 px-4 sm:px-6 font-sans pb-24">
      <DemoDisclaimerStrip context="SUPER ADMIN · Centro de Invitaciones y Activación de Pilotos, Instructores, Guías y Marcas" />

      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-[#2D5A43] text-white px-5 py-3 rounded-2xl shadow-2xl border border-[#488265] flex items-center gap-3 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 text-[#88C7A4] shrink-0" />
          <span>{toast}</span>
          <button type="button" onClick={() => setToast(null)}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <Link href="/admin/super" className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white">
                <ArrowLeft className="w-3.5 h-3.5" /> Super Admin HQ
              </Link>
              <span className="text-gray-600">/</span>
              <span className="text-xs text-[#88C7A4] font-mono uppercase">Partner Activation Center</span>
            </div>
            <h1 className="text-3xl font-bold text-white">Mis Aliados e Invitaciones</h1>
            <p className="text-xs text-gray-400 mt-1">
              Envía enlaces personalizados para que pilotos, instructores, guías y marcas completen todos sus datos, y apruébalos en 1 clic.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/partners/join"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-white/15 bg-white/5 text-xs font-semibold text-white hover:bg-white/10"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#D1B77A]" />
              Ver Formulario Público
            </Link>
            <button
              type="button"
              onClick={() => {
                setLatestGeneratedInvite(null);
                setIsInviteModalOpen(true);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D1B77A] hover:bg-white text-[#172B21] text-xs font-extrabold transition shadow-lg"
            >
              <UserPlus className="w-4 h-4" />
              + Enviar Invitación Personalizada
            </button>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[#252E2B] border border-white/10 rounded-2xl p-5">
            <span className="text-gray-400 text-xs">Invitaciones Emitidas</span>
            <p className="text-3xl font-black text-white mt-1">{invites.length}</p>
            <p className="text-[11px] text-gray-400 mt-0.5">Enlaces con rol pre-asignado</p>
          </div>
          <div className="bg-[#252E2B] border border-white/10 rounded-2xl p-5">
            <span className="text-gray-400 text-xs">Solicitudes Recibidas</span>
            <p className="text-3xl font-black text-[#60BEDA] mt-1">{applications.length}</p>
            <p className="text-[11px] text-gray-400 mt-0.5">Registros con perfil completo</p>
          </div>
          <div className="bg-[#252E2B] border border-white/10 rounded-2xl p-5">
            <span className="text-gray-400 text-xs">Por Aprobar (Anita)</span>
            <p className="text-3xl font-black text-amber-400 mt-1">{pendingCount}</p>
            <p className="text-[11px] text-gray-400 mt-0.5">Requieren revisión de docs</p>
          </div>
          <div className="bg-[#252E2B] border border-white/10 rounded-2xl p-5">
            <span className="text-gray-400 text-xs">Aliados Activos</span>
            <p className="text-3xl font-black text-emerald-400 mt-1">{activeCount}</p>
            <p className="text-[11px] text-gray-400 mt-0.5">Publicados y habilitados</p>
          </div>
        </div>

        {/* Active Sent Invitations Strip */}
        {invites.length > 0 && (
          <div className="rounded-3xl border border-[#D1B77A]/30 bg-[#172B21]/60 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#D1B77A] flex items-center gap-2">
                <Link2 className="w-4 h-4" /> Enlaces de Invitación Generados (Listos para Enviar o Probar)
              </h2>
              <span className="text-[11px] text-gray-400">Expiran en 72 horas</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {invites.slice(0, 6).map((inv) => (
                <div
                  key={inv.inviteCode}
                  className="rounded-2xl border border-white/10 bg-black/40 p-4 flex flex-col justify-between gap-3 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-[10px] text-[#88C7A4] font-bold">{inv.inviteCode}</span>
                      <p className="font-bold text-white">{inv.inviteeName} {inv.businessName ? `· ${inv.businessName}` : ""}</p>
                      <p className="text-[11px] text-gray-400">
                        Rol: <strong className="text-[#D1B77A]">{ROLE_LABELS[inv.role]}</strong> · {inv.contactPhone || inv.email}
                      </p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      inv.status === "completed"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-amber-500/20 text-amber-300"
                    }`}>
                      {inv.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => copyInviteFullUrl(inv)}
                      className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-white/20"
                    >
                      {copiedCode === inv.inviteCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedCode === inv.inviteCode ? "Copiado" : "Copiar Enlace"}
                    </button>
                    <Link
                      href={inv.inviteUrl}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#D1B77A] px-3 py-1.5 text-[11px] font-extrabold text-[#172B21] hover:bg-white"
                    >
                      Probar Onboarding como Invitado <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {[
            { id: "all", label: "Todos" },
            { id: "pilot", label: "Pilotos" },
            { id: "motorcycle_instructor", label: "Instructores Moto" },
            { id: "tour_operator", label: "Guías & Tours" },
            { id: "brand", label: "Marcas / Tiendas" },
            { id: "sponsor", label: "Patrocinadores" },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setActiveFilter(f.id)}
              className={`rounded-full px-4 py-2 font-bold transition ${
                activeFilter === f.id
                  ? "bg-[#D1B77A] text-[#172B21]"
                  : "bg-[#252E2B] text-gray-300 border border-white/10 hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Applications List + Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-3">
            {filteredApps.map((app) => (
              <div
                key={app.id}
                onClick={() => setSelectedApp(app)}
                className={`cursor-pointer rounded-2xl border p-5 transition text-xs space-y-3 ${
                  selectedApp?.id === app.id
                    ? "border-[#D1B77A] bg-[#172B21]"
                    : "border-white/10 bg-[#252E2B] hover:border-white/25"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold text-[#88C7A4]">
                        {ROLE_LABELS[app.role]}
                      </span>
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                        app.status === "approved_active"
                          ? "bg-emerald-500/20 text-emerald-300"
                          : app.status === "changes_requested"
                            ? "bg-red-500/20 text-red-300"
                            : "bg-amber-500/20 text-amber-300"
                      }`}>
                        {app.status === "approved_active" ? "ACTIVO" : app.status === "changes_requested" ? "CORRECCIÓN" : "POR APROBAR"}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white mt-1.5">{app.businessName}</h3>
                    <p className="text-gray-300">{app.fullName} · {app.city} · {app.phone}</p>
                  </div>
                  <div className="text-right font-mono">
                    <span className="text-[10px] text-gray-400 block">Oferta base</span>
                    <span className="font-bold text-[#D1B77A]">{formatCop(app.primaryOfferPriceCop)}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                  <span className="text-[11px] text-gray-400 truncate max-w-xs">
                    {app.primaryOfferTitle}
                  </span>
                  <div className="flex gap-2">
                    {app.status !== "approved_active" && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleUpdateApplication(app.id, { status: "approved_active" });
                        }}
                        className="rounded-full bg-emerald-500 px-3.5 py-1.5 text-[11px] font-extrabold text-[#0a1116] hover:bg-emerald-400"
                      >
                        Aprobar y Activar
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedApp(app);
                      }}
                      className="rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-white/20"
                    >
                      Inspeccionar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Detail Panel */}
          <div className="lg:col-span-5">
            {selectedApp ? (
              <div className="sticky top-6 rounded-3xl border border-[#D1B77A]/35 bg-[#172B21] p-6 space-y-5 text-xs shadow-2xl">
                <div className="flex items-start justify-between border-b border-white/10 pb-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-[#D1B77A] font-bold">
                      EXPEDIENTE COMPLETO DEL ALIADO
                    </span>
                    <h3 className="text-lg font-bold text-white mt-0.5">{selectedApp.businessName}</h3>
                    <p className="text-gray-300">{selectedApp.fullName} · {selectedApp.email}</p>
                  </div>
                  <button type="button" onClick={() => setSelectedApp(null)} className="text-gray-400 hover:text-white">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 rounded-2xl bg-black/35 p-4 border border-white/10">
                  <div>
                    <span className="text-[10px] text-gray-400 block">Rol</span>
                    <strong className="text-white">{ROLE_LABELS[selectedApp.role]}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block">NIT / Cédula</span>
                    <strong className="text-white font-mono">{selectedApp.taxId}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block">Plan Elegido</span>
                    <strong className="text-[#D1B77A] uppercase">{selectedApp.selectedPlan}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block">Cuenta de Pagos</span>
                    <strong className="text-white">{selectedApp.bankName} ({selectedApp.bankAccountType}) {selectedApp.bankAccountNumber}</strong>
                  </div>
                </div>

                {/* Role-specific info */}
                <div className="rounded-2xl bg-black/35 p-4 border border-white/10 space-y-1.5">
                  <p className="text-[10px] font-mono uppercase text-[#88C7A4] font-bold">Detalles Técnicos</p>
                  {selectedApp.pilotLicenseNumber && <p>Licencia FAI: <strong className="text-white">{selectedApp.pilotLicenseNumber}</strong></p>}
                  {selectedApp.flyingSites && <p>Voladeros: <strong className="text-white">{selectedApp.flyingSites.join(", ")}</strong></p>}
                  {selectedApp.gliderEquipment && <p>Equipo: <strong className="text-white">{selectedApp.gliderEquipment}</strong></p>}
                  {selectedApp.instructorCertification && <p>Certificación: <strong className="text-white">{selectedApp.instructorCertification}</strong></p>}
                  {selectedApp.motorcyclesFleet && <p>Flota: <strong className="text-white">{selectedApp.motorcyclesFleet}</strong></p>}
                  {selectedApp.tourRoutesOffered && <p>Rutas: <strong className="text-white">{selectedApp.tourRoutesOffered}</strong></p>}
                  {selectedApp.brandCategory && <p>Categoría Tienda: <strong className="text-white">{selectedApp.brandCategory}</strong></p>}
                  {selectedApp.shippingCoverage && <p>Envíos: <strong className="text-white">{selectedApp.shippingCoverage}</strong></p>}
                  <p>Oferta Inicial: <strong className="text-[#D1B77A]">{selectedApp.primaryOfferTitle} ({formatCop(selectedApp.primaryOfferPriceCop)})</strong></p>
                </div>

                {/* Documents */}
                <div className="space-y-2">
                  <p className="text-[10px] font-mono uppercase text-gray-400 font-bold">Documentos Adjuntos</p>
                  {selectedApp.documentsSubmitted.map((doc) => (
                    <div key={doc.name} className="flex items-center justify-between rounded-xl bg-black/40 border border-white/10 px-3 py-2">
                      <div>
                        <p className="font-semibold text-white">{doc.name}</p>
                        <p className="text-[10px] text-gray-400 font-mono">{doc.fileName}</p>
                      </div>
                      {doc.status === "approved" ? (
                        <span className="text-[10px] font-bold text-emerald-400">✓ Aprobado</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleUpdateApplication(selectedApp.id, { approveDocumentName: doc.name })}
                          className="rounded-lg bg-emerald-500/20 border border-emerald-500/30 px-2.5 py-1 text-[10px] font-bold text-emerald-300 hover:bg-emerald-500/30"
                        >
                          Aprobar Doc
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {/* Decision Actions */}
                <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => handleUpdateApplication(selectedApp.id, { status: "approved_active" })}
                    className="w-full rounded-full bg-emerald-500 py-3 font-extrabold text-[#0a1116] hover:bg-emerald-400 transition"
                  >
                    ✓ Aprobar y Activar en Marketplace
                  </button>
                  <button
                    type="button"
                    onClick={() => handleUpdateApplication(selectedApp.id, { status: "changes_requested", reviewNotes: "Por favor actualiza póliza o documento." })}
                    className="w-full rounded-full border border-white/15 bg-white/5 py-2.5 font-bold text-gray-200 hover:bg-white/10 transition"
                  >
                    Solicitar Corrección de Documentos
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-white/15 bg-[#252E2B]/50 p-10 text-center text-xs text-gray-400">
                Selecciona cualquier solicitud de la izquierda para inspeccionar sus licencias, cuenta bancaria y documentos.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* INVITE MODAL */}
      {isInviteModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-3xl border border-[#D1B77A]/35 bg-[#172B21] p-6 text-xs space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="text-base font-bold font-serif text-white">Invitar Nuevo Aliado (Enlace Personalizado)</h3>
                <p className="text-[11px] text-gray-400">Genera un enlace directo para que complete todos sus datos.</p>
              </div>
              <button type="button" onClick={() => setIsInviteModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {!latestGeneratedInvite ? (
              <form onSubmit={handleCreateInvite} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">Nombre del Invitado *</label>
                    <input
                      type="text"
                      required
                      value={inviteForm.inviteeName}
                      onChange={(e) => setInviteForm({ ...inviteForm, inviteeName: e.target.value })}
                      placeholder="Ej: Mateo Gómez"
                      className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">Nombre del Negocio / Marca</label>
                    <input
                      type="text"
                      value={inviteForm.businessName}
                      onChange={(e) => setInviteForm({ ...inviteForm, businessName: e.target.value })}
                      placeholder="Ej: Parapente Sopó Pro"
                      className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-1 text-gray-300 font-semibold">Rol a Asignar *</label>
                  <select
                    value={inviteForm.role}
                    onChange={(e) => setInviteForm({ ...inviteForm, role: e.target.value as PartnerOnboardingRole })}
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
                  >
                    <option value="pilot">Piloto Tándem (Skyfly)</option>
                    <option value="motorcycle_instructor">Instructor de Moto (Cero a Cien)</option>
                    <option value="tour_operator">Guía u Operador de Tours</option>
                    <option value="brand">Marca / Tienda de Equipamiento</option>
                    <option value="sponsor">Patrocinador Comercial</option>
                    <option value="club">Club / Comunidad</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      value={inviteForm.contactPhone}
                      onChange={(e) => setInviteForm({ ...inviteForm, contactPhone: e.target.value })}
                      placeholder="+57 300 000 0000"
                      className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">Correo Electrónico</label>
                    <input
                      type="email"
                      value={inviteForm.email}
                      onChange={(e) => setInviteForm({ ...inviteForm, email: e.target.value })}
                      placeholder="aliado@correo.com"
                      className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#D1B77A] py-3 font-extrabold text-[#172B21] hover:bg-white transition flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Generar Enlace Seguro de Invitación
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="rounded-2xl border border-emerald-500/40 bg-emerald-950/40 p-4 space-y-2">
                  <p className="font-bold text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> ¡Enlace Generado Exitosamente!
                  </p>
                  <p className="text-gray-300">
                    Envía este enlace a <strong>{latestGeneratedInvite.inviteeName}</strong> para que llene sus licencias, precios, cuenta bancaria y documentos:
                  </p>
                  <div className="rounded-xl bg-black/60 p-3 font-mono text-[11px] text-[#D1B77A] break-all border border-white/10">
                    {(typeof window !== "undefined" ? window.location.origin : "https://anitaxfly-phi.vercel.app") + latestGeneratedInvite.inviteUrl}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => copyInviteFullUrl(latestGeneratedInvite)}
                    className="rounded-full bg-white/10 py-2.5 font-bold text-white hover:bg-white/20 flex items-center justify-center gap-2"
                  >
                    {copiedCode === latestGeneratedInvite.inviteCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    {copiedCode === latestGeneratedInvite.inviteCode ? "Enlace Copiado" : "Copiar Enlace"}
                  </button>
                  <Link
                    href={latestGeneratedInvite.inviteUrl}
                    className="rounded-full bg-[#D1B77A] py-2.5 font-extrabold text-[#172B21] hover:bg-white flex items-center justify-center gap-2"
                  >
                    Abrir y Probar Registro <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
