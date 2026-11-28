"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Calendar,
  Gift,
  MapPin,
  Mountain,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Users,
  Wind,
} from "lucide-react";
import { Navbar } from "@/components/design-system/Navbar";
import { Footer } from "@/components/design-system/Footer";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import {
  OperationalStatusBadge,
  PriceStatusBadge,
} from "@/components/design-system/StatusBadges";
import { AdventureFinder } from "@/components/public/AdventureFinder";
import {
  EXPERIENCES_CATALOG,
  FLYING_SITES_DEMO,
  STORE_PRODUCTS_DEMO,
} from "@/lib/data/demo-catalog";
import { formatCop } from "@/lib/domain/types";

const FAQS_PUBLIC = [
  {
    q: "¿Necesito tener experiencia previa o moto propia para empezar en Cero a Cien?",
    a: "No. La Experiencia Cero a Cien y el Programa Cero a Cien están diseñados para personas que nunca han conducido moto y cuentan con opción de moto de academia (sujeto a confirmación operativa final).",
  },
  {
    q: "¿Qué pasa si el clima no permite despegar en XKY FLY?",
    a: "La seguridad manda: el piloto y responsable operativo tienen la decisión final y nunca se promete despegue garantizado. Si se suspende por clima, podrás reprogramar o aplicar la política de devolución vigente.",
  },
  {
    q: "¿Las tarifas mostradas en este prototipo son definitivas?",
    a: "No. Todas las tarifas 2027 en COP provienen del brief de planeación y permanecen marcadas como preliminares hasta la aprobación oficial de la fundadora.",
  },
];

