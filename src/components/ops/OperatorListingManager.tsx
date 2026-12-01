"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { PlusCircle, CheckCircle2, ExternalLink, Pause, Play } from "lucide-react";
import { formatCop } from "@/lib/domain/types";
import { INITIAL_TOURS_CATALOG, TourItinerary } from "@/lib/domain/tours-and-upsells";
import {
  INITIAL_OPS_LISTINGS,
  LiveOperationalListing,
  STORAGE_KEYS,
  mergeById,
  readClientMirror,
  writeClientMirror,
} from "@/lib/data/live-platform-store";

export function OperatorListingManager({
  mode,
  ownerName,
}: {
  mode: "pilot" | "instructor" | "tour_operator";
  ownerName: string;
}) {
  const [opsListings, setOpsListings] = useState<LiveOperationalListing[]>(INITIAL_OPS_LISTINGS);
  const [tours, setTours] = useState<TourItinerary[]>(INITIAL_TOURS_CATALOG);
  const [toast, setToast] = useState<string | null>(null);

  // Form state for Pilot/Instructor
  const [title, setTitle] = useState("");
  const [city, setCity] = useState("Medellín");
  const [venue, setVenue] = useState(
    mode === "pilot" ? "Voladero San Félix" : mode === "instructor" ? "Pista Escuela Cero a Cien" : "Eje Cafetero"
  );
  const [priceCop, setPriceCop] = useState(mode === "tour_operator" ? 850000 : mode === "pilot" ? 280000 : 320000);
  const [duration, setDuration] = useState(mode === "tour_operator" ? "2" : mode === "pilot" ? "25 min en aire" : "3 horas prácticas");
  const [scheduleSummary, setScheduleSummary] = useState("Sábados y Domingos · 9:00 AM - 4:00 PM");
  const [equipmentIncluded, setEquipmentIncluded] = useState(
    mode === "pilot"
      ? "Vela certificada, arnés, paracaídas reserva y GoPro 4K"
      : mode === "instructor"
        ? "Moto escuela CB190R, casco ECE 22.06, chaqueta y guantes"
        : "Guía en moto, vehículo escoba, desayuno y seguro de ruta"
  );
  const [destinationCity, setDestinationCity] = useState("Jericó / Jardín");

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    if (mode === "tour_operator") {
      const localTours = readClientMirror<TourItinerary[]>(STORAGE_KEYS.tours, INITIAL_TOURS_CATALOG);
      setTours(localTours);
      fetch("/api/tours")
        .then((r) => r.json())
        .then((d) => {
          if (Array.isArray(d.tours)) {
            const merged = mergeById(d.tours, localTours);
            setTours(merged);
            writeClientMirror(STORAGE_KEYS.tours, merged);
          }
        })
        .catch(() => {});
    } else {
      const localOps = readClientMirror<LiveOperationalListing[]>(STORAGE_KEYS.opsListings, INITIAL_OPS_LISTINGS);
      setOpsListings(localOps);
      fetch("/api/operations")
        .then((r) => r.json())
        .then((d) => {
          if (Array.isArray(d.listings)) {
            const merged = mergeById(d.listings, localOps);
            setOpsListings(merged);
            writeClientMirror(STORAGE_KEYS.opsListings, merged);
          }
        })
        .catch(() => {});
    }
  }, [mode]);

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (mode === "tour_operator") {
      const res = await fetch("/api/tours", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          operatorName: ownerName,
          originCity: city,
          destinationCity,
          durationDays: Number(duration) || 2,
          pricePerPaxCop: priceCop,
        }),
      });
      const data = await res.json();
      if (res.ok && data.tour) {
        const updated = [data.tour, ...tours];
        setTours(updated);
        writeClientMirror(STORAGE_KEYS.tours, updated);
        setTitle("");
        notify(`¡Tour "${data.tour.title}" publicado EN VIVO en /tours y /explore!`);
      }
      return;
    }

    const res = await fetch("/api/operations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ownerRole: mode,
        ownerName,
        title,
        city,
        venue,
        priceCop,
        duration,
        maxCapacity: 6,
        scheduleSummary,
        equipmentIncluded,
      }),
    });
    const data = await res.json();
    if (res.ok && data.listing) {
      const updated = [data.listing, ...opsListings];
      setOpsListings(updated);
      writeClientMirror(STORAGE_KEYS.opsListings, updated);
      setTitle("");
      notify(`¡"${data.listing.title}" publicado EN VIVO en el Marketplace (/explore)!`);
    }
  };

  const handleToggleOpsStatus = async (item: LiveOperationalListing) => {
    const nextStatus: LiveOperationalListing["status"] = item.status === "active" ? "paused" : "active";
    const updated = opsListings.map((x) => (x.id === item.id ? { ...x, status: nextStatus } : x));
    setOpsListings(updated);
    writeClientMirror(STORAGE_KEYS.opsListings, updated);
    await fetch("/api/operations", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, status: nextStatus }),
    }).catch(() => {});
  };

  const myListings = opsListings.filter((l) => l.ownerRole === mode);

  return (
    <section className="rounded-3xl border border-[#F2C894]/30 bg-[#0f1b22] p-6 space-y-6 text-xs shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#F2C894] font-bold">
            {mode === "pilot"
              ? "GESTIÓN DE PAQUETES DE VUELO (BACKEND PILOTO)"
              : mode === "instructor"
                ? "GESTIÓN DE CLASES DE MOTO & CUPOS (BACKEND INSTRUCTOR)"
                : "CONSTRUCTOR DE TOURS MULTI-DÍA (BACKEND GUÍA / OPERADOR)"}
          </span>
          <h2 className="text-lg font-bold font-serif text-white mt-0.5">
            {mode === "pilot"
              ? "Publicar Nuevo Vuelo Tándem / Experiencia Aérea"
              : mode === "instructor"
                ? "Publicar Nueva Clase / Clínica de Motociclismo"
                : "Publicar Nuevo Tour Guiado en Vivo"}
          </h2>
          <p className="text-gray-400">
            Lo que publiques aquí aparece de inmediato para reserva en{" "}
            <strong className="text-white">{mode === "tour_operator" ? "/tours y /explore" : "/explore"}</strong>.
          </p>
        </div>
        <Link
          href={mode === "tour_operator" ? "/tours" : "/explore"}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 font-bold text-[#F2C894] hover:bg-white/10 shrink-0"
        >
          Ver Publicado <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>

      {toast && (
        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-950/40 px-4 py-2.5 text-emerald-300 font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <form onSubmit={handlePublish} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <label className="block mb-1 text-gray-300 font-semibold">Título del Servicio / Tour *</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={
              mode === "pilot"
                ? "Ej: Vuelo Acrobático + Video 360° en San Félix"
                : mode === "instructor"
                  ? "Ej: Clínica Off-Road Trail Intermedio (4 Horas)"
                  : "Ej: Expedición Moto 3 Días Cordillera & Desierto Tatacoa"
            }
            className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
          />
        </div>
        <div>
          <label className="block mb-1 text-gray-300 font-semibold">Precio al Público (COP) *</label>
          <input
            type="number"
            required
            min={50000}
            step={10000}
            value={priceCop}
            onChange={(e) => setPriceCop(Number(e.target.value))}
            className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-[#F2C894] font-mono font-bold"
          />
        </div>

        <div>
          <label className="block mb-1 text-gray-300 font-semibold">
            {mode === "tour_operator" ? "Ciudad Origen" : "Ciudad"}
          </label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2 text-white"
          />
        </div>

        <div>
          <label className="block mb-1 text-gray-300 font-semibold">
            {mode === "tour_operator" ? "Ciudad Destino" : mode === "pilot" ? "Voladero" : "Pista / Sede"}
          </label>
          <input
            type="text"
            value={mode === "tour_operator" ? destinationCity : venue}
            onChange={(e) => (mode === "tour_operator" ? setDestinationCity(e.target.value) : setVenue(e.target.value))}
            className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2 text-white"
          />
        </div>

        <div>
          <label className="block mb-1 text-gray-300 font-semibold">
            {mode === "tour_operator" ? "Duración (Días)" : "Duración"}
          </label>
          <input
            type="text"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2 text-white"
          />
        </div>

        <div className="lg:col-span-2">
          <label className="block mb-1 text-gray-300 font-semibold">Horarios & Equipamiento Incluido</label>
          <input
            type="text"
            value={equipmentIncluded}
            onChange={(e) => setEquipmentIncluded(e.target.value)}
            className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2 text-white"
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="w-full rounded-full bg-[#F2C894] py-2.5 font-extrabold text-[#0a1116] hover:bg-white transition inline-flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-4 h-4" /> Publicar en Vivo
          </button>
        </div>
      </form>

      {/* Active Listings */}
      <div className="pt-4 border-t border-white/10 space-y-3">
        <p className="font-bold text-gray-300 uppercase tracking-wider text-[10px]">
          {mode === "tour_operator" ? `Tours Publicados (${tours.length})` : `Tus Servicios Activos (${myListings.length})`}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {mode === "tour_operator"
            ? tours.map((t) => (
                <div key={t.id} className="rounded-2xl bg-black/40 border border-white/10 p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-white">{t.title}</p>
                    <p className="text-[11px] text-gray-400">
                      {t.originCity} → {t.destinationCity} · {t.durationDays} días
                    </p>
                  </div>
                  <span className="font-mono font-bold text-[#F2C894] shrink-0">{formatCop(t.pricePerPaxCop)}</span>
                </div>
              ))
            : myListings.map((item) => (
                <div key={item.id} className="rounded-2xl bg-black/40 border border-white/10 p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-white">{item.title}</p>
                    <p className="text-[11px] text-gray-400">
                      {item.venue} ({item.city}) · {item.duration}
                    </p>
                    <span className="font-mono font-bold text-[#F2C894]">{formatCop(item.priceCop)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggleOpsStatus(item)}
                    className={`rounded-full px-3 py-1.5 font-bold text-[10px] inline-flex items-center gap-1 ${
                      item.status === "active"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-amber-500/20 text-amber-300"
                    }`}
                  >
                    {item.status === "active" ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                    {item.status === "active" ? "Activo" : "Pausado"}
                  </button>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}
