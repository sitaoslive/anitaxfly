"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  Calendar,
  DollarSign,
  MapPin,
  Mountain,
  Plus,
  ShieldCheck,
  Users,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { FEATURE_FLAGS } from "@/lib/flags/feature-flags";

const ATTENTION_ITEMS = [
  {
    level: "Requiere acción inmediata",
    title: "Validar tarifa 2027 para Off Road con Alejo Tobón y Salidas",
    cta: "Ir a Precios",
    href: "/admin/precios",
  },
  {
    level: "Pendiente de aprobación",
    title: "2 colaboradores con documentación en revisión (Demo)",
    cta: "Revisar docs",
    href: "/admin/pilotos",
  },
  {
    level: "Pendiente de información",
    title: "Confirmar nombre XKY FLY vs Xky Fly y modelo de liquidaciones",
    cta: "Ver voladeros",
    href: "/admin/voladeros",
  },
];

export default function AdminDashboardPage() {
  const [brandScope, setBrandScope] = useState<"all" | "cero-a-cien" | "skyfly">("all");

  return (
    <AdminShell
      title="Dashboard Ejecutivo"
      subtitle="Vista consolidada de operaciones, atención prioritaria y feature flags"
    >
      {/* Scope Filter */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2 rounded-full border border-white/10 bg-[#0f1b22] p-1 text-xs">
          {[
            { id: "all", label: "Ecosistema completo" },
            { id: "cero-a-cien", label: "Cero a Cien" },
            { id: "skyfly", label: "Skyfly" },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setBrandScope(b.id as typeof brandScope)}
              className={`rounded-full px-4 py-1.5 font-semibold ${
                brandScope === b.id ? "bg-[#F2C894] text-[#0a1116]" : "text-[#E6EEF2]/75"
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
        <span className="rounded-full border border-[#60BEDA]/30 bg-[#0f1b22] px-3 py-1 text-[11px] text-[#60BEDA]">
          Sin métricas ficticias de ventas reales · Entorno Prototipo
        </span>
      </div>

      {/* KPI Cards (Honest demo zero/scaffold state) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Volumen Bruto Marketplace (Demo)", val: "$0 COP", note: "Se alimenta al activar Wompi" },
          { label: "Experiencias Configuradas", val: "8 borradores", note: "Extraídas 100% del Brief v1.0" },
          { label: "Voladeros Registrados", val: "1 piloto + 4 obj.", note: "San Félix como piloto inicial" },
          { label: "Documentación por revisar", val: "2 perfiles", note: "Bloqueados para asignación hasta aprobar" },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl border border-white/10 bg-[#0f1b22]/65 p-5"
          >
            <p className="text-[11px] text-[#E6EEF2]/65">{kpi.label}</p>
            <p className="mt-2 font-display text-2xl font-bold text-white">{kpi.val}</p>
            <p className="mt-1 text-[11px] text-[#F2C894]">{kpi.note}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions & Attention Center */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/55 p-6 lg:col-span-7">
          <h2 className="font-display text-lg font-bold text-white">
            Centro de Acciones Rápidas
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { label: "Agregar Ciudad", href: "/admin/ciudades", icon: MapPin },
              { label: "Crear Voladero", href: "/admin/voladeros", icon: Mountain },
              { label: "Vincular Piloto", href: "/admin/pilotos", icon: Users },
              { label: "Cambiar Precio", href: "/admin/precios", icon: DollarSign },
              { label: "Consultar Agenda", href: "/admin/calendario", icon: Calendar },
              { label: "Nueva Experiencia", href: "/admin/precios", icon: Plus },
            ].map((act) => {
              const Icon = act.icon;
              return (
                <Link
                  key={act.label}
                  href={act.href}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0a1116] p-3.5 text-xs font-semibold text-[#F7F9FA] transition hover:border-[#F2C894]"
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-[#F2C894]" />
                    {act.label}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#E6EEF2]/50" />
                </Link>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/55 p-6 lg:col-span-5">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-300" />
            <h2 className="font-display text-lg font-bold text-white">
              Centro de Atención
            </h2>
          </div>
          <div className="mt-4 space-y-3">
            {ATTENTION_ITEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#0a1116] p-3.5 text-xs"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                  {item.level}
                </span>
                <p className="mt-1 font-medium text-[#F7F9FA]">{item.title}</p>
                <Link
                  href={item.href}
                  className="mt-2 inline-block text-[11px] font-bold text-[#F2C894] hover:underline"
                >
                  {item.cta} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Feature Flags */}
      <div className="mt-8 rounded-3xl border border-white/10 bg-[#0f1b22]/55 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-[#F2C894]" />
            <h2 className="font-display text-lg font-bold">
              Gobernanza de Módulos (Feature Flags)
            </h2>
          </div>
          <span className="text-[11px] text-[#E6EEF2]/70">
            Separa Fase 1 MVP de Fase 2 Expansión
          </span>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Object.values(FEATURE_FLAGS).map((flag) => (
            <div
              key={flag.key}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0a1116] px-4 py-3 text-xs"
            >
              <div>
                <p className="font-semibold text-white">{flag.label}</p>
                <p className="text-[10px] text-[#E6EEF2]/60">{flag.phase}</p>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                  flag.enabledInDemo
                    ? "bg-[#F2C894]/20 text-[#F2C894]"
                    : "bg-white/10 text-[#E6EEF2]/60"
                }`}
              >
                {flag.enabledInDemo ? "Demo ON" : "Bloqueado"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
