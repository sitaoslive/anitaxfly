"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Layers,
  ChevronUp,
  ChevronDown,
  ShieldAlert,
  Sparkles,
  Search,
  BookOpen,
  Crown,
  Wind,
  Compass,
} from "lucide-react";

type DemoCategory = "all" | "anita" | "partners" | "client";

interface DemoRouteItem {
  num: string;
  label: string;
  href: string;
  group: string;
  category: Exclude<DemoCategory, "all">;
  featured?: boolean;
}

const DEMO_ROUTES: DemoRouteItem[] = [
  // Featured Demo Start & Admin (Anita)
  { num: "00", label: "Guía & Tutorial Demo (Paso a Paso)", href: "/tutorial", group: "Tutorial", category: "anita", featured: true },
  { num: "01", label: "Super Admin Command Center", href: "/admin/super", group: "Anita HQ", category: "anita", featured: true },
  { num: "02", label: "Business Studio (Tu Negocio)", href: "/admin/studio", group: "Anita HQ", category: "anita", featured: true },
  { num: "03", label: "Founder Launch Studio (6 Pasos)", href: "/onboarding/founder", group: "Onboarding", category: "anita", featured: true },
  { num: "04", label: "Revenue Studio & Alpha Vision OS", href: "/admin/revenue", group: "Finanzas", category: "anita", featured: true },
  { num: "05", label: "Partner Activation Center", href: "/admin/partners", group: "Aliados", category: "anita" },
  { num: "06", label: "Onboarding Template Builder", href: "/admin/onboarding-templates", group: "Aliados", category: "anita" },
  { num: "07", label: "Legal & Safety Center (Waivers)", href: "/admin/legal", group: "Legal", category: "anita" },
  { num: "08", label: "Dynamic Form Builder (No-Code)", href: "/admin/forms", group: "Forms", category: "anita" },
  { num: "09", label: "Client Readiness Dashboard", href: "/admin/readiness", group: "Go-Live", category: "anita" },
  { num: "10", label: "Dashboard Ejecutivo", href: "/admin", group: "Admin", category: "anita" },
  { num: "11", label: "Experiencias & Precios", href: "/admin/precios", group: "Catálogo", category: "anita" },
  { num: "12", label: "Calendario Operativo", href: "/admin/calendario", group: "Operación", category: "anita" },
  { num: "13", label: "Gestor de Voladeros", href: "/admin/voladeros", group: "Operación", category: "anita" },
  { num: "14", label: "Pilotos & Instructores", href: "/admin/pilotos", group: "Equipo", category: "anita" },
  { num: "15", label: "Gestor de Ciudades", href: "/admin/ciudades", group: "Expansión", category: "anita" },
  { num: "16", label: "Marketplace Manager", href: "/admin/marketplace", group: "Comercial", category: "anita" },
  { num: "17", label: "Promociones & Sponsors", href: "/admin/super/promociones", group: "Marketing", category: "anita" },
  { num: "18", label: "Landing Gateway (CMS)", href: "/admin/gateway", group: "CMS", category: "anita" },
  { num: "19", label: "Business Simulator (2.0)", href: "/admin/simulador", group: "Finanzas", category: "anita" },
  { num: "20", label: "Weather & Seat Rescue", href: "/admin/rescates", group: "Operación", category: "anita" },
  { num: "21", label: "Automation Center (WF-100)", href: "/admin/automatizaciones", group: "IA / Auto", category: "anita" },
  { num: "22", label: "AI CEO & Expansion", href: "/admin/inteligencia", group: "IA / Auto", category: "anita" },
  { num: "23", label: "Adventure DNA Manager", href: "/admin/dna", group: "IA / Auto", category: "anita" },
  { num: "24", label: "Mobile Admin View", href: "/admin/mobile", group: "Mobile", category: "anita" },
  { num: "25", label: "Admin Role Login", href: "/admin/login", group: "Acceso", category: "anita" },

  // Partners, Pilots, Instructors, Brands & Sponsors
  { num: "26", label: "Pilot Cockpit (Skyfly)", href: "/pilot", group: "Piloto", category: "partners", featured: true },
  { num: "27", label: "Instructor OS (Cero a Cien)", href: "/instructor", group: "Instructor", category: "partners", featured: true },
  { num: "28", label: "Brand OS (Marcas & Tiendas)", href: "/brand/dashboard", group: "Marca", category: "partners", featured: true },
  { num: "28B", label: "Sponsor OS (Patrocinadores & Ads)", href: "/sponsor/dashboard", group: "Sponsor", category: "partners", featured: true },
  { num: "29", label: "Tour Guide / Provider OS", href: "/provider/dashboard", group: "Tours", category: "partners", featured: true },
  { num: "30", label: "Universal Partner Join (Onboarding)", href: "/partners/join", group: "Onboarding", category: "partners", featured: true },
  { num: "31", label: "Become a Provider", href: "/become-a-provider", group: "Onboarding", category: "partners" },
  { num: "32", label: "Directorio de Marcas", href: "/brands", group: "Marca", category: "partners" },
  { num: "33", label: "Sponsorships & Patrocinios", href: "/sponsorships", group: "Sponsor", category: "partners", featured: true },
  { num: "33B", label: "Anunciar & Media Kit Global", href: "/advertise", group: "Ads", category: "partners", featured: true },
  { num: "34", label: "Test Rides (Concesionarios)", href: "/test-rides", group: "Marca", category: "partners" },
  { num: "35", label: "Partner & Hotel Kiosk", href: "/aliados", group: "Aliado", category: "partners" },
  { num: "36", label: "Corporate Hub (B2B)", href: "/corporativo", group: "B2B", category: "partners" },

  // Public & Customer Experience
  { num: "37", label: "Gateway RIDE OR FLY?", href: "/", group: "Entrada", category: "client", featured: true },
  { num: "38", label: "Home Ecosistema 2.0", href: "/ecosistema", group: "Público", category: "client" },
  { num: "39", label: "Cero a Cien Academy (RIDE)", href: "/cero-a-cien", group: "RIDE", category: "client", featured: true },
  { num: "40", label: "XKY FLY Marketplace (FLY)", href: "/skyfly", group: "FLY", category: "client", featured: true },
  { num: "41", label: "Explorar Marketplace Unificado", href: "/explore", group: "Catálogo", category: "client" },
  { num: "42", label: "Adventure Passport (App Cliente)", href: "/passport", group: "Cliente", category: "client", featured: true },
  { num: "43", label: "Ride or Fly Club (Membresías)", href: "/club", group: "Club", category: "client", featured: true },
  { num: "44", label: "Tours & Expediciones Multi-Día", href: "/tours", group: "Tours", category: "client" },
  { num: "45", label: "Tienda Oficial & Merch", href: "/shop", group: "Tienda", category: "client" },
  { num: "46", label: "Checkout Unificado", href: "/checkout", group: "Pago", category: "client" },
  { num: "47", label: "Client Desktop & Mobile Web App", href: "/app", group: "Web App", category: "client", featured: true },
  { num: "47B", label: "Escáner QR Check-In (/checkin)", href: "/checkin", group: "QR", category: "partners", featured: true },
  { num: "48", label: "Ficha Experiencia (Moto)", href: "/experiencias/experiencia-cero-a-cien", group: "Detalle", category: "client" },
  { num: "49", label: "Ficha Voladero (San Félix)", href: "/skyfly/voladeros/san-felix", group: "Detalle", category: "client" },
  { num: "50", label: "Health & Safety Pass", href: "/health-pass", group: "Seguridad", category: "client" },
  { num: "51", label: "Centro Legal Público", href: "/legal", group: "Legal", category: "client" },
  { num: "52", label: "Adventure DNA Quiz", href: "/adventure-dna", group: "IA", category: "client" },
  { num: "53", label: "Adventure Together (Grupos)", href: "/together", group: "Social", category: "client" },
  { num: "54", label: "Last-Minute Drops", href: "/last-minute", group: "Ofertas", category: "client" },
  { num: "55", label: "Deals & Promos", href: "/deals", group: "Ofertas", category: "client" },
  { num: "56", label: "Alertas de Clima & Cupos", href: "/alerts", group: "Alertas", category: "client" },
  { num: "57", label: "Trust & Primera Vez", href: "/confianza", group: "Confianza", category: "client" },
  { num: "58", label: "Design System Showcase", href: "/design-system", group: "Diseño", category: "client" },
];

