"use client";

import React, { use } from "react";
import Link from "next/link";
import {
  MapPin,
  Star,
  Shield,
  Phone,
  Mail,
  Calendar,
  CheckCircle2,
  Share2,
  ChevronRight,
  ArrowLeft,
  Clock,
  Sparkles,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { DEMO_ORGANIZATIONS } from "@/lib/domain/marketplace";
import { EXPERIENCES_CATALOG } from "@/lib/data/demo-catalog";
import { formatCop } from "@/lib/domain/types";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ProviderPublicProfilePage({ params }: PageProps) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const org =
    DEMO_ORGANIZATIONS.find(
      (o) => o.slug === slug || slug.includes(o.slug) || o.slug.includes(slug)
    ) || DEMO_ORGANIZATIONS[0];

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context={`Página Pública Profesional del Proveedor · ${org.commercialName} (Verificado).`} />

      {/* Hero Cinematográfico de la Organización */}
      <div className="relative h-72 md:h-96 w-full border-b border-white/10 overflow-hidden">
        <img
          src={org.coverImageUrl}
          alt={org.commercialName}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1116] via-black/40 to-transparent" />

        <div className="absolute top-6 left-6">
          <Link
            href="/explore"
            className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-4 py-2 text-xs font-bold text-white backdrop-blur-md hover:bg-black"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver al Marketplace</span>
          </Link>
        </div>

        <div className="absolute bottom-6 left-6 right-6 mx-auto max-w-5xl flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              {org.verifiedBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full bg-[#DCCA8C] px-3 py-0.5 text-[10px] font-extrabold text-[#0a1116] uppercase tracking-wider"
                >
                  ✓ {badge}
                </span>
              ))}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold font-serif text-white">
              {org.commercialName}
            </h1>
            <p className="flex items-center gap-2 text-xs text-gray-300">
              <MapPin className="w-4 h-4 text-[#F2C894]" />
              <span>{org.city}</span>
              <span>·</span>
              <span className="flex items-center gap-1 text-[#F2C894] font-bold">
                <Star className="w-3.5 h-3.5 fill-[#F2C894]" />
                {org.ratingAverage} ({org.reviewsCount} reseñas verificadas)
              </span>
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => alert(`Enlace oficial copiado para compartir: https://rideorfly.co/providers/${org.slug}`)}
              className="rounded-full bg-white/10 hover:bg-white/20 p-2.5 backdrop-blur-md"
              title="Compartir página"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="mx-auto max-w-5xl px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Columna Izquierda: Información de la Organización */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-4 text-xs">
            <h3 className="font-bold text-sm font-serif text-[#F2C894]">Sobre este Proveedor</h3>
            <p className="text-gray-300 leading-relaxed">{org.bio}</p>

            <div className="border-t border-white/10 pt-4 space-y-2 text-gray-400">
              <p className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span>Póliza de Responsabilidad Civil Vigente</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#60BEDA]" />
                <span>Equipos e Instructores Certificados</span>
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-3 text-xs">
            <h4 className="font-bold text-sm font-serif">Contacto & Ubicación</h4>
            <p className="text-gray-400">Sede: {org.city}</p>
            <p className="text-gray-400">Canal directo: {org.phone}</p>
            <p className="text-[10px] text-gray-500 italic mt-2">
              Todas las reservas confirmadas se protegen mediante la garantía de Adventure Booking Protection.
            </p>
          </div>
        </div>

        {/* Columna Derecha: Catálogo de Servicios y Reservas */}
        <div className="md:col-span-2 space-y-6">
          <h2 className="text-xl font-bold font-serif">
            Experiencias Disponibles con {org.commercialName}
          </h2>

          <div className="space-y-4">
            {EXPERIENCES_CATALOG.slice(0, 3).map((exp) => (
              <div
                key={exp.id}
                className="rounded-3xl border border-white/10 bg-[#0f1b22] overflow-hidden flex flex-col sm:flex-row gap-4 p-4 shadow-lg hover:border-white/20 transition"
              >
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full sm:w-44 h-36 rounded-2xl object-cover shrink-0"
                />
                <div className="flex-1 flex flex-col justify-between text-xs space-y-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#F2C894]">
                      {exp.category} · {exp.durationSummary}
                    </span>
                    <h3 className="font-bold text-base font-serif text-white mt-0.5">
                      {exp.title}
                    </h3>
                    <p className="text-gray-400 line-clamp-2 mt-1">
                      {exp.shortTagline}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-2">
                    <div>
                      <span className="text-[10px] text-gray-500 block">Precio total por persona</span>
                      <span className="font-mono font-bold text-sm text-[#60BEDA]">
                        {exp.basePriceCop ? formatCop(exp.basePriceCop) : "Por definir"}
                      </span>
                    </div>

                    <Link
                      href="/checkout"
                      className="rounded-full bg-[#F2C894] px-4 py-2 font-bold text-xs text-[#0a1116] shadow hover:bg-white transition"
                    >
                      Reservar Ahora
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
