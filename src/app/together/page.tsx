"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Copy, Lock, ShieldCheck, Users } from "lucide-react";
import { Navbar } from "@/components/design-system/Navbar";
import { Footer } from "@/components/design-system/Footer";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { EXPERIENCES_CATALOG } from "@/lib/data/demo-catalog";
import { formatCop } from "@/lib/domain/types";
import {
  evaluateGroupBookingStatus,
  GroupParticipantState,
} from "@/lib/domain/adventure-2-0";

export default function AdventureTogetherPage() {
  const [selectedExpId, setSelectedExpId] = useState(EXPERIENCES_CATALOG[7].id); // Vuelo San Félix
  const [participants, setParticipants] = useState<GroupParticipantState[]>([
    { id: "p-1", displayAlias: "Organizador (Tú)", paid: true },
    { id: "p-2", displayAlias: "Invitado #2", paid: false },
    { id: "p-3", displayAlias: "Invitado #3", paid: false },
  ]);
  const [copiedLink, setCopiedLink] = useState(false);

  const experience =
    EXPERIENCES_CATALOG.find((e) => e.id === selectedExpId) ??
    EXPERIENCES_CATALOG[0];

  const groupStatus = evaluateGroupBookingStatus({
    participants,
    minRequired: 2,
    maxAllowed: 4,
    deadlineIso: "2027-02-20T18:00:00Z",
    now: new Date("2027-01-15T12:00:00Z"),
  });

  const toggleParticipantPaid = (id: string) => {
    setParticipants((prev) =>
      prev.map((p) => (p.id === id ? { ...p, paid: !p.paid } : p))
    );
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA]">
      <DemoDisclaimerStrip context="Adventure Together (Prototipo 2.0 · Wave 01) · Reservas colaborativas con pago individual y privacidad de participantes." />
      <Navbar variant="ecosystem" />

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#60BEDA]">
            <Users className="h-4 w-4" /> Adventure Together · Reservas Grupales
          </span>
          <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-5xl">
            Organiza una aventura grupal y que cada quien pague su parte
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#E6EEF2]/80">
            Extiende el motor único de reservas: distingue capacidad provisional, bloqueada y confirmada sin exponer datos personales entre invitados.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 rounded-3xl border border-white/10 bg-[#0f1b22]/70 p-6 lg:col-span-7">
            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#F2C894]">
                Experiencia compartida
              </label>
              <select
                value={selectedExpId}
                onChange={(e) => setSelectedExpId(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0a1116] px-4 py-3 text-xs text-white"
              >
                {EXPERIENCES_CATALOG.filter((e) => e.basePriceCop && e.basePriceCop > 0).map(
                  (e) => (
                    <option key={e.id} value={e.id}>
                      {e.title} · {formatCop(e.basePriceCop)} / persona
                    </option>
                  )
                )}
              </select>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0a1116] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#60BEDA]">
                    Enlace seguro de invitación
                  </p>
                  <p className="font-mono text-xs text-white">
                    https://adventure.demo/together/GRP-2027-X9
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCopiedLink(true)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F2C894] px-4 py-2 text-xs font-bold text-[#0a1116]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {copiedLink ? "Enlace copiado" : "Compartir enlace"}
                </button>
              </div>
            </div>

            <div>
              <h2 className="mb-3 font-display text-lg font-bold">
                Participantes (Haz clic para simular pago individual)
              </h2>
              <div className="space-y-2.5">
                {participants.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0a1116]/80 px-4 py-3 text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <Lock className="h-3.5 w-3.5 text-[#E6EEF2]/50" />
                      <span>{p.displayAlias}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleParticipantPaid(p.id)}
                      className={`rounded-full px-3.5 py-1.5 font-bold transition ${
                        p.paid
                          ? "bg-emerald-400 text-[#0a1116]"
                          : "border border-amber-300/40 text-amber-200 hover:bg-amber-400/15"
                      }`}
                    >
                      {p.paid ? "Pagado ✓" : "Pendiente (Simular pago)"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-[#F7F9FA] p-6 text-[#0a1116]">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#178FAF]">
                Estado del Grupo (Motor único)
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold">
                {groupStatus.state === "confirmed"
                  ? "Grupo Confirmado"
                  : groupStatus.state === "partially_paid"
                    ? "Pago Parcial en Curso"
                    : "Capacidad Provisional"}
              </h2>
              <p className="mt-2 text-xs text-[#4b5b53]">
                Pagados: <strong>{groupStatus.paidCount}</strong> de{" "}
                {participants.length} (mínimo requerido: 2).
              </p>

              <div className="mt-4 rounded-2xl bg-[#E6EEF2] p-4 text-xs">
                <p className="font-bold">Cuota individual preliminar:</p>
                <p className="mt-1 text-2xl font-extrabold tabular-nums">
                  {formatCop(experience.basePriceCop)}
                </p>
              </div>

              <div className="mt-4 space-y-2 text-xs text-[#178FAF]">
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" /> Cada invitado registra sus propios requisitos sin exponerlos al grupo.
                </p>
                <p className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" /> Si expira la fecha límite sin completar mínimo, se liberan los recursos.
                </p>
              </div>

              <Link
                href="/checkout"
                className="mt-6 flex w-full items-center justify-center rounded-full bg-[#0a1116] py-3.5 text-xs font-bold text-white"
              >
                Ir a pagar mi cupo individual
              </Link>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
