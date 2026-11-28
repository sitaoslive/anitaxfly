"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  CheckCircle2,
  Eye,
  Monitor,
  RotateCcw,
  Save,
  Smartphone,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { RideOrFlyGateway } from "@/components/public/RideOrFlyGateway";
import {
  DEFAULT_GATEWAY_CONFIG,
  GATEWAY_STORAGE_KEY,
  GatewayCmsConfig,
  GatewayMobileOrder,
} from "@/lib/domain/gateway-config";
import {
  GatewayAnalyticsRecord,
  readGatewayEvents,
} from "@/lib/domain/gateway-tracking";

const AUTHORIZED_ACCENTS = [
  { label: "Carmesí Cero a Cien", hex: "#C81D56" },
  { label: "Púrpura XKY FLY", hex: "#80268C" },
  { label: "Azul Petrol Marca", hex: "#178FAF" },
  { label: "Esmeralda", hex: "#00988C" },
  { label: "Dorado Marca", hex: "#F2C894" },
];

export default function AdminGatewayManagerPage() {
  const [draft, setDraft] = useState<GatewayCmsConfig>(DEFAULT_GATEWAY_CONFIG);
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");
  const [publishedBanner, setPublishedBanner] = useState<string | null>(null);
  const [events, setEvents] = useState<GatewayAnalyticsRecord[]>([]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(GATEWAY_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as GatewayCmsConfig;
        if (parsed?.ride && parsed?.fly) setDraft(parsed);
      }
    } catch {
      // Ignore
    }
    setEvents(readGatewayEvents());
  }, []);

  const handlePublish = () => {
    const next: GatewayCmsConfig = {
      ...draft,
      status: "published",
      version: draft.version + 1,
    };
    setDraft(next);
    try {
      window.localStorage.setItem(GATEWAY_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
    setPublishedBanner(
      `Versión v${next.version} publicada en el Gateway principal (/).`
    );
  };

  const handleReset = () => {
    setDraft(DEFAULT_GATEWAY_CONFIG);
    try {
      window.localStorage.removeItem(GATEWAY_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setPublishedBanner("Restaurada la configuración oficial por defecto.");
  };

  return (
    <AdminShell
      title="Landing Gateway Manager"
      subtitle="Edición visual sin código de la portada cinematográfica RIDE OR FLY? (/)"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#178FAF]/35 bg-[#0f1b22] p-4 text-xs">
        <div>
          <p className="font-bold text-white">
            Estado CMS: {draft.status === "published" ? "Publicado" : "Borrador"} · v
            {draft.version}
          </p>
          <p className="text-[#BDCCD4]">
            Los cambios se previsualizan abajo y al publicar actualizan la portada `/` al instante.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#BDCCD4]/30 px-4 py-2 font-semibold text-white hover:bg-white/10"
          >
            <Eye className="h-3.5 w-3.5 text-[#60BEDA]" /> Ver `/` en vivo
          </Link>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 font-semibold text-[#BDCCD4] hover:bg-white/10"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Restaurar
          </button>
          <button
            type="button"
            onClick={handlePublish}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F2C894] px-5 py-2 font-bold text-[#0a1116]"
          >
            <Save className="h-3.5 w-3.5" /> Publicar Gateway
          </button>
        </div>
      </div>

      {publishedBanner && (
        <div className="mb-6 flex items-center gap-2 rounded-2xl border border-emerald-400/35 bg-emerald-500/15 p-3.5 text-xs text-emerald-100">
          <CheckCircle2 className="h-4 w-4 text-emerald-300" />
          {publishedBanner}
        </div>
      )}

      {/* CMS Controls */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          {/* Central & Mobile Order */}
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5 text-xs">
            <h2 className="font-display text-base font-bold text-[#F2C894]">
              Composición Central y Traducciones
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[#BDCCD4]">Titular central (ES)</label>
                <input
                  value={draft.centralTitleEs}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, centralTitleEs: e.target.value }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[#BDCCD4]">Titular central (EN)</label>
                <input
                  value={draft.centralTitleEn}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, centralTitleEn: e.target.value }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[#BDCCD4]">Subtítulo (ES)</label>
                <input
                  value={draft.centralSubtitleEs}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, centralSubtitleEs: e.target.value }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[#BDCCD4]">Subtítulo (EN)</label>
                <input
                  value={draft.centralSubtitleEn}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, centralSubtitleEn: e.target.value }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1 block text-[#BDCCD4]">Orden en Mobile</label>
              <select
                value={draft.mobileOrder}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    mobileOrder: e.target.value as GatewayMobileOrder,
                  }))
                }
                className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
              >
                <option value="ride-first">RIDE arriba · FLY abajo</option>
                <option value="fly-first">FLY arriba · RIDE abajo</option>
              </select>
            </div>
          </div>

          {/* RIDE Panel Editor */}
          <div className="rounded-3xl border border-[#C81D56]/35 bg-[#0f1b22] p-5 text-xs">
            <h2 className="font-display text-base font-bold text-[#ff8fb3]">
              Panel Izquierdo — RIDE (Cero a Cien Academy)
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[#BDCCD4]">Titular gigante</label>
                <input
                  value={draft.ride.headline}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      ride: { ...p.ride, headline: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[#BDCCD4]">URL destino</label>
                <input
                  value={draft.ride.targetUrl}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      ride: { ...p.ride, targetUrl: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[#BDCCD4]">Texto ES</label>
                <input
                  value={draft.ride.subtitleEs}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      ride: { ...p.ride, subtitleEs: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[#BDCCD4]">CTA ES</label>
                <input
                  value={draft.ride.ctaEs}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      ride: { ...p.ride, ctaEs: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[#BDCCD4]">Imagen poster URL</label>
                <input
                  value={draft.ride.imageUrl}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      ride: { ...p.ride, imageUrl: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[#BDCCD4]">Video silencioso URL (opcional)</label>
                <input
                  value={draft.ride.videoUrl}
                  placeholder="https://.../ride.mp4"
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      ride: { ...p.ride, videoUrl: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[#BDCCD4]">Color autorizado</label>
                <select
                  value={draft.ride.accentHex}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      ride: { ...p.ride, accentHex: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
                >
                  {AUTHORIZED_ACCENTS.map((c) => (
                    <option key={c.hex} value={c.hex}>
                      {c.label} ({c.hex})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* FLY Panel Editor */}
          <div className="rounded-3xl border border-[#80268C]/45 bg-[#0f1b22] p-5 text-xs">
            <h2 className="font-display text-base font-bold text-[#60BEDA]">
              Panel Derecho — FLY (XKY FLY)
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[#BDCCD4]">Titular gigante</label>
                <input
                  value={draft.fly.headline}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      fly: { ...p.fly, headline: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[#BDCCD4]">URL destino</label>
                <input
                  value={draft.fly.targetUrl}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      fly: { ...p.fly, targetUrl: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[#BDCCD4]">Texto ES</label>
                <input
                  value={draft.fly.subtitleEs}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      fly: { ...p.fly, subtitleEs: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[#BDCCD4]">CTA ES</label>
                <input
                  value={draft.fly.ctaEs}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      fly: { ...p.fly, ctaEs: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[#BDCCD4]">Imagen poster URL</label>
                <input
                  value={draft.fly.imageUrl}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      fly: { ...p.fly, imageUrl: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[#BDCCD4]">Video silencioso URL (opcional)</label>
                <input
                  value={draft.fly.videoUrl}
                  placeholder="https://.../fly.mp4"
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      fly: { ...p.fly, videoUrl: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[#BDCCD4]">Color autorizado</label>
                <select
                  value={draft.fly.accentHex}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      fly: { ...p.fly, accentHex: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
                >
                  {AUTHORIZED_ACCENTS.map((c) => (
                    <option key={c.hex} value={c.hex}>
                      {c.label} ({c.hex})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Live Preview + Analytics Log */}
        <div className="space-y-6 lg:col-span-6">
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5">
            <div className="mb-3 flex items-center justify-between text-xs">
              <span className="font-bold text-white">Previsualización en vivo</span>
              <div className="flex gap-1.5 rounded-full bg-[#0a1116] p-1">
                <button
                  type="button"
                  onClick={() => setPreviewMode("desktop")}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-semibold ${
                    previewMode === "desktop" ? "bg-[#178FAF] text-white" : "text-[#BDCCD4]"
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" /> Desktop
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode("mobile")}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-semibold ${
                    previewMode === "mobile" ? "bg-[#178FAF] text-white" : "text-[#BDCCD4]"
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" /> Mobile
                </button>
              </div>
            </div>

            <div
              className={`mx-auto overflow-hidden rounded-2xl border border-white/20 shadow-2xl ${
                previewMode === "mobile" ? "max-w-[360px]" : "w-full"
              }`}
              style={{ height: previewMode === "mobile" ? 560 : 380 }}
            >
              <div className="h-full w-full origin-top-left overflow-hidden">
                <RideOrFlyGateway
                  previewConfig={draft}
                  forceMobileLayout={previewMode === "mobile"}
                />
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5 text-xs">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-bold text-white">
                <Activity className="h-4 w-4 text-[#F2C894]" /> Eventos recientes del Gateway
              </span>
              <span className="text-[10px] text-[#60BEDA]">
                Cero contactos anónimos falsos en GHL
              </span>
            </div>
            <div className="mt-3 max-h-48 space-y-2 overflow-y-auto">
              {events.length === 0 ? (
                <p className="text-[#BDCCD4]/70">
                  Visita `/` e interactúa para ver los eventos `gateway_viewed`, `ride_selected`, `fly_selected`, `language_changed` y `customer_portal_opened`.
                </p>
              ) : (
                events.slice(0, 8).map((ev) => (
                  <div
                    key={ev.id}
                    className="flex items-center justify-between rounded-xl bg-[#0a1116] px-3 py-2"
                  >
                    <span className="font-mono font-bold text-[#F2C894]">{ev.event}</span>
                    <span className="text-[10px] text-[#BDCCD4]">
                      {ev.lang.toUpperCase()} {ev.utmSource ? `· utm:${ev.utmSource}` : ""}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
