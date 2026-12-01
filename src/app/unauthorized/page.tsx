"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert, ArrowLeft, Lock } from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] flex items-center justify-center p-6">
      <div className="max-w-md w-full rounded-3xl border border-amber-500/30 bg-[#0f1b22] p-8 text-center space-y-5 shadow-2xl">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
          <ShieldAlert className="w-7 h-7" />
        </div>
        <div className="space-y-2">
          <p className="text-[11px] font-mono uppercase tracking-widest text-amber-400">
            Control de Acceso RBAC · 403
          </p>
          <h1 className="font-display text-2xl font-bold text-white">
            Acceso Restringido por Rol
          </h1>
          <p className="text-xs text-[#BDCCD4] leading-relaxed">
            Tu sesión actual no tiene permisos suficientes para acceder a este panel.
            Cambia de rol desde el acceso administrativo o regresa al inicio.
          </p>
        </div>
        <div className="flex flex-col gap-2.5 pt-2">
          <Link
            href="/admin/login"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F2C894] px-5 py-2.5 text-xs font-bold text-[#0a1116] hover:bg-white transition"
          >
            <Lock className="w-3.5 h-3.5" />
            Cambiar Rol / Iniciar Sesión
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Volver al Inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