export function PrototypeToolbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeCat, setActiveCat] = useState<DemoCategory>("all");
  const [query, setQuery] = useState("");
  const [reducedMotion, setReducedMotion] = useState(false);

  const toggleReducedMotion = () => {
    const next = !reducedMotion;
    setReducedMotion(next);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("reduce-motion", next);
    }
  };

  const filteredRoutes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEMO_ROUTES.filter((item) => {
      if (activeCat !== "all" && item.category !== activeCat) return false;
      if (!q) return true;
      return (
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.href.toLowerCase().includes(q)
      );
    });
  }, [activeCat, query]);

  const isPassport = pathname === "/passport";
  const isHome = pathname === "/";

  return (
    <div
      className={`fixed right-4 z-50 flex flex-col items-end gap-2 ${
        isPassport ? "bottom-20" : "bottom-4"
      }`}
    >
      {open && (
        <div className="max-h-[80vh] w-[340px] flex flex-col rounded-2xl border border-[#F2C894]/40 bg-[#0a1116]/98 p-4 text-[#F7F9FA] shadow-2xl backdrop-blur-xl sm:w-[440px]">
          <div className="mb-3 flex items-center justify-between border-b border-[#BDCCD4]/15 pb-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F2C894]">
                Ride or Fly · Demo Hub Completo
              </p>
              <h3 className="text-sm font-bold text-[#F7F9FA]">
                Selector de Roles & Pantallas ({DEMO_ROUTES.length})
              </h3>
            </div>
            <button
              type="button"
              onClick={toggleReducedMotion}
              className="rounded-lg border border-[#BDCCD4]/20 px-2.5 py-1 text-[10px] font-medium text-[#BDCCD4] hover:bg-white/10"
            >
              {reducedMotion ? "Motion: Off" : "Motion: On"}
            </button>
          </div>

          {/* 1-Click Highlight Bar for Anita Demo */}
          <div className="mb-3 grid grid-cols-2 gap-1.5">
            <Link
              href="/tutorial"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-[#F2C894] px-2.5 py-2 text-[11px] font-extrabold text-[#0a1116] hover:bg-white transition"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Guía Demo (/tutorial)
            </Link>
            <Link
              href="/admin/super"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-[#178FAF] px-2.5 py-2 text-[11px] font-extrabold text-white hover:bg-[#1ca2c6] transition"
            >
              <Crown className="h-3.5 w-3.5" />
              Super Admin HQ
            </Link>
          </div>

          {/* Quick Role Filter Tabs */}
          <div className="mb-2.5 grid grid-cols-4 gap-1 text-[10px] font-bold">
            {[
              { id: "all", label: "Todos" },
              { id: "anita", label: "Anita Admin" },
              { id: "partners", label: "Piloto/Marca" },
              { id: "client", label: "Cliente" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCat(tab.id as DemoCategory)}
                className={`rounded-lg py-1.5 transition ${
                  activeCat === tab.id
                    ? "bg-[#F2C894]/25 text-[#F2C894] border border-[#F2C894]/40"
                    : "bg-white/5 text-[#BDCCD4] hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Instant Search */}
          <div className="relative mb-2.5">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#BDCCD4]/70" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filtrar: piloto, brand, studio, club, revenue..."
              className="w-full rounded-xl border border-white/15 bg-black/50 pl-8 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:border-[#F2C894] focus:outline-none"
            />
          </div>

          {/* Scrollable Route List */}
          <div className="flex-1 overflow-y-auto pr-1 space-y-1 max-h-[42vh]">
            {filteredRoutes.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs transition ${
                    active
                      ? "bg-[#F2C894] font-semibold text-[#0a1116]"
                      : item.featured
                        ? "bg-white/10 text-[#F7F9FA] hover:bg-[#178FAF]/30 border border-white/10"
                        : "bg-white/5 text-[#F7F9FA] hover:bg-[#178FAF]/20"
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span
                      className={`font-mono text-[10px] shrink-0 ${
                        active ? "text-[#0a1116]/75" : "text-[#60BEDA]"
                      }`}
                    >
                      {item.num}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span
                    className={`ml-2 shrink-0 rounded-full px-2 py-0.5 text-[10px] ${
                      active ? "bg-[#0a1116]/15 text-[#0a1116]" : "bg-white/5 text-[#BDCCD4]"
                    }`}
                  >
                    {item.group}
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-[#178FAF]/30 bg-[#0f1b22] px-2.5 py-2 text-[10px] text-[#BDCCD4]">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[#60BEDA]" />
            <span>
              Entorno Demo interactivo. Cambia de rol en 1 clic sin perder sesión.
            </span>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={`flex items-center gap-2 rounded-full border border-[#F2C894]/50 bg-[#0a1116]/90 px-3.5 py-2 text-xs font-semibold text-[#F7F9FA] shadow-2xl backdrop-blur-lg transition hover:border-[#F2C894] hover:bg-[#0f1b22] ${
          isHome ? "opacity-90 hover:opacity-100" : ""
        }`}
      >
        <Layers className="h-4 w-4 text-[#F2C894]" />
        <span className="hidden sm:inline">Demo Hub · Todos los Roles</span>
        <span className="inline sm:hidden">Demo Hub</span>
        <span className="rounded-full bg-[#178FAF]/25 px-2 py-0.5 text-[10px] font-bold text-[#60BEDA]">
          {DEMO_ROUTES.length}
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
        <strong className="text-[#F2C894]">DEMO INTERACTIVO:</strong>{" "}
        {context ??
          "Tarifas preliminares del brief 2027 y disponibilidad simulada pendientes de aprobación comercial."}
      </span>
    </div>
  );
}
