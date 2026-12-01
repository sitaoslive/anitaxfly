"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, CheckCircle2, Compass, Shield } from "lucide-react";
import { Navbar } from "@/components/design-system/Navbar";
import { Footer } from "@/components/design-system/Footer";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { SponsorShowcaseBanner } from "@/components/public/SponsorShowcaseBanner";
import { PriceStatusBadge } from "@/components/design-system/StatusBadges";
import {
  EXPERIENCES_CATALOG,
  LEARNING_PATH_LEVELS,
} from "@/lib/data/demo-catalog";
import { formatCop } from "@/lib/domain/types";

const CALENDAR_SLOTS_DEMO = [
  { id: "slot-1", exp: "Experiencia Cero a Cien", day: "Sábado · 10:00 a. m. – 4:00 p. m.", city: "Medellín", instructor: "Instructor Demo 1", bike: "Moto academia", modality: "Grupal", level: "Sin experiencia", spotsLeft: 3 },
  { id: "slot-2", exp: "Experiencia Level Up", day: "Domingo · 9:00 a. m. – 2:00 p. m.", city: "Medellín", instructor: "Instructor Demo 1", bike: "Moto propia / academia", modality: "Grupal", level: "Principiante", spotsLeft: 4 },
  { id: "slot-3", exp: "Programa Cero a Cien", day: "Agenda flexible · 2–3 h", city: "Medellín", instructor: "Instructor Demo 1", bike: "Moto academia / propia", modality: "Individual", level: "Sin experiencia", spotsLeft: 1 },
  { id: "slot-4", exp: "Off Road con Alejo Tobón", day: "Sábado & Domingo", city: "Antioquia", instructor: "Alejo Tobón (Pendiente onboarding)", bike: "Por confirmar", modality: "Grupal", level: "Intermedio", spotsLeft: 5 },
  { id: "slot-5", exp: "Costureros W & M", day: "Jueves 7:00 p. m. (Configurable)", city: "Medellín", instructor: "Comunidad", bike: "No requerida", modality: "Evento", level: "Todos los niveles", spotsLeft: 18 },
];

