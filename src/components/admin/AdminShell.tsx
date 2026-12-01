"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CloudLightning,
  Compass,
  Crown,
  DollarSign,
  FileText,
  Handshake,
  LayoutDashboard,
  LineChart,
  MapPin,
  Menu,
  Mountain,
  Percent,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Tag,
  Users,
  Wind,
  X,
  Zap,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";

const ADMIN_NAV_GROUPS = [
  {
    group: "Control Maestro",
    items: [
      { label: "Super Admin HQ", href: "/admin/super", icon: Crown },
      { label: "Business Studio", href: "/admin/studio", icon: Briefcase },
      { label: "Dashboard Ejecutivo", href: "/admin", icon: LayoutDashboard },
      { label: "Founder Launch Studio", href: "/onboarding/founder", icon: Rocket },
      { label: "Client Readiness", href: "/admin/readiness", icon: Activity },
    ],
  },
  {
    group: "Finanzas & Comercial",
    items: [
      { label: "Revenue Studio & AV OS", href: "/admin/revenue", icon: Percent },
      { label: "Experiencias & Precios", href: "/admin/precios", icon: DollarSign },
      { label: "Marketplace Manager", href: "/admin/marketplace", icon: Store },
      { label: "Promociones & Sponsors", href: "/admin/super/promociones", icon: Tag },
      { label: "Business Simulator", href: "/admin/simulador", icon: LineChart },
    ],
  },
  {
    group: "Aliados & Equipo",
    items: [
      { label: "Partner Activation", href: "/admin/partners", icon: Handshake },
      { label: "Onboarding Templates", href: "/admin/onboarding-templates", icon: FileText },
      { label: "Pilotos & Instructores", href: "/admin/pilotos", icon: Users },
    ],
  },
  {
    group: "Operaciones & Legal",
    items: [
      { label: "Calendario Operativo", href: "/admin/calendario", icon: Calendar },
      { label: "Gestor de Voladeros", href: "/admin/voladeros", icon: Wind },
      { label: "Ciudades & Expansión", href: "/admin/ciudades", icon: MapPin },
      { label: "Weather & Seat Rescue", href: "/admin/rescates", icon: CloudLightning },
      { label: "Legal & Safety Center", href: "/admin/legal", icon: ShieldCheck },
      { label: "Dynamic Form Builder", href: "/admin/forms", icon: FileText },
    ],
  },
  {
    group: "CMS, IA & Automatización",
    items: [
      { label: "Landing Gateway (CMS)", href: "/admin/gateway", icon: Mountain },
      { label: "Automation Center", href: "/admin/automatizaciones", icon: Zap },
      { label: "AI CEO & Expansion", href: "/admin/inteligencia", icon: Sparkles },
      { label: "Adventure DNA Manager", href: "/admin/dna", icon: Compass },
      { label: "Mobile Admin View", href: "/admin/mobile", icon: Smartphone },
    ],
  },
];

const DEMO_PORTALS = [
  { label: "Pilot Cockpit (Skyfly)", href: "/pilot", badge: "Piloto" },
  { label: "Instructor OS (Cero a Cien)", href: "/instructor", badge: "Moto" },
  { label: "Brand OS (Marcas & Sponsors)", href: "/brand/dashboard", badge: "Marca" },
  { label: "Provider OS (Aliados)", href: "/provider/dashboard", badge: "Aliado" },
  { label: "Partner Onboarding (Join)", href: "/partners/join", badge: "Registro" },
  { label: "Adventure Passport (Cliente)", href: "/passport", badge: "Cliente" },
  { label: "Guía & Tutorial Demo", href: "/tutorial", badge: "Guía" },
];

