"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, KeyRound, Lock, ShieldCheck } from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("fundadora@adventure-demo.co");
  const [mfaCode, setMfaCode] = useState("");
  const [roleTarget, setRoleTarget] = useState<"/admin" | "/instructor" | "/pilot">("/admin");

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA]">
      <DemoDisclaimerStrip context="Acceso Soberano Command Center · MFA obligatorio en producción vía Supabase Auth." />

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
              Cero a Cien Academy × XKY FLY · By Dra. Anita Ruiz O.
            </p>
          </div>

          <div className="mt-6 space-y-4 text-xs">
            <div>
              <label className="mb-1 block text-[#BDCCD4]">Portal destino (Demo)</label>
              <select
                value={roleTarget}
                onChange={(e) => setRoleTarget(e.target.value as typeof roleTarget)}
                className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3 py-2.5 text-white"
              >
                <option value="/admin">Fundadora / Admin → Command Center</option>
                <option value="/instructor">Instructor → Instructor OS</option>
                <option value="/pilot">Piloto → XKY FLY Pilot OS</option>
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

            <Link
              href={roleTarget}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F2C894] py-3 font-bold text-[#0a1116] transition hover:bg-[#f7d8b0]"
            >
              <Lock className="h-3.5 w-3.5" /> Entrar en modo Prototipo <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4 text-center text-[11px] text-[#BDCCD4]">
            <Link href="/login" className="text-[#60BEDA] hover:underline">
              ¿Eres cliente? Ir a acceso Adventure Passport →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