export default function CeroACienPage() {
  const [levelFilter, setLevelFilter] = useState("Todos");
  const [modalityFilter, setModalityFilter] = useState("Todas");

  const motoCatalog = EXPERIENCES_CATALOG.filter((e) => e.brand === "cero-a-cien");

  const filteredSlots = useMemo(() => {
    return CALENDAR_SLOTS_DEMO.filter((s) => {
      if (levelFilter !== "Todos" && s.level !== levelFilter) return false;
      if (modalityFilter !== "Todas" && s.modality !== modalityFilter) return false;
      return true;
    });
  }, [levelFilter, modalityFilter]);

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA]">
      <DemoDisclaimerStrip context="Universo Cero a Cien · Tarifas preliminares 2027 pendientes de aprobación oficial." />
      <Navbar variant="cero-a-cien" />

      {/* HERO (Inspirado en KELLY) */}
      <section className="relative flex min-h-[72vh] items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-50"
          style={{ backgroundImage: `url('/images/demo/hero-moto.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1116] via-[#0a1116]/55 to-[#0f1b22]/60" />

        <div className="relative z-10 mx-auto max-w-5xl px-4 py-20 text-center sm:px-6">
          <div className="mx-auto mb-6 inline-flex rounded-2xl bg-[#F7F7F7] px-5 py-3 shadow-2xl">
            <img
              src="/images/brands/cero-a-cien-logo.jpg"
              alt="Cero a Cien Academy"
              className="h-12 w-auto object-contain sm:h-14"
            />
          </div>
          <h1 className="mt-2 font-display text-4xl font-extrabold leading-tight text-white sm:text-6xl">
            Tu historia sobre dos ruedas empieza aquí.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-[#E6EEF2]/90">
            Cualquier persona puede empezar desde su nivel actual y avanzar progresivamente con técnica, acompañamiento real y comunidad.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/experiencias/experiencia-cero-a-cien"
              className="rounded-full bg-[#C81D56] px-6 py-3 text-xs font-bold text-white shadow-lg transition hover:bg-[#de2866]"
            >
              Nunca he manejado moto
            </Link>
            <Link
              href="/experiencias/experiencia-level-up"
              className="rounded-full border border-white/25 bg-[#0a1116]/75 px-6 py-3 text-xs font-bold text-white backdrop-blur-md hover:border-[#C81D56]"
            >
              Quiero mejorar mi técnica
            </Link>
            <Link
              href="/experiencias/antioquia-de-la-a-a-la-z"
              className="rounded-full border border-[#F2C894]/50 bg-[#0f1b22]/80 px-6 py-3 text-xs font-bold text-[#F2C894] hover:bg-[#178FAF] hover:text-white"
            >
              Quiero salir a rodar
            </Link>
          </div>
        </div>
      </section>

      {/* SPONSOR OFICIAL EN VIVO */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <SponsorShowcaseBanner contextLabel="Cero a Cien Academy" />
      </div>

      {/* RUTA DE PROGRESO (6 NIVELES) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2C894]">
              Academy Learning System (Configurable)
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold">
              Ruta de progreso en 6 etapas
            </h2>
          </div>
          <p className="max-w-md text-[11px] text-[#E6EEF2]/70">
            Los logros de la academia son constancias internas de participación y aprendizaje; no sustituyen licencias ni habilitaciones oficiales.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {LEARNING_PATH_LEVELS.map((lvl) => (
            <div
              key={lvl.step}
              className="rounded-2xl border border-white/10 bg-[#0f1b22]/60 p-4"
            >
              <span className="font-mono text-xs font-bold text-[#F2C894]">
                0{lvl.step}
              </span>
              <h3 className="mt-2 font-display text-base font-bold text-white">
                {lvl.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#E6EEF2]/75">
                {lvl.subtitle}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CATÁLOGO INICIAL BORRADOR 2027 */}
      <section className="border-y border-white/10 bg-[#E6EEF2] py-16 text-[#0a1116]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#178FAF]">
                Catálogo configurable · Base planeación 2027
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold">
                Experiencias, programas y comunidad
              </h2>
            </div>
            <Link
              href="/admin/precios"
              className="inline-flex items-center gap-2 rounded-full bg-[#0a1116] px-4 py-2 text-xs font-semibold text-[#F7F9FA]"
            >
              <Shield className="h-3.5 w-3.5 text-[#F2C894]" />
              Editar tarifas en Command Center
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {motoCatalog.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#178FAF]/15 bg-[#F7F9FA] p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#178FAF]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#178FAF]">
                      {item.category}
                    </span>
                    <span className="text-[11px] font-medium text-[#4b5b53]">
                      {item.modality}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#0a1116]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4b5b53]">
                    {item.description}
                  </p>

                  <div className="mt-4 space-y-1.5 border-t border-[#178FAF]/10 pt-3">
                    {item.variants.map((v) => (
                      <div
                        key={v.id}
                        className="flex items-center justify-between text-xs"
                      >
                        <span className="text-[#178FAF]">{v.label}</span>
                        <span className="font-bold tabular-nums text-[#0a1116]">
                          {formatCop(v.priceCop)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#178FAF]/10 pt-4">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-800">
                    Tarifa preliminar 2027
                  </span>
                  <Link
                    href={`/experiencias/${item.slug}`}
                    className="inline-flex items-center gap-1 rounded-full bg-[#0a1116] px-4 py-2 text-xs font-bold text-[#F7F9FA] hover:bg-[#178FAF]"
                  >
                    Ver ficha <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#178FAF]/20 bg-[#F7F9FA] p-5 text-xs text-[#178FAF]">
            <strong>Nota de catálogo (Brief pág. 3):</strong> También se encuentran configurados como borradores administrables las <em>Salidas de fin de semana</em> (precio y ruta por salida), la membresía <em>Club Motoaventurer@s</em> ($10.000/mes ref.) y la variante histórica de <em>Level Up pista/ruta</em> ($350.000 ref.) pendiente de validación.
          </div>
        </div>
      </section>

      {/* CALENDARIO ACADEMY CON FILTROS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#F2C894]">
              <Calendar className="h-4 w-4" /> Calendario Academy (Disponibilidad Demo)
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold">
              Filtra por nivel y modalidad
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="rounded-xl border border-white/15 bg-[#0f1b22] px-3 py-2 text-[#F7F9FA]"
            >
              <option value="Todos">Todos los niveles</option>
              <option value="Sin experiencia">Sin experiencia</option>
              <option value="Principiante">Principiante</option>
              <option value="Intermedio">Intermedio</option>
              <option value="Todos los niveles">Todos los niveles</option>
            </select>

            <select
              value={modalityFilter}
              onChange={(e) => setModalityFilter(e.target.value)}
              className="rounded-xl border border-white/15 bg-[#0f1b22] px-3 py-2 text-[#F7F9FA]"
            >
              <option value="Todas">Todas las modalidades</option>
              <option value="Grupal">Grupal</option>
              <option value="Individual">Individual</option>
              <option value="Evento">Evento</option>
            </select>
          </div>
        </div>

        <div className="space-y-3">
          {filteredSlots.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#0f1b22]/60 p-8 text-center text-sm text-[#E6EEF2]/75">
              No hay horarios en esta combinación de filtros. Prueba con otro nivel o solicita agenda personalizada.
            </div>
          ) : (
            filteredSlots.map((slot) => (
              <div
                key={slot.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0f1b22]/60 p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#F2C894]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#F2C894]">
                      {slot.modality} · {slot.level}
                    </span>
                    <span className="text-xs text-[#E6EEF2]/70">{slot.city}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-white">
                    {slot.exp}
                  </h3>
                  <p className="text-xs text-[#E6EEF2]/80">
                    {slot.day} · {slot.bike} · {slot.instructor}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-[11px] text-[#E6EEF2]/60">Cupos demo</p>
                    <p className="flex items-center gap-1 text-sm font-bold text-[#F2C894]">
                      <CheckCircle2 className="h-4 w-4" />
                      {slot.spotsLeft} disponibles
                    </p>
                  </div>
                  <Link
                    href="/checkout"
                    className="rounded-full bg-[#F2C894] px-5 py-2.5 text-xs font-bold text-[#0a1116]"
                  >
                    Reservar
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-8 flex items-center justify-between rounded-2xl border border-white/10 bg-[#0f1b22] p-5 text-xs">
          <div className="flex items-center gap-3">
            <Compass className="h-5 w-5 text-[#F2C894]" />
            <span>
              ¿Quieres configurar un paquete de varias sesiones o revisar notas del instructor?
            </span>
          </div>
          <PriceStatusBadge status="preliminary_2027" />
        </div>
      </section>

      <Footer />
    </div>
  );
}
