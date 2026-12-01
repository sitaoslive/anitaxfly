"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Globe, ArrowRight, Sparkles, CheckCircle2, Users, Megaphone } from "lucide-react";
import {
  GLOBAL_DESTINATION_HUBS,
  SupportedCurrency,
  formatMultiCurrency,
} from "@/lib/domain/global-growth";

export function GlobalDestinationHubSection() {
  const [currency, setCurrency] = useState<SupportedCurrency>("USD");
  const [cityRequest, setCityRequest] = useState("");
  const [requestedCities, setRequestedCities] = useState<string[]>([]);

  const handleRequestCity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cityRequest.trim()) return;
    setRequestedCities((prev) => [cityRequest.trim(), ...prev]);
    setCityRequest("");
  };

  return (
    <section className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 sm:p-8 space-y-6 text-xs shadow-2xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#60BEDA]/15 border border-[#60BEDA]/35 px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-widest text-[#60BEDA]">
            <Globe className="w-3.5 h-3.5" /> Ride or Fly Global Network · Colombia &amp; Worldwide
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white">
            De Colombia para el Mundo: Destinos, Pilotos &amp; Tours Globales
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Reserva experiencias certificadas en tu moneda local o únete como piloto, instructor, operador de tours o marca en cualquier país con <strong>$0 costo mensual</strong>.
          </p>
        </div>

        {/* Multi-Currency Selector */}
        <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 p-1 self-start md:self-auto">
          {(["COP", "USD", "EUR"] as SupportedCurrency[]).map((cur) => (
            <button
              key={cur}
              type="button"
              onClick={() => setCurrency(cur)}
              className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold transition ${
                currency === cur ? "bg-[#F2C894] text-[#0a1116]" : "text-gray-300 hover:text-white"
              }`}
            >
              {cur}
            </button>
          ))}
        </div>
      </div>

      {/* Worldwide Destination Hubs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {GLOBAL_DESTINATION_HUBS.map((hub) => {
          const priceCopApprox = hub.startingPriceUsd * 4000;
          return (
            <div
              key={hub.id}
              className="rounded-2xl border border-white/10 bg-black/35 p-4 flex flex-col justify-between space-y-3 hover:border-[#F2C894]/40 transition"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-white">
                    {hub.flag} {hub.country}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase ${
                      hub.status === "live"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : hub.status === "launching_soon"
                          ? "bg-[#F2C894]/20 text-[#F2C894]"
                          : "bg-[#60BEDA]/20 text-[#60BEDA]"
                    }`}
                  >
                    {hub.status === "live"
                      ? "LIVE"
                      : hub.status === "launching_soon"
                        ? "PRÓXIMO"
                        : "RECLUTANDO"}
                  </span>
                </div>
                <p className="font-serif font-bold text-sm text-[#F2C894]">{hub.city}</p>
                <p className="text-[11px] text-gray-400 leading-snug">{hub.highlight}</p>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-gray-400">Desde:</span>
                  <strong className="font-mono text-white">{formatMultiCurrency(priceCopApprox, currency)}</strong>
                </div>
                {hub.status === "live" ? (
                  <Link
                    href="/checkout"
                    className="w-full rounded-full bg-emerald-500/20 border border-emerald-500/35 py-1.5 text-center font-bold text-emerald-300 hover:bg-emerald-500 hover:text-[#0a1116] transition block"
                  >
                    Reservar Ahora →
                  </Link>
                ) : (
                  <Link
                    href={`/partners/join?role=pilot&city=${encodeURIComponent(hub.city)}`}
                    className="w-full rounded-full bg-white/5 border border-white/15 py-1.5 text-center font-bold text-[#F2C894] hover:bg-[#F2C894] hover:text-[#0a1116] transition block"
                  >
                    Opera en {hub.country} →
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Growth Strip: Request City + Partner Recruitment + Advertise */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2">
        <form
          onSubmit={handleRequestCity}
          className="lg:col-span-6 rounded-2xl border border-white/10 bg-black/40 p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
        >
          <input
            type="text"
            value={cityRequest}
            onChange={(e) => setCityRequest(e.target.value)}
            placeholder="¿En qué ciudad o país quieres Ride or Fly? (Ej: Bariloche, Bali, Alps...)"
            className="flex-1 rounded-xl bg-black/50 border border-white/15 px-3 py-2 text-white placeholder-gray-500"
          />
          <button
            type="submit"
            className="rounded-full bg-[#60BEDA] px-4 py-2 font-extrabold text-[#0a1116] hover:bg-white transition shrink-0"
          >
            Votar Destino
          </button>
        </form>

        <div className="lg:col-span-6 rounded-2xl border border-[#F2C894]/30 bg-[#172B21] p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-bold text-white flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#F2C894]" /> ¿Eres Piloto, Instructor, Guía o Marca en tu País?
            </p>
            <p className="text-[11px] text-gray-300">Crea tu perfil gratis y recibe reservas internacionales en minutos.</p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/partners/join"
              className="rounded-full bg-[#F2C894] px-4 py-2 font-extrabold text-[#0a1116] hover:bg-white transition inline-flex items-center gap-1"
            >
              Unirme Gratis <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/advertise"
              className="rounded-full border border-white/20 px-3.5 py-2 font-bold text-white hover:bg-white/10 transition inline-flex items-center gap-1"
            >
              <Megaphone className="w-3.5 h-3.5 text-[#F2C894]" /> Anunciar
            </Link>
          </div>
        </div>
      </div>

      {requestedCities.length > 0 && (
        <div className="rounded-xl border border-emerald-500/35 bg-emerald-950/40 px-4 py-2 text-emerald-300 font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>¡Voto registrado en el motor de expansión global! Destinos solicitados: {requestedCities.join(", ")}</span>
        </div>
      )}
    </section>
  );
}
