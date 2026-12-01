"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, KeyRound, Lock, ShieldCheck } from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";

const ROLE_OPTIONS = [
  { href: "/admin/super", role: "founder", label: "Anita (Fundadora) → Super Admin & Business Studio" },
  { href: "/admin/studio", role: "founder", label: "Anita (Fundadora) → Business Studio (Tu Negocio)" },
  { href: "/admin/revenue", role: "super_admin", label: "Alpha Vision / Finanzas → Revenue OS & Ledger" },
  { href: "/pilot", role: "pilot", label: "Piloto Tándem → Skyfly Pilot Cockpit" },
  { href: "/instructor", role: "instructor", label: "Instructor Moto → Cero a Cien Instructor OS" },
  { href: "/brand/dashboard", role: "brand_admin", label: "Marca / Tienda → Brand OS & Patrocinios" },
  { href: "/provider/dashboard", role: "tour_operator", label: "Aliado / Operador → Provider OS Multi-Tenant" },
  { href: "/passport", role: "customer", label: "Cliente → Adventure Passport" },
];

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("anita@rideorfly.co");
  const [mfaCode, setMfaCode] = useState("123456");
  const [selectedHref, setSelectedHref] = useState<string>("/admin/super");

  const handleDemoEnter = (e: React.FormEvent) => {
    e.preventDefault();
    const chosen = ROLE_OPTIONS.find((r) => r.href === selectedHref) || ROLE_OPTIONS[0];
    if (typeof document !== "undefined") {
      document.cookie = `rideorfly_user_role=${chosen.role}; path=/; max-age=86400`;
      document.cookie = `rideorfly_session=demo_session_${Date.now()}; path=/; max-age=86400`;
      document.cookie = `rideorfly_mfa_verified=true; path=/; max-age=86400`;
    }
    router.push(chosen.href);
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA]">
      <DemoDisclaimerStrip context="Acceso por Roles Ride or Fly · Selecciona cualquier perfil para la demostración en vivo." />

      <main className="mx-auto flex min-h-[calc(100vh-34px)] max-w-md flex-col justify-center px-4 py-12">
        <div className="rounded-3xl border border-[#178FAF]/35 bg-[#0f1b22] p-7 shadow-2xl">
          <div className="mb-6 flex items-center justify-center gap-3">
            <div className="rounded-lg bg-[#F7F7F7] px-2.5 py-1">
              <img
                src="/images/brands/cero-a-cien-logo.jpg"
                alt="Cero a Cien Academy"
                className="h-6 w-auto object-contain"
              />
            </div>
            <div className="rounded-lg border border-[#80268C]/40 bg-[#06070A] px-2.5 py-1">
              <img
                src="/images/brands/xky-fly-logo.jpg"
                alt="XKY FLY"
                className="h-6 w-auto object-contain"
              />
            </div>
          </div>

          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#178FAF]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#60BEDA]">
              <ShieldCheck className="h-3.5 w-3.5" /> Acceso Administrativo y Operativo
            </span>
            <h1 className="mt-3 font-display text-2xl font-extrabold text-white">
              Adventure Command Center
            </h1>
            <p className="mt-1 text-xs text-[#BDCCD4]">
              Cero a Cien Academy × XKY FLY · Selector de Roles Demo
            </p>
          </div>

          <form onSubmit={handleDemoEnter} className="mt-6 space-y-4 text-xs">
            <div>
              <label className="mb-1 block text-[#BDCCD4]">Perfil / Portal destino (Demo)</label>
              <select
                value={selectedHref}
                onChange={(e) => setSelectedHref(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2.5 text-white"
              >
                {ROLE_OPTIONS.map((opt) => (
                  <option key={opt.href} value={opt.href}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[#BDCCD4]">Correo corporativo</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3.5 py-2.5 text-white"
              />
            </div>

            <div>
              <label className="mb-1 flex items-center gap-1.5 text-[#BDCCD4]">
                <KeyRound className="h-3.5 w-3.5 text-[#F2C894]" /> Código MFA (Requerido en producción)
              </label>
              <input
                type="text"
                placeholder="000 000"
                value={mfaCode}
                onChange={(e) => setMfaCode(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3.5 py-2.5 font-mono text-white"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F2C894] py-3 font-bold text-[#0a1116] transition hover:bg-white"
            >
              <Lock className="h-3.5 w-3.5" /> Entrar con este Rol <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-6 border-t border-white/10 pt-4 flex items-center justify-between text-[11px] text-[#BDCCD4]">
            <Link href="/tutorial" className="text-[#F2C894] hover:underline font-semibold">
              Ver Guía Demo →
            </Link>
            <Link href="/login" className="text-[#60BEDA] hover:underline">
              Acceso Cliente →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
