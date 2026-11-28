"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Compass,
  MapPin,
  Calendar,
  CheckCircle2,
  Clock,
  Shield,
  ArrowRight,
  Phone,
  HelpCircle,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { DEMO_TEST_RIDE_VEHICLES, TestRideVehicle } from "@/lib/domain/commercial-ecosystem";
import { formatCop } from "@/lib/domain/types";

export default function TestRidesPage() {
  const [selectedVehicle, setSelectedVehicle] = useState<TestRideVehicle | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleBookTestRide = (vehicle: TestRideVehicle) => {
    setSelectedVehicle(vehicle);
    setBookingSuccess(false);
    setErrorMessage("");
  };

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVehicle) return;

    setSubmitting(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/test-rides", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brandName: selectedVehicle.brandName,
          modelName: selectedVehicle.model,
          customerName,
          customerPhone,
          preferredCity: selectedVehicle.city,
          preferredDate,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Error al procesar la reserva del test ride");
      }

      // Encolar evento a n8n
      await fetch("/api/n8n/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventType: "test_ride.requested",
          entityId: data.testRide.testRideId,
          data: {
            brandName: selectedVehicle.brandName,
            modelName: selectedVehicle.model,
            customerName,
            customerPhone,
            dealerName: selectedVehicle.dealerName,
          },
        }),
      }).catch(() => {});

      setBookingSuccess(true);
    } catch (err: any) {
      setErrorMessage(err.message || "Error al conectar con el servidor.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Test Ride Marketplace · Agendamiento de Pruebas de Manejo con Concesionarios y Marcas Homologadas." />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-topo-dark py-14 px-6">
        <div className="mx-auto max-w-5xl text-center space-y-4">
          <span className="rounded-full bg-[#DCCA8C]/20 border border-[#DCCA8C]/40 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#DCCA8C]">
            Pruebas de Manejo Oficiales
          </span>
          <h1 className="text-3xl md:text-5xl font-bold font-serif">
            AGENDA TU TEST RIDE
          </h1>
          <p className="text-xs md:text-sm text-gray-300 max-w-xl mx-auto leading-relaxed">
            Siente la respuesta del motor en ruta antes de decidirte. Motocicletas demo disponibles en concesionarios autorizados de Medellín y Bogotá.
          </p>
        </div>
      </section>

      {/* Catálogo de Motos Demo */}
      <div className="mx-auto max-w-5xl px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DEMO_TEST_RIDE_VEHICLES.map((vehicle) => (
            <div
              key={vehicle.id}
              className="rounded-3xl border border-white/10 bg-[#0f1b22] overflow-hidden flex flex-col justify-between shadow-xl text-xs space-y-4 p-5 hover:border-white/20 transition"
            >
              <div className="relative h-48 w-full rounded-2xl overflow-hidden">
                <img
                  src={vehicle.imageUrl}
                  alt={vehicle.model}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="rounded-full bg-black/60 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold text-[#F2C894]">
                    {vehicle.category} · {vehicle.displacementCc} cc
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#60BEDA]">
                  {vehicle.brandName} · {vehicle.dealerName}
                </span>
                <h3 className="font-bold text-base font-serif text-white">{vehicle.model} ({vehicle.year})</h3>
                <p className="text-gray-400 text-[11px] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#F2C894]" />
                  <span>{vehicle.venueAddress} ({vehicle.city})</span>
                </p>
              </div>

              <div className="border-t border-white/10 pt-3 space-y-1">
                <p className="font-bold text-[10px] text-gray-400">Días con disponibilidad de prueba:</p>
                <div className="flex gap-2">
                  {vehicle.availableDays.map((d, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-white/10 text-white text-[10px] font-semibold">
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-3 flex items-center justify-between">
                <div>
                  <span className="text-[9px] text-gray-500 block">Precio Ref. Modelo</span>
                  <span className="font-mono font-bold text-sm text-[#F2C894]">
                    {formatCop(vehicle.priceRefCop)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleBookTestRide(vehicle)}
                  className="rounded-full bg-[#F2C894] hover:bg-white text-[#0a1116] px-5 py-2 font-bold transition"
                >
                  Agendar Prueba Gratuita
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal de Agendamiento de Test Ride */}
      {selectedVehicle && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-[#0f1b22] border border-white/20 rounded-3xl p-6 text-xs space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-base font-bold font-serif">Agendar Test Ride: {selectedVehicle.model}</h3>
              <button
                type="button"
                onClick={() => setSelectedVehicle(null)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {!bookingSuccess ? (
              <form onSubmit={handleConfirmBooking} className="space-y-4 text-xs">
                <div>
                  <span className="block mb-1 text-gray-400">Concesionario de Atención:</span>
                  <p className="font-bold text-white">{selectedVehicle.dealerName} ({selectedVehicle.venueAddress})</p>
                </div>

                <div>
                  <span className="block mb-1 text-gray-400">Fecha Deseada para la Prueba:</span>
                  <input
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-xl bg-black/40 border border-white/10 p-2 text-white"
                  />
                </div>

                <div>
                  <span className="block mb-1 text-gray-400">Nombre Completo:</span>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Tu nombre y apellidos"
                    className="w-full rounded-xl bg-black/40 border border-white/10 p-2 text-white"
                  />
                </div>

                <div>
                  <span className="block mb-1 text-gray-400">Teléfono / WhatsApp:</span>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+57 300 000 0000"
                    className="w-full rounded-xl bg-black/40 border border-white/10 p-2 text-white"
                  />
                </div>

                {errorMessage && (
                  <div className="p-2.5 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300 text-[11px]">
                    {errorMessage}
                  </div>
                )}

                <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1 text-[10px] text-gray-400">
                  <p className="font-bold text-gray-300">Requisitos obligatorios al llegar:</p>
                  <p>• Licencia de conducción vigente (Categoría A2).</p>
                  <p>• Casco homologado y calzado cerrado.</p>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-full bg-[#F2C894] hover:bg-white text-[#0a1116] font-extrabold shadow-lg transition disabled:opacity-50"
                >
                  {submitting ? "Confirmando con Concesionario..." : "Confirmar Agendamiento con Asesor"}
                </button>
              </form>
            ) : (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h4 className="font-bold text-sm text-white">¡Test Ride Pre-Agendado!</h4>
                <p className="text-gray-300 text-xs">
                  Tu solicitud ha sido radicada. El asesor de <strong>{selectedVehicle.dealerName}</strong> se contactará para validar tu turno y disponibilidad del vehículo demo.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedVehicle(null)}
                  className="mt-2 px-6 py-2 rounded-full bg-white/10 font-bold"
                >
                  Cerrar
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
