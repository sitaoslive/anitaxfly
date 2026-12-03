"use client";

import React, { useState } from "react";
import { Calendar, CheckCircle2, AlertTriangle, RefreshCw, Lock, Clock } from "lucide-react";

interface CalendarHealthWidgetProps {
  organizationId: string;
  defaultResourceId: string;
  providerLabel: string;
  locale?: "en" | "es";
}

export function CalendarHealthWidget({
  organizationId,
  defaultResourceId,
  providerLabel,
  locale = "es",
}: CalendarHealthWidgetProps) {
  const [vendor, setVendor] = useState<"google" | "microsoft">("google");
  const [syncMode, setSyncMode] = useState<"controlled_two_way" | "import_availability" | "export_only">("controlled_two_way");
  const [health, setHealth] = useState<"connected" | "reauthorization_required">("connected");
  const [blockDate, setBlockDate] = useState("2026-12-12");
  const [blockStart, setBlockStart] = useState("09:00");
  const [blockEnd, setBlockEnd] = useState("12:00");
  const [blockNote, setBlockNote] = useState("");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const isEn = locale === "en";

  const handleManualBlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/operations/engine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "manual_external_block",
          organizationId,
          resourceId: defaultResourceId,
          startIso: `${blockDate}T${blockStart}:00-05:00`,
          endIso: `${blockDate}T${blockEnd}:00-05:00`,
          label: blockNote || (isEn ? "External WhatsApp / Walk-in Booking" : "Reserva externa WhatsApp / Presencial"),
        }),
      });
      const json = await res.json();
      if (json.ok) {
        setStatusMsg(
          isEn
            ? `Blocked ${blockDate} (${blockStart}–${blockEnd}) in Central Booking Engine.`
            : `Bloqueo guardado para ${blockDate} (${blockStart}–${blockEnd}) en el Motor Central.`
        );
        setBlockNote("");
      } else {
        setStatusMsg(json.error || "Error");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/85 p-5 text-xs text-[#E6EEF2] shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#60BEDA]">
            <Calendar className="h-4 w-4" />
            {isEn ? "Calendar Sync & Availability Lock" : "Sincronización de Calendario y Bloqueos"}
          </p>
          <h3 className="mt-1 text-base font-bold text-white">{providerLabel}</h3>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-bold ${
            health === "connected"
              ? "bg-emerald-500/15 text-emerald-300"
              : "bg-amber-500/20 text-amber-200"
          }`}
        >
          {health === "connected" ? <CheckCircle2 className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
          {health === "connected"
            ? isEn ? "Synced · Instant Booking Active" : "Sincronizado · Reserva Instantánea Activa"
            : isEn ? "Re-auth Needed · Instant Restricted" : "Reautorizar · Solo Solicitud"}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Calendar Connector Controls */}
        <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0a1116] p-4">
          <p className="font-bold text-white">
            {isEn ? "Connect Your Calendar" : "Conecta tu Calendario"}
          </p>
          <div className="flex gap-2">
            {(["google", "microsoft"] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setVendor(v)}
                className={`flex-1 rounded-xl border py-2 font-bold capitalize transition ${
                  vendor === v
                    ? "border-[#F2C894] bg-[#F2C894]/15 text-[#F2C894]"
                    : "border-white/10 text-[#E6EEF2]/70 hover:border-white/30"
                }`}
              >
                {v === "google" ? "Google Calendar" : "Microsoft 365"}
              </button>
            ))}
          </div>

          <label className="block text-[11px] text-[#E6EEF2]/70">
            {isEn ? "Sync Mode" : "Modo de sincronización"}
            <select
              value={syncMode}
              onChange={(e) => setSyncMode(e.target.value as typeof syncMode)}
              className="mt-1 w-full rounded-xl border border-white/15 bg-[#0f1b22] px-3 py-2 text-white"
            >
              <option value="controlled_two_way">
                {isEn ? "Two-way (Read busy + Export Ride or Fly bookings)" : "Bidireccional (Leer ocupados + Exportar reservas)"}
              </option>
              <option value="import_availability">
                {isEn ? "Import busy times only" : "Solo importar horas ocupadas"}
              </option>
              <option value="export_only">
                {isEn ? "Export confirmed bookings only" : "Solo exportar reservas confirmadas"}
              </option>
            </select>
          </label>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => setHealth((h) => (h === "connected" ? "reauthorization_required" : "connected"))}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 font-semibold text-white hover:border-[#60BEDA]"
            >
              <RefreshCw className="h-3 w-3" />
              {health === "connected"
                ? isEn ? "Simulate Token Expiry" : "Simular Expiración Token"
                : isEn ? "Reauthorize OAuth" : "Reautorizar OAuth"}
            </button>
            <span className="text-[10px] text-[#E6EEF2]/55">America/Bogota</span>
          </div>
        </div>

        {/* Manual External Booking / Block */}
        <form onSubmit={handleManualBlock} className="space-y-3 rounded-2xl border border-white/10 bg-[#0a1116] p-4">
          <p className="flex items-center gap-1.5 font-bold text-white">
            <Lock className="h-3.5 w-3.5 text-[#F2C894]" />
            {isEn ? "Add Manual / WhatsApp Block" : "Bloquear Reserva Externa / WhatsApp"}
          </p>
          <div className="grid grid-cols-3 gap-2">
            <input
              type="date"
              value={blockDate}
              onChange={(e) => setBlockDate(e.target.value)}
              className="rounded-xl border border-white/15 bg-[#0f1b22] px-2 py-1.5 text-white"
              required
            />
            <input
              type="time"
              value={blockStart}
              onChange={(e) => setBlockStart(e.target.value)}
              className="rounded-xl border border-white/15 bg-[#0f1b22] px-2 py-1.5 text-white"
              required
            />
            <input
              type="time"
              value={blockEnd}
              onChange={(e) => setBlockEnd(e.target.value)}
              className="rounded-xl border border-white/15 bg-[#0f1b22] px-2 py-1.5 text-white"
              required
            />
          </div>
          <input
            type="text"
            value={blockNote}
            onChange={(e) => setBlockNote(e.target.value)}
            placeholder={isEn ? "e.g., Private client via WhatsApp" : "Ej: Alumno privado por WhatsApp"}
            className="w-full rounded-xl border border-white/15 bg-[#0f1b22] px-3 py-1.5 text-white placeholder-white/40"
          />
          <button
            type="submit"
            disabled={saving}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#F2C894] py-2 font-extrabold text-[#0a1116] transition hover:bg-white disabled:opacity-60"
          >
            <Clock className="h-3.5 w-3.5" />
            {saving
              ? isEn ? "Saving lock..." : "Guardando bloqueo..."
              : isEn ? "Lock Slot Across Marketplace" : "Bloquear Horario en Marketplace"}
          </button>
        </form>
      </div>

      {statusMsg && (
        <div className="mt-3 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3 py-2 text-emerald-200">
          {statusMsg}
        </div>
      )}
    </div>
  );
}