export function AdminShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA]">
      <DemoDisclaimerStrip context="Adventure Command Center (Admin) · Gestión Integral Ride or Fly (Cero a Cien × Skyfly)" />

      <div className="flex min-h-[calc(100vh-34px)]">
        {/* Sidebar Desktop */}
        <aside className="hidden w-72 shrink-0 border-r border-[#BDCCD4]/15 bg-[#0f1b22] p-5 lg:flex lg:flex-col lg:justify-between overflow-y-auto max-h-[calc(100vh-34px)] sticky top-0">
          <div>
            <Link href="/" className="block space-y-2 px-1">
              <div className="flex items-center gap-2">
                <div className="rounded bg-[#F7F7F7] px-1.5 py-0.5">
                  <img
                    src="/images/brands/cero-a-cien-logo.jpg"
                    alt="Cero a Cien"
                    className="h-4 w-auto object-contain"
                  />
                </div>
                <div className="rounded bg-[#06070A] px-1.5 py-0.5">
                  <img
                    src="/images/brands/xky-fly-logo.jpg"
                    alt="XKY FLY"
                    className="h-4 w-auto object-contain"
                  />
                </div>
              </div>
              <p className="font-display text-xs font-extrabold tracking-widest text-[#F2C894]">
                RIDE OR FLY · COMMAND CENTER
              </p>
            </Link>

            <nav className="mt-6 space-y-5">
              {ADMIN_NAV_GROUPS.map((section) => (
                <div key={section.group}>
                  <p className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#60BEDA]/80">
                    {section.group}
                  </p>
                  <div className="space-y-1">
                    {section.items.map((item) => {
                      const Icon = item.icon;
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium transition ${
                            active
                              ? "bg-[#178FAF] font-bold text-white shadow-sm"
                              : "text-[#BDCCD4] hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{item.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>
          </div>

          <div className="mt-6 space-y-1.5 border-t border-[#BDCCD4]/15 pt-4 text-[11px] text-[#BDCCD4]">
            <p className="px-2 font-bold uppercase tracking-wider text-[10px] text-[#F2C894]">
              Cambiar a Portales (Demo)
            </p>
            {DEMO_PORTALS.map((portal) => (
              <Link
                key={portal.href}
                href={portal.href}
                className="flex items-center justify-between rounded-lg px-2 py-1.5 hover:bg-white/10 hover:text-white transition"
              >
                <span className="truncate">→ {portal.label}</span>
                <span className="rounded bg-white/10 px-1.5 py-0.5 text-[9px] font-bold text-[#F2C894]">
                  {portal.badge}
                </span>
              </Link>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <header className="flex items-center justify-between gap-3 border-b border-[#BDCCD4]/15 bg-[#0a1116]/90 px-4 py-4 sm:px-8">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#60BEDA]">
                Adventure Command Center · Gestión Sin Código
              </p>
              <h1 className="font-display text-2xl font-bold text-white sm:text-3xl truncate">
                {title}
              </h1>
              <p className="text-xs text-[#BDCCD4]">{subtitle}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/tutorial"
                className="hidden items-center gap-1.5 rounded-full border border-[#F2C894]/40 bg-[#F2C894]/10 px-3.5 py-2 text-xs font-bold text-[#F2C894] hover:bg-[#F2C894] hover:text-[#0a1116] transition md:inline-flex"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Guía Demo
              </Link>
              <Link
                href="/admin/super"
                className="hidden items-center gap-1.5 rounded-full border border-[#60BEDA]/35 bg-[#0f1b22] px-3.5 py-2 text-xs font-bold text-white hover:border-[#60BEDA] transition sm:inline-flex"
              >
                <Building2 className="h-3.5 w-3.5 text-[#60BEDA]" />
                Super Admin
              </Link>
              <Link
                href="/"
                className="hidden rounded-full border border-[#BDCCD4]/25 px-3.5 py-2 text-xs font-semibold text-[#F7F9FA] hover:border-[#178FAF] hover:bg-[#178FAF]/15 xl:inline-flex"
              >
                Ver web pública
              </Link>
              <button
                type="button"
                onClick={() => setSidebarOpen((v) => !v)}
                className="rounded-xl border border-[#BDCCD4]/25 p-2 lg:hidden"
                aria-label="Menú administrador"
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </header>

          {sidebarOpen && (
            <nav className="border-b border-[#BDCCD4]/15 bg-[#0f1b22] p-4 lg:hidden space-y-4">
              {ADMIN_NAV_GROUPS.map((section) => (
                <div key={section.group}>
                  <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#60BEDA]">
                    {section.group}
                  </p>
                  <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {section.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setSidebarOpen(false)}
                        className={`rounded-xl px-3 py-2 text-xs font-medium ${
                          pathname === item.href
                            ? "bg-[#178FAF] font-bold text-white"
                            : "bg-white/5 text-[#BDCCD4]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <div className="border-t border-white/10 pt-3">
                <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#F2C894]">
                  Portales Demo
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {DEMO_PORTALS.map((portal) => (
                    <Link
                      key={portal.href}
                      href={portal.href}
                      onClick={() => setSidebarOpen(false)}
                      className="rounded-xl bg-white/5 px-3 py-2 text-xs font-medium text-[#F2C894]"
                    >
                      {portal.label}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>
          )}

          <main className="mx-auto max-w-7xl p-4 sm:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
