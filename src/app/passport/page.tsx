"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Compass,
  CalendarCheck,
  Award,
  User,
  Home as HomeIcon,
  Sparkles,
  QrCode,
  Bot,
  MapPin,
  Clock,
  Shield,
  Gift,
  Search,
  Filter,
  Flame,
  CheckCircle2,
  Lock,
  ChevronRight,
  Star,
  Users,
  Wrench,
  Plane,
  Heart,
  Share2,
  Calendar,
  Zap,
  Tag,
  AlertCircle,
  HelpCircle,
  PhoneCall,
  Bell,
  Eye,
  Sliders,
  DollarSign,
  Layers,
  ArrowRight,
  BookOpen,
  Camera,
  Check,
  Bookmark,
  Volume2,
  VolumeX,
  Gauge,
  Navigation,
  ExternalLink,
  ChevronUp,
} from "lucide-react";

import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { LiveBookingsDispatchPanel } from "@/components/ops/LiveBookingsDispatchPanel";
import { EXPERIENCES_CATALOG } from "@/lib/data/demo-catalog";
import { formatCop } from "@/lib/domain/types";
import {
  DEMO_PERSONAS,
  DemoPersonaId,
  computeLoyaltyBalance,
  LoyaltyTransaction,
  Motorcycle,
  PartnerBenefit,
  TripPlan,
} from "@/lib/domain/passport-3-0";
import {
  INITIAL_GARAGE_MOTORCYCLES,
  INITIAL_PARTNER_PERKS,
  INITIAL_TRIP_PLANS,
  COMMUNITY_CLUBS_DATA,
} from "@/lib/data/passport-3-0-catalog";

type MainTab = "inicio" | "explorar" | "aventuras" | "historia" | "perfil";

type HistoriaSubTab =
  | "passport"
  | "garage"
  | "flight_log"
  | "wrapped"
  | "capsule"
  | "dna";

type ExplorarSubTab = "marketplace" | "radar" | "feed" | "planner" | "clubs" | "calendar" | "academy";

