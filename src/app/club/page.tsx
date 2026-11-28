"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Crown,
  Sparkles,
  Zap,
  Tag,
  Calendar,
  Gift,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sliders,
  DollarSign,
  QrCode,
  Lock,
  Compass,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { formatCop } from "@/lib/domain/types";
import {
  CLUB_MEMBERSHIP_PLANS,
  computeMembershipSavings,
  BillingCycle,
  generateDigitalClubCard,
} from "@/lib/domain/club-membership";

export default function ClubMembershipPage() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("annual");

  // Inputs de la Calculadora Interactiva de Ahorro (Image 4)
  const [flightsPerYear, setFlightsPerYear] = useState<number>(2);
  const [coursesPerYear, setCoursesPerYear] = useState<number>(1);
  const [toursPerYear, setToursPerYear] = useState<number>(1);
  const [equipmentPurchasesCop, setEquipmentPurchasesCop] = useState<number>(1000000);

  // Modal de Suscripción
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [userName, setUserName] = useState("Daniel Osorio");
  const [userEmail, setUserEmail] = useState("daniel@ejemplo.com");
  const [submitting, setSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [digitalCard, setDigitalCard] = useState<any>(null);

  const savings = useMemo(() => {
    return computeMembershipSavings({
      flightsPerYear,
      coursesPerYear,
      toursPerYear,
      annualEquipmentPurchasesCop: equipmentPurchasesCop,
      billingCycle,
    });
  }, [flightsPerYear, coursesPerYear, toursPerYear, equipmentPurchasesCop, billingCycle]);

  const handleJoinClub = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch("/api/club/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userName,
          userEmail,
          planTier: "club",
          billingCycle,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      // Despachar evento a n8n
      await fetch("/api/n8n/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventType: "membership.activated",
          entityId: data.subscription.subscriptionId,
          data: {
            userName,
            userEmail,
            billingCycle,
            tier: "club",
          },
        }),
      }).catch(() => {});

      setDigitalCard(data.subscription.digitalCard);
      setIsSubscribed(true);
    } catch (err: any) {
      alert(err.message || "Error al activar membresía");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#19201E] text-[#FCFBF7] pb-24 font-sans">
      <DemoDisclaimerStrip context="Ride or Fly Club · Membresía Transversal, Tarifas Miembro y Calculadora Interactiva de Ahorro." />

      {/* 1. HERO CINEMATOGRÁFICO CLUB (IMAGE 2) */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#172B21] py-16 px-6">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D1B77A]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-4xl space-y-6">
          <div className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-[#D1B77A]" />
            <span className="text-[11px] font-mono text-[#D1B77A] uppercase font-bold tracking-widest">
              Ride or Fly Club · Membership
            </span>
          </div>

          <div className="relative rounded-3xl overflow-hidden border border-[#D1B77A]/30 shadow-2xl h-80 md:h-96">
            <img
              src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80"
              alt="Club Ride or Fly"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#19201E] via-[#19201E]/60 to-transparent flex flex-col justify-end p-8 space-y-3">
              <span className="text-xs font-mono text-[#D1B77A] uppercase font-bold">
                colombia.travel · Experiencias Oficiales
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold font-serif tracking-tight text-white">
                CLUB. <br />
                <span className="text-[#D1B77A]">More adventure. Less spending.</span>
              </h1>
              <p className="text-xs md:text-sm text-gray-200 max-w-2xl leading-relaxed">
                One membership. Two worlds. Acceso a tarifas exclusivas en experiencias participantes de moto y vuelo, indumentaria con descuento, convocatorias anticipadas y beneficios en red de aliados.
              </p>
            </div>
          </div>

          {/* Grid de 6 Beneficios Principales (Image 2) */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pt-2 text-xs">
            <div className="p-4 rounded-2xl bg-[#19201E]/80 border border-white/10 flex items-center gap-3">
              <Tag className="w-5 h-5 text-[#D1B77A] shrink-0" />
              <div>
                <h4 className="font-bold text-white">Member-only prices</h4>
                <p className="text-[11px] text-gray-400">Hasta 20% off en reservas</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#19201E]/80 border border-white/10 flex items-center gap-3">
              <Zap className="w-5 h-5 text-[#88C7A4] shrink-0" />
              <div>
                <h4 className="font-bold text-white">Last-minute deals</h4>
                <p className="text-[11px] text-gray-400">Cupos de último minuto</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#19201E]/80 border border-white/10 flex items-center gap-3">
              <Gift className="w-5 h-5 text-[#BCDCE8] shrink-0" />
              <div>
                <h4 className="font-bold text-white">Equipment discounts</h4>
                <p className="text-[11px] text-gray-400">Marcas oficiales aliadas</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#19201E]/80 border border-white/10 flex items-center gap-3">
              <Calendar className="w-5 h-5 text-[#D1B77A] shrink-0" />
              <div>
                <h4 className="font-bold text-white">Early event access</h4>
                <p className="text-[11px] text-gray-400">Prioridad en travesías</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#19201E]/80 border border-white/10 flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-[#88C7A4] shrink-0" />
              <div>
                <h4 className="font-bold text-white">Sponsored benefits</h4>
                <p className="text-[11px] text-gray-400">Beneficios por marcas</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#19201E]/80 border border-white/10 flex items-center gap-3">
              <Crown className="w-5 h-5 text-[#BCDCE8] shrink-0" />
              <div>
                <h4 className="font-bold text-white">Adventure Rewards</h4>
                <p className="text-[11px] text-gray-400">Puntos dobles por aventura</p>
              </div>
            </div>
          </div>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => setJoinModalOpen(true)}
              className="px-8 py-3.5 rounded-full bg-[#D1B77A] text-[#19201E] font-bold text-xs uppercase tracking-wider shadow-xl hover:bg-white transition"
            >
              Discover Club Membership
            </button>
          </div>
        </div>
      </section>

      {/* 2. PROPOSED MEMBERSHIP STRUCTURE (IMAGE 2 & 3) */}
      <section className="py-16 px-6 border-b border-white/10">
        <div className="mx-auto max-w-4xl space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold font-serif">
              Proposed membership structure
            </h2>
            <p className="text-xs text-gray-400 max-w-xl mx-auto">
              Inicia con una cuenta gratuita o activa la membresía premium para disfrutar de privilegios en cada experiencia.
            </p>

            {/* Toggle Anual / Mensual */}
            <div className="inline-flex rounded-full border border-white/15 bg-black/40 p-1 gap-2 mt-4 text-xs font-bold">
              <button
                type="button"
                onClick={() => setBillingCycle("annual")}
                className={`px-4 py-1.5 rounded-full transition ${
                  billingCycle === "annual" ? "bg-[#D1B77A] text-[#0a1116] shadow" : "text-gray-400 hover:text-white"
                }`}
              >
                Plan Anual (Ahorra $109.800)
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle("monthly")}
                className={`px-4 py-1.5 rounded-full transition ${
                  billingCycle === "monthly" ? "bg-white text-[#0a1116] shadow" : "text-gray-400 hover:text-white"
                }`}
              >
                Plan Mensual ($29.900 / mes)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            {/* PLAN EXPLORER ($0) */}
            <div className="rounded-3xl border border-white/10 bg-[#172B21]/60 p-8 space-y-6 flex flex-col justify-between shadow-xl">
              <div className="space-y-4">
                <span className="text-[10px] font-mono text-gray-400 uppercase font-bold tracking-wider">
                  FREE ACCOUNT
                </span>
                <h3 className="text-2xl font-bold font-serif text-white">Explorer</h3>
                <div className="text-3xl font-bold font-mono text-white">$0</div>

                <ul className="space-y-2.5 text-gray-300 pt-2 border-t border-white/10">
                  <li className="flex items-center gap-2">
                    <span className="text-[#88C7A4]">✓</span> Explore and book
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#88C7A4]">✓</span> Adventure Passport
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#88C7A4]">✓</span> Save favorites
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#88C7A4]">✓</span> Join eligible communities
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#88C7A4]">✓</span> Basic rewards (1x puntos)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#88C7A4]">✓</span> Garage and Flight Logbook
                  </li>
                </ul>
              </div>

              <Link
                href="/explore"
                className="w-full py-3 rounded-full border border-white/20 text-center font-bold text-white hover:bg-white/10 transition block"
              >
                Continuar Gratis
              </Link>
            </div>

            {/* PLAN RIDE OR FLY CLUB ($29.900 / mes o $249.000 / año) */}
            <div className="rounded-3xl border-2 border-[#D1B77A] bg-gradient-to-br from-[#172B21] via-[#19201E] to-[#172B21] p-8 space-y-6 flex flex-col justify-between shadow-2xl relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 rounded-full bg-[#D1B77A] text-[#19201E] font-extrabold text-[10px] uppercase tracking-wider">
                  PREMIUM MEMBERSHIP
                </span>
              </div>

              <div className="space-y-4">
                <span className="text-[10px] font-mono text-[#D1B77A] uppercase font-bold tracking-wider">
                  CLUB ECONOMY
                </span>
                <h3 className="text-2xl font-bold font-serif text-white">Ride or Fly Club</h3>
                <div>
                  <div className="text-3xl font-bold font-mono text-[#D1B77A]">
                    {billingCycle === "annual" ? "$249.000" : "$29.900"}
                  </div>
                  <span className="text-[11px] text-gray-400">
                    COP / {billingCycle === "annual" ? "año (Propuesta anual)" : "mes (Propuesta mensual)"}
                  </span>
                </div>

                <ul className="space-y-2.5 text-gray-200 pt-2 border-t border-white/10 font-medium">
                  <li className="flex items-center gap-2">
                    <span className="text-[#D1B77A]">✓</span> Everything in Explorer
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#D1B77A]">✓</span> Exclusive member prices
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#D1B77A]">✓</span> Last-minute opportunities
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#D1B77A]">✓</span> Brand and equipment offers
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#D1B77A]">✓</span> Enhanced rewards (2x puntos)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#D1B77A]">✓</span> Early access to selected events
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#D1B77A]">✓</span> Participating partner benefits
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => setJoinModalOpen(true)}
                className="w-full py-3.5 rounded-full bg-[#D1B77A] text-[#19201E] font-extrabold text-center hover:bg-white transition shadow-lg"
              >
                Unirme a Ride or Fly Club
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SHOW MEMBER PRICES EVERYWHERE (IMAGE 3) */}
      <section className="py-16 px-6 border-b border-white/10 bg-[#172B21]/40">
        <div className="mx-auto max-w-4xl space-y-6 text-xs">
          <div>
            <h2 className="text-2xl font-bold font-serif">Show member prices everywhere</h2>
            <p className="text-gray-400 text-[11px] mt-1">
              Uno de los mecanismos más potentes de conversión: mostrar el precio regular y la tarifa exclusiva de miembro en experiencias y productos participantes.
            </p>
          </div>

          <div className="space-y-3">
            {/* Ítem 1: Panoramic flight */}
            <div className="p-4 rounded-3xl border border-white/10 bg-[#172B21]/60 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1508672019048-805b876b67e2?auto=format&fit=crop&w=200&q=80"
                  alt="Panoramic flight"
                  className="w-16 h-16 rounded-2xl object-cover shrink-0"
                />
                <div>
                  <h4 className="font-bold text-sm text-white">Panoramic flight experience</h4>
                  <p className="text-gray-400 text-[11px]">Skyfly - San Félix</p>
                  <p className="text-gray-400 line-through text-[11px]">Regular price: $240.000</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold font-mono text-[#88C7A4]">$216.000</span>
                <p className="text-[10px] text-gray-400">Club member price (10% off)</p>
              </div>
            </div>

            {/* Ítem 2: Adventure helmet */}
            <div className="p-4 rounded-3xl border border-white/10 bg-[#172B21]/60 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=200&q=80"
                  alt="Adventure helmet"
                  className="w-16 h-16 rounded-2xl object-cover shrink-0"
                />
                <div>
                  <h4 className="font-bold text-sm text-white">Adventure helmet</h4>
                  <p className="text-gray-400 text-[11px]">Participating equipment brand</p>
                  <p className="text-gray-400 line-through text-[11px]">Regular price: $850.000</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold font-mono text-[#88C7A4]">$765.000</span>
                <p className="text-[10px] text-gray-400">Club member price (10% off)</p>
              </div>
            </div>

            {/* Ítem 3: Weekend mountain tour */}
            <div className="p-4 rounded-3xl border border-white/10 bg-[#172B21]/60 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=200&q=80"
                  alt="Weekend mountain tour"
                  className="w-16 h-16 rounded-2xl object-cover shrink-0"
                />
                <div>
                  <h4 className="font-bold text-sm text-white">Weekend mountain tour</h4>
                  <p className="text-gray-400 text-[11px]">Participating tour operator</p>
                  <p className="text-gray-400 line-through text-[11px]">Regular price: $1.200.000</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold font-mono text-[#88C7A4]">$1.080.000</span>
                <p className="text-[10px] text-gray-400">Club member price (10% off)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MEMBERSHIP SAVINGS CALCULATOR (IMAGE 4) */}
      <section className="py-16 px-6">
        <div className="mx-auto max-w-2xl rounded-3xl border border-white/15 bg-gradient-to-br from-[#172B21] via-[#19201E] to-[#172B21] p-8 shadow-2xl space-y-6 text-xs">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold font-serif text-white">Membership savings calculator</h2>
            <p className="text-gray-400 text-[11px]">
              How much could you save with Club? (Interactive annual savings example - COP)
            </p>
          </div>

          <div className="space-y-5 border-t border-white/10 pt-4">
            {/* Slider 1: Flights per year */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-gray-300 font-bold">Flights per year:</span>
                <span className="font-mono font-bold text-white text-sm">{flightsPerYear}</span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                value={flightsPerYear}
                onChange={(e) => setFlightsPerYear(Number(e.target.value))}
                className="w-full accent-[#D1B77A] cursor-pointer"
              />
            </div>

            {/* Slider 2: Courses per year */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-gray-300 font-bold">Courses per year:</span>
                <span className="font-mono font-bold text-white text-sm">{coursesPerYear}</span>
              </div>
              <input
                type="range"
                min="0"
                max="6"
                value={coursesPerYear}
                onChange={(e) => setCoursesPerYear(Number(e.target.value))}
                className="w-full accent-[#D1B77A] cursor-pointer"
              />
            </div>

            {/* Slider 3: Tours per year */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-gray-300 font-bold">Tours per year:</span>
                <span className="font-mono font-bold text-white text-sm">{toursPerYear}</span>
              </div>
              <input
                type="range"
                min="0"
                max="6"
                value={toursPerYear}
                onChange={(e) => setToursPerYear(Number(e.target.value))}
                className="w-full accent-[#D1B77A] cursor-pointer"
              />
            </div>

            {/* Slider 4: Annual equipment purchases */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-gray-300 font-bold">Annual equipment purchases:</span>
                <span className="font-mono font-bold text-white text-sm">{formatCop(equipmentPurchasesCop)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="5000000"
                step="100000"
                value={equipmentPurchasesCop}
                onChange={(e) => setEquipmentPurchasesCop(Number(e.target.value))}
                className="w-full accent-[#D1B77A] cursor-pointer"
              />
            </div>
          </div>

          {/* Breakdown & Net Savings Result (Exact Match to Image 4) */}
          <div className="border-t border-white/10 pt-4 space-y-2">
            <div className="flex justify-between text-gray-300">
              <span>Potential discounts:</span>
              <span className="font-mono font-bold">{formatCop(savings.potentialDiscountsCop)}</span>
            </div>

            <div className="flex justify-between text-gray-300">
              <span>Annual membership cost:</span>
              <span className="font-mono font-bold">{formatCop(savings.membershipCostCop)}</span>
            </div>

            <div className="border-t border-white/10 pt-3">
              <span className="text-gray-400 text-[11px] block">Potential savings after membership cost:</span>
              <div className="text-3xl font-extrabold font-mono text-emerald-400 mt-1">
                {savings.netSavingsCop > 0 ? `+${formatCop(savings.netSavingsCop)}` : formatCop(savings.netSavingsCop)}
              </div>
            </div>

            <p className="text-[10px] text-gray-500 pt-2 leading-relaxed">
              Illustrative model assuming participating services offer the specified discounts. Actual savings will depend on available offers, exclusions and customer purchases.
            </p>
          </div>
        </div>
      </section>

      {/* MODAL DE SUSCRIPCIÓN RÁPIDA AL CLUB */}
      {joinModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-[#0f1b22] border border-white/20 rounded-3xl p-6 text-xs space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-[#D1B77A]" />
                <h3 className="text-base font-bold font-serif text-white">Activar Ride or Fly Club</h3>
              </div>
              <button
                type="button"
                onClick={() => setJoinModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {!isSubscribed ? (
              <form onSubmit={handleJoinClub} className="space-y-4">
                <div className="p-3 rounded-2xl bg-black/40 border border-white/5 space-y-1">
                  <span className="text-[10px] text-gray-400 font-bold">Plan Seleccionado:</span>
                  <div className="flex justify-between items-center font-bold">
                    <span className="text-white">
                      Ride or Fly Club ({billingCycle === "annual" ? "Anual" : "Mensual"})
                    </span>
                    <span className="font-mono text-[#D1B77A]">
                      {billingCycle === "annual" ? "$249.000 / año" : "$29.900 / mes"}
                    </span>
                  </div>
                </div>

                <div>
                  <span className="block mb-1 text-gray-400">Nombre del Titular:</span>
                  <input
                    type="text"
                    required
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full rounded-xl bg-black/40 border border-white/10 p-2.5 text-white"
                  />
                </div>

                <div>
                  <span className="block mb-1 text-gray-400">Correo Electrónico:</span>
                  <input
                    type="email"
                    required
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    className="w-full rounded-xl bg-black/40 border border-white/10 p-2.5 text-white"
                  />
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-[10px] text-gray-400 space-y-1">
                  <p className="font-bold text-gray-300">Garantía Ride or Fly:</p>
                  <p>• Cancela en cualquier momento desde tu perfil sin cláusulas de permanencia.</p>
                  <p>• Activación inmediata de tarifas miembro y pase digital.</p>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-full bg-[#D1B77A] text-[#0a1116] font-extrabold shadow-lg hover:bg-white transition disabled:opacity-50"
                >
                  {submitting ? "Activando Membresía en Wompi..." : "Confirmar y Activar Membresía"}
                </button>
              </form>
            ) : (
              <div className="text-center py-6 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="text-base font-bold text-white">¡Membresía Club Activada!</h4>
                <p className="text-gray-300 text-xs">
                  Tu pase digital ha sido emitido. Ya tienes habilitadas las tarifas exclusivas de miembro en todo el catálogo.
                </p>

                {digitalCard && (
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-[#172B21] to-[#12232c] border border-[#D1B77A]/40 text-left space-y-2 font-mono">
                    <div className="flex justify-between items-center text-[10px] text-[#D1B77A]">
                      <span>RIDE OR FLY CLUB</span>
                      <span>{digitalCard.membershipNumber}</span>
                    </div>
                    <div className="text-sm font-bold text-white">{digitalCard.memberName}</div>
                    <div className="flex justify-between items-center text-[10px] text-gray-300 pt-2 border-t border-white/10">
                      <span>Válido hasta: {digitalCard.validUntil}</span>
                      <span className="text-emerald-400 font-bold">2.450 pts</span>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setJoinModalOpen(false)}
                  className="mt-2 px-6 py-2 rounded-full bg-[#D1B77A] text-[#0a1116] font-bold text-xs"
                >
                  Comenzar a Explorar con Descuento
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
