"use client";

import React, { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  CreditCard,
  Gift,
  Lock,
  ShieldCheck,
  Sparkles,
  QrCode,
  Wind,
  Bike,
  MapPin,
  ShoppingBag,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { Navbar } from "@/components/design-system/Navbar";
import { Footer } from "@/components/design-system/Footer";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { EXPERIENCES_CATALOG } from "@/lib/data/demo-catalog";
import { INITIAL_TOURS_CATALOG, TourItinerary } from "@/lib/domain/tours-and-upsells";
import { formatCop } from "@/lib/domain/types";
import {
  BookingOrderKind,
  BrandDiscountCode,
  INITIAL_BRAND_DISCOUNTS,
  INITIAL_LIVE_BOOKINGS,
  INITIAL_LIVE_PRODUCTS,
  LiveBookingOrderRecord,
  LiveBrandProduct,
  STORAGE_KEYS,
  mergeById,
  readClientMirror,
  writeClientMirror,
} from "@/lib/data/live-platform-store";

interface SavedCartItem {
  product: LiveBrandProduct;
  qty: number;
}

function CheckoutContent() {
  const searchParams = useSearchParams();
  const modeParam = searchParams.get("mode");

  const [kind, setKind] = useState<BookingOrderKind>(
    modeParam === "shop" ? "shop_order" : modeParam === "tour" ? "tour" : modeParam === "moto" ? "moto_class" : "flight"
  );

  // Live catalogs
  const [liveTours, setLiveTours] = useState<TourItinerary[]>(INITIAL_TOURS_CATALOG);
  const [liveProducts, setLiveProducts] = useState<LiveBrandProduct[]>(INITIAL_LIVE_PRODUCTS);
  const [cartItems, setCartItems] = useState<SavedCartItem[]>([]);

  // Selection state
  const flightExperiences = EXPERIENCES_CATALOG.filter((e) => e.brand === "skyfly");
  const motoExperiences = EXPERIENCES_CATALOG.filter((e) => e.brand === "cero-a-cien");

  const [selectedFlightId, setSelectedFlightId] = useState(flightExperiences[0]?.id || "skyfly-san-felix");
  const [selectedMotoId, setSelectedMotoId] = useState(motoExperiences[0]?.id || "exp-cac-01");
  const [selectedTourId, setSelectedTourId] = useState(INITIAL_TOURS_CATALOG[0]?.id || "tour-antioquia-vuelo");
  const [selectedProductId, setSelectedProductId] = useState(INITIAL_LIVE_PRODUCTS[0]?.id || "");

  // Customer inputs
  const [customerName, setCustomerName] = useState("Camilo Rodríguez");
  const [customerEmail, setCustomerEmail] = useState("camilo@rideorfly.co");
  const [customerPhone, setCustomerPhone] = useState("+57 300 412 8890");
  const [customerCity, setCustomerCity] = useState("Medellín");
  const [scheduledDate, setScheduledDate] = useState("2026-12-06 10:00 AM");
  const [quantity, setQuantity] = useState(1);
  const [passengerWeightKg, setPassengerWeightKg] = useState(74);
  const [addMedia4k, setAddMedia4k] = useState(true);
  const [isClubMember, setIsClubMember] = useState(true);
  const [isGiftVoucher, setIsGiftVoucher] = useState(false);
  const [acceptedPolicies, setAcceptedPolicies] = useState(true);

  const [secondsLeft, setSecondsLeft] = useState(899);
  const [processing, setProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<LiveBookingOrderRecord | null>(null);

  // Live Brand Promo / Discount Codes
  const [availableDiscounts, setAvailableDiscounts] = useState<BrandDiscountCode[]>(INITIAL_BRAND_DISCOUNTS);
  const [promoCodeInput, setPromoCodeInput] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState<BrandDiscountCode | null>(null);
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);

  useEffect(() => {
    const t = setInterval(() => setSecondsLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const localTours = readClientMirror<TourItinerary[]>(STORAGE_KEYS.tours, INITIAL_TOURS_CATALOG);
    const localProds = readClientMirror<LiveBrandProduct[]>(STORAGE_KEYS.products, INITIAL_LIVE_PRODUCTS);
    const savedCart = readClientMirror<SavedCartItem[]>(STORAGE_KEYS.cart, []);
    setLiveTours(localTours);
    setLiveProducts(localProds);
    setCartItems(savedCart);
    if (localProds[0]) setSelectedProductId(localProds[0].id);

    fetch("/api/tours").then((r) => r.json()).then((d) => {
      if (Array.isArray(d.tours)) setLiveTours(mergeById(d.tours, localTours));
    }).catch(() => {});

    fetch("/api/products").then((r) => r.json()).then((d) => {
      if (Array.isArray(d.products)) setLiveProducts(mergeById(d.products, localProds));
    }).catch(() => {});

    const localDiscs = readClientMirror<BrandDiscountCode[]>(
      STORAGE_KEYS.brandDiscounts,
      INITIAL_BRAND_DISCOUNTS
    );
    setAvailableDiscounts(localDiscs);
    fetch("/api/brands/storefront").then((r) => r.json()).then((d) => {
      if (Array.isArray(d.discounts)) setAvailableDiscounts(mergeById(d.discounts, localDiscs));
    }).catch(() => {});
  }, []);

  // Resolve currently selected item details
  const selectedFlight = flightExperiences.find((e) => e.id === selectedFlightId) || flightExperiences[0];
  const selectedMoto = motoExperiences.find((e) => e.id === selectedMotoId) || motoExperiences[0];
  const selectedTour = liveTours.find((t) => t.id === selectedTourId) || liveTours[0];
  const selectedProduct = liveProducts.find((p) => p.id === selectedProductId) || liveProducts[0];

  let itemTitle = "";
  let itemId = "";
  let providerName = "";
  let subtotalCop = 0;

  if (kind === "flight" && selectedFlight) {
    itemTitle = selectedFlight.title + (addMedia4k ? " + Video 4K" : "");
    itemId = selectedFlight.id;
    providerName = "Skyfly Oficial · Capitán Julián Osorio";
    subtotalCop = ((selectedFlight.basePriceCop || 250000) + (addMedia4k ? 60000 : 0)) * quantity;
  } else if (kind === "moto_class" && selectedMoto) {
    itemTitle = selectedMoto.title;
    itemId = selectedMoto.id;
    providerName = "Cero a Cien Academy · Instructor Mateo Ramírez";
    subtotalCop = (selectedMoto.basePriceCop || 350000) * quantity;
  } else if (kind === "tour" && selectedTour) {
    itemTitle = selectedTour.title;
    itemId = selectedTour.id;
    providerName = selectedTour.operatorName;
    subtotalCop = selectedTour.pricePerPaxCop * quantity;
  } else {
    if (cartItems.length > 0) {
      itemTitle = cartItems.map((c) => `${c.qty}x ${c.product.title}`).join(", ");
      itemId = cartItems[0].product.id;
      providerName = cartItems[0].product.brandName;
      subtotalCop = cartItems.reduce((acc, c) => acc + c.product.priceCop * c.qty, 0);
    } else if (selectedProduct) {
      itemTitle = selectedProduct.title;
      itemId = selectedProduct.id;
      providerName = selectedProduct.brandName;
      subtotalCop = selectedProduct.priceCop * quantity;
    }
  }

  const clubSavingsCop = isClubMember ? Math.round(subtotalCop * 0.15) : 0;
  const promoSavingsCop = appliedDiscount
    ? appliedDiscount.type === "percent"
      ? Math.round((subtotalCop - clubSavingsCop) * (appliedDiscount.value / 100))
      : appliedDiscount.value
    : 0;
  const grandTotalCop = Math.max(0, subtotalCop - clubSavingsCop - promoSavingsCop);

  const handleApplyPromoCode = () => {
    const cleaned = promoCodeInput.trim().toUpperCase();
    if (!cleaned) return;
    const found = availableDiscounts.find((d) => d.active && d.code.toUpperCase() === cleaned);
    if (!found) {
      setAppliedDiscount(null);
      setPromoFeedback("Código no válido o vencido. Prueba ROYAL15, SHAFT50K o FLY10.");
      return;
    }
    if (subtotalCop < found.minOrderCop) {
      setAppliedDiscount(null);
      setPromoFeedback(`Este cupón requiere una compra mínima de ${formatCop(found.minOrderCop)}.`);
      return;
    }
    setAppliedDiscount(found);
    setPromoFeedback(`¡Cupón ${found.code} (${found.brandName}) aplicado con éxito!`);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const handleConfirmPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!acceptedPolicies) {
      setErrorMsg("Debes aceptar el consentimiento informado y la política de seguridad.");
      return;
    }
    if (kind === "flight" && (passengerWeightKg < 35 || passengerWeightKg > 115)) {
      setErrorMsg("Seguridad aérea: el peso del pasajero debe estar entre 35 kg y 115 kg.");
      return;
    }

    setProcessing(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          title: itemTitle,
          itemId,
          providerOrBrandName: providerName,
          customerName,
          customerEmail,
          customerPhone,
          customerCity,
          scheduledDate: kind === "shop_order" ? "Envío Nacional 24-48h" : scheduledDate,
          quantity: kind === "shop_order" && cartItems.length > 0 ? cartItems.reduce((a, c) => a + c.qty, 0) : quantity,
          passengerWeightKg: kind === "flight" ? passengerWeightKg : undefined,
          isClubMember,
          isGiftVoucher,
          healthWaiverAccepted: acceptedPolicies,
          grossTotalCop: grandTotalCop,
          clubSavingsCop,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error confirmando el pago");

      const booking: LiveBookingOrderRecord = data.booking;
      const existing = readClientMirror<LiveBookingOrderRecord[]>(STORAGE_KEYS.bookings, INITIAL_LIVE_BOOKINGS);
      writeClientMirror(STORAGE_KEYS.bookings, [booking, ...existing.filter((b) => b.id !== booking.id)]);

      if (kind === "shop_order") {
        writeClientMirror(STORAGE_KEYS.cart, []);
        setCartItems([]);
      }

      setConfirmedBooking(booking);
    } catch (err: any) {
      setErrorMsg(err?.message || "No se pudo procesar el pago.");
    } finally {
      setProcessing(false);
    }
  };

  const destinationDashboard =
    confirmedBooking?.kind === "flight"
      ? { href: "/pilot", label: "Ver este Vuelo en Pilot Cockpit (/pilot)" }
      : confirmedBooking?.kind === "moto_class"
        ? { href: "/instructor", label: "Ver este Alumno en Instructor OS (/instructor)" }
        : confirmedBooking?.kind === "tour"
          ? { href: "/provider/dashboard", label: "Ver este Cupo en Tour / Provider OS" }
          : { href: "/brand/dashboard", label: "Ver y Despachar Pedido en Brand OS" };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA]">
      <DemoDisclaimerStrip context="Checkout Unificado en Vivo · Al confirmar, tu reserva/pedido aparece al instante en Passport, Piloto/Instructor/Marca y Super Admin." />
      <Navbar variant="ecosystem" />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#F2C894]">
              Motor Transaccional Ride or Fly · Wompi / PSE / Nequi
            </span>
            <h1 className="mt-1 font-display text-3xl font-extrabold text-white">
              Checkout Unificado
            </h1>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#60BEDA]/30 bg-[#0f1b22] px-4 py-2 text-xs font-semibold text-[#60BEDA]">
            <Clock className="h-4 w-4" />
            <span>Hold Atómico de Cupo:</span>
            <span className="font-mono font-bold text-white">{mins}:{secs}</span>
          </div>
        </div>

        {/* CONFIRMED WOW RECEIPT */}
        {confirmedBooking ? (
          <div className="mx-auto max-w-3xl rounded-3xl border border-emerald-500/40 bg-[#0f1b22] p-8 shadow-2xl space-y-6 text-xs">
            <div className="text-center space-y-2">
              <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <span className="inline-block rounded-full bg-emerald-500/20 px-3 py-1 font-mono text-[10px] font-bold text-emerald-300 uppercase">
                PAGO CONFIRMADO &amp; ENRUTADO EN TIEMPO REAL
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                ¡Listo, {confirmedBooking.customerName}!
              </h2>
              <p className="text-gray-300">
                Tu reserva/pedido <strong>{confirmedBooking.title}</strong> fue asentada en el libro mayor y enviada a todos los portales operativos.
              </p>
            </div>

            {/* QR Boarding Pass Card */}
            <div className="rounded-2xl border border-[#F2C894]/40 bg-gradient-to-br from-[#172B21] to-[#0a1116] p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase text-[#F2C894] font-bold">CÓDIGO QR DE ACCESO / SEGUIMIENTO</span>
                <p className="font-mono text-lg font-extrabold text-white">{confirmedBooking.qrToken}</p>
                <p className="text-gray-300">Operador: <strong>{confirmedBooking.providerOrBrandName}</strong></p>
                <p className="text-gray-400">Agenda / Envío: {confirmedBooking.scheduledDate} · Puntos ganados: <strong className="text-emerald-300">+{confirmedBooking.pointsEarned} pts</strong></p>
              </div>
              <div className="rounded-2xl bg-white p-3 text-[#0a1116] flex flex-col items-center">
                <QrCode className="w-14 h-14" />
                <span className="font-mono text-[9px] font-bold mt-1">{confirmedBooking.id}</span>
              </div>
            </div>

            {/* Transparent Financial Allocation */}
            <div className="rounded-2xl bg-black/40 border border-white/10 p-4 space-y-2 font-mono text-[11px]">
              <p className="text-[10px] uppercase text-[#60BEDA] font-bold">Desglose Financiero Inmutable (Alpha Vision Revenue OS)</p>
              <div className="flex justify-between">
                <span className="text-gray-400">Total Pagado por Cliente:</span>
                <strong className="text-[#F2C894]">{formatCop(confirmedBooking.grossTotalCop)}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Neto Operador / Marca:</span>
                <strong className="text-white">{formatCop(confirmedBooking.providerNetCop)}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Comisión Plataforma:</span>
                <strong className="text-emerald-300">{formatCop(confirmedBooking.platformCommissionCop)}</strong>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-1">
                <span className="text-gray-400">Acreditado a Recuperación Alpha Vision (Meta 60M):</span>
                <strong className="text-[#60BEDA]">{formatCop(confirmedBooking.alphaVisionShareCop)}</strong>
              </div>
            </div>

            {/* 1-CLICK DEMO JUMP BUTTONS */}
            <div className="space-y-2.5 pt-2">
              <p className="text-center font-bold text-[#F2C894] uppercase tracking-wider text-[10px]">
                Continúa el Recorrido en Vivo (Haz clic para ver esta reserva en cada portal):
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Link
                  href="/passport"
                  className="rounded-full bg-[#F2C894] py-3 px-4 text-center font-extrabold text-[#0a1116] hover:bg-white transition flex items-center justify-center gap-1.5"
                >
                  Ver en Passport Cliente <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href={destinationDashboard.href}
                  className="rounded-full bg-[#178FAF] py-3 px-4 text-center font-extrabold text-white hover:bg-[#1ca2c6] transition flex items-center justify-center gap-1.5"
                >
                  {destinationDashboard.label} <ExternalLink className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/admin/super"
                  className="rounded-full border border-white/20 bg-white/5 py-3 px-4 text-center font-bold text-white hover:bg-white/10 transition"
                >
                  Ver en Super Admin →
                </Link>
              </div>
              <button
                type="button"
                onClick={() => setConfirmedBooking(null)}
                className="w-full text-center text-gray-400 hover:text-white pt-2"
              >
                + Hacer otra reserva o compra demo
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleConfirmPayment} className="grid grid-cols-1 gap-8 lg:grid-cols-12 text-xs">
            {/* LEFT COLUMN: CONFIGURATION */}
            <div className="space-y-6 lg:col-span-7">
              {/* Vertical Selector */}
              <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-white">1. ¿Qué deseas reservar o comprar?</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: "flight", label: "Vuelo Skyfly", icon: Wind },
                    { id: "moto_class", label: "Clase Moto", icon: Bike },
                    { id: "tour", label: "Tour Multi-Día", icon: MapPin },
                    { id: "shop_order", label: `Tienda (${cartItems.length || 1})`, icon: ShoppingBag },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setKind(tab.id as BookingOrderKind)}
                        className={`rounded-2xl border p-3 font-bold flex flex-col items-center gap-1.5 transition ${
                          kind === tab.id
                            ? "border-[#F2C894] bg-[#F2C894]/15 text-[#F2C894]"
                            : "border-white/10 bg-black/30 text-gray-300 hover:border-white/25"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Dynamic Picker */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">Selección</label>
                    {kind === "flight" && (
                      <select
                        value={selectedFlightId}
                        onChange={(e) => setSelectedFlightId(e.target.value)}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
                      >
                        {flightExperiences.map((e) => (
                          <option key={e.id} value={e.id}>
                            {e.title} ({formatCop(e.basePriceCop)})
                          </option>
                        ))}
                      </select>
                    )}
                    {kind === "moto_class" && (
                      <select
                        value={selectedMotoId}
                        onChange={(e) => setSelectedMotoId(e.target.value)}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
                      >
                        {motoExperiences.map((e) => (
                          <option key={e.id} value={e.id}>
                            {e.title} ({formatCop(e.basePriceCop)})
                          </option>
                        ))}
                      </select>
                    )}
                    {kind === "tour" && (
                      <select
                        value={selectedTourId}
                        onChange={(e) => setSelectedTourId(e.target.value)}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
                      >
                        {liveTours.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.title} ({formatCop(t.pricePerPaxCop)})
                          </option>
                        ))}
                      </select>
                    )}
                    {kind === "shop_order" && (
                      cartItems.length > 0 ? (
                        <div className="rounded-xl bg-black/40 border border-emerald-500/30 p-3 text-emerald-300">
                          Carrito desde /shop: <strong>{itemTitle}</strong>
                        </div>
                      ) : (
                        <select
                          value={selectedProductId}
                          onChange={(e) => setSelectedProductId(e.target.value)}
                          className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white"
                        >
                          {liveProducts.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.title} · {p.brandName} ({formatCop(p.priceCop)})
                            </option>
                          ))}
                        </select>
                      )
                    )}
                  </div>

                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">
                      {kind === "shop_order" ? "Unidades" : "Participantes / Cupos"}
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2.5 text-white font-mono"
                    />
                  </div>
                </div>

                {kind === "flight" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
                    <div>
                      <label className="block mb-1 text-gray-300 font-semibold">Peso del Pasajero (kg · Seguridad Aérea 35–115kg)</label>
                      <input
                        type="number"
                        value={passengerWeightKg}
                        onChange={(e) => setPassengerWeightKg(Number(e.target.value))}
                        className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-white font-mono"
                      />
                    </div>
                    <label className="flex items-center gap-2.5 rounded-xl bg-black/35 border border-white/10 px-3 py-2 cursor-pointer mt-4 sm:mt-0">
                      <input
                        type="checkbox"
                        checked={addMedia4k}
                        onChange={(e) => setAddMedia4k(e.target.checked)}
                        className="accent-[#F2C894]"
                      />
                      <span>Agregar Cápsula Video &amp; Fotos 4K (+{formatCop(60000)})</span>
                    </label>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsClubMember((v) => !v)}
                    className={`rounded-full px-4 py-2 font-bold border transition ${
                      isClubMember
                        ? "border-emerald-400 bg-emerald-500/20 text-emerald-300"
                        : "border-white/15 bg-white/5 text-gray-300"
                    }`}
                  >
                    {isClubMember ? "✓ Miembro Ride or Fly Club (-15% aplicado)" : "Aplicar descuento Miembro Club (-15%)"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsGiftVoucher((v) => !v)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-bold border transition ${
                      isGiftVoucher
                        ? "border-[#F2C894] bg-[#F2C894]/20 text-[#F2C894]"
                        : "border-white/15 bg-white/5 text-gray-300"
                    }`}
                  >
                    <Gift className="w-3.5 h-3.5" />
                    {isGiftVoucher ? "✓ Bono Regalo" : "Comprar como regalo"}
                  </button>
                </div>
              </div>

              {/* Customer Details */}
              <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-white">2. Datos del Cliente &amp; Agenda</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">Nombre Completo *</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">Correo (Recibe QR &amp; Factura) *</label>
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">
                      {kind === "shop_order" ? "Ciudad de Envío" : "Fecha y Hora Preferida"}
                    </label>
                    <input
                      type="text"
                      value={kind === "shop_order" ? customerCity : scheduledDate}
                      onChange={(e) => (kind === "shop_order" ? setCustomerCity(e.target.value) : setScheduledDate(e.target.value))}
                      className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white"
                    />
                  </div>
                </div>

                <label className="flex items-start gap-2.5 text-gray-300 pt-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptedPolicies}
                    onChange={(e) => setAcceptedPolicies(e.target.checked)}
                    className="mt-0.5 accent-[#F2C894]"
                  />
                  <span>
                    Acepto el consentimiento informado de seguridad, la política de reprogramación climática sin costo y el tratamiento privado de datos (Ley 1581).
                  </span>
                </label>

                {errorMsg && (
                  <div className="rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-2.5 text-red-200 font-bold">
                    {errorMsg}
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: SUMMARY & PAY BUTTON */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded-3xl border border-[#F2C894]/35 bg-[#0f1b22] p-6 space-y-5 shadow-2xl">
                <div className="border-b border-white/10 pb-4">
                  <span className="text-[10px] font-mono uppercase text-[#60BEDA] font-bold">RESUMEN DE COMPRA</span>
                  <h3 className="text-lg font-bold font-serif text-white mt-1">{itemTitle}</h3>
                  <p className="text-gray-400 text-[11px]">{providerName}</p>
                </div>

                <div className="space-y-2 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Subtotal:</span>
                    <span className="text-white">{formatCop(subtotalCop)}</span>
                  </div>
                  {clubSavingsCop > 0 && (
                    <div className="flex justify-between text-emerald-300">
                      <span>Descuento Ride or Fly Club (-15%):</span>
                      <span>-{formatCop(clubSavingsCop)}</span>
                    </div>
                  )}
                  {promoSavingsCop > 0 && appliedDiscount && (
                    <div className="flex justify-between text-[#60BEDA]">
                      <span>Cupón Marca ({appliedDiscount.code}):</span>
                      <span>-{formatCop(promoSavingsCop)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-extrabold border-t border-white/10 pt-3">
                    <span className="text-white">Total a Pagar:</span>
                    <span className="text-[#F2C894]">{formatCop(grandTotalCop)}</span>
                  </div>
                </div>

                {/* Live Brand Promo Code Input */}
                <div className="rounded-2xl border border-white/10 bg-black/40 p-3.5 space-y-2">
                  <span className="text-[10px] font-mono uppercase text-gray-400 font-bold block">
                    Código de Descuento de Marca (Ej: ROYAL15, SHAFT50K, FLY10)
                  </span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoCodeInput}
                      onChange={(e) => setPromoCodeInput(e.target.value.toUpperCase())}
                      placeholder="Ingresa código..."
                      className="flex-1 rounded-xl bg-black/60 border border-white/15 px-3 py-2 text-xs font-mono uppercase text-white"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromoCode}
                      className="rounded-xl bg-white/15 hover:bg-[#F2C894] hover:text-[#0a1116] px-4 py-2 text-xs font-extrabold text-white transition"
                    >
                      Aplicar
                    </button>
                  </div>
                  {promoFeedback && (
                    <p className={`text-[11px] font-semibold ${appliedDiscount ? "text-emerald-300" : "text-amber-300"}`}>
                      {promoFeedback}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={processing}
                  className="w-full rounded-full bg-[#F2C894] hover:bg-white py-3.5 font-extrabold text-[#0a1116] transition shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <CreditCard className="w-4 h-4" />
                  {processing ? "Confirmando Webhook Wompi..." : "Confirmar Pago (Wompi / PSE / Nequi Demo)"}
                </button>

                <div className="rounded-2xl bg-black/40 border border-white/10 p-3.5 text-[11px] text-gray-400 space-y-1">
                  <p className="font-bold text-emerald-300 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" /> Flujo Real de Extremo a Extremo
                  </p>
                  <p>
                    Al confirmar, se genera tu código QR, se actualizan los puntos de tu Adventure Passport y la orden aparece al instante en el panel del Piloto, Instructor, Marca y Super Admin.
                  </p>
                </div>
              </div>
            </div>
          </form>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0a1116] text-white p-10 text-center text-xs">Cargando Checkout...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
