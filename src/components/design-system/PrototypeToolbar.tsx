"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Layers,
  ChevronUp,
  ChevronDown,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

const PROTOTYPE_ROUTES = [
  { num: "00", label: "Gateway RIDE OR FLY?", href: "/", group: "Entrada" },
  { num: "01", label: "Home Ecosistema 2.0", href: "/ecosistema", group: "Público" },
  { num: "02", label: "Cero a Cien Academy", href: "/cero-a-cien", group: "Público" },
  { num: "03", label: "XKY FLY Marketplace", href: "/skyfly", group: "Público" },
  { num: "04", label: "Ficha Experiencia", href: "/experiencias/experiencia-cero-a-cien", group: "Público" },
  { num: "05", label: "Ficha Voladero", href: "/skyfly/voladeros/san-felix", group: "Público" },
  { num: "06", label: "Checkout Unificado", href: "/checkout", group: "Público" },
  { num: "07", label: "Adventure Passport 2.0", href: "/passport", group: "Apps" },
  { num: "08", label: "Admin Dashboard", href: "/admin", group: "Admin" },
  { num: "09", label: "Gestor Ciudades", href: "/admin/ciudades", group: "Admin" },
  { num: "10", label: "Gestor Voladeros", href: "/admin/voladeros", group: "Admin" },
  { num: "11", label: "Gestor Pilotos", href: "/admin/pilotos", group: "Admin" },
  { num: "12", label: "Gestor Precios", href: "/admin/precios", group: "Admin" },
  { num: "13", label: "Calendario Operativo", href: "/admin/calendario", group: "Admin" },
  { num: "14", label: "Portal Instructor", href: "/instructor", group: "Operación" },
  { num: "15", label: "Portal Piloto (XKY FLY)", href: "/pilot", group: "Operación" },
  { num: "16", label: "Adventure DNA (2.0)", href: "/adventure-dna", group: "2.0" },
  { num: "17", label: "Adventure Together (2.0)", href: "/together", group: "2.0" },
  { num: "18", label: "Trust & Primera Vez (2.0)", href: "/confianza", group: "2.0" },
  { num: "19", label: "Business Simulator (2.0)", href: "/admin/simulador", group: "Admin 2.0" },
  { num: "20", label: "Weather & Seat Rescue (2.0)", href: "/admin/rescates", group: "Admin 2.0" },
  { num: "21", label: "Gateway Manager (CMS)", href: "/admin/gateway", group: "Admin 2.0" },
  { num: "22", label: "Explore Colombia & On Demand", href: "/explore", group: "2.0" },
  { num: "23", label: "Corporate Hub (B2B)", href: "/corporativo", group: "2.0" },
  { num: "24", label: "Partner & Hotel Kiosk", href: "/aliados", group: "2.0" },
  { num: "25", label: "Automation Center (WF-100)", href: "/admin/automatizaciones", group: "Admin 2.0" },
  { num: "26", label: "AI CEO & Expansion", href: "/admin/inteligencia", group: "Admin 2.0" },
  { num: "27", label: "Adventure DNA Manager", href: "/admin/dna", group: "Admin 2.0" },
];

export function PrototypeToolbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const toggleReducedMotion = () => {
    const next = !reducedMotion;
    setReducedMotion(next);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("reduce-motion", next);
    }
  };

  const isPassport = pathname === "/passport";
  if (pathname === "/") return null;

  return (
    <div
      className={`fixed right-4 z-50 flex flex-col items-end gap-2 ${
        isPassport ? "bottom-20" : "bottom-4"
      }`}
    >
      {open && (
        <div className="max-h-[75vh] w-[330px] overflow-y-auto rounded-2xl border border-[#178FAF]/40 bg-[#0a1116]/95 p-4 text-[#F7F9FA] shadow-2xl backdrop-blur-xl sm:w-[400px]">
          <div className="mb-3 flex items-center justify-between border-b border-[#BDCCD4]/15 pb-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F2C894]">
                Adventure OS 2027 · Identidad Oficial
              </p>
              <h3 className="text-sm font-bold text-[#F7F9FA]">
                Mapa de 20 Prototipos Navegables
              </h3>
            </div>
            <button
              type="button"
              onClick={toggleReducedMotion}
              className="rounded-lg border border-[#BDCCD4]/20 px-2.5 py-1 text-[11px] font-medium text-[#BDCCD4] hover:bg-white/10"
            >
              {reducedMotion ? "Movimiento: Reducido" : "Movimiento: Normal"}
            </button>
          </div>

          <div className="mb-3 flex items-start gap-2 rounded-xl border border-[#178FAF]/35 bg-[#0f1b22] p-2.5 text-[11px] leading-relaxed text-[#BDCCD4]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#60BEDA]" />
            <span>
              Modo demostración sin backend productivo. Tarifas 2027 del brief son preliminares y pendientes de validación.
            </span>
          </div>

          <div className="grid grid-cols-1 gap-1.5">
            {PROTOTYPE_ROUTES.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs transition ${
                    active
                      ? "bg-[#F2C894] font-semibold text-[#0a1116]"
                      : "bg-white/5 text-[#F7F9FA] hover:bg-[#178FAF]/20"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`font-mono text-[10px] ${
                        active ? "text-[#0a1116]/75" : "text-[#60BEDA]"
                      }`}
                    >
                      {item.num}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] ${
                      active ? "bg-[#0a1116]/15 text-[#0a1116]" : "bg-white/5 text-[#BDCCD4]"
                    }`}
                  >
                    {item.group}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex items-center gap-2.5 rounded-full border border-[#178FAF]/60 bg-[#0a1116]/90 px-4 py-2.5 text-xs font-semibold text-[#F7F9FA] shadow-xl backdrop-blur-lg transition hover:border-[#F2C894] hover:bg-[#0f1b22]"
      >
        <Layers className="h-4 w-4 text-[#F2C894]" />
        <span className="hidden sm:inline">Prototipos (27)</span>
        <span className="inline sm:hidden">Menú Demo</span>
        <span className="rounded-full bg-[#178FAF]/25 px-2 py-0.5 text-[10px] text-[#60BEDA]">
          DEMO
        </span>
        {open ? (
          <ChevronDown className="h-3.5 w-3.5 text-[#BDCCD4]" />
        ) : (
          <ChevronUp className="h-3.5 w-3.5 text-[#BDCCD4]" />
        )}
      </button>
    </div>
  );
}

export function DemoDisclaimerStrip({ context }: { context?: string }) {
  return (
    <div className="border-b border-[#BDCCD4]/15 bg-[#0f1b22] px-4 py-2 text-center text-[11px] text-[#BDCCD4]">
      <span className="inline-flex items-center gap-1.5 font-medium">
        <Sparkles className="h-3.5 w-3.5 text-[#F2C894]" />
        <strong className="text-[#F2C894]">PROTOTIPO DEMO:</strong>{" "}
        {context ??
          "Tarifas preliminares del brief 2027 y disponibilidad simulada pendientes de aprobación comercial."}
      </span>
    </div>
  );
}
