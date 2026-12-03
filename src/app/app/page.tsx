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
import { SponsorShowcaseBanner } from "@/components/public/SponsorShowcaseBanner";
import { GlobalDestinationHubSection } from "@/components/public/GlobalDestinationHubSection";
import { LiveBookingsDispatchPanel } from "@/components/ops/LiveBookingsDispatchPanel";
import { PwaInstallButton } from "@/components/pwa/PwaInstallBanner";
import { formatCop } from "@/lib/domain/types";
import { generateDigitalClubCard } from "@/lib/domain/club-membership";

export default function AuthenticatedCustomerAppPage() {
  const [activeMobileTab, setActiveMobileTab] = useState<"home" | "explore" | "trips" | "club" | "profile">("home");
  const [activeDesktopSection, setActiveDesktopSection] = useState<string>("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [copilotQuery, setCopilotQuery] = useState("");
  const [copilotResponse, setCopilotResponse] = useState<string | null>(null);
  const [referralCopied, setReferralCopied] = useState(false);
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
                { id: "overview", label: "Dashboard Principal", icon: HomeIcon },
                { id: "bookings", label: "Mis Reservas & QR", icon: CalendarCheck },
                { id: "orders", label: "Tienda & Pedidos", icon: ShoppingBag },
                { id: "global", label: "Destinos Globales", icon: Compass },
                { id: "club", label: "Club & Referidos", icon: Crown, highlight: true },
                { id: "sponsors", label: "Sponsors & Anuncios", icon: Award },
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
              <div className="my-2 border-t border-white/10 pt-2 space-y-1">
                <Link href="/passport" className="w-full flex items-center gap-3 px-3.5 py-2 rounded-2xl text-gray-300 hover:bg-white/10 hover:text-white">
                  <QrCode className="w-4 h-4 text-[#60BEDA]" /> Adventure Passport →
                </Link>
                <Link href="/explore" className="w-full flex items-center gap-3 px-3.5 py-2 rounded-2xl text-gray-300 hover:bg-white/10 hover:text-white">
                  <Search className="w-4 h-4 text-[#D1B77A]" /> Marketplace Completo →
                </Link>
                <Link href="/partners/join" className="w-full flex items-center gap-3 px-3.5 py-2 rounded-2xl text-emerald-300 hover:bg-white/10">
                  <Users className="w-4 h-4" /> Únete como Piloto/Marca →
                </Link>
              </div>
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

        {/* CONTENIDO PRINCIPAL DESKTOP WEB APP */}
        <main className="flex-1 p-8 space-y-6 overflow-y-auto max-w-6xl">
          <div className="flex flex-wrap justify-between items-center gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="text-[10px] font-mono text-[#D1B77A] uppercase font-bold tracking-wider">
                Ride or Fly · Desktop Web App (Global Client HQ)
              </span>
              <h1 className="text-2xl font-bold font-serif text-white mt-0.5">
                Bienvenido, {digitalCard.memberName}
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <PwaInstallButton />
              <Link
                href="/checkout"
                className="px-4 py-2 rounded-full bg-[#F2C894] text-[#0a1116] text-xs font-extrabold shadow-lg hover:bg-white transition"
              >
                + Nueva Reserva
              </Link>
              <Link
                href="/advertise"
                className="px-4 py-2 rounded-full border border-[#D1B77A]/40 bg-[#D1B77A]/10 text-xs font-bold text-[#D1B77A] hover:bg-[#D1B77A] hover:text-[#0a1116] transition"
              >
                Anunciar / Patrocinar
              </Link>
              <Link
                href="/explore"
                className="px-4 py-2 rounded-full border border-white/20 text-xs font-bold text-white hover:bg-white/10 transition"
              >
                Explorar Marketplace
              </Link>
            </div>
          </div>

          {/* LIVE SPONSOR & ADVERTISING BANNER ON DESKTOP WEB APP */}
          <SponsorShowcaseBanner contextLabel="Client Web App" />

          {/* SECTION 1: OVERVIEW */}
          {activeDesktopSection === "overview" && (
            <div className="space-y-6">
              {/* CLUB SAVINGS + REFERRAL ENGINE */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 rounded-3xl border border-[#D1B77A]/30 bg-gradient-to-r from-[#172B21] via-[#1f382a] to-[#172B21] p-6 shadow-xl flex flex-col justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Crown className="w-4 h-4 text-[#D1B77A]" />
                      <span className="text-[10px] font-mono text-[#D1B77A] uppercase font-bold tracking-widest">
                        RIDE OR FLY CLUB · ACTIVE MEMBER
                      </span>
                    </div>
                    <div className="text-4xl font-extrabold font-mono text-emerald-400">
                      {formatCop(digitalCard.totalSavedCop)}
                    </div>
                    <p className="text-xs text-gray-300">Ahorrado este año · 15% OFF automático en vuelos, motos, tours y tienda</p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <Link href="/deals" className="px-4 py-2 rounded-full bg-[#D1B77A] text-[#19201E] font-extrabold text-xs hover:bg-white transition">
                      Ver Ofertas Club
                    </Link>
                    <Link href="/health-pass" className="px-4 py-2 rounded-full border border-white/20 text-white font-bold text-xs hover:bg-white/10 transition">
                      Mi Ficha Médica (Ley 1581)
                    </Link>
                  </div>
                </div>

                {/* VIRAL REFERRAL & AMBASSADOR CARD */}
                <div className="lg:col-span-5 rounded-3xl border border-[#60BEDA]/35 bg-[#0f1b22] p-6 flex flex-col justify-between space-y-3 shadow-xl text-xs">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono uppercase text-[#60BEDA] font-bold">
                      INVITA Y GANA · GLOBAL AMBASSADOR
                    </span>
                    <h3 className="text-lg font-bold font-serif text-white">
                      Regala $50.000 COP / $15 USD y gana crédito
                    </h3>
                    <p className="text-gray-400 text-[11px]">
                      Comparte tu link en Colombia o cualquier país: cuando un amigo reserve su primer vuelo o clase, ambos reciben crédito automático.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText("https://anitaxfly-phi.vercel.app/?ref=DANIEL-ROF");
                        setReferralCopied(true);
                        setTimeout(() => setReferralCopied(false), 2500);
                      }}
                      className="flex-1 rounded-full bg-[#60BEDA] py-2.5 font-extrabold text-[#0a1116] hover:bg-white transition"
                    >
                      {referralCopied ? "✓ ¡Enlace Copiado!" : "Copiar Mi Link de Referido"}
                    </button>
                  </div>
                </div>
              </div>

              {/* LIVE BOOKINGS & QR CODES */}
              <LiveBookingsDispatchPanel role="customer" />

              {/* LIVE BRAND PRODUCTS SHELF */}
              <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold font-serif text-white">Tienda Oficial &amp; Marcas (En Vivo)</h3>
                    <p className="text-xs text-gray-400">Productos cargados desde Brand OS con 15% de descuento Club.</p>
                  </div>
                  <Link href="/shop" className="text-xs font-bold text-[#F2C894] hover:underline">
                    Abrir Tienda Completa →
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  {liveProducts.slice(0, 3).map((prod) => (
                    <Link key={prod.id} href="/shop" className="rounded-2xl border border-white/10 bg-black/40 overflow-hidden hover:border-[#F2C894]/50 transition">
                      <div className="h-36 w-full relative">
                        <img src={prod.imageUrl} alt={prod.title} className="w-full h-full object-cover" />
                        <span className="absolute top-2 left-2 rounded-full bg-black/70 px-2.5 py-0.5 text-[10px] font-bold text-[#60BEDA]">
                          {prod.brandName}
                        </span>
                      </div>
                      <div className="p-4 space-y-1">
                        <h4 className="font-bold text-white truncate">{prod.title}</h4>
                        <p className="font-mono font-bold text-emerald-400">{formatCop(prod.clubPriceCop)} <span className="text-[10px] text-gray-500 line-through">{formatCop(prod.priceCop)}</span></p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SECTION 2: BOOKINGS */}
          {activeDesktopSection === "bookings" && (
            <LiveBookingsDispatchPanel role="customer" />
          )}

          {/* SECTION 3: SHOP & ORDERS */}
          {activeDesktopSection === "orders" && (
            <div className="space-y-6">
              <LiveBookingsDispatchPanel role="customer" />
              <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold font-serif text-white">Explorar Catálogo de Marcas</h3>
                  <Link href="/shop" className="rounded-full bg-[#F2C894] px-4 py-2 text-xs font-extrabold text-[#0a1116]">
                    Ir al Carrito (/shop) →
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  {liveProducts.map((prod) => (
                    <Link key={prod.id} href="/shop" className="rounded-2xl border border-white/10 bg-black/40 p-4 space-y-2 hover:border-[#F2C894]">
                      <img src={prod.imageUrl} alt={prod.title} className="h-32 w-full object-cover rounded-xl" />
                      <p className="text-[10px] text-[#60BEDA] font-bold">{prod.brandName}</p>
                      <h4 className="font-bold text-white">{prod.title}</h4>
                      <p className="font-mono text-[#F2C894] font-bold">{formatCop(prod.priceCop)}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SECTION 4: WORLDWIDE DESTINATIONS */}
          {activeDesktopSection === "global" && (
            <GlobalDestinationHubSection />
          )}

          {/* SECTION 5: CLUB & REFERRALS */}
          {activeDesktopSection === "club" && (
            <div className="rounded-3xl border border-[#D1B77A]/35 bg-[#172B21] p-8 space-y-4 text-xs">
              <h2 className="text-2xl font-serif font-bold text-white">Ride or Fly Club · Beneficios Activos</h2>
              <p className="text-gray-300">Disfruta 15% de descuento en todos los vuelos, clases de moto, tours y productos de marca en Colombia y destinos globales.</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/club" className="rounded-full bg-[#D1B77A] px-5 py-2.5 font-extrabold text-[#172B21]">
                  Abrir Calculadora de Ahorro Club →
                </Link>
                <Link href="/last-minute" className="rounded-full border border-white/20 px-5 py-2.5 font-bold text-white">
                  Ver Cupos Last-Minute
                </Link>
              </div>
            </div>
          )}

          {/* SECTION 6: SPONSORS & ADVERTISE */}
          {activeDesktopSection === "sponsors" && (
            <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-8 space-y-4 text-xs">
              <h2 className="text-2xl font-serif font-bold text-white">Patrocinadores Oficiales &amp; Publicidad Global</h2>
              <p className="text-gray-300">
                ¿Tienes una marca de motos, cascos, cámaras o viajes? Publica tu banner aquí o patrocina directamente un tour, curso de Cero a Cien o vuelo tándem de Skyfly.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/advertise" className="rounded-full bg-[#F2C894] px-5 py-2.5 font-extrabold text-[#0a1116]">
                  Ver Media Kit &amp; Tarifas (/advertise) →
                </Link>
                <Link href="/sponsorships" className="rounded-full border border-white/20 px-5 py-2.5 font-bold text-white">
                  Patrocinar Tour, Clase o Vuelo (/sponsorships)
                </Link>
              </div>
            </div>
          )}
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

        {/* LIVE SPONSOR BANNER ON MOBILE APP */}
        <div className="px-5 py-2">
          <SponsorShowcaseBanner contextLabel="Mobile App" compact />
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