export default function HomePage() {
  const [brandFilter, setBrandFilter] = useState<"all" | "cero-a-cien" | "skyfly">("all");
  const [activeSlide, setActiveSlide] = useState(0);

  const filteredExperiences = EXPERIENCES_CATALOG.filter((e) =>
    brandFilter === "all" ? true : e.brand === brandFilter
  );

  const destinations = [
    {
      name: "Medellín & San Félix",
      region: "Antioquia · Activo en Demo",
      summary: "Sede escuela de motos, rutas A–Z y voladero piloto San Félix.",
      href: "/skyfly/voladeros/san-felix",
      img: "/images/demo/hero-skyfly.jpg",
    },
    {
      name: "Cocorná",
      region: "Antioquia · Objetivo Expansión",
      summary: "Cañones verdes del oriente antioqueño (pendiente apertura).",
      href: "/skyfly/voladeros/cocorna",
      img: "/images/demo/card-valley.jpg",
    },
    {
      name: "Roldanillo",
      region: "Valle del Cauca · Objetivo Expansión",
      summary: "Vuelo térmico en el Valle del Cauca (pendiente apertura).",
      href: "/skyfly/voladeros/roldanillo",
      img: "/images/demo/card-offroad.jpg",
    },
    {
      name: "Bucaramanga",
      region: "Santander · Objetivo Expansión",
      summary: "Paisajes de montaña en Santander (pendiente apertura).",
      href: "/skyfly/voladeros/bucaramanga",
      img: "/images/demo/hero-moto.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA]">
      <DemoDisclaimerStrip />
      <Navbar variant="ecosystem" />

      {/* SECCIÓN 01 — CINEMATIC HERO (Inspirado en KELLY + SAVIOLA) */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-55 transition-transform duration-700"
          style={{ backgroundImage: `url('/images/demo/hero-moto.jpg')` }}
          role="img"
          aria-label="Visual conceptual de motocicleta en montañas colombianas (prototipo sin audio automático)"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1116] via-[#0a1116]/55 to-[#0a1116]/40" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F2C894]/40 bg-[#0a1116]/75 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2C894] backdrop-blur-md">
              Cero a Cien Academy × XKY FLY · By Dra. Anita Ruiz O.
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-[#F7F9FA] sm:text-6xl lg:text-7xl">
              Hay una versión de ti esperando ser descubierta.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E6EEF2]/90 sm:text-lg">
              No colecciones cosas. Colecciona versiones de ti que todavía no conoces. Aprende, rueda, vuela y documenta tu historia.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/adventure-dna"
                className="inline-flex items-center gap-2 rounded-full bg-[#F2C894] px-7 py-3.5 text-sm font-bold text-[#0a1116] shadow-lg transition hover:bg-[#f7d8b0]"
              >
                Descubre tu aventura
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/cero-a-cien"
                className="inline-flex items-center gap-2 rounded-full bg-[#C81D56] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#de2866]"
              >
                Quiero rodar
              </Link>
              <Link
                href="/skyfly"
                className="inline-flex items-center gap-2 rounded-full bg-[#80268C] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#9932a7]"
              >
                Quiero volar
                <Wind className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          {/* Editorial Destination Preview Strip (Inspired by SAVIOLA attachment) */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-[#0a1116]/70 p-4 backdrop-blur-xl">
              <div className="mb-3 flex items-center justify-between text-xs text-[#E6EEF2]/75">
                <span className="uppercase tracking-widest">Universos & Destinos</span>
                <span className="font-mono text-base font-bold text-[#F2C894]">
                  0{activeSlide + 1}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {destinations.slice(0, 2).map((d, idx) => (
                  <Link
                    key={d.name}
                    href={d.href}
                    onMouseEnter={() => setActiveSlide(idx)}
                    className="group relative h-52 overflow-hidden rounded-2xl border border-white/10"
                  >
                    <img
                      src={d.img}
                      alt={d.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a1116] via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#F2C894]">
                        {d.region}
                      </p>
                      <p className="font-display text-sm font-bold text-white">{d.name}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 02 (2.0) — ADVENTURE DNA, PREVIEW Y EN GRUPO */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Link
            href="/adventure-dna"
            className="rounded-3xl border border-[#F2C894]/30 bg-[#0f1b22] p-6 transition hover:border-[#F2C894]"
          >
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#F2C894]">
              Adventure DNA · 2–4 min
            </p>
            <h2 className="mt-2 font-display text-xl font-bold text-white">
              Descubre tu perfil aventurero
            </h2>
            <p className="mt-2 text-xs text-[#E6EEF2]/75">
              Jornada visual interactiva que cruza tus preferencias con experiencias compatibles.
            </p>
          </Link>

          <Link
            href="/confianza"
            className="rounded-3xl border border-white/10 bg-[#0f1b22]/75 p-6 transition hover:border-[#60BEDA]"
          >
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#60BEDA]">
              Es mi primera vez · Trust Center
            </p>
            <h2 className="mt-2 font-display text-xl font-bold text-white">
              Preview Your Adventure
            </h2>
            <p className="mt-2 text-xs text-[#E6EEF2]/75">
              Recorre paso a paso qué esperar y consulta verificación operativa real antes de reservar.
            </p>
          </Link>

          <Link
            href="/together"
            className="rounded-3xl border border-white/10 bg-[#0f1b22]/75 p-6 transition hover:border-[#F2C894]"
          >
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#F2C894]">
              Adventure Together
            </p>
            <h2 className="mt-2 font-display text-xl font-bold text-white">
              Reserva en grupo y paga por separado
            </h2>
            <p className="mt-2 text-xs text-[#E6EEF2]/75">
              Comparte un enlace único para que cada participante registre sus datos y pague su cupo.
            </p>
          </Link>
        </div>
      </section>

      {/* SECCIÓN 03 — DOS UNIVERSOS DE AVENTURA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2C894]">
            Un solo ecosistema · Dos universos
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Elige tu elemento: tierra o cielo
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Link
            href="/cero-a-cien"
            className="group relative flex min-h-[400px] flex-col justify-between overflow-hidden rounded-3xl border border-[#C81D56]/35 bg-[#0f1b22] p-8 transition hover:border-[#C81D56]"
          >
            <img
              src="/images/demo/card-offroad.jpg"
              alt="Cero a Cien Academy visual conceptual"
              className="absolute inset-0 h-full w-full object-cover opacity-50 transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1116] via-[#0a1116]/60 to-transparent" />
            <div className="relative z-10 inline-flex w-fit rounded-xl bg-[#F7F7F7] px-3.5 py-2 shadow-lg">
              <img
                src="/images/brands/cero-a-cien-logo.jpg"
                alt="Cero a Cien Academy"
                className="h-8 w-auto object-contain"
              />
            </div>
            <div className="relative z-10">
              <span className="rounded-full bg-[#C81D56] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                Formación & Rutas
              </span>
              <h3 className="mt-4 font-display text-3xl font-bold text-white">
                Cero a Cien Academy
              </h3>
              <p className="mt-2 max-w-md text-sm text-[#E6EEF2]/90">
                Aprende, desarrolla confianza y descubre Colombia sobre dos ruedas. Desde tu primera vez hasta Off Road y rutas territoriales.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#F2C894]">
                Explorar universo Cero a Cien <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>

          <Link
            href="/skyfly"
            className="group relative flex min-h-[400px] flex-col justify-between overflow-hidden rounded-3xl border border-[#80268C]/45 bg-[#06070A] p-8 transition hover:border-[#80268C]"
          >
            <img
              src="/images/demo/hero-skyfly.jpg"
              alt="XKY FLY parapente visual conceptual"
              className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06070A] via-[#06070A]/50 to-transparent" />
            <div className="relative z-10 inline-flex w-fit rounded-xl border border-[#80268C]/40 bg-[#06070A] px-3.5 py-2 shadow-lg">
              <img
                src="/images/brands/xky-fly-logo.jpg"
                alt="XKY FLY"
                className="h-8 w-auto object-contain"
              />
            </div>
            <div className="relative z-10">
              <span className="rounded-full bg-[#80268C] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                Marketplace Aéreo
              </span>
              <h3 className="mt-4 font-display text-3xl font-bold text-white">
                XKY FLY
              </h3>
              <p className="mt-2 max-w-md text-sm text-[#E6EEF2]/90">
                Descubre Colombia desde el cielo. Vuelos tándem por voladero, horarios reales y pilotos habilitados bajo decisión operativa segura.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#60BEDA]">
                Explorar voladeros XKY FLY <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* SECCIÓN 03 — ADVENTURE FINDER */}
      <AdventureFinder />

      {/* SECCIÓN 04 — EXPERIENCIAS DESTACADAS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2C894]">
              Catálogo administrable (Borrador 2027)
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold">
              Experiencias y programas
            </h2>
          </div>
          <div className="flex gap-2 rounded-full border border-white/10 bg-[#0f1b22] p-1 text-xs">
            {[
              { id: "all", label: "Todas" },
              { id: "cero-a-cien", label: "Cero a Cien" },
              { id: "skyfly", label: "Skyfly" },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setBrandFilter(f.id as typeof brandFilter)}
                className={`rounded-full px-4 py-1.5 font-semibold transition ${
                  brandFilter === f.id
                    ? "bg-[#F2C894] text-[#0a1116]"
                    : "text-[#E6EEF2]/80 hover:text-white"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredExperiences.map((exp) => (
            <article
              key={exp.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0f1b22]/60 transition hover:border-[#F2C894]/40"
            >
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1116] via-transparent to-transparent" />
                  <div className="absolute left-3 top-3">
                    <PriceStatusBadge status={exp.priceStatus} />
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-[11px] text-[#F2C894]">
                    <span className="uppercase tracking-wider">{exp.category}</span>
                    <span className="text-[#E6EEF2]/70">{exp.level}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#F7F9FA]">
                    {exp.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#E6EEF2]/75">
                    {exp.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-white/10 p-5 pt-4">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#E6EEF2]/60">
                      Desde (Preliminar)
                    </p>
                    <p className="text-lg font-bold tabular-nums text-[#F7F9FA]">
                      {formatCop(exp.basePriceCop)}
                    </p>
                  </div>
                  <Link
                    href={
                      exp.brand === "skyfly"
                        ? "/skyfly/voladeros/san-felix"
                        : `/experiencias/${exp.slug}`
                    }
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-[#F2C894] hover:text-[#0a1116]"
                  >
                    Detalle <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECCIÓN 05 & 11 — LA TRANSFORMACIÓN Y TESTIMONIOS (Honestidad estricta) */}
      <section className="border-y border-white/10 bg-[#E6EEF2] py-20 text-[#0a1116]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#178FAF]">
                La Transformación · Sin historias inventadas
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
                Historias reales, verificadas y con consentimiento
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#178FAF]">
                Por política estricta del proyecto, en esta fase de prototipo no publicamos testimonios ficticios, reseñas inventadas ni cifras falsas de clientes. El módulo de administración CMS permitirá aprobar y publicar únicamente historias, fotos y videos reales con consentimiento explícito.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-full bg-[#0a1116] px-4 py-2 text-xs font-semibold text-[#F7F9FA]">
                  1. Primer contacto sin miedo
                </span>
                <span className="rounded-full bg-[#178FAF]/15 px-4 py-2 text-xs font-semibold text-[#0a1116]">
                  2. Primer vuelo en Colombia
                </span>
                <span className="rounded-full bg-[#178FAF]/15 px-4 py-2 text-xs font-semibold text-[#0a1116]">
                  3. Comunidad en ruta
                </span>
              </div>
            </div>
            <div className="rounded-3xl border border-[#178FAF]/20 bg-[#F7F9FA] p-6 shadow-sm lg:col-span-6">
              <div className="flex items-center justify-between border-b border-[#178FAF]/15 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#178FAF]">
                  Espacio reservado · Testimonios verificados
                </span>
                <span className="rounded-full bg-[#F2C894]/50 px-2.5 py-0.5 text-[10px] font-bold">
                  Pendiente material real
                </span>
              </div>
              <p className="mt-4 text-sm text-[#4b5b53]">
                Aquí se desplegarán los relatos reales de alumnos que aprendieron desde cero, pilotos y primeros vuelos aprobados desde el Adventure Command Center.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 06 — DESTINOS POR DESCUBRIR */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#60BEDA]">
              <MapPin className="h-4 w-4" /> Explorador Territorial
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold">
              Destinos y voladeros en Colombia
            </h2>
          </div>
          <p className="max-w-md text-xs text-[#E6EEF2]/70">
            Diferenciamos con claridad la operación piloto de San Félix frente a las ubicaciones objetivo de expansión 2027.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {FLYING_SITES_DEMO.map((site) => (
            <Link
              key={site.id}
              href={`/skyfly/voladeros/${site.slug}`}
              className="group rounded-2xl border border-white/10 bg-[#0f1b22]/60 p-4 transition hover:border-[#60BEDA]/50"
            >
              <div className="mb-3 flex items-center justify-between">
                <Mountain className="h-4 w-4 text-[#60BEDA]" />
                <OperationalStatusBadge status={site.operationalStatus} />
              </div>
              <h3 className="font-display text-lg font-bold text-white">{site.name}</h3>
              <p className="text-xs text-[#E6EEF2]/70">
                {site.city}, {site.department}
              </p>
              <p className="mt-3 text-xs font-semibold text-[#F2C894]">
                {formatCop(site.basePriceCop)}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* SECCIÓN 07 & 08 — ADVENTURE PASSPORT + REGALA UNA AVENTURA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-topo-dark p-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#F2C894]">
              <QrCode className="h-4 w-4" /> PWA Instalable · Cliente
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold">Adventure Passport</h2>
            <p className="mt-3 text-sm text-[#E6EEF2]/80">
              Gestiona tus reservas, visualiza el saldo de tus clases, desbloquea sellos territoriales de Antioquia A–Z y accede a tus recuerdos de vuelo en una sola aplicación móvil.
            </p>
            <Link
              href="/passport"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F2C894] px-6 py-3 text-xs font-bold text-[#0a1116]"
            >
              Abrir prototipo Passport <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-3xl border border-[#60BEDA]/25 bg-[#0f1b22] p-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#60BEDA]">
              <Gift className="h-4 w-4" /> Bonos y Regalos
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold">
              Hay regalos que se abren. Otros que se viven.
            </h2>
            <p className="mt-3 text-sm text-[#E6EEF2]/80">
              Regala una experiencia con fecha abierta, código único de redención, diseño personalizado y envío programado.
            </p>
            <Link
              href="/checkout?gift=1"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#60BEDA] px-6 py-3 text-xs font-bold text-[#60BEDA] hover:bg-[#60BEDA]/15"
            >
              Configurar bono de regalo <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECCIÓN 09 & 10 — COMUNIDAD & TIENDA */}
      <section className="border-t border-white/10 bg-[#0f1b22]/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#F2C894]">
                <Users className="h-4 w-4" /> Comunidad
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold">
                Club Motoaventurer@s & Costureros
              </h2>
              <div className="mt-6 space-y-3">
                {[
                  {
                    title: "Club Motoaventurer@s · $10.000/mes (Ref.)",
                    desc: "Tarifas preferenciales en Antioquia de la A a la Z ($30.000 vs $80.000) y beneficios configurables.",
                  },
                  {
                    title: "Costureros W (Exclusivo mujeres · Gratuito)",
                    desc: "Encuentros gratuitos de conversación, formación y conexión sobre dos ruedas.",
                  },
                  {
                    title: "Costureros M (Mixto · Gratuito)",
                    desc: "Plan de dos encuentros mensuales en total en fechas configurables + lista de espera.",
                  },
                ].map((c) => (
                  <div
                    key={c.title}
                    className="rounded-2xl border border-white/10 bg-[#0a1116]/80 p-4"
                  >
                    <h3 className="text-sm font-bold text-[#F7F9FA]">{c.title}</h3>
                    <p className="mt-1 text-xs text-[#E6EEF2]/75">{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#60BEDA]">
                    <ShoppingBag className="h-4 w-4" /> Tienda Oficial (Borrador)
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-bold">Mercancía</h2>
                </div>
                <Link href="/checkout?type=store" className="text-xs font-semibold text-[#F2C894] hover:underline">
                  Probar compra →
                </Link>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {STORE_PRODUCTS_DEMO.map((prod) => (
                  <div
                    key={prod.id}
                    className="rounded-2xl border border-white/10 bg-[#0a1116]/80 p-4"
                  >
                    <p className="text-[10px] uppercase tracking-wider text-[#F2C894]">
                      {prod.category}
                    </p>
                    <h3 className="mt-1 text-sm font-bold text-white">{prod.name}</h3>
                    <p className="mt-2 text-sm font-bold tabular-nums text-[#E6EEF2]">
                      {formatCop(prod.priceCop)}
                    </p>
                    <p className="mt-1 text-[10px] text-[#E6EEF2]/60">
                      Stock demo: {prod.stockDemo} uds
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 12 & 13 — FAQ Y CTA FINAL */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2C894]">
              Preguntas frecuentes
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold">Claridad antes de reservar</h2>
            <div className="mt-6 space-y-3">
              {FAQS_PUBLIC.map((item) => (
                <div
                  key={item.q}
                  className="rounded-2xl border border-white/10 bg-[#0f1b22]/50 p-5"
                >
                  <h3 className="text-sm font-bold text-[#F7F9FA]">{item.q}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#E6EEF2]/80">{item.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#F2C894]/30 bg-gradient-to-br from-[#0f1b22] to-[#0a1116] p-8 lg:col-span-5">
            <div>
              <Sparkles className="h-6 w-6 text-[#F2C894]" />
              <h2 className="mt-4 font-display text-3xl font-extrabold">
                Tu próxima historia empieza con un clic.
              </h2>
              <p className="mt-3 text-sm text-[#E6EEF2]/80">
                Explora el ecosistema completo o ingresa al Adventure Command Center para administrar tarifas, ciudades, voladeros y pilotos sin código.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3">
              <Link
                href="/checkout"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F2C894] px-6 py-3.5 text-xs font-bold text-[#0a1116]"
              >
                Probar flujo de reserva <Calendar className="h-4 w-4" />
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-xs font-bold text-white hover:bg-white/10"
              >
                Abrir Adventure Command Center <ShieldCheck className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
