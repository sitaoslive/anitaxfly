"use client";

import React, { useState } from "react";
import { Sparkles } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { ADVENTURE_PROFILES } from "@/lib/domain/adventure-2-0";

export default function AdminAdventureDnaManagerPage() {
  const [profiles, setProfiles] = useState(ADVENTURE_PROFILES);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  const updateTagline = (slug: string, tagline: string) => {
    setProfiles((prev) =>
      prev.map((p) => (p.slug === slug ? { ...p, tagline } : p))
    );
  };

  return (
    <AdminShell
      title="Adventure DNA Manager"
      subtitle="Configuración sin código de los 10 perfiles, preguntas y reglas no diagnósticas"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#178FAF]/35 bg-[#0f1b22] p-4 text-xs">
        <div>
          <p className="font-bold text-white">
            10 Perfiles Configurables · Reglas determinísticas activas
          </p>
          <p className="text-[#BDCCD4]">
            Los perfiles nunca reemplazan requisitos técnicos o de seguridad, y las respuestas privadas no se exponen en tarjetas compartibles.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSavedMsg("Borrador de perfiles Adventure DNA guardado en sesión demo.")}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#F2C894] px-5 py-2 font-bold text-[#0a1116]"
        >
          <Sparkles className="h-3.5 w-3.5" /> Guardar cambios
        </button>
      </div>

      {savedMsg && (
        <p className="mb-6 rounded-2xl border border-emerald-400/35 bg-emerald-500/15 p-3.5 text-xs text-emerald-100">
          {savedMsg}
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {profiles.map((p) => (
          <div
            key={p.slug}
            className="rounded-2xl border border-white/10 bg-[#0f1b22] p-5 text-xs"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-white">{p.name}</h2>
              <span className="font-mono text-[10px] text-[#60BEDA]">{p.slug}</span>
            </div>
            <label className="mt-3 block text-[#BDCCD4]">Tagline editable</label>
            <input
              value={p.tagline}
              onChange={(e) => updateTagline(p.slug, e.target.value)}
              className="mt-1 w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2 text-white"
            />
            <p className="mt-2 text-[#BDCCD4]">
              <strong>Ruta sugerida:</strong> {p.recommendedPath}
            </p>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
