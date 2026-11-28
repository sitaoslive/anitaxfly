"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Wind,
  GraduationCap,
  Mountain,
  Users,
  ShoppingBag,
  Handshake,
  ArrowDown,
  Layers,
  Sparkles,
  Database,
  Share2,
  MessageSquare,
  Compass,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

export function MasterFlowVisualizer() {
  const [selectedNode, setSelectedNode] = useState<{
    id: string;
    title: string;
    subtitle: string;
    details: string;
    metrics: string;
    tables: string[];
    workflows: string[];
    link: string;
    linkLabel: string;
  } | null>(null);

  return (
    <div className="space-y-6">
      {/* Header explicativo */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <h2 className="text-xl font-bold font-serif text-white">Flujo Operativo Maestro Ecosistema</h2>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Topología interactiva de extremo a extremo: desde la gobernanza en Super Admin hasta el Adventure Passport del cliente.
          </p>
        </div>
        <div className="text-right">
          <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full font-bold">
            8 NIVELES INTEGRADOS · 100% CONECTADO
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* DIAGRAMA INTERACTIVO (COLS 1-7) */}
        <div className="lg:col-span-7 flex flex-col items-center space-y-4 max-w-xl mx-auto w-full">
          
          {/* NIVEL 1: SUPER ADMIN */}
          <button
            type="button"
            onClick={() =>
              setSelectedNode({
                id: "super_admin",
                title: "SUPER ADMIN COMMAND CENTER",
                subtitle: "Configura, supervisa, aprueba y dirige",
                details:
                  "El cerebro central para la fundadora. Gestiona el Business Inbox de excepciones, invita colaboradores en 30 segundos, supervisa comisiones, aprueba nuevos proveedores y monitorea la salud operacional del negocio.",
                metrics: "3 Tareas Inbox · 9 Áreas Operativas · $125M GMV",
                tables: ["users", "user_roles", "business_inbox_tasks", "organization_invitations", "audit_logs"],
                workflows: ["N8N-360: Universal invitations", "N8N-375: Integrity audits"],
                link: "/admin/super",
                linkLabel: "Abrir Super Admin Command Center",
              })
            }
            className="w-full text-center p-5 rounded-2xl bg-gradient-to-r from-[#172B21] via-[#1c382a] to-[#172B21] border border-[#DCCA8C]/30 shadow-xl hover:border-[#DCCA8C] transition group cursor-pointer"
          >
            <h3 className="text-base font-extrabold tracking-wider text-white font-serif group-hover:text-[#DCCA8C] transition">
              SUPER ADMIN
            </h3>
            <p className="text-xs text-emerald-200/80 mt-1">
              Configura, supervisa, aprueba y dirige
            </p>
          </button>

          {/* Flecha 1 */}
          <div className="flex items-center justify-center text-emerald-400/60">
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </div>

          {/* NIVEL 2: 6 ACTORES / ROLES */}
          <div className="w-full grid grid-cols-3 gap-2.5">
            {[
              { id: "pilotos", title: "Pilotos", icon: Wind, desc: "Tándem & Acrobacia Skyfly" },
              { id: "instructores", title: "Instructores", icon: GraduationCap, desc: "Academia Cero a Cien" },
              { id: "guias", title: "Guías", icon: Mountain, desc: "Líderes de Ruta & Tours" },
              { id: "clubes", title: "Clubes", icon: Users, desc: "Comunidades de Riders" },
              { id: "marcas", title: "Marcas", icon: ShoppingBag, desc: "Equipamiento & Indumentaria" },
              { id: "sponsors", title: "Sponsors", icon: Handshake, desc: "Patrocinadores Comerciales" },
            ].map((actor) => {
              const Icon = actor.icon;
              return (
                <button
                  key={actor.id}
                  type="button"
                  onClick={() =>
                    setSelectedNode({
                      id: actor.id,
                      title: `ROL OPERATIVO: ${actor.title.toUpperCase()}`,
                      subtitle: actor.desc,
                      details: `Actores verificados del ecosistema. Cuentan con credenciales validadas, pólizas al día y portales dedicados en Provider OS o Brand OS con liquidaciones transparentes.`,
                      metrics: "Onboarding digital · Licencias FAI/RNT · Seguros vigentes",
                      tables: ["organizations", "organization_members", "provider_profiles"],
                      workflows: ["N8N-296: Provider registration", "GHL-206: Provider welcome"],
                      link: "/become-a-provider",
                      linkLabel: "Ver Onboarding de Proveedores",
                    })
                  }
                  className="p-3 rounded-xl bg-[#0f1b22] border border-white/10 hover:border-[#DCCA8C]/50 hover:bg-[#14232c] transition flex flex-col items-center justify-center text-center gap-1.5 cursor-pointer group"
                >
                  <Icon className="w-4 h-4 text-[#DCCA8C] group-hover:scale-110 transition" />
                  <span className="text-xs font-bold text-gray-200">{actor.title}</span>
                </button>
              );
            })}
          </div>

          {/* Flecha 2 */}
          <div className="flex items-center justify-center text-emerald-400/60">
            <ArrowDown className="w-4 h-4" />
          </div>

          {/* NIVEL 3: ONBOARDING + PUBLISHING ENGINE */}
          <button
            type="button"
            onClick={() =>
              setSelectedNode({
                id: "onboarding_publishing",
                title: "ONBOARDING + PUBLISHING ENGINE",
                subtitle: "Perfiles, productos, tours, cursos, paquetes y experiencias",
                details:
                  "Motor automatizado de publicación. Convierte solicitudes en fichas aprobadas con galerías fotográficas, cálculo de comisiones, cupos y requisitos.",
                metrics: "12 Tours Activos · 48 Productos en Tienda · 15 Flotas de Test Ride",
                tables: ["experiences", "tour_itineraries", "commercial_products", "experience_addons"],
                workflows: ["N8N-310: Tour publication", "GHL-220: Pre-experience checklist"],
                link: "/tours",
                linkLabel: "Explorar Tours e Itinerarios Publicados",
              })
            }
            className="w-full text-center p-3.5 rounded-2xl bg-[#0f1b22] border border-white/15 hover:border-emerald-400 transition cursor-pointer"
          >
            <h4 className="text-xs font-extrabold text-white tracking-wide">
              Onboarding + Publishing Engine
            </h4>
            <p className="text-[11px] text-gray-400 mt-0.5">
              Perfiles, productos, tours, cursos, paquetes y experiencias
            </p>
          </button>

          {/* Flecha 3 */}
          <div className="flex items-center justify-center text-emerald-400/60">
            <ArrowDown className="w-4 h-4" />
          </div>

          {/* NIVEL 4: DUAL UNIVERSE [ RIDE ] & [ FLY ] */}
          <div className="w-full grid grid-cols-2 gap-3">
            {/* RIDE */}
            <Link
              href="/ride"
              className="relative h-44 rounded-2xl overflow-hidden border border-[#F2C894]/30 group hover:border-[#F2C894] transition shadow-lg flex flex-col justify-end p-4"
              style={{
                backgroundImage: `linear-gradient(to top, rgba(10,17,22,0.95), rgba(10,17,22,0.2)), url('/images/cero-a-cien/cero-a-cien-pilot.jpg')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-[#F2C894] text-[#0a1116] font-extrabold text-[9px] uppercase tracking-wider">
                Universo Moto
              </div>
              <div className="relative z-10 text-left">
                <h4 className="text-lg font-extrabold font-serif text-white tracking-wider group-hover:text-[#F2C894] transition">
                  RIDE
                </h4>
                <p className="text-[11px] text-gray-300">Cero a Cien Academy & Travesías</p>
              </div>
            </Link>

            {/* FLY */}
            <Link
              href="/fly"
              className="relative h-44 rounded-2xl overflow-hidden border border-[#60BEDA]/30 group hover:border-[#60BEDA] transition shadow-lg flex flex-col justify-end p-4"
              style={{
                backgroundImage: `linear-gradient(to top, rgba(10,17,22,0.95), rgba(10,17,22,0.2)), url('/images/cero-a-cien/skyfly-pilot.jpg')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-[#60BEDA] text-[#0a1116] font-extrabold text-[9px] uppercase tracking-wider">
                Universo Vuelo
              </div>
              <div className="relative z-10 text-left">
                <h4 className="text-lg font-extrabold font-serif text-white tracking-wider group-hover:text-[#60BEDA] transition">
                  FLY
                </h4>
                <p className="text-[11px] text-gray-300">Skyfly Paragliding & Cursos FAI</p>
              </div>
            </Link>
          </div>

          {/* Flecha 4 */}
          <div className="flex items-center justify-center text-emerald-400/60">
            <ArrowDown className="w-4 h-4" />
          </div>

          {/* NIVEL 5: BOOKING + SMART UPSELLS */}
          <button
            type="button"
            onClick={() =>
              setSelectedNode({
                id: "booking_upsells",
                title: "BOOKING + SMART UPSELLS",
                subtitle: "Disponibilidad, participantes, requisitos, pagos y extras",
                details:
                  "Motor de reservas atómico con bloqueo temporal de slots contra sobreventas. Permite agregar complementos (fotos 4K, video 360, transporte y seguro de rescate) en una sola transacción o como compra posterior.",
                metrics: "Transacciones con Lock atómico · Carrito unificado · Cero overbooking",
                tables: ["bookings", "booking_participants", "booking_addons", "payments"],
                workflows: ["N8N-320: Upsell fulfillment", "GHL-215: Package upselling"],
                link: "/explore",
                linkLabel: "Ver Catálogo y Motor de Reservas",
              })
            }
            className="w-full text-center p-3.5 rounded-2xl bg-[#0f1b22] border border-white/15 hover:border-emerald-400 transition cursor-pointer"
          >
            <h4 className="text-xs font-extrabold text-white tracking-wide">
              Booking + Smart Upsells
            </h4>
            <p className="text-[11px] text-gray-400 mt-0.5">
              Disponibilidad, participantes, requisitos, pagos y extras
            </p>
          </button>

          {/* Flecha 5 */}
          <div className="flex items-center justify-center text-emerald-400/60">
            <ArrowDown className="w-4 h-4" />
          </div>

          {/* NIVEL 6: ADVENTURE CORE */}
          <button
            type="button"
            onClick={() =>
              setSelectedNode({
                id: "adventure_core",
                title: "ADVENTURE CORE",
                subtitle: "Backend - Supabase - Comisiones - Seguridad - Auditoría",
                details:
                  "El núcleo transaccional en Postgres con Row Level Security (RLS). Garantiza split payments (15% orgánico vs 8% referido), libro contable inmutable, trazabilidad de eventos y cumplimiento de la Ley 1581.",
                metrics: "RLS Activo · Ledger Inmutable · Segregación Médica Estricta",
                tables: ["financial_ledger_entries", "settlement_batches", "restricted_health_records", "outbox_events"],
                workflows: ["N8N-350: Health data isolation", "N8N-370: Event outbox dispatcher"],
                link: "/admin/revenue",
                linkLabel: "Inspeccionar Adventure Core & Revenue Intelligence",
              })
            }
            className="w-full text-center p-4 rounded-2xl bg-[#111f26] border border-white/20 hover:border-[#DCCA8C] transition cursor-pointer shadow-md"
          >
            <h4 className="text-xs font-extrabold text-[#DCCA8C] tracking-wide font-serif">
              Adventure Core
            </h4>
            <p className="text-[11px] text-gray-300 mt-0.5">
              Backend - Supabase - Comisiones - Seguridad - Auditoría
            </p>
          </button>

          {/* Flecha 6 */}
          <div className="flex items-center justify-center text-emerald-400/60">
            <ArrowDown className="w-4 h-4" />
          </div>

          {/* NIVEL 7: 3 INTEGRACIONES [ n8n ] [ WhatsApp ] [ GHL ] */}
          <div className="w-full grid grid-cols-3 gap-2.5">
            {[
              {
                id: "n8n",
                title: "n8n",
                desc: "Motor de Automatización & Webhooks",
                workflows: "N8N-296 a N8N-375 (80 Workflows)",
                tables: ["outbox_events"],
              },
              {
                id: "whatsapp",
                title: "WhatsApp",
                desc: "Meta Cloud API & Bot Asistente",
                workflows: "Handshake oficial, reservas, alertas",
                tables: ["whatsapp_conversations"],
              },
              {
                id: "ghl",
                title: "GHL",
                desc: "GoHighLevel CRM & Retención",
                workflows: "GHL-206 a GHL-250 (45 Campañas)",
                tables: ["customers", "marketing_leads"],
              },
            ].map((integ) => (
              <button
                key={integ.id}
                type="button"
                onClick={() =>
                  setSelectedNode({
                    id: integ.id,
                    title: `INTEGRACIÓN: ${integ.title.toUpperCase()}`,
                    subtitle: integ.desc,
                    details: `Conexión asíncrona segura. Cada evento en la plataforma se emite a la cola 'outbox_events' y se despacha de forma idempotente con reintentos automáticos.`,
                    metrics: integ.workflows,
                    tables: integ.tables,
                    workflows: [integ.workflows],
                    link: "/admin/super",
                    linkLabel: "Ver Monitor de Integraciones",
                  })
                }
                className="p-3 rounded-xl bg-[#0f1b22] border border-white/10 hover:border-emerald-400 transition flex flex-col items-center justify-center text-center gap-1 cursor-pointer group"
              >
                <span className="text-xs font-mono font-bold text-emerald-400 group-hover:scale-110 transition">
                  {integ.title}
                </span>
                <span className="text-[10px] text-gray-400">{integ.desc.split("&")[0]}</span>
              </button>
            ))}
          </div>

          {/* Flecha 7 */}
          <div className="flex items-center justify-center text-emerald-400/60">
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </div>

          {/* NIVEL 8: ADVENTURE PASSPORT */}
          <Link
            href="/passport"
            className="w-full text-center p-5 rounded-2xl bg-gradient-to-r from-[#172B21] via-[#1f3f2d] to-[#172B21] border border-[#DCCA8C]/40 shadow-xl hover:border-[#DCCA8C] transition group cursor-pointer block"
          >
            <h3 className="text-base font-extrabold tracking-wider text-white font-serif group-hover:text-[#DCCA8C] transition">
              ADVENTURE PASSPORT 3.0
            </h3>
            <p className="text-xs text-emerald-200/80 mt-1">
              Compras, reservas, preparación, experiencias, beneficios y fidelización
            </p>
          </Link>
        </div>

        {/* DETALLE LATERAL DEL NODO SELECCIONADO (COLS 8-12) */}
        <div className="lg:col-span-5 sticky top-24">
          {selectedNode ? (
            <div className="rounded-3xl border border-white/15 bg-[#0f1b22] p-6 text-xs space-y-5 shadow-2xl backdrop-blur-xl">
              <div className="flex justify-between items-start border-b border-white/10 pb-4">
                <div>
                  <span className="text-[10px] font-mono text-[#DCCA8C] uppercase font-bold tracking-wider">
                    Inspección de Nodo Activo
                  </span>
                  <h3 className="text-base font-bold font-serif text-white mt-1">
                    {selectedNode.title}
                  </h3>
                  <p className="text-gray-400 text-[11px]">{selectedNode.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedNode(null)}
                  className="text-gray-400 hover:text-white text-sm"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-2">
                <span className="font-bold text-gray-300">Propósito & Arquitectura:</span>
                <p className="text-gray-300 leading-relaxed text-[11px]">
                  {selectedNode.details}
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-black/40 border border-white/5 space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase">Métricas & Salud:</span>
                <p className="text-emerald-400 font-mono font-bold text-xs">{selectedNode.metrics}</p>
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] text-gray-400 font-bold uppercase">Tablas Supabase Conectadas:</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedNode.tables.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 font-mono text-[10px] text-gray-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] text-gray-400 font-bold uppercase">Workflows & Eventos:</span>
                <ul className="space-y-1 text-[11px] text-gray-300">
                  {selectedNode.workflows.map((wf) => (
                    <li key={wf} className="flex items-center gap-1.5">
                      <ChevronRight className="w-3 h-3 text-[#DCCA8C]" />
                      <span>{wf}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/10 pt-4">
                <Link
                  href={selectedNode.link}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#F2C894] text-[#0a1116] font-bold text-xs shadow-lg hover:bg-white transition"
                >
                  <span>{selectedNode.linkLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/50 p-8 text-center text-xs space-y-3">
              <Compass className="w-10 h-10 text-[#DCCA8C]/60 mx-auto animate-spin-slow" />
              <h4 className="text-sm font-bold text-white font-serif">Explora el Diagrama Activo</h4>
              <p className="text-gray-400 text-[11px] max-w-xs mx-auto">
                Haz clic en cualquier bloque o actor del diagrama para inspeccionar su rol, tablas en Supabase, automatizaciones y métricas en vivo.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
