"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Bell,
  CheckCircle2,
  Sliders,
  Shield,
  MessageSquare,
  Mail,
  Smartphone,
  Crown,
  Sparkles,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";

export default function MyAdventureAlertsPage() {
  const [alerts, setAlerts] = useState([
    { id: "paragliding", label: "Last-minute paragliding bookings", checked: true },
    { id: "courses", label: "Motorcycle courses and training", checked: false },
    { id: "equipment", label: "Equipment and accessories", checked: true },
    { id: "tours", label: "Motorcycle tours and expeditions", checked: true },
    { id: "test_rides", label: "Test rides and new motorcycles", checked: false },
    { id: "club_events", label: "Club events and community", checked: false },
    { id: "sponsored", label: "Sponsored rewards", checked: false },
    { id: "favorites", label: "My favorite providers", checked: false },
  ]);

  const [channels, setChannels] = useState({
    inApp: true,
    whatsapp: true,
    email: false,
    push: true,
  });

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [saving, setSaving] = useState(false);

  const toggleAlert = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, checked: !a.checked } : a))
    );
    setSavedSuccess(false);
  };

  const selectedCount = alerts.filter((a) => a.checked).length;

  const handleSaveAlerts = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      await fetch("/api/n8n/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventType: "customer.preference.updated",
          entityId: "user-prefs-demo",
          data: {
            selectedInterests: alerts.filter((a) => a.checked).map((a) => a.label),
            channels,
          },
        }),
      }).catch(() => {});

      setSavedSuccess(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="My Adventure Alerts · Centro de Notificaciones y Preferencias Relevantes sin Spam." />

      <div className="mx-auto max-w-xl px-6 py-12 space-y-6">
        <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-8 shadow-2xl space-y-6 text-xs">
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <div className="p-2.5 rounded-2xl bg-[#D1B77A]/20 text-[#D1B77A]">
              <Bell className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold font-serif text-white">My Adventure Alerts</h1>
              <p className="text-gray-400 text-[11px]">
                Example of the customer&apos;s notification preferences
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 text-[11px] text-gray-300 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#D1B77A]">
              <Shield className="w-3.5 h-3.5" />
              <span>Garantía Anti-Spam Ride or Fly</span>
            </div>
            <p>
              Solo te notificamos cuando se liberan cupos reales que coinciden exactamente con tus intereses. Cero publicidad genérica no solicitada.
            </p>
          </div>

          <form onSubmit={handleSaveAlerts} className="space-y-6">
            {/* Lista de Intereses (Exact Match al prompt) */}
            <div className="space-y-2.5">
              <span className="font-bold text-gray-300 block mb-1">
                Intereses seleccionados para alertas instantáneas:
              </span>

              {alerts.map((item) => (
                <label
                  key={item.id}
                  className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition ${
                    item.checked
                      ? "border-[#D1B77A]/60 bg-[#172B21]/60 text-white"
                      : "border-white/10 bg-black/30 text-gray-400 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={item.checked}
                      onChange={() => toggleAlert(item.id)}
                      className="accent-[#D1B77A] w-4 h-4 rounded cursor-pointer"
                    />
                    <span className="font-medium text-xs">{item.label}</span>
                  </div>
                  {item.checked && (
                    <span className="text-[10px] font-bold text-[#D1B77A]">ACTIVA</span>
                  )}
                </label>
              ))}

              <div className="text-[11px] font-mono text-[#D1B77A] pt-1">
                {selectedCount} interests selected · Preview only
              </div>
            </div>

            {/* Canales Preferidos */}
            <div className="border-t border-white/10 pt-4 space-y-3">
              <span className="font-bold text-gray-300 block text-xs">
                Canales de entrega autorizados:
              </span>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <label className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={channels.whatsapp}
                    onChange={(e) => setChannels({ ...channels, whatsapp: e.target.checked })}
                    className="accent-[#D1B77A]"
                  />
                  <span>WhatsApp Oficial</span>
                </label>
                <label className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={channels.inApp}
                    onChange={(e) => setChannels({ ...channels, inApp: e.target.checked })}
                    className="accent-[#D1B77A]"
                  />
                  <span>In-App Smart Home</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full py-3.5 rounded-full bg-[#D1B77A] text-[#0a1116] font-extrabold shadow-lg hover:bg-white transition disabled:opacity-50"
            >
              {saving ? "Guardando Preferencias..." : "Guardar Preferencias de Alertas"}
            </button>
          </form>

          {savedSuccess && (
            <div className="p-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-center font-bold flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>¡Preferencias actualizadas con éxito!</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
