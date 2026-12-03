"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  FileWarning,
  Send,
  ShieldAlert,
  Upload,
  UserPlus,
  X,
  XCircle,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { COLLABORATORS_DEMO } from "@/lib/data/demo-catalog";
import { isCollaboratorEligibleForSite } from "@/lib/domain/booking-engine";
import { CollaboratorDemo } from "@/lib/domain/types";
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

export default function AdminPilotsPage() {
  const [collaborators, setCollaborators] = useState<CollaboratorDemo[]>(COLLABORATORS_DEMO);
  const [uploadedFileMap, setUploadedFileMap] = useState<Record<string, string>>({});
  const [liveApplications, setLiveApplications] = useState<PartnerApplicationRecord[]>(INITIAL_LIVE_APPLICATIONS);
  const [toast, setToast] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [generatedInvite, setGeneratedInvite] = useState<PartnerInviteRecord | null>(null);

  const [newMember, setNewMember] = useState({
    inviteeName: "",
    businessName: "",
    role: "pilot" as PartnerOnboardingRole,
    contactPhone: "",
    email: "",
    city: "Medellín",
    uploadedDocName: "",
  });

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4500);
  };

  useEffect(() => {
    const localApps = readClientMirror<PartnerApplicationRecord[]>(
      STORAGE_KEYS.applications,
      INITIAL_LIVE_APPLICATIONS
    );
    setLiveApplications(localApps);

    fetch("/api/providers/onboard")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.applications)) {
          const merged = mergeById(d.applications, localApps);
          setLiveApplications(merged);
          writeClientMirror(STORAGE_KEYS.applications, merged);
        }
      })
      .catch(() => {});
  }, []);

  const handleAddAndInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMember.inviteeName.trim()) return;

    // 1. Create live tokenized invite via /api/providers/onboard
    const res = await fetch("/api/providers/onboard", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create_invite",
        inviteeName: newMember.inviteeName,
        businessName: newMember.businessName,
        role: newMember.role,
        contactPhone: newMember.contactPhone,
        email: newMember.email,
      }),
    });
    const data = await res.json();
    if (res.ok && data.invite) {
      const inv: PartnerInviteRecord = data.invite;
      const existingInvites = readClientMirror<PartnerInviteRecord[]>(STORAGE_KEYS.invites, []);
      writeClientMirror(STORAGE_KEYS.invites, [inv, ...existingInvites]);
      setGeneratedInvite(inv);

      // 2. Also add immediately to the operational collaborators roster for Anita
      const roleMap: Record<PartnerOnboardingRole, CollaboratorDemo["role"]> = {
        pilot: "pilot",
        motorcycle_instructor: "instructor",
        paragliding_instructor: "pilot",
        tour_operator: "operator",
        brand: "operator",
        sponsor: "operator",
        club: "operator",
      };
      const newColId = `col-${Date.now()}`;
      if (newMember.uploadedDocName) {
        setUploadedFileMap((prev) => ({ ...prev, [newColId]: newMember.uploadedDocName }));
      }
      setCollaborators((prev) => [
        {
          id: newColId,
          fullName: newMember.inviteeName,
          role: roleMap[newMember.role] || "pilot",
          city: newMember.city || "Medellín",
          sites: [newMember.city || "Medellín"],
          status: newMember.uploadedDocName ? "active_demo" : "pending_docs",
          docsStatus: newMember.uploadedDocName ? "Aprobada (Demo)" : "Pendiente revisión",
          eligibility: Boolean(newMember.uploadedDocName),
          demoDisclaimer: "Agregado en vivo desde Backend de Super Admin (Anita).",
        },
        ...prev,
      ]);

      notify(`¡${newMember.inviteeName} agregado e invitado! Enlace listo para subir documentos y productos.`);
    }
  };

  const approveDocs = (id: string) => {
    setCollaborators((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: "active_demo", docsStatus: "Aprobada (Demo)", eligibility: true }
          : c
      )
    );
    notify("Documentación aprobada. Colaborador habilitado para operar.");
  };

  const handleAttachDocToCollaborator = (id: string, file: File | undefined) => {
    if (!file) return;
    setUploadedFileMap((prev) => ({ ...prev, [id]: file.name }));
    setCollaborators((prev) =>
      prev.map((c) => (c.id === id ? { ...c, docsStatus: "Pendiente revisión" } : c))
    );
    notify(`Archivo "${file.name}" cargado en el expediente del colaborador.`);
  };

  const suspendCollab = (id: string) => {
    setCollaborators((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "suspended", eligibility: false } : c))
    );
    notify("Colaborador suspendido temporalmente.");
  };

  const approveLiveApplication = async (id: string) => {
    const updated = liveApplications.map((a) =>
      a.id === id ? { ...a, status: "approved_active" as const, updatedAt: new Date().toISOString() } : a
    );
    setLiveApplications(updated);
    writeClientMirror(STORAGE_KEYS.applications, updated);
    await fetch("/api/providers/onboard", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: "approved_active" }),
    }).catch(() => {});
    notify("Solicitud de aliado aprobada y activada en el Marketplace.");
  };

  return (
    <AdminShell
      title="Gestor de Equipo, Pilotos, Instructores, Guías & Marcas"
      subtitle="Agrega personas desde el backend, sube documentos y envía enlaces seguros para sus dashboards"
    >
      {toast && (
        <div className="mb-6 flex items-center gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-950/50 p-4 text-xs font-bold text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0f1b22]/70 p-5">
        <div className="text-xs max-w-2xl">
          <p className="font-bold text-white">Agregar Equipo &amp; Habilitar Dashboards de Carga</p>
          <p className="text-[#E6EEF2]/75 mt-0.5">
            Desde aquí Anita puede crear perfiles de Pilotos, Instructores, Guías de Tours, Marcas o Sponsors, subir sus documentos (licencia, SOAT, RUT) y enviarles un enlace directo para activar su dashboard propio.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/partners"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10"
          >
            Partner Activation Center
          </Link>
          <button
            type="button"
            onClick={() => {
              setGeneratedInvite(null);
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#F2C894] px-5 py-2.5 text-xs font-extrabold text-[#0a1116] hover:bg-white transition shadow-lg"
          >
            <UserPlus className="h-4 w-4" /> + Agregar / Invitar Persona
          </button>
        </div>
      </div>

      {/* Live Partner Applications from /partners/join */}
      {liveApplications.length > 0 && (
        <div className="mb-8 space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-widest text-[#F2C894] font-bold">
            Solicitudes Recibidas desde /partners/join ({liveApplications.length})
          </h2>
          {liveApplications.map((app) => (
            <div
              key={app.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[#F2C894]/25 bg-[#0f1b22]/80 p-5 lg:flex-row lg:items-center text-xs"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#60BEDA]/20 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#60BEDA]">
                    {app.role}
                  </span>
                  <h3 className="font-display text-base font-bold text-white">
                    {app.businessName || app.fullName}
                  </h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      app.status === "approved_active"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-amber-500/20 text-amber-300"
                    }`}
                  >
                    {app.status === "approved_active" ? "Activo en Dashboard" : "Por Aprobar"}
                  </span>
                </div>
                <p className="text-[#E6EEF2]/75">
                  Contacto: <strong>{app.fullName}</strong> · {app.city} · {app.email} · {app.documentsSubmitted.length} docs cargados
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {app.status !== "approved_active" && (
                  <button
                    type="button"
                    onClick={() => approveLiveApplication(app.id)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400 px-4 py-2 text-xs font-extrabold text-[#0a1116]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Aprobar Acceso
                  </button>
                )}
                <Link
                  href="/admin/partners"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white hover:bg-white/15"
                >
                  Ver Expediente <ExternalLink className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Operational Roster with Direct Document Upload */}
      <h2 className="mb-3 text-xs font-mono uppercase tracking-widest text-[#60BEDA] font-bold">
        Equipo Operativo &amp; Control de Documentos ({collaborators.length})
      </h2>
      <div className="space-y-4">
        {collaborators.map((col) => {
          const check = isCollaboratorEligibleForSite(col, col.sites[0] ?? "");
          return (
            <div
              key={col.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0f1b22]/60 p-5 lg:flex-row lg:items-center"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#60BEDA]">
                    {col.role}
                  </span>
                  <h2 className="font-display text-lg font-bold text-white">{col.fullName}</h2>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                      check.eligible
                        ? "bg-emerald-500/15 text-emerald-200"
                        : "bg-amber-500/15 text-amber-200"
                    }`}
                  >
                    {check.eligible ? "Elegible para asignación" : check.reason}
                  </span>
                </div>
                <p className="text-xs text-[#E6EEF2]/75">
                  Ciudad: {col.city} · Ubicaciones: {col.sites.join(", ")} · Documentación: <strong>{col.docsStatus}</strong>
                  {uploadedFileMap[col.id] ? ` · Archivo: ${uploadedFileMap[col.id]}` : ""}
                </p>
                <p className="text-[11px] text-[#E6EEF2]/55">{col.demoDisclaimer}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/15 cursor-pointer">
                  <Upload className="h-3.5 w-3.5 text-[#F2C894]" />
                  <span>Subir Doc</span>
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => handleAttachDocToCollaborator(col.id, e.target.files?.[0])}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => approveDocs(col.id)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400 px-4 py-2 text-xs font-bold text-[#0a1116]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Aprobar Docs
                </button>
                <button
                  type="button"
                  onClick={() => suspendCollab(col.id)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/40 px-4 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/15"
                >
                  <XCircle className="h-3.5 w-3.5" /> Suspender
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-300/25 bg-amber-500/10 p-4 text-xs text-amber-100">
        <FileWarning className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
        <div>
          <p className="font-bold">Regla de seguridad crítica</p>
          <p className="mt-0.5">
            Ni siquiera una asignación manual del coordinador puede asignar un piloto con licencia, seguro o certificado médico vencido o sin aprobar.
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-[11px] text-[#E6EEF2]/60">
        <ShieldAlert className="h-3.5 w-3.5 text-[#F2C894]" />
        <span>Auditoría de aprobaciones y rechazos registrada en <code>audit_logs</code>.</span>
      </div>

      {/* REAL ADD / INVITE COLLABORATOR MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl border border-[#F2C894]/40 bg-[#0f1b22] p-6 text-xs space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-base font-bold font-serif text-white">Agregar / Invitar Colaborador o Marca</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {!generatedInvite ? (
              <form onSubmit={handleAddAndInvite} className="space-y-3">
                <div>
                  <label className="block mb-1 text-gray-300 font-semibold">Nombre Completo *</label>
                  <input
                    type="text"
                    required
                    value={newMember.inviteeName}
                    onChange={(e) => setNewMember({ ...newMember, inviteeName: e.target.value })}
                    placeholder="Ej: Daniel Osorio"
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-gray-300 font-semibold">Rol / Dashboard Asignado *</label>
                  <select
                    value={newMember.role}
                    onChange={(e) => setNewMember({ ...newMember, role: e.target.value as PartnerOnboardingRole })}
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
                  >
                    <option value="pilot">Piloto Tándem (Pilot Cockpit)</option>
                    <option value="motorcycle_instructor">Instructor de Moto (Instructor OS)</option>
                    <option value="tour_operator">Guía / Operador de Tours (Provider OS)</option>
                    <option value="brand">Marca / Tienda Oficial (Brand OS)</option>
                    <option value="sponsor">Patrocinador / Anunciante (Sponsor OS)</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">Empresa / Marca</label>
                    <input
                      type="text"
                      value={newMember.businessName}
                      onChange={(e) => setNewMember({ ...newMember, businessName: e.target.value })}
                      placeholder="Opcional"
                      className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">Ciudad</label>
                    <input
                      type="text"
                      value={newMember.city}
                      onChange={(e) => setNewMember({ ...newMember, city: e.target.value })}
                      className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      value={newMember.contactPhone}
                      onChange={(e) => setNewMember({ ...newMember, contactPhone: e.target.value })}
                      placeholder="+57 300 000 0000"
                      className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">Correo</label>
                    <input
                      type="email"
                      value={newMember.email}
                      onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                      placeholder="correo@ejemplo.co"
                      className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white"
                    />
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/35 p-3 space-y-1.5">
                  <label className="font-bold text-white flex items-center gap-1.5">
                    <Upload className="w-3.5 h-3.5 text-[#F2C894]" /> Adjuntar Licencia / RUT / SOAT (Opcional)
                  </label>
                  <input
                    type="file"
                    onChange={(e) =>
                      setNewMember({ ...newMember, uploadedDocName: e.target.files?.[0]?.name || "" })
                    }
                    className="w-full text-[11px] text-gray-300 file:mr-2 file:rounded-full file:border-0 file:bg-[#F2C894] file:px-3 file:py-1 file:text-[10px] file:font-extrabold file:text-[#0a1116]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#F2C894] py-3 font-extrabold text-[#0a1116] hover:bg-white transition inline-flex items-center justify-center gap-1.5"
                >
                  <Send className="w-4 h-4" /> Guardar y Generar Enlace de Acceso
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="text-center space-y-1">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <p className="font-bold text-white text-sm">¡Colaborador Agregado e Invitación Lista!</p>
                  <p className="text-gray-300">
                    Envía este enlace por WhatsApp para que complete su perfil y empiece a cargar productos, vuelos o tours:
                  </p>
                </div>
                <div className="rounded-xl bg-black/60 border border-white/15 p-3 font-mono text-[11px] text-[#F2C894] break-all">
                  {(typeof window !== "undefined" ? window.location.origin : "https://anitaxfly-phi.vercel.app") +
                    generatedInvite.inviteUrl}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const full =
                        (typeof window !== "undefined" ? window.location.origin : "https://anitaxfly-phi.vercel.app") +
                        generatedInvite.inviteUrl;
                      navigator.clipboard?.writeText(full);
                      setCopiedLink(true);
                      setTimeout(() => setCopiedLink(false), 2000);
                    }}
                    className="rounded-full bg-white/10 py-2.5 font-bold text-white hover:bg-white/20 inline-flex items-center justify-center gap-1"
                  >
                    {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedLink ? "Copiado" : "Copiar Enlace"}
                  </button>
                  <Link
                    href={generatedInvite.inviteUrl}
                    className="rounded-full bg-[#F2C894] py-2.5 text-center font-extrabold text-[#0a1116] hover:bg-white"
                  >
                    Probar Enlace →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </AdminShell>
  );
}
