"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Calendar,
  CloudLightning,
  DollarSign,
  LayoutDashboard,
  LineChart,
  MapPin,
  Menu,
  Mountain,
  Users,
  X,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";

const ADMIN_NAV = [
  { label: "Dashboard Ejecutivo", href: "/admin", icon: LayoutDashboard },
  { label: "Landing Gateway (CMS)", href: "/admin/gateway", icon: Mountain },
  { label: "Ciudades & Expansión", href: "/admin/ciudades", icon: MapPin },
  { label: "Gestor de Voladeros", href: "/admin/voladeros", icon: Mountain },
  { label: "Pilotos & Instructores", href: "/admin/pilotos", icon: Users },
  { label: "Experiencias & Precios", href: "/admin/precios", icon: DollarSign },
  { label: "Calendario Operativo", href: "/admin/calendario", icon: Calendar },
  { label: "Business Simulator (2.0)", href: "/admin/simulador", icon: LineChart },
  { label: "Weather & Seat Rescue", href: "/admin/rescates", icon: CloudLightning },
  { label: "Automation Center", href: "/admin/automatizaciones", icon: Calendar },
  { label: "AI CEO & Expansion", href: "/admin/inteligencia", icon: LayoutDashboard },
  { label: "Adventure DNA Manager", href: "/admin/dna", icon: Users },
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
      <DemoDisclaimerStrip context="Adventure Command Center (Admin) · Identidad Cero a Cien × XKY FLY por Dra. Anita Ruiz O." />

      <div className="flex min-h-[calc(100vh-34px)]">
        {/* Sidebar Desktop */}
        <aside className="hidden w-64 shrink-0 border-r border-[#BDCCD4]/15 bg-[#0f1b22] p-5 lg:flex lg:flex-col lg:justify-between">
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
                COMMAND CENTER
              </p>
            </Link>

            <nav className="mt-7 space-y-1.5">
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-medium transition ${
                      active
                        ? "bg-[#178FAF] font-bold text-white shadow-sm"
                        : "text-[#BDCCD4] hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="space-y-2 border-t border-[#BDCCD4]/15 pt-4 text-[11px] text-[#BDCCD4]">
            <p className="font-semibold text-[#F2C894]">Portales Operativos</p>
            <Link href="/instructor" className="block rounded-lg px-2 py-1.5 hover:bg-white/5">
              → Instructor OS (Cero a Cien)
            </Link>
            <Link href="/pilot" className="block rounded-lg px-2 py-1.5 hover:bg-white/5">
              → XKY FLY Pilot OS
            </Link>
            <Link href="/passport" className="block rounded-lg px-2 py-1.5 hover:bg-white/5">
              → Adventure Passport 2.0
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          <header className="flex items-center justify-between border-b border-[#BDCCD4]/15 bg-[#0a1116]/90 px-4 py-4 sm:px-8">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#60BEDA]">
                Adventure Command Center · Sin código
              </p>
              <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
                {title}
              </h1>
              <p className="text-xs text-[#BDCCD4]">{subtitle}</p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="hidden rounded-full border border-[#BDCCD4]/25 px-4 py-2 text-xs font-semibold text-[#F7F9FA] hover:border-[#178FAF] hover:bg-[#178FAF]/15 sm:inline-flex"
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
            <nav className="border-b border-[#BDCCD4]/15 bg-[#0f1b22] p-4 lg:hidden">
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {ADMIN_NAV.map((item) => (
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
            </nav>
          )}

          <main className="mx-auto max-w-7xl p-4 sm:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
