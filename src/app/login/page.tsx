"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, ShieldCheck } from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";

export default function CustomerLoginPage() {
  const [email, setEmail] = useState("viajero@adventure-demo.co");

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA]">
      <DemoDisclaimerStrip context="Acceso único de cliente · Una sola cuenta para Cero a Cien Academy y XKY FLY." />

      <main className="mx-auto flex min-h-[calc(100vh-34px)] max-w-md flex-col justify-center px-4 py-12">
        <div className="rounded-3xl border border-[#BDCCD4]/20 bg-[#0f1b22] p-7 shadow-2xl">
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F2C894]">
            <Compass className="h-4 w-4" /> Adventure Passport
          </div>
          <h1 className="mt-3 text-center font-display text-2xl font-extrabold text-white">
            Ingresa a tu cuenta única
          </h1>
          <p className="mt-2 text-center text-xs text-[#BDCCD4]">
            Consulta reservas, saldo de sesiones, bonos, recuerdos y sellos de Antioquia A–Z.
          </p>

          <div className="mt-6 space-y-4 text-xs">
            <div>
              <label className="mb-1 block text-[#BDCCD4]">Correo electrónico</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-3.5 py-2.5 text-white"
              />
            </div>

            <Link
              href="/passport"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#178FAF] py-3 font-bold text-white transition hover:bg-[#1fa3c7]"
            >
              Continuar a Adventure Passport (Demo) <ArrowRight className="h-4 w-4" />
            </Link>

            <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#BDCCD4]/75">
              <ShieldCheck className="h-3.5 w-3.5 text-[#60BEDA]" />
              En producción conecta con Supabase Auth (Magic Link / Password + RLS).
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
