"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  QrCode,
  Camera,
  Truck,
  CloudRain,
  Award,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { formatCop } from "@/lib/domain/types";
import { ScannableQrCard } from "@/components/ops/ScannableQrCard";
import {
  BookingOrderKind,
  INITIAL_LIVE_BOOKINGS,
  LiveBookingOrderRecord,
  STORAGE_KEYS,
  mergeById,
  readClientMirror,
  writeClientMirror,
} from "@/lib/data/live-platform-store";

type PanelRole = "customer" | "pilot" | "instructor" | "tour_operator" | "brand" | "super_admin";

const STATUS_BADGE: Record<LiveBookingOrderRecord["status"], { label: string; cls: string }> = {
  confirmed: { label: "Confirmado · Listo", cls: "bg-blue-500/20 text-blue-300 border-blue-500/30" },
  checked_in: { label: "Check-in QR Verificado", cls: "bg-amber-500/20 text-amber-300 border-amber-500/30" },
  in_progress: { label: "En Curso", cls: "bg-purple-500/20 text-purple-300 border-purple-500/30" },
  completed: { label: "Completado ✓", cls: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" },
  shipped: { label: "Despachado 🚚", cls: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" },
  rescheduled_weather: { label: "Reprogramado por Clima ($0)", cls: "bg-sky-500/20 text-sky-300 border-sky-500/30" },
  cancelled: { label: "Cancelado / Reembolsado", cls: "bg-red-500/20 text-red-300 border-red-500/30" },
};

export function LiveBookingsDispatchPanel({
  role,
  compact = false,
}: {
  role: PanelRole;
  compact?: boolean;
}) {
  const [bookings, setBookings] = useState<LiveBookingOrderRecord[]>(INITIAL_LIVE_BOOKINGS);
  const [trackingMap, setTrackingMap] = useState<Record<string, string>>({});
  const [noteMap, setNoteMap] = useState<Record<string, string>>({});
  const [expandedQrId, setExpandedQrId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    const local = readClientMirror<LiveBookingOrderRecord[]>(STORAGE_KEYS.bookings, INITIAL_LIVE_BOOKINGS);
    setBookings(local);

    fetch("/api/bookings")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.bookings)) {
          const merged = mergeById(d.bookings, local);
          setBookings(merged);
          writeClientMirror(STORAGE_KEYS.bookings, merged);
        }
      })
      .catch(() => {});
  }, []);

  const updateBooking = async (
    id: string,
    patch: Partial<Pick<LiveBookingOrderRecord, "status" | "mediaDeliveredUrl" | "shippingTrackingNumber" | "instructorNote">>,
    successMessage: string
  ) => {
    const nextList = bookings.map((b) =>
      b.id === id ? { ...b, ...patch, updatedAt: new Date().toISOString() } : b
    );
    setBookings(nextList);
    writeClientMirror(STORAGE_KEYS.bookings, nextList);

    await fetch("/api/bookings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    }).catch(() => {});

    notify(successMessage);
  };

  const roleFilterKind: BookingOrderKind | "all" =
    role === "pilot"
      ? "flight"
      : role === "instructor"
        ? "moto_class"
        : role === "tour_operator"
          ? "tour"
          : role === "brand"
            ? "shop_order"
            : "all";

  const visibleBookings =
    roleFilterKind === "all" ? bookings : bookings.filter((b) => b.kind === roleFilterKind);

  const headingByRole: Record<PanelRole, { tag: string; title: string; subtitle: string }> = {
    customer: {
      tag: "MIS RESERVAS & PEDIDOS EN VIVO",
      title: "Tu Pasaporte Sincronizado en Tiempo Real",
      subtitle: "Cada reserva o compra en /checkout aparece aquí con tu QR, fotos 4K y guías de envío.",
    },
    pilot: {
      tag: "ROSTER DE VUELOS EN VIVO (DESDE /CHECKOUT)",
      title: "Pasajeros Confirmados para Despegue",
      subtitle: "Escanea el QR, completa el vuelo y entrega las fotos 4K directamente al Passport del cliente.",
    },
    instructor: {
      tag: "ALUMNOS INSCRITOS EN VIVO (DESDE /CHECKOUT)",
      title: "Clases de Moto Programadas",
      subtitle: "Confirma asistencia, guarda feedback técnico y certifica el avance en el Passport del alumno.",
    },
    tour_operator: {
      tag: "RESERVAS DE TOURS EN VIVO (DESDE /CHECKOUT)",
      title: "Riders Confirmados en Expediciones",
      subtitle: "Gestiona el check-in del grupo y cierra la expedición al llegar.",
    },
    brand: {
      tag: "PEDIDOS EN VIVO DE CLIENTES (DESDE /SHOP & /CHECKOUT)",
      title: "Órdenes Pagadas por Despachar",
      subtitle: "Ingresa la guía de transportadora y el cliente la verá al instante en su Adventure Passport.",
    },
    super_admin: {
      tag: "TRANSACCIONES & RESERVAS EN VIVO DEL ECOSISTEMA",
      title: "Monitor Global de Reservas, Pedidos y Liquidaciones",
      subtitle: "Visibilidad en tiempo real de vuelos, clases, tours y compras con reparto Alpha Vision.",
    },
  };

  const heading = headingByRole[role];

  return (
    <section
      className={`rounded-3xl border border-[#F2C894]/30 bg-[#0f1b22] text-[#F7F9FA] shadow-xl space-y-4 text-xs ${
        compact ? "p-4" : "p-6"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#F2C894] font-bold">
            {heading.tag}
          </span>
          <h3 className={`${compact ? "text-base" : "text-lg"} font-bold font-serif text-white mt-0.5`}>
            {heading.title} ({visibleBookings.length})
          </h3>
          <p className="text-[11px] text-gray-400">{heading.subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {(role === "pilot" || role === "instructor" || role === "tour_operator") && (
            <Link
              href="/checkin"
              className="inline-flex items-center gap-1 rounded-full bg-[#60BEDA] px-3 py-1.5 text-[10px] font-extrabold text-[#0a1116] hover:bg-white transition"
            >
              <QrCode className="w-3.5 h-3.5" /> Abrir Escáner Cámara QR
            </Link>
          )}
          <Link
            href={role === "brand" ? "/shop" : "/checkout"}
            className="inline-flex items-center gap-1 rounded-full bg-[#F2C894]/15 border border-[#F2C894]/40 px-3 py-1.5 text-[10px] font-bold text-[#F2C894] hover:bg-[#F2C894] hover:text-[#0a1116] transition"
          >
            {role === "brand" ? "Probar Compra en /shop" : "+ Nueva Reserva Demo"}
            <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {toast && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/50 px-3.5 py-2 text-emerald-300 font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {visibleBookings.length === 0 ? (
        <div className="rounded-2xl bg-black/35 border border-dashed border-white/15 p-6 text-center text-gray-400">
          No hay registros activos aún para este módulo. Crea uno desde{" "}
          <Link href="/checkout" className="text-[#F2C894] underline font-bold">
            /checkout
          </Link>{" "}
          para verlo aparecer aquí al instante.
        </div>
      ) : (
        <div className="space-y-3">
          {visibleBookings.slice(0, compact ? 4 : 10).map((b) => {
            const st = STATUS_BADGE[b.status] || STATUS_BADGE.confirmed;
            return (
              <div
                key={b.id}
                className="rounded-2xl border border-white/10 bg-black/40 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono text-[10px] font-bold text-[#60BEDA]">{b.id}</span>
                      <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${st.cls}`}>
                        {st.label}
                      </span>
                      {b.isClubMember && (
                        <span className="rounded-full bg-[#F2C894]/20 px-2 py-0.5 text-[9px] font-bold text-[#F2C894]">
                          CLUB -15%
                        </span>
                      )}
                    </div>
                    <p className="font-bold text-sm text-white">{b.title}</p>
                    <p className="text-[11px] text-gray-300">
                      Cliente: <strong>{b.customerName}</strong> ({b.customerPhone}) · {b.scheduledDate}
                      {b.passengerWeightKg ? ` · Peso: ${b.passengerWeightKg}kg` : ""}
                    </p>
                  </div>

                  <div className="text-right font-mono shrink-0 space-y-1">
                    <span className="text-sm font-extrabold text-[#F2C894] block">
                      {formatCop(b.grossTotalCop)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setExpandedQrId(expandedQrId === b.id ? null : b.id)}
                      className="text-[10px] text-[#60BEDA] hover:text-white inline-flex items-center justify-end gap-1 font-bold underline"
                    >
                      <QrCode className="w-3 h-3" /> {expandedQrId === b.id ? "Ocultar QR" : `Ver QR (${b.qrToken})`}
                    </button>
                  </div>
                </div>

                {expandedQrId === b.id && (
                  <ScannableQrCard
                    qrToken={b.qrToken}
                    bookingId={b.id}
                    title={b.title}
                    scheduledDate={b.scheduledDate}
                    compact
                  />
                )}

                {/* Live Updates Visible to Customer & Admin */}
                {b.mediaDeliveredUrl && (
                  <div className="rounded-xl bg-emerald-950/40 border border-emerald-500/30 px-3 py-2 text-[11px] text-emerald-200 flex items-center gap-2">
                    <Camera className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>
                      <strong>Fotos &amp; Video 4K entregados:</strong> {b.mediaDeliveredUrl}
                    </span>
                  </div>
                )}
                {b.shippingTrackingNumber && (
                  <div className="rounded-xl bg-emerald-950/40 border border-emerald-500/30 px-3 py-2 text-[11px] text-emerald-200 flex items-center gap-2">
                    <Truck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>
                      <strong>Envío Despachado · Guía:</strong> <span className="font-mono">{b.shippingTrackingNumber}</span>
                    </span>
                  </div>
                )}
                {b.instructorNote && (
                  <div className="rounded-xl bg-amber-950/40 border border-amber-500/30 px-3 py-2 text-[11px] text-amber-200 flex items-center gap-2">
                    <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>
                      <strong>Evaluación Instructor:</strong> {b.instructorNote}
                    </span>
                  </div>
                )}

                {/* ROLE-SPECIFIC INTERACTIVE ACTIONS */}
                {role === "pilot" && b.status !== "completed" && (
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                    {b.status === "confirmed" && (
                      <button
                        type="button"
                        onClick={() =>
                          updateBooking(
                            b.id,
                            { status: "checked_in" },
                            `QR ${b.qrToken} escaneado. ${b.customerName} verificado en despegue.`
                          )
                        }
                        className="rounded-full bg-[#60BEDA] px-3.5 py-1.5 font-extrabold text-[#0a1116] hover:bg-white inline-flex items-center gap-1"
                      >
                        <QrCode className="w-3.5 h-3.5" /> 1. Escanear QR Check-in
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        updateBooking(
                          b.id,
                          {
                            status: "completed",
                            mediaDeliveredUrl: `vault.rideorfly.co/media/${b.id}-4k-pack`,
                          },
                          `Vuelo ${b.id} completado y cápsula 4K enviada al Adventure Passport de ${b.customerName}.`
                        )
                      }
                      className="rounded-full bg-emerald-500 px-3.5 py-1.5 font-extrabold text-[#0a1116] hover:bg-emerald-400 inline-flex items-center gap-1"
                    >
                      <Camera className="w-3.5 h-3.5" /> 2. Completar Vuelo + Entregar Fotos 4K
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateBooking(
                          b.id,
                          { status: "rescheduled_weather" },
                          `Vuelo ${b.id} reprogramado por clima sin costo para ${b.customerName}.`
                        )
                      }
                      className="rounded-full border border-sky-400/40 bg-sky-500/10 px-3 py-1.5 font-bold text-sky-300 hover:bg-sky-500/20 inline-flex items-center gap-1"
                    >
                      <CloudRain className="w-3.5 h-3.5" /> Pausa Clima ($0)
                    </button>
                  </div>
                )}

                {role === "instructor" && b.status !== "completed" && (
                  <div className="space-y-2 pt-2 border-t border-white/10">
                    <input
                      type="text"
                      placeholder="Nota de rúbrica / retroalimentación para el Passport del alumno..."
                      value={noteMap[b.id] || ""}
                      onChange={(e) => setNoteMap({ ...noteMap, [b.id]: e.target.value })}
                      className="w-full rounded-xl bg-black/50 border border-white/15 px-3 py-2 text-white"
                    />
                    <div className="flex flex-wrap gap-2">
                      {b.status === "confirmed" && (
                        <button
                          type="button"
                          onClick={() =>
                            updateBooking(b.id, { status: "checked_in" }, `Asistencia registrada para ${b.customerName}.`)
                          }
                          className="rounded-full bg-[#60BEDA] px-3.5 py-1.5 font-extrabold text-[#0a1116]"
                        >
                          1. Confirmar Asistencia
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          updateBooking(
                            b.id,
                            {
                              status: "completed",
                              instructorNote:
                                noteMap[b.id] || "Excelente control de embrague, frenada progresiva y mirada en curvas. Nivel 1 Certificado.",
                            },
                            `Clase completada y certificación enviada al Passport de ${b.customerName}.`
                          )
                        }
                        className="rounded-full bg-emerald-500 px-3.5 py-1.5 font-extrabold text-[#0a1116]"
                      >
                        2. Guardar Rúbrica &amp; Certificar Alumno
                      </button>
                    </div>
                  </div>
                )}

                {role === "tour_operator" && b.status !== "completed" && (
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => updateBooking(b.id, { status: "checked_in" }, `Grupo de ${b.customerName} verificado con GPS activo.`)}
                      className="rounded-full bg-[#60BEDA] px-3.5 py-1.5 font-extrabold text-[#0a1116]"
                    >
                      Check-in Grupo + Baliza GPS
                    </button>
                    <button
                      type="button"
                      onClick={() => updateBooking(b.id, { status: "completed" }, `Expedición ${b.id} finalizada con éxito.`)}
                      className="rounded-full bg-emerald-500 px-3.5 py-1.5 font-extrabold text-[#0a1116]"
                    >
                      Completar Expedición
                    </button>
                  </div>
                )}

                {role === "brand" && b.status !== "shipped" && (
                  <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-white/10">
                    <input
                      type="text"
                      placeholder="Guía Servientrega / Envía (Ej: ENVIA-884120)"
                      value={trackingMap[b.id] || ""}
                      onChange={(e) => setTrackingMap({ ...trackingMap, [b.id]: e.target.value })}
                      className="flex-1 rounded-xl bg-black/50 border border-white/15 px-3 py-1.5 text-white"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateBooking(
                          b.id,
                          {
                            status: "shipped",
                            shippingTrackingNumber: trackingMap[b.id] || `ENVIA-COL-${Date.now().toString().slice(-6)}`,
                          },
                          `Pedido ${b.id} despachado. Guía visible en el Passport de ${b.customerName}.`
                        )
                      }
                      className="rounded-full bg-[#F2C894] px-4 py-1.5 font-extrabold text-[#0a1116] hover:bg-white shrink-0"
                    >
                      Despachar Pedido
                    </button>
                  </div>
                )}

                {role === "super_admin" && (
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 font-mono text-[10px] text-gray-400">
                    <span>Neto Aliado: <strong className="text-white">{formatCop(b.providerNetCop)}</strong></span>
                    <span>Comisión: <strong className="text-emerald-300">{formatCop(b.platformCommissionCop)}</strong></span>
                    <span>Alpha Vision Recovery: <strong className="text-[#60BEDA]">{formatCop(b.alphaVisionShareCop)}</strong></span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
