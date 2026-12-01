"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  INITIAL_LIVE_PRODUCTS,
  LiveBrandProduct,
  STORAGE_KEYS,
  mergeById,
  readClientMirror,
  writeClientMirror,
} from "@/lib/data/live-platform-store";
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
  Crown,
  ShoppingBag,
  GraduationCap,
  Mountain,
  Grid,
  TrendingUp,
  Settings,
  BookOpen,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { formatCop } from "@/lib/domain/types";
import { generateDigitalClubCard } from "@/lib/domain/club-membership";

export default function AuthenticatedCustomerAppPage() {
  const [activeMobileTab, setActiveMobileTab] = useState<"home" | "explore" | "trips" | "club" | "profile">("home");
  const [activeDesktopSection, setActiveDesktopSection] = useState<string>("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [copilotQuery, setCopilotQuery] = useState("");
  const [copilotResponse, setCopilotResponse] = useState<string | null>(null);
  const [liveProducts, setLiveProducts] = useState<LiveBrandProduct[]>(INITIAL_LIVE_PRODUCTS);

  useEffect(() => {
    const local = readClientMirror<LiveBrandProduct[]>(STORAGE_KEYS.products, INITIAL_LIVE_PRODUCTS);
    setLiveProducts(local);
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.products)) {
          const merged = mergeById(d.products, local);
          setLiveProducts(merged);
          writeClientMirror(STORAGE_KEYS.products, merged);
        }
      })
      .catch(() => {});
  }, []);

  const digitalCard = generateDigitalClubCard("Daniel Osorio", "club", 186000);

  const handleAskCopilot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!copilotQuery.trim()) return;
    setCopilotResponse(
      `He analizado tu perfil Club y disponibilidad en tiempo real: te sugiero reservar el cupo de último minuto en San Félix este domingo ($192.000 COP) y añadir tu pack audiovisual con 10% de ahorro.`
    );
  };

  return (
    <div className="min-h-screen bg-[#F5F2E9] text-[#19201E] font-sans">
      <DemoDisclaimerStrip context="Ride or Fly — Customer Headquarters (/app) · Smart Home Móvil y Dashboard de Escritorio con Club Elevado." />

      {/* =========================================================================
          VISTA DE ESCRITORIO (DESKTOP CUSTOMER DASHBOARD — IMAGE 8)
          Aparece en pantallas md+ (>= 768px)
          ========================================================================= */}
      <div className="hidden md:flex min-h-[calc(100vh-34px)] bg-[#19201E] text-[#FCFBF7]">
        {/* SIDEBAR DE ESCRITORIO */}
        <aside className="w-64 border-r border-white/10 bg-[#172B21] p-6 flex flex-col justify-between shrink-0">
          <div className="space-y-6">
            <Link href="/" className="block space-y-1">
              <span className="text-[10px] font-mono text-[#D1B77A] uppercase font-bold tracking-widest">
                RIDE OR FLY
              </span>
              <h2 className="text-lg font-bold font-serif text-white tracking-wide">
                MY ADVENTURE SPACE
              </h2>
            </Link>

            <nav className="space-y-1 text-xs font-semibold">
              {[
                { id: "overview", label: "Overview", icon: HomeIcon },
                { id: "bookings", label: "Bookings", icon: CalendarCheck },
                { id: "club", label: "Club", icon: Crown, highlight: true },
                { id: "learning", label: "Learning", icon: GraduationCap },
                { id: "orders", label: "Orders", icon: ShoppingBag },
                { id: "passport", label: "Passport", icon: Compass },
                { id: "favorites", label: "Favorites", icon: Heart },
                { id: "garage", label: "Garage", icon: Wrench },
                { id: "settings", label: "Settings", icon: Settings },
              ].map((item) => {
                const Icon = item.icon;
                const active = activeDesktopSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveDesktopSection(item.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl transition text-left ${
                      active
                        ? "bg-[#D1B77A] text-[#19201E] font-bold shadow-md"
                        : "text-gray-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${item.highlight && !active ? "text-[#D1B77A]" : ""}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-4 rounded-2xl bg-black/40 border border-white/10 text-xs space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#D1B77A] text-[#19201E] flex items-center justify-center font-bold">
                DO
              </div>
              <div>
                <p className="font-bold text-white text-xs">{digitalCard.memberName}</p>
                <p className="text-[10px] text-[#D1B77A] font-mono">CLUB MEMBER</p>
              </div>
            </div>
            <Link href="/club" className="text-[10px] text-gray-400 hover:text-white underline block pt-1">
              Ver membresía y beneficios
            </Link>
          </div>
        </aside>

        {/* CONTENIDO PRINCIPAL ESCRITORIO (IMAGE 8) */}
        <main className="flex-1 p-8 space-y-6 overflow-y-auto max-w-5xl">
          <div className="flex justify-between items-center border-b border-white/10 pb-4">
            <div>
              <span className="text-[10px] font-mono text-[#D1B77A] uppercase font-bold tracking-wider">
                Personal Adventure Headquarters
              </span>
              <h1 className="text-2xl font-bold font-serif text-white mt-0.5">
                Bienvenido, {digitalCard.memberName}
              </h1>
            </div>
            <div className="flex gap-3">
              <Link
                href="/explore"
                className="px-4 py-2 rounded-full border border-white/20 text-xs font-bold text-white hover:bg-white/10 transition"
              >
                Explorar Catálogo
              </Link>
              <Link
                href="/club"
                className="px-4 py-2 rounded-full bg-[#D1B77A] text-[#19201E] text-xs font-extrabold shadow-lg hover:bg-white transition"
              >
                Beneficios Club
              </Link>
            </div>
          </div>

          {/* TARJETA 1: YOUR CLUB MEMBERSHIP ($186.000 SAVINGS THIS YEAR - EXACT MATCH IMAGE 8) */}
          <div className="rounded-3xl border border-[#D1B77A]/30 bg-gradient-to-r from-[#172B21] via-[#1f382a] to-[#172B21] p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Crown className="w-4 h-4 text-[#D1B77A]" />
                <span className="text-[10px] font-mono text-[#D1B77A] uppercase font-bold tracking-widest">
                  YOUR CLUB MEMBERSHIP
                </span>
              </div>
              <div className="text-4xl font-extrabold font-mono text-emerald-400">
                {formatCop(digitalCard.totalSavedCop)}
              </div>
              <p className="text-xs text-gray-300">Savings this year · Active Member</p>
            </div>

            <div className="flex gap-3">
              <Link
                href="/deals"
                className="px-5 py-2.5 rounded-full bg-[#D1B77A] text-[#19201E] font-bold text-xs shadow hover:bg-white transition"
              >
                Ver Ofertas Exclusivas
              </Link>
              <Link
                href="/club"
                className="px-5 py-2.5 rounded-full border border-white/20 text-white font-bold text-xs hover:bg-white/10 transition"
              >
                Calculadora de Ahorro
              </Link>
            </div>
          </div>

          {/* TARJETA 2: YOUR UPCOMING ADVENTURE (EXACT MATCH IMAGE 8) */}
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22] overflow-hidden shadow-2xl">
            <div className="relative h-64 w-full">
              <img
                src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80"
                alt="Mountain Weekend Experience"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f1b22] via-transparent to-black/30" />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-mono text-[#D1B77A] uppercase font-bold">
                  adrenalinaddicts.co · Confirmado
                </span>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold">
                  Próxima Aventura Confirmada
                </span>
                <h3 className="text-xl font-bold font-serif text-white mt-1">
                  Mountain Weekend Experience: Medellín → Jericó
                </h3>
                <p className="text-xs text-gray-400 mt-0.5">
                  Reserva #BK-ROF-4029 · Sábado 10:00 a. m. · Guía y seguro activo
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4 font-mono text-xs">
                <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-1">
                  <span className="text-[10px] text-gray-400 font-bold uppercase">REWARD POINTS</span>
                  <p className="text-2xl font-bold text-[#D1B77A]">2.450</p>
                  <span className="text-[10px] text-emerald-400">+500 pts con membresía</span>
                </div>
                <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-1">
                  <span className="text-[10px] text-gray-400 font-bold uppercase">ADVENTURES</span>
                  <p className="text-2xl font-bold text-white">12</p>
                  <span className="text-[10px] text-gray-400">8 en moto · 4 en parapente</span>
                </div>
              </div>

              <div className="flex justify-between items-center border-t border-white/10 pt-4">
                <Link
                  href="/passport"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D1B77A] hover:underline"
                >
                  <span>Abrir cápsula y odómetro en Adventure Passport</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/health-pass"
                  className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition"
                >
                  Ver Ficha Médica Segura
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* =========================================================================
          VISTA MÓVIL (MOBILE APPLICATION SMART HOME — IMAGE 6)
          Aparece en pantallas móviles (< 768px)
          ========================================================================= */}
      <div className="md:hidden pb-24">
        {/* TOP GREETING & SEARCH (IMAGE 6) */}
        <header className="px-5 pt-4 pb-2 space-y-3 bg-[#F5F2E9]">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-[10px] font-mono text-[#344B38] uppercase font-bold tracking-widest">
                RIDE OR FLY
              </span>
              <h1 className="text-xl font-bold font-serif text-[#172B21]">
                Your next adventure awaits.
              </h1>
            </div>
            <button
              type="button"
              onClick={() => alert("Notificaciones activas")}
              className="w-9 h-9 rounded-full bg-white border border-[#DDE7D8] flex items-center justify-center text-[#172B21] shadow-sm"
            >
              <QrCode className="w-4 h-4" />
            </button>
          </div>

          {/* Barra de búsqueda móvil */}
          <div className="relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#708B7A]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Where do you want to go?"
              className="w-full rounded-2xl bg-white border border-[#DDE7D8] pl-10 pr-4 py-2.5 text-xs text-[#19201E] placeholder-[#708B7A] focus:outline-none focus:border-[#172B21] shadow-sm"
            />
          </div>
        </header>

        {/* HERO CARD FOREST GREEN (IMAGE 6) */}
        <div className="px-5 py-3">
          <div className="rounded-3xl overflow-hidden shadow-xl bg-[#172B21] text-white relative">
            <div className="h-52 w-full relative">
              <img
                src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80"
                alt="Adrenaline Addicts"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#172B21] via-black/20 to-transparent" />
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[9px] font-mono text-[#D1B77A] uppercase font-bold">
                  adrenalinaddicts.co
                </span>
              </div>
            </div>

            <div className="p-5 space-y-3 bg-[#172B21]">
              <span className="text-[10px] font-mono text-[#88C7A4] uppercase font-bold tracking-wider">
                THE WORLD IS YOURS TO EXPLORE
              </span>
              <h2 className="text-xl font-bold font-serif leading-tight">
                Make this weekend unforgettable.
              </h2>
              <Link
                href="/explore"
                className="w-full inline-block text-center py-3 rounded-full bg-[#D1B77A] text-[#19201E] font-bold text-xs uppercase tracking-wider shadow"
              >
                Discover adventures
              </Link>
            </div>
          </div>
        </div>

        {/* 8 CATEGORY PILLS (2 ROWS OF 4 — EXACT MATCH IMAGE 6) */}
        <div className="px-5 py-2">
          <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-bold text-[#172B21]">
            {/* ROW 1 */}
            <Link href="/ride" className="p-2.5 rounded-2xl bg-white border border-[#DDE7D8] flex flex-col items-center gap-1.5 shadow-sm">
              <Compass className="w-5 h-5 text-[#172B21]" />
              <span>Ride</span>
            </Link>
            <Link href="/fly" className="p-2.5 rounded-2xl bg-white border border-[#DDE7D8] flex flex-col items-center gap-1.5 shadow-sm">
              <Plane className="w-5 h-5 text-[#178FAF]" />
              <span>Fly</span>
            </Link>
            <Link href="/cero-a-cien" className="p-2.5 rounded-2xl bg-white border border-[#DDE7D8] flex flex-col items-center gap-1.5 shadow-sm">
              <GraduationCap className="w-5 h-5 text-[#344B38]" />
              <span>Courses</span>
            </Link>
            <Link href="/shop" className="p-2.5 rounded-2xl bg-white border border-[#DDE7D8] flex flex-col items-center gap-1.5 shadow-sm">
              <ShoppingBag className="w-5 h-5 text-[#D1B77A]" />
              <span>Shop</span>
            </Link>

            {/* ROW 2 */}
            <Link href="/tours" className="p-2.5 rounded-2xl bg-white border border-[#DDE7D8] flex flex-col items-center gap-1.5 shadow-sm">
              <Mountain className="w-5 h-5 text-[#172B21]" />
              <span>Tours</span>
            </Link>
            <Link href="/club" className="p-2.5 rounded-2xl bg-white border border-[#DDE7D8] flex flex-col items-center gap-1.5 shadow-sm">
              <Users className="w-5 h-5 text-[#178FAF]" />
              <span>Clubs</span>
            </Link>
            <Link href="/together" className="p-2.5 rounded-2xl bg-white border border-[#DDE7D8] flex flex-col items-center gap-1.5 shadow-sm">
              <Calendar className="w-5 h-5 text-[#344B38]" />
              <span>Events</span>
            </Link>
            <Link href="/club" className="p-2.5 rounded-2xl bg-white border border-[#DDE7D8] flex flex-col items-center gap-1.5 shadow-sm">
              <Gift className="w-5 h-5 text-[#D1B77A]" />
              <span>Benefits</span>
            </Link>
          </div>
        </div>

        {/* BANNER RIDE OR FLY CLUB (IMAGE 6) */}
        <div className="px-5 py-3">
          <Link
            href="/club"
            className="p-4 rounded-3xl bg-[#172B21] text-white flex items-center justify-between gap-3 shadow-lg border border-[#D1B77A]/30 block"
          >
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 text-[10px] text-[#D1B77A] font-bold">
                <Crown className="w-3.5 h-3.5" />
                <span>RIDE OR FLY CLUB</span>
              </div>
              <h3 className="font-bold text-sm text-white">Your passion has privileges.</h3>
              <p className="text-[10px] text-[#88C7A4]">Member prices · Exclusive offers · Rewards</p>
            </div>
            <ChevronRight className="w-5 h-5 text-[#D1B77A] shrink-0" />
          </Link>
        </div>

        {/* SECTION: LAST-MINUTE ADVENTURES (IMAGE 6) */}
        <div className="px-5 py-2 space-y-3">
          <div className="flex justify-between items-center text-xs">
            <h3 className="text-base font-bold font-serif text-[#172B21]">Last-minute adventures</h3>
            <Link href="/last-minute" className="text-[11px] font-bold text-[#178FAF]">
              See all
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            {/* OFERTA 1: FLY WEEKEND ESCAPE */}
            <div className="rounded-2xl bg-white border border-[#DDE7D8] overflow-hidden shadow-sm flex flex-col justify-between">
              <div className="h-32 w-full relative">
                <img
                  src="https://images.unsplash.com/photo-1508672019048-805b876b67e2?auto=format&fit=crop&w=400&q=80"
                  alt="Fly weekend escape"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3 space-y-1">
                <span className="text-[9px] font-mono text-gray-500 font-bold uppercase">FLY · DEMO OFFER</span>
                <h4 className="font-bold text-xs text-[#19201E]">Weekend escape</h4>
                <p className="text-emerald-700 font-mono font-bold text-xs">$192.000 COP</p>
                <p className="text-[9px] text-gray-400">Club opportunity</p>
              </div>
            </div>

            {/* OFERTA 2: RIDE LEARN SOMETHING NEW */}
            <div className="rounded-2xl bg-white border border-[#DDE7D8] overflow-hidden shadow-sm flex flex-col justify-between">
              <div className="h-32 w-full relative">
                <img
                  src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=400&q=80"
                  alt="Ride learn something new"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3 space-y-1">
                <span className="text-[9px] font-mono text-gray-500 font-bold uppercase">RIDE · DEMO OFFER</span>
                <h4 className="font-bold text-xs text-[#19201E]">Learn something new</h4>
                <p className="text-emerald-700 font-mono font-bold text-xs">$180.000 COP</p>
                <p className="text-[9px] text-gray-400">Selected training</p>
              </div>
            </div>
          </div>
        </div>

        {/* TIENDA DE MARCAS EN VIVO DENTRO DE LA APP DEL CLIENTE */}
        <div className="px-5 py-3 space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#172B21]">
              Tienda Oficial &amp; Marcas (En Vivo)
            </h3>
            <Link href="/shop" className="text-[11px] font-bold text-[#178FAF] hover:underline">
              Ver tienda →
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {liveProducts.slice(0, 6).map((prod) => (
              <Link
                key={prod.id}
                href="/shop"
                className="min-w-[165px] max-w-[165px] rounded-2xl bg-white border border-[#DDE7D8] overflow-hidden shadow-sm shrink-0 flex flex-col justify-between"
              >
                <div className="h-24 w-full relative">
                  <img src={prod.imageUrl} alt={prod.title} className="w-full h-full object-cover" />
                  <span className="absolute top-1.5 left-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[8px] font-bold text-white uppercase">
                    {prod.brandName}
                  </span>
                </div>
                <div className="p-2.5 space-y-1">
                  <h4 className="font-bold text-[11px] text-[#19201E] line-clamp-1">{prod.title}</h4>
                  <p className="text-emerald-700 font-mono font-bold text-xs">{formatCop(prod.clubPriceCop)}</p>
                  <p className="text-[9px] text-gray-500">Club -15% · Stock {prod.stock}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* ASK ADVENTURE COPILOT (IMAGE 6) */}
        <div className="px-5 py-3">
          <button
            type="button"
            onClick={() => setCopilotOpen(!copilotOpen)}
            className="w-full p-3.5 rounded-2xl bg-white border border-[#DDE7D8] shadow-sm flex items-center justify-between text-left text-xs"
          >
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-[#D1B77A]" />
              <div>
                <p className="font-bold text-[#172B21]">Ask Adventure Copilot</p>
                <p className="text-[10px] text-gray-500">Tell us what you want to experience.</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </button>

          {copilotOpen && (
            <div className="mt-2 p-4 rounded-2xl bg-[#172B21] text-white space-y-3 text-xs shadow-xl">
              <form onSubmit={handleAskCopilot} className="space-y-2">
                <input
                  type="text"
                  value={copilotQuery}
                  onChange={(e) => setCopilotQuery(e.target.value)}
                  placeholder="Ej: Quiero volar este domingo con mi pareja..."
                  className="w-full rounded-xl bg-black/40 border border-white/10 p-2 text-white text-xs placeholder-gray-400"
                />
                <button
                  type="submit"
                  className="w-full py-2 rounded-full bg-[#D1B77A] text-[#19201E] font-bold text-xs"
                >
                  Consultar al Copilot
                </button>
              </form>

              {copilotResponse && (
                <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-[11px] text-gray-200">
                  {copilotResponse}
                </div>
              )}
            </div>
          )}
        </div>

        {/* BOTTOM NAVIGATION CON CLUB ELEVADO (EXACT MATCH IMAGE 6) */}
        <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#FCFBF7] border-t border-[#DDE7D8] px-4 py-2 flex justify-around items-center text-[10px] font-bold text-[#708B7A] shadow-xl">
          <button
            type="button"
            onClick={() => setActiveMobileTab("home")}
            className={`flex flex-col items-center gap-0.5 ${
              activeMobileTab === "home" ? "text-[#172B21]" : "hover:text-[#172B21]"
            }`}
          >
            <HomeIcon className="w-5 h-5" />
            <span>Home</span>
          </button>

          <Link
            href="/explore"
            className="flex flex-col items-center gap-0.5 hover:text-[#172B21]"
          >
            <Compass className="w-5 h-5" />
            <span>Explore</span>
          </Link>

          <Link
            href="/passport"
            className="flex flex-col items-center gap-0.5 hover:text-[#172B21]"
          >
            <CalendarCheck className="w-5 h-5" />
            <span>My trips</span>
          </Link>

          {/* CLUB ELEVADO A LA NAVEGACIÓN PRINCIPAL */}
          <Link
            href="/club"
            className="flex flex-col items-center gap-0.5 text-[#D1B77A]"
          >
            <div className="w-6 h-6 rounded-full bg-[#172B21] flex items-center justify-center text-[#D1B77A]">
              <Crown className="w-3.5 h-3.5" />
            </div>
            <span>Club</span>
          </Link>

          <button
            type="button"
            onClick={() => setActiveMobileTab("profile")}
            className={`flex flex-col items-center gap-0.5 ${
              activeMobileTab === "profile" ? "text-[#172B21]" : "hover:text-[#172B21]"
            }`}
          >
            <User className="w-5 h-5" />
            <span>Profile</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