export default function AdventurePassport3WowPage() {
  const [activeTab, setActiveTab] = useState<MainTab>("inicio");
  const [explorarSubTab, setExplorarSubTab] = useState<ExplorarSubTab>("marketplace");
  const [historiaSubTab, setHistoriaSubTab] = useState<HistoriaSubTab>("passport");
  const [selectedPersonaId, setSelectedPersonaId] = useState<DemoPersonaId>("moto_beginner");
  const [adventureLiveActive, setAdventureLiveActive] = useState(false);
  const [editorialTheme, setEditorialTheme] = useState<"warm_light" | "cinematic_dark">("warm_light");

  const persona = DEMO_PERSONAS[selectedPersonaId];

  // Loyalty & Rewards State
  const [loyaltyTransactions] = useState<LoyaltyTransaction[]>([
    {
      id: "tx-1",
      userId: "u1",
      points: 250,
      type: "earned_booking",
      referenceId: "BK-CAC-104",
      notes: "Reserva Experiencia Cero a Cien",
      createdAt: "2026-11-20",
    },
    {
      id: "tx-2",
      userId: "u1",
      points: 100,
      type: "earned_referral",
      referenceId: "REF-CAMILA",
      notes: "Referido confirmado",
      createdAt: "2026-11-22",
    },
  ]);
  const loyaltyStatus = computeLoyaltyBalance(loyaltyTransactions);

  // Radar & Search
  const [radarSearch, setRadarSearch] = useState("");
  const [radarCategory, setRadarCategory] = useState<string>("all");
  const [radarViewMode, setRadarViewMode] = useState<"cards" | "map">("cards");

  // Garage State con Odómetro en vivo
  const [garageMotorcycles, setGarageMotorcycles] = useState<Motorcycle[]>(INITIAL_GARAGE_MOTORCYCLES);
  const [odoKm, setOdoKm] = useState<number>(8450);

  // Copilot 3.0 Contextual & Flotante
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [copilotMessages, setCopilotMessages] = useState<Array<{ sender: "user" | "copilot"; text: string; actionCta?: string }>>([
    {
      sender: "copilot",
      text: "¡Hola! Soy tu Adventure Concierge 3.0. Te asisto con recomendaciones de ruta, clima en voladeros, control de habilidades y reservas sin fricción.",
      actionCta: "¿Qué aventuras me recomiendas este fin de semana?",
    },
  ]);
  const [copilotInput, setCopilotInput] = useState("");

  // Favoritos & Notificaciones
  const [favoriteExperienceIds, setFavoriteExperienceIds] = useState<string[]>(["exp-cac-01"]);
  const [notificationTrayOpen, setNotificationTrayOpen] = useState(false);

  // Cápsula del tiempo interactiva
  const [capsuleUnlocked, setCapsuleUnlocked] = useState(false);

  // Toggle Favorito
  const toggleFavorite = (id: string) => {
    setFavoriteExperienceIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // Enviar mensaje a Copilot
  const handleSendCopilot = (promptText?: string) => {
    const textToSend = promptText || copilotInput;
    if (!textToSend.trim()) return;

    setCopilotMessages((prev) => [...prev, { sender: "user", text: textToSend }]);
    setCopilotInput("");

    setTimeout(() => {
      let reply = "Estoy revisando el ecosistema oficial en tiempo real. ";
      let actionCta: string | undefined;

      if (textToSend.toLowerCase().includes("fin de semana")) {
        reply = "Para este fin de semana hay 4 cupos disponibles en Experiencia Cero a Cien (Pista Medellín) y clima óptimo para vuelo tándem en San Félix el domingo temprano.";
        actionCta = "Ver catálogo en Explorar";
      } else if (textToSend.toLowerCase().includes("saldo") || textToSend.toLowerCase().includes("puntos")) {
        reply = `Tienes ${loyaltyStatus.balance} puntos acumulados en nivel ${loyaltyStatus.currentLevel.name}. Tienes 2 sesiones de academia disponibles para agendar.`;
        actionCta = "Ir a Mis Aventuras";
      } else if (textToSend.toLowerCase().includes("clima")) {
        reply = "Voladero San Félix reporta vientos de 13 km/h con visibilidad completa. La decisión final de despegue la certifica tu piloto al llegar.";
      } else {
        reply = "He adaptado tus recomendaciones según tu perfil Adventure DNA. Te sugiero explorar 'Costurero W' y 'Rutas Territoriales'.";
        actionCta = "Explorar Clubes";
      }

      setCopilotMessages((prev) => [...prev, { sender: "copilot", text: reply, actionCta }]);
    }, 500);
  };

  const filteredExperiences = useMemo(() => {
    return EXPERIENCES_CATALOG.filter((item) => {
      const matchSearch =
        item.title.toLowerCase().includes(radarSearch.toLowerCase()) ||
        item.city.toLowerCase().includes(radarSearch.toLowerCase()) ||
        item.category.toLowerCase().includes(radarSearch.toLowerCase());
      const matchCat = radarCategory === "all" || item.brand === radarCategory;
      return matchSearch && matchCat;
    });
  }, [radarSearch, radarCategory]);

  const isDark = editorialTheme === "cinematic_dark";
  const bgClass = isDark ? "bg-[#18211C] text-[#FCFBF7]" : "bg-[#F5F3EC] text-[#18211C]";
  const cardBgClass = isDark ? "bg-[#172B21]/90 border-[#344B38]" : "bg-[#FCFBF7] border-[#DDE7D8]";
  const textMutedClass = isDark ? "text-[#DDE7D8]/80" : "text-[#344B38]/85";
  const headerBgClass = isDark ? "bg-[#18211C]/90 border-[#344B38]" : "bg-[#FCFBF7]/90 border-[#DDE7D8]";

  return (
    <div className={`min-h-screen ${bgClass} pb-28 font-sans transition-colors duration-300 relative`}>
      <DemoDisclaimerStrip context="Adventure Passport 3.0 · Experiencia Cinematográfica Wow, Smart Home, Garage, Diario de Vuelo y Fidelización." />

      <div className="mx-auto min-h-[calc(100vh-34px)] max-w-md border-x border-[#DDE7D8]/30 shadow-2xl relative">
        
        {/* HEADER SUPERIOR CON EFECTO VIDRIO EDITORIAL */}
        <div className={`sticky top-0 z-40 flex items-center justify-between border-b px-4 py-3 backdrop-blur-md ${headerBgClass}`}>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#172B21] to-[#344B38] text-[#DCCA8C] font-extrabold text-xs shadow-md border border-[#DCCA8C]/30">
              3.0
            </div>
            <div>
              <p className="text-[10px] font-extrabold tracking-widest uppercase text-[#344B38] dark:text-[#A8D4E8]">
                Passport · Ride or Fly
              </p>
              <h1 className="text-sm font-bold tracking-tight">{persona.name}</h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedPersonaId}
              onChange={(e) => setSelectedPersonaId(e.target.value as DemoPersonaId)}
              className="text-[10px] font-semibold rounded-xl bg-black/5 dark:bg-white/10 px-2 py-1.5 border border-black/10 dark:border-white/10 focus:outline-none"
              title="Cambiar persona de prueba"
            >
              <option value="moto_beginner">Mateo (Principiante Moto)</option>
              <option value="new_customer">Camila (Cliente Nuevo)</option>
              <option value="skyfly_passenger">Valentina (Vuelo Tándem)</option>
              <option value="active_student">Daniela (Alumna Activa)</option>
              <option value="plus_member">Sebastián (Miembro Plus)</option>
              <option value="club_member">Carolina (Líder Club)</option>
              <option value="recurring_legend">Nicolás (Leyenda 3.0)</option>
            </select>

            <button
              type="button"
              onClick={() => setEditorialTheme(isDark ? "warm_light" : "cinematic_dark")}
              className="p-1.5 rounded-xl border border-black/10 dark:border-white/10 text-xs hover:bg-black/5 dark:hover:bg-white/10 transition"
              title="Alternar entre modo editorial cálido y modo nocturno cinematográfico"
            >
              {isDark ? "☀️" : "🌙"}
            </button>

            <button
              type="button"
              onClick={() => setNotificationTrayOpen(!notificationTrayOpen)}
              className="relative p-1.5 rounded-xl border border-black/10 dark:border-white/10 text-xs hover:bg-black/5 dark:hover:bg-white/10 transition"
              title="Centro de notificaciones"
            >
              <Bell className="w-4 h-4 text-[#172B21] dark:text-[#DCCA8C]" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#DCCA8C] animate-pulse" />
            </button>
          </div>
        </div>

        {/* BANDEJA DE NOTIFICACIONES */}
        {notificationTrayOpen && (
          <div className="p-4 mx-4 mt-2 rounded-3xl border border-[#DCCA8C]/40 bg-[#FCFBF7] dark:bg-[#172B21] shadow-2xl z-30 text-xs space-y-2.5 animate-fadeIn">
            <div className="flex items-center justify-between font-bold border-b border-black/10 dark:border-white/10 pb-2">
              <span className="font-serif">Actividad Reciente</span>
              <button
                type="button"
                onClick={() => setNotificationTrayOpen(false)}
                className="text-[10px] text-red-500 font-bold"
              >
                Cerrar
              </button>
            </div>
            <div className="space-y-2 text-[11px]">
              <div className="p-2.5 rounded-2xl bg-black/5 dark:bg-white/5 flex gap-2.5 items-center">
                <Shield className="w-4 h-4 text-[#344B38] dark:text-[#A8D4E8] shrink-0" />
                <div>
                  <p className="font-bold">Token Check-in Seguro generado</p>
                  <p className="text-[10px] opacity-75">Válido para tu llegada a pista.</p>
                </div>
              </div>
              <div className="p-2.5 rounded-2xl bg-black/5 dark:bg-white/5 flex gap-2.5 items-center">
                <Gift className="w-4 h-4 text-[#DCCA8C] shrink-0" />
                <div>
                  <p className="font-bold">+100 Puntos Explorer acreditados</p>
                  <p className="text-[10px] opacity-75">Por completar tu primera práctica.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CONTENIDO PRINCIPAL SEGÚN TAB */}
        <main className="p-4 space-y-6">

          {/* 1. SMART HOME */}
          {activeTab === "inicio" && (
            <div className="space-y-5 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#344B38] dark:text-[#A8D4E8]">
                    Adventure Passport 3.0
                  </span>
                  <h2 className="text-xl font-bold font-serif tracking-tight mt-0.5">
                    ¿Hacia dónde te lleva hoy el instinto?
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setAdventureLiveActive(!adventureLiveActive)}
                  className={`px-3 py-1.5 rounded-full text-[10px] font-bold border transition ${
                    adventureLiveActive
                      ? "bg-[#DCCA8C] text-[#18211C] border-[#DCCA8C] shadow-lg animate-pulse-glow"
                      : "border-[#344B38]/30 dark:border-white/20"
                  }`}
                >
                  {adventureLiveActive ? "⚡ MODO LIVE ACTIVO" : "Modo Live"}
                </button>
              </div>

              {/* LIVE BOOKINGS, QR CODES, 4K MEDIA & ORDER TRACKING */}
              <LiveBookingsDispatchPanel role="customer" compact />

              {/* HERO DINÁMICO */}
              {adventureLiveActive ? (
                <div className="rounded-3xl border border-[#DCCA8C] bg-gradient-to-br from-[#172B21] via-[#344B38] to-[#18211C] p-5 text-[#FCFBF7] shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#DCCA8C]/10 rounded-full blur-2xl pointer-events-none" />
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#DCCA8C] px-3 py-0.5 text-[10px] font-extrabold text-[#18211C] uppercase tracking-wider">
                      Día de tu Aventura · En Vivo
                    </span>
                    <span className="text-xs font-mono text-[#A8D4E8]">Hoy 09:00 a. m.</span>
                  </div>

                  <h3 className="mt-3 text-2xl font-bold font-serif">Experiencia Cero a Cien</h3>
                  <p className="text-xs text-[#DDE7D8] mt-1">
                    Sede Pista Escuela Medellín · Instructor Asignado: Carlos Rendón
                  </p>

                  <div className="mt-4 rounded-2xl bg-[#FCFBF7] p-4 text-[#18211C] flex items-center justify-between shadow-inner">
                    <div className="flex items-center gap-3">
                      <QrCode className="w-10 h-10 text-[#172B21]" />
                      <div>
                        <p className="text-xs font-extrabold uppercase tracking-wide">Pase Check-in Seguro</p>
                        <p className="font-mono text-xs text-[#344B38]">AOS-TOKEN-9081 (Cifrado)</p>
                        <p className="text-[10px] text-gray-500">Sin datos sensibles expuestos</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#DDE7D8] text-[#172B21]">
                      Listo
                    </span>
                  </div>

                  <div className="mt-4 border-t border-white/10 pt-3 text-xs space-y-1.5">
                    <p className="font-bold text-[11px] text-[#DCCA8C]">Checklist de Salida:</p>
                    <div className="flex items-center gap-2 text-[11px]">
                      <Check className="w-3.5 h-3.5 text-[#DCCA8C]" />
                      <span>Calzado cerrado de suela firme y pantalón grueso</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px]">
                      <Check className="w-3.5 h-3.5 text-[#DCCA8C]" />
                      <span>Llegar 15 minutos antes para hidratación y charla técnica</span>
                    </div>
                    <p className="text-[10px] text-[#DDE7D8]/60 mt-1 italic">
                      Por seguridad vial, no uses el teléfono mientras conduces.
                    </p>
                  </div>
                </div>
              ) : persona.heroScenario === "with_upcoming" && persona.upcomingBooking ? (
                <div className={`rounded-3xl border overflow-hidden shadow-xl ${cardBgClass} group`}>
                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      src={persona.upcomingBooking.image}
                      alt={persona.upcomingBooking.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span className="rounded-full bg-[#DCCA8C] px-3 py-1 text-[10px] font-extrabold text-[#18211C] uppercase tracking-wider shadow">
                        En {persona.upcomingBooking.daysCountdown} días
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <h3 className="text-xl font-bold font-serif leading-tight">
                        {persona.upcomingBooking.title}
                      </h3>
                      <p className="text-xs text-[#DDE7D8] flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3" /> {persona.upcomingBooking.venue}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold">{persona.upcomingBooking.dateLabel}</p>
                      <p className={`text-[11px] ${textMutedClass}`}>{persona.upcomingBooking.timeLabel}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab("aventuras")}
                      className="px-4 py-2 rounded-full bg-[#172B21] dark:bg-[#DCCA8C] text-[#FCFBF7] dark:text-[#18211C] font-bold text-xs shadow hover:scale-105 transition"
                    >
                      Preparar Aventura
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-3xl border border-[#DCCA8C]/40 bg-gradient-to-br from-[#172B21] to-[#344B38] p-6 text-[#FCFBF7] shadow-xl relative overflow-hidden">
                  <span className="rounded-full bg-[#DCCA8C] px-3 py-0.5 text-[10px] font-extrabold text-[#18211C] uppercase tracking-wider">
                    Descubre Colombia
                  </span>
                  <h3 className="mt-3 text-2xl font-bold font-serif leading-tight">
                    El cielo de San Félix o las pistas de Antioquia te esperan
                  </h3>
                  <p className="text-xs text-[#DDE7D8] mt-2 leading-relaxed">
                    Aprende moto desde cero, planea una rodada con amigos o vuela en parapente con pilotos certificados.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("explorar");
                      setExplorarSubTab("marketplace");
                    }}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#DCCA8C] px-5 py-2.5 text-xs font-extrabold text-[#18211C] shadow hover:bg-white transition"
                  >
                    <span>Explorar catálogo 2027</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* ACCESOS RÁPIDOS */}
              <div>
                <p className={`text-[11px] font-bold uppercase tracking-wider mb-2.5 ${textMutedClass}`}>
                  Accesos Inmediatos
                </p>
                <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-bold">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("explorar");
                      setRadarCategory("cero-a-cien");
                    }}
                    className={`p-3 rounded-2xl border flex flex-col items-center gap-1.5 transition ${cardBgClass} hover:border-[#172B21] shadow-sm`}
                  >
                    <span className="text-xl">🏍️</span>
                    <span>Ride</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("explorar");
                      setRadarCategory("skyfly");
                    }}
                    className={`p-3 rounded-2xl border flex flex-col items-center gap-1.5 transition ${cardBgClass} hover:border-[#172B21] shadow-sm`}
                  >
                    <span className="text-xl">🪂</span>
                    <span>Fly</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("explorar");
                      setExplorarSubTab("academy");
                    }}
                    className={`p-3 rounded-2xl border flex flex-col items-center gap-1.5 transition ${cardBgClass} hover:border-[#172B21] shadow-sm`}
                  >
                    <span className="text-xl">🎓</span>
                    <span>Cursos</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("perfil");
                    }}
                    className={`p-3 rounded-2xl border flex flex-col items-center gap-1.5 transition ${cardBgClass} hover:border-[#172B21] shadow-sm`}
                  >
                    <span className="text-xl">🎁</span>
                    <span>Beneficios</span>
                  </button>
                </div>
              </div>

              {/* RADAR DE FIN DE SEMANA */}
              <div className={`p-5 rounded-3xl border shadow-sm ${cardBgClass}`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
                    <h3 className="font-bold text-sm font-serif">Este fin de semana en Medellín</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("explorar");
                      setExplorarSubTab("radar");
                    }}
                    className="text-[11px] font-bold text-[#172B21] dark:text-[#DCCA8C]"
                  >
                    Ver Radar →
                  </button>
                </div>

                <div className="space-y-2.5">
                  {EXPERIENCES_CATALOG.slice(0, 2).map((exp) => (
                    <div
                      key={exp.id}
                      className="p-3 rounded-2xl bg-black/5 dark:bg-white/5 flex items-center justify-between text-xs"
                    >
                      <div>
                        <p className="font-bold">{exp.title}</p>
                        <p className={`text-[10px] ${textMutedClass}`}>{exp.city} · {exp.durationSummary}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-xs text-[#172B21] dark:text-[#DCCA8C]">
                          {exp.basePriceCop ? formatCop(exp.basePriceCop) : "Por definir"}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveTab("explorar");
                            setRadarSearch(exp.title);
                          }}
                          className="text-[10px] font-semibold underline"
                        >
                          Ver cupos
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIDE OR FLY PLUS BANNER WOW */}
              <div className="p-5 rounded-3xl border border-[#DCCA8C]/50 bg-gradient-to-r from-[#172B21] to-[#344B38] text-[#FCFBF7] shadow-lg relative overflow-hidden">
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#DCCA8C]">
                      Membresía Oficial
                    </span>
                    <h4 className="text-lg font-bold font-serif">Ride or Fly Plus</h4>
                    <p className="text-xs text-[#DDE7D8] mt-0.5">
                      10% en cursos, prioridad en despegues y aliados comerciales.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab("perfil")}
                    className="px-4 py-2 rounded-full bg-[#DCCA8C] text-[#18211C] font-bold text-xs shrink-0 shadow-md hover:bg-white transition"
                  >
                    Conocer Plus
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 2. EXPLORAR */}
          {activeTab === "explorar" && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs font-bold">
                {[
                  { id: "marketplace", label: "Marketplace" },
                  { id: "radar", label: "Radar" },
                  { id: "feed", label: "Feed Visual" },
                  { id: "planner", label: "Trip Planner" },
                  { id: "clubs", label: "Clubes" },
                  { id: "calendar", label: "Calendario" },
                  { id: "academy", label: "Academy" },
                ].map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setExplorarSubTab(sub.id as ExplorarSubTab)}
                    className={`px-3 py-1.5 rounded-full whitespace-nowrap text-xs transition ${
                      explorarSubTab === sub.id
                        ? "bg-[#172B21] text-[#FCFBF7] dark:bg-[#DCCA8C] dark:text-[#18211C] font-extrabold shadow"
                        : "bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10"
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>

              {explorarSubTab === "marketplace" && (
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={radarSearch}
                      onChange={(e) => setRadarSearch(e.target.value)}
                      placeholder="Ej: 'Vuelo este sábado', 'aprender moto', Medellín..."
                      className={`w-full rounded-2xl border pl-10 pr-4 py-2.5 text-xs focus:outline-none shadow-sm ${cardBgClass}`}
                    />
                  </div>

                  <div className="space-y-4">
                    {filteredExperiences.map((exp) => (
                      <div
                        key={exp.id}
                        className={`rounded-3xl border overflow-hidden shadow-md transition ${cardBgClass} group`}
                      >
                        <div className="relative h-44 w-full overflow-hidden">
                          <img
                            src={exp.image}
                            alt={exp.title}
                            className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                          />
                          <div className="absolute top-3 right-3 flex gap-1.5">
                            <button
                              type="button"
                              onClick={() => toggleFavorite(exp.id)}
                              className="p-2 rounded-full bg-black/40 text-white backdrop-blur-md hover:scale-110 transition"
                            >
                              <Heart
                                className={`w-4 h-4 ${
                                  favoriteExperienceIds.includes(exp.id)
                                    ? "fill-red-500 text-red-500"
                                    : "text-white"
                                }`}
                              />
                            </button>
                          </div>
                          <div className="absolute bottom-2 left-3">
                            <span className="rounded-full bg-black/60 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold text-white">
                              {exp.brand === "cero-a-cien" ? "Cero a Cien Academy" : "Xky Fly Voladeros"}
                            </span>
                          </div>
                        </div>

                        <div className="p-4 space-y-2">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-bold text-base font-serif">{exp.title}</h4>
                              <p className={`text-xs mt-0.5 ${textMutedClass}`}>
                                {exp.city} · {exp.durationSummary}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs font-bold text-[#172B21] dark:text-[#DCCA8C]">
                                {exp.basePriceCop ? formatCop(exp.basePriceCop) : "Tarifa 2027"}
                              </p>
                              <span className="text-[9px] text-gray-500 block">
                                {exp.priceStatus === "preliminary_2027" ? "Tarifa estimada" : "Confirmada"}
                              </span>
                            </div>
                          </div>

                          <p className={`text-xs leading-relaxed line-clamp-2 ${textMutedClass}`}>
                            {exp.description}
                          </p>

                          <div className="flex items-center justify-between pt-2 border-t border-black/5 dark:border-white/5">
                            <span className="text-[10px] font-semibold text-[#344B38] dark:text-[#A8D4E8]">
                              Cupos disponibles
                            </span>
                            <Link
                              href={`/${exp.brand === "cero-a-cien" ? "cero-a-cien" : "skyfly"}`}
                              className="px-4 py-1.5 rounded-full bg-[#172B21] text-[#FCFBF7] dark:bg-[#DCCA8C] dark:text-[#18211C] font-bold text-xs shadow hover:scale-105 transition"
                            >
                              Reservar
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {explorarSubTab === "radar" && (
                <div className={`p-5 rounded-3xl border ${cardBgClass} space-y-4`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-base font-serif">Adventure Radar</h3>
                      <p className={`text-xs ${textMutedClass}`}>
                        Explora disponibilidad en tiempo real por cercanía
                      </p>
                    </div>
                    <div className="flex gap-1 border rounded-xl p-0.5 text-xs">
                      <button
                        type="button"
                        onClick={() => setRadarViewMode("cards")}
                        className={`px-2.5 py-1 rounded-lg ${radarViewMode === "cards" ? "bg-black/10 dark:bg-white/20 font-bold" : ""}`}
                      >
                        Lista
                      </button>
                      <button
                        type="button"
                        onClick={() => setRadarViewMode("map")}
                        className={`px-2.5 py-1 rounded-lg ${radarViewMode === "map" ? "bg-black/10 dark:bg-white/20 font-bold" : ""}`}
                      >
                        Mapa
                      </button>
                    </div>
                  </div>

                  {radarViewMode === "map" ? (
                    <div className="h-60 rounded-2xl bg-black/10 dark:bg-white/10 flex flex-col items-center justify-center p-4 text-center border relative overflow-hidden">
                      <Compass className="w-12 h-12 text-[#172B21] dark:text-[#DCCA8C] mb-2 animate-spin-slow" />
                      <p className="font-bold text-xs">Mapa de Antioquia & Voladeros</p>
                      <p className="text-[10px] text-gray-500 max-w-xs mt-1">
                        Puntos georreferenciados: San Félix (Bello), Sede Medellín, Jericó y Sonsón.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="p-3.5 rounded-2xl bg-black/5 dark:bg-white/5 text-xs space-y-1">
                        <div className="flex justify-between font-bold">
                          <span>Voladero San Félix (Skyfly)</span>
                          <span className="text-emerald-700 dark:text-emerald-400">Operativo</span>
                        </div>
                        <p className={`text-[11px] ${textMutedClass}`}>
                          Viento: 14 km/h · 3 pilotos en turno · Cupos hoy tarde
                        </p>
                      </div>
                      <div className="p-3.5 rounded-2xl bg-black/5 dark:bg-white/5 text-xs space-y-1">
                        <div className="flex justify-between font-bold">
                          <span>Pista Escuela Cero a Cien (Medellín)</span>
                          <span className="text-emerald-700 dark:text-emerald-400">Activo</span>
                        </div>
                        <p className={`text-[11px] ${textMutedClass}`}>
                          Pista seca · 2 motos de academia libres para práctica
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {explorarSubTab === "feed" && (
                <div className="space-y-4">
                  <div className="relative rounded-3xl overflow-hidden border shadow-2xl bg-black text-white h-96">
                    <img
                      src="https://images.unsplash.com/photo-1508672019048-805b876b67e2?auto=format&fit=crop&w=800&q=80"
                      alt="Vuelo en el valle"
                      className="w-full h-full object-cover opacity-85"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40" />
                    <div className="absolute top-4 left-4 right-4 flex justify-between items-center text-xs">
                      <span className="font-bold bg-white/20 px-3 py-1 rounded-full backdrop-blur-md">
                        @piloto_skyfly
                      </span>
                      <span className="text-[10px] text-white/70">Hace 2 horas</span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 space-y-2">
                      <p className="text-sm font-semibold leading-snug">
                        &ldquo;Térmicas suaves hoy sobre San Félix. Excelente día para primeras experiencias.&rdquo;
                      </p>
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs text-[#DCCA8C] font-bold">Vuelo Tándem San Félix</span>
                        <Link
                          href="/skyfly"
                          className="px-4 py-1.5 rounded-full bg-[#DCCA8C] text-[#18211C] font-bold text-xs shadow hover:bg-white transition"
                        >
                          Ver Experiencia
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {explorarSubTab === "academy" && (
                <div className={`p-5 rounded-3xl border ${cardBgClass} space-y-4 text-xs`}>
                  <h3 className="font-bold text-base font-serif">Universal Adventure Academy</h3>
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-[#172B21] to-[#344B38] text-white space-y-2 shadow-md">
                    <p className="text-[10px] uppercase font-bold text-[#DCCA8C]">Programa en Curso</p>
                    <h4 className="font-bold text-sm">Programa Cero a Cien (Moto)</h4>
                    <p className="text-xs text-[#DDE7D8]">2 de 4 sesiones completadas</p>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div className="bg-[#DCCA8C] h-2 rounded-full w-1/2" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="p-3 rounded-2xl border flex justify-between items-center">
                      <div>
                        <p className="font-bold">Sesión 1: Embrague & Equilibrio</p>
                        <p className="text-[10px] text-gray-500">Completada · Validada por Instructor</p>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div className="p-3 rounded-2xl border flex justify-between items-center">
                      <div>
                        <p className="font-bold">Sesión 2: Frenado Progresivo</p>
                        <p className="text-[10px] text-gray-500">Completada · Pista cerrada</p>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 3. MIS AVENTURAS */}
          {activeTab === "aventuras" && (
            <div className="space-y-4 animate-fadeIn">
              <h2 className="text-lg font-bold font-serif">Mis Compras & Aventuras</h2>

              <div className={`p-5 rounded-3xl border shadow-md space-y-4 ${cardBgClass}`}>
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                    Reserva Confirmada
                  </span>
                  <span className="font-mono text-xs font-bold text-gray-500">#BK-CAC-104</span>
                </div>

                <div>
                  <h3 className="font-bold text-base font-serif">Experiencia Cero a Cien</h3>
                  <p className={`text-xs ${textMutedClass}`}>
                    Sábado 16 Enero 2027 · 09:00 a. m. · Sede Pista Escuela Medellín
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-black/5 dark:bg-white/5 space-y-2 text-xs">
                  <p className="font-bold text-[11px] text-[#344B38] dark:text-[#A8D4E8]">
                    Autogestión de Reserva:
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-center font-bold text-[11px]">
                    <button
                      type="button"
                      onClick={() => alert("Reprogramación disponible hasta 48h antes de la fecha.")}
                      className="p-2.5 rounded-xl border bg-white dark:bg-black/20 hover:scale-102 transition"
                    >
                      📅 Cambiar Fecha
                    </button>
                    <button
                      type="button"
                      onClick={() => alert("Descargando comprobante oficial en PDF.")}
                      className="p-2.5 rounded-xl border bg-white dark:bg-black/20 hover:scale-102 transition"
                    >
                      📄 Comprobante
                    </button>
                    <button
                      type="button"
                      onClick={() => alert("Puedes sumar el paquete fotográfico HD por $60.000 COP.")}
                      className="p-2.5 rounded-xl border bg-white dark:bg-black/20 hover:scale-102 transition"
                    >
                      📸 Agregar Fotos
                    </button>
                    <button
                      type="button"
                      onClick={() => alert("Conectando con soporte oficial.")}
                      className="p-2.5 rounded-xl border bg-white dark:bg-black/20 hover:scale-102 transition"
                    >
                      💬 Ayuda / Soporte
                    </button>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <p className="font-bold text-[11px] text-gray-500">Progreso Operativo:</p>
                  <div className="flex items-center gap-2 text-[11px]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Pago confirmado</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Moto de academia reservada</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-gray-400">
                    <Clock className="w-3.5 h-3.5 text-amber-500" />
                    <span>Experiencia en pista (En 2 días)</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 4. MI HISTORIA */}
          {activeTab === "historia" && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs font-bold">
                {[
                  { id: "passport", label: "Sellos & Logros" },
                  { id: "garage", label: "Adventure Garage" },
                  { id: "flight_log", label: "Diario de Vuelo" },
                  { id: "wrapped", label: "Wrapped" },
                  { id: "capsule", label: "Cápsula" },
                  { id: "dna", label: "Adventure DNA" },
                ].map((cap) => (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => setHistoriaSubTab(cap.id as HistoriaSubTab)}
                    className={`px-3 py-1.5 rounded-full whitespace-nowrap text-xs transition ${
                      historiaSubTab === cap.id
                        ? "bg-[#172B21] text-[#FCFBF7] dark:bg-[#DCCA8C] dark:text-[#18211C] font-extrabold shadow"
                        : "bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10"
                    }`}
                  >
                    {cap.label}
                  </button>
                ))}
              </div>

              {historiaSubTab === "passport" && (
                <div className={`p-5 rounded-3xl border ${cardBgClass} space-y-4 text-xs`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-base font-serif">Sellos & Habilidades</h3>
                      <p className={`text-[11px] ${textMutedClass}`}>Cada sello certifica un hito real validado.</p>
                    </div>
                    <Award className="w-6 h-6 text-[#DCCA8C]" />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-2xl border border-[#DCCA8C]/40 bg-[#DCCA8C]/15 text-center space-y-1.5 shadow-sm">
                      <span className="text-3xl">🏍️</span>
                      <p className="font-bold text-xs">Pista Cero a Cien</p>
                      <p className="text-[10px] text-gray-500">Medellín · Sello #01</p>
                    </div>
                    <div className="p-4 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 text-center space-y-1.5 opacity-60">
                      <span className="text-3xl">🪂</span>
                      <p className="font-bold text-xs">Cielo de San Félix</p>
                      <p className="text-[10px] text-gray-500">Por desbloquear</p>
                    </div>
                  </div>
                </div>
              )}

              {historiaSubTab === "garage" && (
                <div className={`p-5 rounded-3xl border ${cardBgClass} space-y-4 text-xs`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-base font-serif">Adventure Garage</h3>
                      <p className={`text-[11px] ${textMutedClass}`}>
                        Registro técnico, odómetro y documentación privada.
                      </p>
                    </div>
                    <Wrench className="w-5 h-5 text-[#172B21] dark:text-[#DCCA8C]" />
                  </div>

                  {garageMotorcycles.map((moto) => (
                    <div key={moto.id} className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 space-y-3">
                      <div className="flex gap-3">
                        <img
                          src={moto.photoUrl}
                          alt={moto.nickname}
                          className="w-20 h-20 rounded-xl object-cover shrink-0"
                        />
                        <div>
                          <p className="font-bold text-sm">{moto.nickname}</p>
                          <p className={`text-xs ${textMutedClass}`}>{moto.brand} {moto.model} ({moto.year})</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Gauge className="w-3.5 h-3.5 text-[#F2C894]" />
                            <span className="font-mono text-xs font-bold text-white">{odoKm} km</span>
                            <button
                              type="button"
                              onClick={() => setOdoKm((k) => k + 50)}
                              className="text-[9px] px-2 py-0.5 rounded bg-white/10 font-bold"
                            >
                              +50 km
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-black/10 dark:border-white/10 pt-2 space-y-1.5">
                        <p className="font-bold text-[11px]">Documentos Obligatorios:</p>
                        {moto.documents.map((doc) => (
                          <div key={doc.id} className="flex justify-between items-center text-[11px]">
                            <span className="uppercase">{doc.docType}:</span>
                            <span className="font-mono text-emerald-700 dark:text-emerald-400">
                              Vence {doc.expiryDate} (Al día)
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {historiaSubTab === "wrapped" && (
                <div className="rounded-3xl border border-[#DCCA8C]/40 bg-gradient-to-br from-[#172B21] via-[#344B38] to-[#18211C] p-6 text-white text-center space-y-4 shadow-2xl relative overflow-hidden">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#DCCA8C]">
                    Tu Aventura en Cifras
                  </span>
                  <h3 className="text-2xl font-bold font-serif">Adventure Wrapped 2026</h3>
                  <div className="grid grid-cols-2 gap-3 text-xs my-4">
                    <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md">
                      <p className="text-2xl font-bold text-[#DCCA8C]">2</p>
                      <p className="text-[10px] text-gray-300">Aventuras Vividas</p>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md">
                      <p className="text-2xl font-bold text-[#A8D4E8]">350</p>
                      <p className="text-[10px] text-gray-300">Puntos Ganados</p>
                    </div>
                  </div>
                  <p className="text-xs text-[#DDE7D8] italic">
                    &ldquo;Diste el primer paso y tomaste el control del manubrio.&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => alert("Generando tarjeta visual de Instagram Stories...")}
                    className="w-full py-2.5 rounded-full bg-[#DCCA8C] text-[#18211C] font-bold text-xs shadow hover:bg-white transition"
                  >
                    Compartir en Historias 📤
                  </button>
                </div>
              )}

              {historiaSubTab === "capsule" && (
                <div className={`p-5 rounded-3xl border ${cardBgClass} space-y-3 text-xs`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold font-serif text-sm">
                      <Lock className="w-4 h-4 text-[#172B21] dark:text-[#DCCA8C]" />
                      <span>Cápsula del Tiempo Privada</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCapsuleUnlocked(!capsuleUnlocked)}
                      className="px-2.5 py-1 rounded-full bg-white/10 text-[10px] font-bold"
                    >
                      {capsuleUnlocked ? "Bloquear" : "Simular Desbloqueo"}
                    </button>
                  </div>
                  <p className={`text-[11px] leading-relaxed ${textMutedClass}`}>
                    Tu mensaje sellado antes de tu primera clase. Se revela al completar tu meta.
                  </p>
                  <div className="p-3.5 rounded-2xl bg-black/5 dark:bg-white/5 border italic">
                    &ldquo;Hoy doy el paso aunque sienta nervios. Quiero recordar cómo se sintió empezar.&rdquo;
                  </div>
                </div>
              )}

              {historiaSubTab === "dna" && (
                <div className={`p-5 rounded-3xl border ${cardBgClass} space-y-3 text-xs`}>
                  <h3 className="font-bold text-sm font-serif">Perfil Adventure DNA</h3>
                  <div className="p-4 rounded-2xl bg-[#DCCA8C]/20 border border-[#DCCA8C]/40">
                    <p className="font-bold text-base text-[#172B21] dark:text-[#DCCA8C]">The Beginner</p>
                    <p className={`text-xs mt-1 ${textMutedClass}`}>
                      Tu primera vez merece calma, guía y confianza. Aprendizaje progresivo sin afán.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 5. PERFIL */}
          {activeTab === "perfil" && (
            <div className="space-y-4 animate-fadeIn">
              <div className={`p-5 rounded-3xl border ${cardBgClass} flex items-center justify-between shadow-sm`}>
                <div className="flex items-center gap-3">
                  <img
                    src={persona.avatar}
                    alt={persona.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#DCCA8C]"
                  />
                  <div>
                    <h3 className="font-bold text-sm font-serif">{persona.name}</h3>
                    <p className="text-[10px] font-bold uppercase text-[#DCCA8C]">
                      Nivel: {loyaltyStatus.currentLevel.name}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold font-mono text-[#172B21] dark:text-[#DCCA8C]">
                    {loyaltyStatus.balance}
                  </span>
                  <p className="text-[9px] text-gray-500 uppercase">Puntos</p>
                </div>
              </div>

              <div className={`p-5 rounded-3xl border ${cardBgClass} space-y-3 text-xs`}>
                <div className="flex items-center justify-between">
                  <h4 className="font-bold font-serif text-sm">Adventure Rewards</h4>
                  <span className="text-[11px] text-gray-500">{loyaltyStatus.pointsToNext} pts para siguiente nivel</span>
                </div>
                <div className="w-full bg-black/10 dark:bg-white/10 rounded-full h-2">
                  <div
                    className="bg-[#DCCA8C] h-2 rounded-full"
                    style={{
                      width: `${Math.min(
                        100,
                        (loyaltyStatus.balance / (loyaltyStatus.nextLevel?.pointsThreshold || 3000)) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <div className={`p-5 rounded-3xl border ${cardBgClass} space-y-3 text-xs`}>
                <div className="flex items-center gap-2 font-bold font-serif text-sm">
                  <Gift className="w-4 h-4 text-[#DCCA8C]" />
                  <span>Adventure Wallet</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-center">
                  <div className="p-3 rounded-2xl bg-black/5 dark:bg-white/5">
                    <p className="text-gray-500 text-[10px]">Saldo Sesiones</p>
                    <p className="text-lg font-bold">2 Sesiones</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-black/5 dark:bg-white/5">
                    <p className="text-gray-500 text-[10px]">Bono Regalo Activo</p>
                    <p className="text-base font-bold text-[#172B21] dark:text-[#DCCA8C]">$220.000 COP</p>
                  </div>
                </div>
              </div>

              <div className={`p-5 rounded-3xl border ${cardBgClass} space-y-3 text-xs`}>
                <h4 className="font-bold font-serif text-sm">Beneficios de Aliados (Perks)</h4>
                <div className="space-y-2">
                  {INITIAL_PARTNER_PERKS.map((perk) => (
                    <div
                      key={perk.id}
                      className="p-3 rounded-2xl bg-black/5 dark:bg-white/5 flex items-center justify-between"
                    >
                      <div>
                        <p className="font-bold text-[11px]">{perk.title}</p>
                        <p className={`text-[10px] ${textMutedClass}`}>{perk.partnerName} · {perk.city}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => alert(`Código de redención: ${perk.redemptionCode}`)}
                        className="px-2.5 py-1 rounded-full bg-[#172B21] text-white text-[10px] font-bold"
                      >
                        Ver Código
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl border text-[11px] text-gray-500 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-gray-700 dark:text-gray-300">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Privacidad & Tratamiento de Datos (Ley 1581)</span>
                </div>
                <p>Tus documentos y ubicación nunca se comparten sin autorización expresa.</p>
              </div>
            </div>
          )}

        </main>

        {/* BOTÓN FLOTANTE COPILOT 3.0 WOW */}
        <div className="fixed bottom-20 right-4 z-40 max-w-md w-auto">
          {!copilotOpen ? (
            <button
              type="button"
              onClick={() => setCopilotOpen(true)}
              className="flex items-center gap-2 rounded-full bg-[#172B21] text-[#FCFBF7] dark:bg-[#DCCA8C] dark:text-[#18211C] px-4 py-2.5 shadow-2xl border border-white/20 hover:scale-105 transition animate-pulse-glow"
            >
              <Bot className="w-4 h-4" />
              <span className="text-xs font-bold">Copilot 3.0</span>
            </button>
          ) : (
            <div className="w-80 rounded-3xl border border-[#DCCA8C]/40 bg-[#FCFBF7] dark:bg-[#172B21] text-[#18211C] dark:text-[#FCFBF7] p-4 shadow-2xl space-y-3 text-xs mb-2 animate-fadeIn">
              <div className="flex items-center justify-between border-b pb-2">
                <div className="flex items-center gap-2">
                  <Bot className="w-4 h-4 text-[#DCCA8C]" />
                  <span className="font-bold">Adventure Concierge</span>
                </div>
                <button
                  type="button"
                  onClick={() => setCopilotOpen(false)}
                  className="text-gray-400 hover:text-black dark:hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="max-h-56 overflow-y-auto space-y-2 pr-1 text-[11px]">
                {copilotMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`p-2.5 rounded-2xl leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-[#DCCA8C]/20 border border-[#DCCA8C]/40 ml-4 text-right"
                        : "bg-black/5 dark:bg-white/10 mr-4"
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.actionCta && (
                      <button
                        type="button"
                        onClick={() => handleSendCopilot(msg.actionCta)}
                        className="mt-1 text-[10px] font-bold text-[#344B38] dark:text-[#DCCA8C] underline block"
                      >
                        {msg.actionCta}
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={copilotInput}
                  onChange={(e) => setCopilotInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendCopilot()}
                  placeholder="Pregunta lo que desees..."
                  className="flex-1 rounded-xl border border-black/10 dark:border-white/10 px-3 py-1.5 text-xs bg-transparent focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleSendCopilot()}
                  className="px-3 py-1.5 rounded-xl bg-[#172B21] text-white dark:bg-[#DCCA8C] dark:text-[#18211C] font-bold text-xs"
                >
                  Enviar
                </button>
              </div>
            </div>
          )}
        </div>

        {/* BOTTOM NAVIGATION FIXED */}
        <nav className={`fixed bottom-0 left-1/2 z-50 flex w-full max-w-md -translate-x-1/2 items-center justify-around border-t py-2.5 px-3 backdrop-blur-xl ${headerBgClass}`}>
          {[
            { id: "inicio", label: "Inicio", icon: HomeIcon },
            { id: "explorar", label: "Explorar", icon: Compass },
            { id: "aventuras", label: "Mis Aventuras", icon: CalendarCheck },
            { id: "historia", label: "Mi Historia", icon: Award },
            { id: "perfil", label: "Perfil", icon: User },
          ].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id as MainTab)}
                className={`flex flex-col items-center gap-1 rounded-xl px-2.5 py-1 text-[10px] font-bold transition ${
                  active
                    ? "text-[#172B21] dark:text-[#DCCA8C] scale-105"
                    : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? "stroke-[2.5]" : "stroke-2"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

      </div>
    </div>
  );
}
