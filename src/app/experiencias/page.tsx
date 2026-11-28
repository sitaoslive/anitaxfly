"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  CreditCard,
  Crown,
  Heart,
  MapPin,
  Shield,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/design-system/Navbar";
import { Footer } from "@/components/design-system/Footer";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { PriceStatusBadge } from "@/components/design-system/StatusBadges";
import {
  EXPERIENCES_CATALOG,
  MEMBERSHIP_PLANS_DEMO,
} from "@/lib/data/demo-catalog";
import { formatCop } from "@/lib/domain/types";

type BrandFilter = "todas" | "cero-a-cien" | "skyfly";
type CategoryFilter =
  | "todas"
  | "Iniciación"
  | "Nivel Intermedio"
  | "Off Road"
  | "Expediciones & Rutas"
  | "Comunidad"
  | "Vuelo Tándem";

export default function ExperiencesPage() {
  const [selectedBrand, setSelectedBrand] = useState<BrandFilter>("todas");
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("todas");
  const [onlyMemberships, setOnlyMemberships] = useState(false);

  const filteredExperiences = useMemo(() => {
    return EXPERIENCES_CATALOG.filter((item) => {
      if (selectedBrand !== "todas" && item.brand !== selectedBrand)
        return false;
      if (
        selectedCategory !== "todas" &&
        item.category !== selectedCategory
      )
        return false;
      return true;
    });
  }, [selectedBrand, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#070C10] text-[#F7F9FA]">
      <DemoDisclaimerStrip context="Catálogo oficial y unificado de Experiencias · Cero a Cien Academy & XKY FLY · Tarifas preliminares 2027" />
      <Navbar />

      {/* HERO EDITORIAL */}
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#0B151C] via-[#070C10] to-[#070C10] pt-24 pb-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(227,6,19,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(155,44,152,0.08),transparent_50%)]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#F2C894]">
              <Sparkles className="h-3.5 w-3.5 text-[#E30613]" />
              Catálogo Oficial 2027 · RIDE OR FLY
            </span>

            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
              Colecciona versiones de ti <br />
              <span className="bg-gradient-to-r from-white via-[#F2C894] to-[#9B2C98] bg-clip-text text-transparent">
                que todavía no conoces.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base text-[#E6EEF2]/75 sm:text-lg">
              Desde tus primeros giros en pista cerrada hasta expediciones
              off-road por toda Antioquia y vuelos térmicos sobre las montañas
              más imponentes de Colombia.
            </p>

            {/* Quick stats banner */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-6">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <p className="font-display text-2xl font-black text-[#E30613]">
                  08+
                </p>
                <p className="text-xs text-white/60">Experiencias activas</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <p className="font-display text-2xl font-black text-[#9B2C98]">
                  02
                </p>
                <p className="text-xs text-white/60">Universos (RIDE / FLY)</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <p className="font-display text-2xl font-black text-[#F2C894]">
                  100%
                </p>
                <p className="text-xs text-white/60">Instructores y pilotos certificados</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <p className="font-display text-2xl font-black text-[#178FAF]">
                  $50k
                </p>
                <p className="text-xs text-white/60">Ahorro miembro por ruta</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FILTER BAR & NAVIGATION */}
      <section className="sticky top-16 z-30 border-b border-white/10 bg-[#070C10]/95 backdrop-blur-md py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Brand switcher */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => {
                  setSelectedBrand("todas");
                  setSelectedCategory("todas");
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                  selectedBrand === "todas"
                    ? "bg-white text-black shadow-lg"
                    : "border border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
                }`}
              >
                Todas las experiencias
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedBrand("cero-a-cien");
                  setSelectedCategory("todas");
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                  selectedBrand === "cero-a-cien"
                    ? "bg-[#E30613] text-white shadow-lg shadow-[#E30613]/25"
                    : "border border-[#E30613]/30 bg-[#E30613]/10 text-white hover:bg-[#E30613]/20"
                }`}
              >
                <span>🏍️ Cero a Cien (RIDE)</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedBrand("skyfly");
                  setSelectedCategory("todas");
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                  selectedBrand === "skyfly"
                    ? "bg-[#9B2C98] text-white shadow-lg shadow-[#9B2C98]/25"
                    : "border border-[#9B2C98]/30 bg-[#9B2C98]/10 text-white hover:bg-[#9B2C98]/20"
                }`}
              >
                <span>🪂 XKY FLY (FLY)</span>
              </button>
            </div>

            {/* Category tags */}
            <div className="flex items-center gap-1.5 overflow-x-auto text-xs pb-1">
              {(
                [
                  "todas",
                  "Iniciación",
                  "Nivel Intermedio",
                  "Off Road",
                  "Expediciones & Rutas",
                  "Comunidad",
                  "Vuelo Tándem",
                ] as CategoryFilter[]
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`whitespace-nowrap rounded-lg px-3 py-1 transition-all ${
                    selectedCategory === cat
                      ? "border border-[#F2C894] bg-[#F2C894]/15 font-semibold text-[#F2C894]"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {cat === "todas" ? "Todas las categorías" : cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY GRID */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredExperiences.map((exp) => (
            <article
              key={exp.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B151C] transition-all hover:-translate-y-1 hover:border-white/25 hover:shadow-2xl hover:shadow-black/60"
            >
              {/* IMAGE CONTAINER — strictly 3:4 portrait for full poster readability */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-black/40">
                <Image
                  src={exp.image}
                  alt={exp.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  priority={exp.id === "exp-cac-01" || exp.id === "exp-cac-02"}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B151C] via-transparent to-black/30 pointer-events-none" />

                {/* Badges on top of poster */}
                <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider backdrop-blur-md ${
                      exp.brand === "cero-a-cien"
                        ? "bg-[#E30613]/90 text-white"
                        : "bg-[#9B2C98]/90 text-white"
                    }`}
                  >
                    {exp.brand === "cero-a-cien" ? "Cero a Cien" : "XKY FLY"}
                  </span>
                  <span className="rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-bold text-white/90 backdrop-blur-md">
                    {exp.modality}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3">
                  <span className="inline-block rounded-md bg-black/80 px-2 py-0.5 text-[11px] font-medium text-[#F2C894] backdrop-blur-sm">
                    {exp.category}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-white drop-shadow-md">
                    {exp.title}
                  </h3>
                </div>
              </div>

              {/* CARD BODY */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="line-clamp-2 text-xs leading-relaxed text-[#E6EEF2]/75">
                    {exp.description}
                  </p>

                  <div className="mt-3 flex items-center gap-3 text-[11px] text-white/60">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-[#178FAF]" />
                      {exp.city}
                    </span>
                    <span>·</span>
                    <span>{exp.level}</span>
                    <span>·</span>
                    <span>{exp.durationSummary}</span>
                  </div>

                  {/* Pricing / Variants summary */}
                  <div className="mt-4 rounded-xl border border-white/5 bg-white/[0.02] p-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[11px] text-white/60">Desde</span>
                      <span className="font-display text-lg font-extrabold text-white tabular-nums">
                        {formatCop(exp.basePriceCop)}
                      </span>
                    </div>
                    {exp.memberPriceCop && (
                      <div className="mt-1 flex items-center justify-between text-[11px] text-[#F2C894]">
                        <span className="flex items-center gap-1">
                          <Crown className="h-3 w-3" /> Club Motoaventurer@s
                        </span>
                        <span className="font-bold tabular-nums">
                          {formatCop(exp.memberPriceCop)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* ACTIONS */}
                <div className="mt-5 space-y-2 pt-3 border-t border-white/10">
                  <Link
                    href={`/experiencias/${exp.slug}`}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-black transition-colors hover:bg-[#F2C894]"
                  >
                    <span>Ver detalles y reservar</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <Link
                    href={`/together?exp=${exp.slug}`}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[11px] font-semibold text-white/80 transition-colors hover:bg-white/10"
                  >
                    <Users className="h-3 w-3 text-[#178FAF]" />
                    <span>Armar grupo (Adventure Together)</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CLUB MOTOAVENTURER@S PROMO SECTION */}
      <section className="border-t border-white/10 bg-gradient-to-b from-[#0B151C] to-[#070C10] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#F2C894]/30 bg-gradient-to-r from-[#0E1B24] via-[#111F28] to-[#170E1A] p-8 md:p-12 shadow-2xl">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F2C894]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F2C894]">
                  <Crown className="h-3.5 w-3.5" />
                  Comunidad Oficial · Cero a Cien
                </span>
                <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl text-white">
                  Únete al Club Motoaventurer@s
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#E6EEF2]/80">
                  Ahorra $50.000 COP en cada una de las 12 salidas oficiales de
                  Antioquia de la A a la Z, accede al 10% de descuento en merch
                  y equipamiento oficial, y rueda en comunidad con mujeres y
                  hombres apasionados por la aventura.
                </p>

                <div className="mt-6 flex flex-wrap gap-4 text-xs">
                  <div className="flex items-center gap-2 text-white/90">
                    <CheckCircle2 className="h-4 w-4 text-[#F2C894]" />
                    <span>$50.000 COP de ahorro por ruta A–Z</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/90">
                    <CheckCircle2 className="h-4 w-4 text-[#F2C894]" />
                    <span>10% OFF en tienda oficial Cero a Cien</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/90">
                    <CheckCircle2 className="h-4 w-4 text-[#F2C894]" />
                    <span>Acceso a Costureros W & M</span>
                  </div>
                </div>
              </div>

              {/* Pricing Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:w-96">
                {MEMBERSHIP_PLANS_DEMO.map((plan) => (
                  <div
                    key={plan.id}
                    className="flex flex-col justify-between rounded-2xl border border-white/15 bg-black/40 p-5 backdrop-blur-sm"
                  >
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-white/60">
                        {plan.name}
                      </span>
                      <p className="mt-2 font-display text-2xl font-black text-[#F2C894] tabular-nums">
                        {formatCop(plan.priceCop)}
                      </p>
                      <p className="text-[11px] text-white/50">
                        {plan.periodLabel}
                      </p>
                    </div>

                    <Link
                      href="/memberships"
                      className="mt-4 block w-full rounded-xl bg-[#F2C894] py-2 text-center text-xs font-bold text-black transition-colors hover:bg-white"
                    >
                      Suscribirme
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
