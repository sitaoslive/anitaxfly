"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Building, Globe, QrCode, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/design-system/Navbar";
import { Footer } from "@/components/design-system/Footer";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { EXPERIENCES_CATALOG } from "@/lib/data/demo-catalog";
import { formatCop } from "@/lib/domain/types";

export default function PartnerKioskPage() {
  const [kioskLang, setKioskLang] = useState<"es" | "en">("es");

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA]">
      <DemoDisclaimerStrip context="Partner Network & Hotel Booking Kiosk (Wave 04) · Comisiones provisionales sujetas a contrato y conciliación." />
      <Navbar variant="ecosystem" />

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#60BEDA]">
              <Building className="h-4 w-4" /> Partner & Hotel Kiosk
            </span>
            <h1 className="font-display text-3xl font-extrabold">
              Red de Aliados y Kiosko QR para Hoteles
            </h1>
            <p className="text-xs leading-relaxed text-[#BDCCD4]">
              Hoteles, hostales, talleres y agencias exhiben un QR de recepción bilingüe. El aliado recibe atribución trazable (provisional hasta pago conciliado) y <strong>nunca</strong> ve datos personales de huéspedes o clientes.
            </p>

            <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-5 text-xs">
              <div className="flex items-center gap-3">
                <QrCode className="h-10 w-10 text-[#F2C894]" />
                <div>
                  <p className="font-bold text-white">QR Kiosko · Aliado Hotel Demo</p>
                  <p className="font-mono text-[10px] text-[#60BEDA]">
                    ?utm_source=hotel_demo&amp;partner=PART-01
                  </p>
                </div>
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[#BDCCD4]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#F2C894]" />
                Comisión revertida automáticamente ante reembolso o cancelación.
              </p>
            </div>
          </div>

          {/* Kiosk Preview */}
          <div className="rounded-3xl border border-[#178FAF]/40 bg-[#F7F9FA] p-6 text-[#0a1116] lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[#178FAF]/20 pb-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#178FAF]">
                  Hotel Kiosk Preview
                </p>
                <h2 className="font-display text-xl font-extrabold">
                  {kioskLang === "es"
                    ? "Experiencias recomendadas cerca de ti"
                    : "Recommended adventures nearby"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setKioskLang((l) => (l === "es" ? "en" : "es"))}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0a1116] px-3.5 py-1.5 text-xs font-bold text-[#F2C894]"
              >
                <Globe className="h-3.5 w-3.5" /> {kioskLang.toUpperCase()}
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {EXPERIENCES_CATALOG.slice(0, 4).map((exp) => (
                <div
                  key={exp.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#178FAF]/20 bg-white p-4 text-xs"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase text-[#178FAF]">
                      {exp.durationSummary}
                    </span>
                    <h3 className="mt-1 font-display text-base font-bold">{exp.title}</h3>
                  </div>
                  <div className="mt-3 flex items-center justify-between pt-2">
                    <span className="font-bold tabular-nums">{formatCop(exp.basePriceCop)}</span>
                    <Link
                      href={`/checkout?item=${exp.slug}&utm_source=hotel_kiosk`}
                      className="rounded-full bg-[#0a1116] px-3 py-1.5 text-[11px] font-bold text-white"
                    >
                      {kioskLang === "es" ? "Reservar" : "Book"}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
