"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Bell,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  DollarSign,
  Mountain,
  QrCode,
  ShieldCheck,
} from "lucide-react";

interface TimelineSlot {
  id: string;
  time: string;
  titleEn: string;
  titleEs: string;
  status: "available" | "external" | "confirmed" | "blocked";
}

const INITIAL_SLOTS: TimelineSlot[] = [
  { id: "s-8", time: "8:00 AM", titleEn: "Available", titleEs: "Disponible", status: "available" },
  { id: "s-9", time: "9:00 AM", titleEn: "External booking", titleEs: "Reserva externa", status: "external" },
  { id: "s-10", time: "10:00 AM", titleEn: "Ride or Fly — Tandem flight", titleEs: "Ride or Fly — Vuelo Tándem", status: "confirmed" },
  { id: "s-11", time: "11:00 AM", titleEn: "Available", titleEs: "Disponible", status: "available" },
  { id: "s-12", time: "12:00 PM", titleEn: "Personal time", titleEs: "Tiempo personal", status: "blocked" },
  { id: "s-13", time: "1:00 PM", titleEn: "Ride or Fly — Training", titleEs: "Ride or Fly — Entrenamiento", status: "confirmed" },
];

export function ProviderDayAtAGlance({ locale = "en" }: { locale?: "en" | "es" }) {
  const isEn = locale === "en";
  const [slots, setSlots] = useState<TimelineSlot[]>(INITIAL_SLOTS);
  const [blockFeedback, setBlockFeedback] = useState<string | null>(null);

  const handleQuickBlock = async () => {
    const firstAvailable = slots.find((s) => s.status === "available");
    if (!firstAvailable) {
      setBlockFeedback(isEn ? "No open slots left today." : "No quedan franjas libres hoy.");
      return;
    }

    await fetch("/api/operations/engine", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "manual_external_block",
        resourceId: "res-inst-1",
        startIso: "2026-12-12T08:00:00-05:00",
        endIso: "2026-12-12T09:00:00-05:00",
        label: "Quick Block from Provider Day View",
      }),
    }).catch(() => {});

    setSlots((prev) =>
      prev.map((s) =>
        s.id === firstAvailable.id
          ? { ...s, status: "blocked", titleEn: "Personal time", titleEs: "Tiempo personal" }
          : s
      )
    );
    setBlockFeedback(
      isEn
        ? `Blocked ${firstAvailable.time} across Central Booking Engine.`
        : `Franja ${firstAvailable.time} bloqueada en el Motor Central.`
    );
  };

  const statusPill = (status: TimelineSlot["status"]) => {
    switch (status) {
      case "confirmed":
        return { bar: "bg-emerald-400", label: isEn ? "Confirmed" : "Confirmada", text: "text-emerald-300" };
      case "external":
        return { bar: "bg-white/40", label: isEn ? "Unavailable" : "No disponible", text: "text-white/55" };
      case "blocked":
        return { bar: "bg-rose-400", label: isEn ? "Blocked" : "Bloqueado", text: "text-rose-300" };
      default:
        return { bar: "bg-emerald-500/70", label: isEn ? "Available" : "Disponible", text: "text-[#E6EEF2]/75" };
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-white/10 bg-[#0f1b22]/95 p-5 text-xs text-[#F7F9FA] shadow-2xl space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Mountain className="h-4 w-4 text-[#F2C894]" />
          <div>
            <p className="font-display text-sm font-extrabold tracking-wide text-white">RIDE OR FLY</p>
            <p className="text-[10px] text-[#E6EEF2]/60">
              {isEn ? "Provider dashboard · Illustrative interface" : "Panel de Aliado · Interfaz ilustrativa"}
            </p>
          </div>
        </div>
        <Bell className="h-4 w-4 text-[#E6EEF2]/70" />
      </div>

      <div>
        <h2 className="font-display text-2xl font-extrabold text-white">
          {isEn ? "Your day at a glance" : "Tu día de un vistazo"}
        </h2>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/10 bg-[#0a1116] p-4">
            <p className="text-[11px] text-[#E6EEF2]/65">
              {isEn ? "Today's bookings" : "Reservas de hoy"}
            </p>
            <p className="mt-1 font-display text-3xl font-extrabold text-white">3</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0a1116] p-4">
            <p className="text-[11px] text-[#E6EEF2]/65">
              {isEn ? "Expected earnings" : "Ingresos estimados"}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-white">COP 450,000</p>
          </div>
        </div>
        <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300">
          <CheckCircle2 className="h-3.5 w-3.5" />
          {isEn ? "Google Calendar connected" : "Google Calendar conectado"}
        </p>
      </div>

      {/* Next Booking */}
      <div className="rounded-2xl border border-white/10 bg-[#0a1116] p-4 space-y-2.5">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[#E6EEF2]/55">
          {isEn ? "NEXT BOOKING" : "PRÓXIMA RESERVA"}
        </p>
        <p className="text-sm font-bold text-white">
          {isEn ? "Tandem Paragliding" : "Vuelo Tándem en Parapente"}
        </p>
        <p className="text-[#E6EEF2]/70">
          10:00 AM – 11:00 AM · 2 {isEn ? "participants" : "participantes"}
        </p>
        <span className="inline-block rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
          {isEn ? "Confirmed" : "Confirmada"}
        </span>
        <Link
          href="/provider/dashboard"
          className="mt-1 block w-full rounded-xl border border-white/15 bg-[#0f1b22] py-2 text-center font-bold text-white hover:border-[#F2C894] transition"
        >
          {isEn ? "View booking" : "Ver reserva"}
        </Link>
      </div>

      {/* Today's Calendar Timeline */}
      <div>
        <p className="mb-2.5 font-bold text-white">
          {isEn ? "Today's calendar" : "Calendario de hoy"}
        </p>
        <div className="space-y-2">
          {slots.map((slot) => {
            const pill = statusPill(slot.status);
            return (
              <div key={slot.id} className="flex items-center gap-3">
                <span className="w-16 shrink-0 text-[11px] font-mono text-[#E6EEF2]/65">
                  {slot.time}
                </span>
                <div className="flex flex-1 items-center gap-2.5 rounded-xl border border-white/10 bg-[#0a1116] px-3 py-2">
                  <span className={`h-6 w-1 rounded-full ${pill.bar}`} />
                  <div>
                    <p className="font-bold text-white">{isEn ? slot.titleEn : slot.titleEs}</p>
                    <p className={`text-[10px] ${pill.text}`}>{pill.label}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {blockFeedback && (
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/15 p-2.5 text-[11px] text-emerald-200">
          {blockFeedback}
        </div>
      )}

      {/* Primary Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={handleQuickBlock}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-[#0a1116] py-3 font-bold text-white hover:border-[#F2C894]"
        >
          <Clock className="h-4 w-4 text-[#F2C894]" />
          {isEn ? "Block Time" : "Bloquear Hora"}
        </button>
        <Link
          href="/checkin"
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#60BEDA]/35 bg-[#60BEDA]/15 py-3 font-bold text-[#60BEDA] hover:bg-[#60BEDA]/25"
        >
          <QrCode className="h-4 w-4" />
          {isEn ? "Scan QR" : "Escanear QR"}
        </Link>
      </div>

      {/* Bottom Mobile Nav */}
      <div className="grid grid-cols-4 border-t border-white/10 pt-3 text-center text-[10px] text-[#E6EEF2]/70">
        <Link href="/provider/dashboard" className="flex flex-col items-center gap-1 hover:text-white">
          <Calendar className="h-4 w-4" />
          {isEn ? "Bookings" : "Reservas"}
        </Link>
        <Link href="/provider/dashboard" className="flex flex-col items-center gap-1 hover:text-white">
          <ShieldCheck className="h-4 w-4" />
          {isEn ? "Calendar" : "Calendario"}
        </Link>
        <Link href="/explore" className="flex flex-col items-center gap-1 hover:text-white">
          <Compass className="h-4 w-4" />
          {isEn ? "Experiences" : "Experiencias"}
        </Link>
        <Link href="/provider/dashboard" className="flex flex-col items-center gap-1 hover:text-white">
          <DollarSign className="h-4 w-4" />
          {isEn ? "Earnings" : "Ingresos"}
        </Link>
      </div>
    </div>
  );
}
