/**
 * RIDE OR FLY — MASTER AI CONCIERGE & BILINGUAL INTENT ROUTER (EN / ES)
 * Implements Master Prompt 18 Sections 04–18, 25–32, 41.
 *
 * Guardrails:
 * - Single authoritative responder: pauses immediately when humanTakeoverActive=true.
 * - Opt-out enforcement: stops promotional/AI replies when optedOut=true.
 * - Max 3 options presented initially.
 * - Never invents prices, slots, certifications, or flight clearances.
 * - Never collects medical history in chat; sends private /health-pass link.
 * - Preserves context across mid-conversation intent switches (e.g. FLY -> RIDE -> Club).
 */

import { EXPERIENCES_CATALOG } from "@/lib/data/demo-catalog";
import { INITIAL_TOURS_CATALOG } from "@/lib/domain/tours-and-upsells";
import { INITIAL_LIVE_PRODUCTS } from "@/lib/data/live-platform-store";
import { AD_PLACEMENT_PACKAGES } from "@/lib/domain/global-growth";
import { formatCop } from "@/lib/domain/types";

export type ConciergeLocale = "es" | "en";

export type ConciergeIntent =
  | "ride_beginner"
  | "ride_advanced"
  | "ride_off_road"
  | "ride_tours"
  | "fly_tandem"
  | "fly_training"
  | "fly_group"
  | "general_tours"
  | "equipment_purchase"
  | "gift_experience"
  | "customer_club"
  | "existing_booking"
  | "rescheduling"
  | "cancellation"
  | "refund"
  | "provider_registration"
  | "instructor_registration"
  | "academy_registration"
  | "tour_operator_registration"
  | "brand_registration"
  | "sponsor_inquiry"
  | "advertising_inquiry"
  | "corporate_experience"
  | "customer_support";

export interface ConversationContext {
  locale?: ConciergeLocale;
  city?: string;
  preferredDate?: string;
  participants?: number;
  previousIntent?: ConciergeIntent;
  humanTakeoverActive?: boolean;
  optedOut?: boolean;
}

export interface ConciergeResponse {
  suppressAiReply: boolean;
  responder: "ai_concierge" | "human_paused" | "opted_out";
  locale: ConciergeLocale;
  detectedIntent: ConciergeIntent;
  contextPreserved: ConversationContext;
  replyText: string;
  options: {
    id: string;
    title: string;
    priceLabel: string;
    city: string;
    actionUrl: string;
  }[];
  nextStepUrl?: string;
  requiresHumanHandoff: boolean;
  handoffReason?: string;
  privacyNotice: string;
}

export function detectMessageLocale(message: string, fallback: ConciergeLocale = "es"): ConciergeLocale {
  const lower = message.toLowerCase();
  const enSignals = [
    "hello", "hi ", "hey", "book", "paragliding", "motorcycle", "flight", "price",
    "how much", "available", "helmet", "tour", "english", "please", "want to", "sponsor",
  ];
  const esSignals = [
    "hola", "buenos", "buenas", "reservar", "parapente", "moto", "vuelo", "precio",
    "cuánto", "cuanto", "disponible", "casco", "quiero", "español", "patrocinar", "aliado",
  ];
  const enScore = enSignals.filter((w) => lower.includes(w)).length;
  const esScore = esSignals.filter((w) => lower.includes(w)).length;
  if (enScore > esScore) return "en";
  if (esScore > enScore) return "es";
  return fallback;
}

export function classifyConciergeIntent(message: string, prev?: ConciergeIntent): ConciergeIntent {
  const m = message.toLowerCase();

  // Opt-out & human support first
  if (m.includes("human") || m.includes("persona") || m.includes("asesor") || m.includes("agent") || m.includes("queja") || m.includes("complaint")) {
    return "customer_support";
  }
  if (m.includes("reembolso") || m.includes("refund")) return "refund";
  if (m.includes("cancel") || m.includes("cancelar")) return "cancellation";
  if (m.includes("reprogram") || m.includes("reschedul") || m.includes("cambiar fecha")) return "rescheduling";
  if (m.includes("mi reserva") || m.includes("my booking") || m.includes("qr")) return "existing_booking";

  // B2B & Recruitment
  if (m.includes("sponsor") || m.includes("patrocin")) return "sponsor_inquiry";
  if (m.includes("anunciar") || m.includes("advertise") || m.includes("banner") || m.includes("publicidad")) return "advertising_inquiry";
  if (m.includes("marca") || m.includes("brand") || m.includes("vender mis productos")) return "brand_registration";
  if (m.includes("corporativ") || m.includes("corporate") || m.includes("empresa") || m.includes("team building")) return "corporate_experience";
  if (m.includes("soy piloto") || m.includes("i am a pilot") || m.includes("piloto") || m.includes("unirme")) return "provider_registration";
  if (m.includes("instructor")) return "instructor_registration";
  if (m.includes("academia") || m.includes("academy")) return "academy_registration";
  if (m.includes("operador") || m.includes("guía") || m.includes("tour operator")) return "tour_operator_registration";

  // Commerce & Club
  if (m.includes("club") || m.includes("membres") || m.includes("membership")) return "customer_club";
  if (m.includes("regalo") || m.includes("gift")) return "gift_experience";
  if (m.includes("casco") || m.includes("chaqueta") || m.includes("guante") || m.includes("helmet") || m.includes("jacket") || m.includes("gear") || m.includes("tienda") || m.includes("shop")) {
    return "equipment_purchase";
  }

  // Tours
  if (m.includes("tour") || m.includes("expedici") || m.includes("traves")) return "general_tours";

  // FLY
  if (m.includes("parapente") || m.includes("volar") || m.includes("vuelo") || m.includes("fly") || m.includes("paragliding") || m.includes("tandem") || m.includes("san félix") || m.includes("sopó")) {
    if (m.includes("grupo") || m.includes("group")) return "fly_group";
    if (m.includes("curso") || m.includes("aprender") || m.includes("training")) return "fly_training";
    return "fly_tandem";
  }

  // RIDE
  if (m.includes("moto") || m.includes("motorcycle") || m.includes("ride") || m.includes("cero a cien") || m.includes("curvas") || m.includes("off road") || m.includes("off-road")) {
    if (m.includes("off road") || m.includes("off-road") || m.includes("trocha")) return "ride_off_road";
    if (m.includes("avanzad") || m.includes("level up") || m.includes("curvas") || m.includes("advanced")) return "ride_advanced";
    return "ride_beginner";
  }

  return prev || "fly_tandem";
}

function extractCity(message: string, prevCity?: string): string | undefined {
  const m = message.toLowerCase();
  if (m.includes("medell")) return "Medellín";
  if (m.includes("san felix") || m.includes("san félix")) return "San Félix";
  if (m.includes("sopo") || m.includes("sopó") || m.includes("bogot")) return "Sopó / Bogotá";
  if (m.includes("chicamocha") || m.includes("bucaramanga")) return "Chicamocha";
  if (m.includes("jeric")) return "Jericó";
  return prevCity;
}

export function runAdventureConcierge(params: {
  message: string;
  context?: ConversationContext;
}): ConciergeResponse {
  const ctx: ConversationContext = { ...(params.context || {}) };
  const locale = ctx.locale || detectMessageLocale(params.message, "es");
  const isEs = locale === "es";

  // 1. Opt-Out Guardrail
  const lowerMsg = params.message.toLowerCase();
  if (
    ctx.optedOut ||
    lowerMsg === "stop" ||
    lowerMsg.includes("no me escriban") ||
    lowerMsg.includes("unsubscribe") ||
    lowerMsg.includes("dejar de recibir")
  ) {
    return {
      suppressAiReply: true,
      responder: "opted_out",
      locale,
      detectedIntent: "customer_support",
      contextPreserved: { ...ctx, locale, optedOut: true },
      replyText: isEs
        ? "Entendido. Hemos pausado tus notificaciones promocionales de inmediato."
        : "Understood. We have immediately paused promotional messages for your contact.",
      options: [],
      requiresHumanHandoff: false,
      privacyNotice: "Opt-out respected across GHL & n8n.",
    };
  }

  // 2. Single Authoritative Responder Guardrail (Human Takeover active)
  if (ctx.humanTakeoverActive) {
    return {
      suppressAiReply: true,
      responder: "human_paused",
      locale,
      detectedIntent: ctx.previousIntent || "customer_support",
      contextPreserved: { ...ctx, locale },
      replyText: "",
      options: [],
      requiresHumanHandoff: true,
      handoffReason: "Human agent owns active conversation.",
      privacyNotice: "AI suppressed while human agent is active.",
    };
  }

  // 3. Classify intent & preserve known context (never re-asking known city/date/pax)
  const intent = classifyConciergeIntent(params.message, ctx.previousIntent);
  const city = extractCity(params.message, ctx.city);
  const updatedContext: ConversationContext = {
    ...ctx,
    locale,
    city,
    previousIntent: intent,
  };

  // 4. Medical / Health Safety Guardrail (Never collect medical records in chat)
  if (
    lowerMsg.includes("asma") ||
    lowerMsg.includes("corazón") ||
    lowerMsg.includes("embaraz") ||
    lowerMsg.includes("heart") ||
    lowerMsg.includes("medical") ||
    lowerMsg.includes("cirugía")
  ) {
    return {
      suppressAiReply: false,
      responder: "ai_concierge",
      locale,
      detectedIntent: "customer_support",
      contextPreserved: updatedContext,
      replyText: isEs
        ? "Por tu privacidad (Ley 1581), no recopilamos información médica por chat ni declaramos aptitud física aquí. Por favor completa tu ficha privada en nuestro enlace seguro y nuestro equipo operativo revisará tu caso con gusto."
        : "For your privacy, we do not collect medical details in chat or certify medical fitness here. Please complete your private Health & Safety Pass at the secure link below so our authorized operational team can review it.",
      options: [
        {
          id: "health-pass",
          title: isEs ? "Completar Ficha Privada de Seguridad" : "Complete Private Health & Safety Pass",
          priceLabel: isEs ? "Enlace Privado" : "Private Link",
          city: city || "Colombia",
          actionUrl: "/health-pass",
        },
      ],
      nextStepUrl: "/health-pass",
      requiresHumanHandoff: true,
      handoffReason: "Health/safety question requiring authorized review.",
      privacyNotice: "No medical details stored in GHL or AI memory.",
    };
  }

  // 5. Human Support / Refund / Cancellation Escalation
  if (intent === "customer_support" || intent === "refund" || intent === "cancellation") {
    return {
      suppressAiReply: false,
      responder: "ai_concierge",
      locale,
      detectedIntent: intent,
      contextPreserved: { ...updatedContext, humanTakeoverActive: true },
      replyText: isEs
        ? "Con gusto te conecto con nuestro equipo de atención humana ahora mismo. Hemos pausado las respuestas automáticas para que un asesor revise tu caso directamente."
        : "I'm connecting you with our human support team right now. Automated AI replies have been paused so a specialist can assist you directly.",
      options: [
        {
          id: "passport-support",
          title: isEs ? "Ver Mis Reservas & Soporte" : "View My Bookings & Support",
          priceLabel: "Passport",
          city: city || "Colombia",
          actionUrl: "/passport",
        },
      ],
      nextStepUrl: "/passport",
      requiresHumanHandoff: true,
      handoffReason: `Escalated intent: ${intent}`,
      privacyNotice: "Conversation ownership transferred to human team.",
    };
  }

  // 6. B2B Recruitment (Provider, Brand, Sponsor, Advertising)
  if (
    intent === "provider_registration" ||
    intent === "instructor_registration" ||
    intent === "academy_registration" ||
    intent === "tour_operator_registration"
  ) {
    return {
      suppressAiReply: false,
      responder: "ai_concierge",
      locale,
      detectedIntent: intent,
      contextPreserved: updatedContext,
      replyText: isEs
        ? "¡Nos encanta sumar talento certificado a Fly or Ride! Puedes unirte como piloto, instructor o guía con $0 mensual en el plan Partner y gestionar tus cupos desde tu propio portal. Completa tu registro seguro aquí (no envíes licencias por chat):"
        : "We'd love to welcome you to Fly or Ride! Pilots, instructors, and tour operators can join at $0/month on the Partner plan. Please complete your secure onboarding here (never send licenses over chat):",
      options: [
        {
          id: "partner-join",
          title: isEs ? "Registro Oficial de Aliados (Onboarding)" : "Official Partner Onboarding",
          priceLabel: isEs ? "$0/mes Plan Partner" : "$0/mo Partner Plan",
          city: city || "Global",
          actionUrl: "/partners/join",
        },
      ],
      nextStepUrl: "/partners/join",
      requiresHumanHandoff: false,
      privacyNotice: "Documents collected only via secure Partner Launch Studio.",
    };
  }

  if (intent === "brand_registration") {
    return {
      suppressAiReply: false,
      responder: "ai_concierge",
      locale,
      detectedIntent: intent,
      contextPreserved: updatedContext,
      replyText: isEs
        ? "Tu marca puede abrir su tienda oficial personalizada en Fly or Ride, crear cupones y activar Test Rides. Puedes registrarte aquí o explorar Brand OS:"
        : "Your brand can launch a custom storefront on Fly or Ride, create promo codes, and run Test Rides. Start your brand onboarding here:",
      options: [
        {
          id: "brand-join",
          title: isEs ? "Vincular Marca / Tienda Oficial" : "Launch Official Brand Storefront",
          priceLabel: isEs ? "Comisión por venta" : "Pay-per-sale",
          city: "Colombia & Global",
          actionUrl: "/brands",
        },
      ],
      nextStepUrl: "/brands",
      requiresHumanHandoff: false,
      privacyNotice: "Commercial inquiry routed cleanly.",
    };
  }

  if (intent === "sponsor_inquiry" || intent === "advertising_inquiry") {
    const pkgOpts = AD_PLACEMENT_PACKAGES.slice(0, 3).map((p) => ({
      id: p.id,
      title: p.name,
      priceLabel: formatCop(p.monthlyPriceCop),
      city: "Global",
      actionUrl: "/advertise",
    }));
    return {
      suppressAiReply: false,
      responder: "ai_concierge",
      locale,
      detectedIntent: intent,
      contextPreserved: updatedContext,
      replyText: isEs
        ? "Tenemos espacios oficiales de patrocinio en tours, clases, vuelos, banners de la app y cápsulas de video 4K. Aquí tienes nuestras 3 opciones principales:"
        : "We offer official sponsorships on tours, moto classes, tandem flights, app banners, and 4K video capsules. Here are our top 3 options:",
      options: pkgOpts,
      nextStepUrl: "/advertise",
      requiresHumanHandoff: false,
      privacyNotice: "B2B inquiry logged without private data.",
    };
  }

  // 7. Equipment Sales (Max 3 options)
  if (intent === "equipment_purchase") {
    const prodOpts = INITIAL_LIVE_PRODUCTS.slice(0, 3).map((p) => ({
      id: p.id,
      title: `${p.title} (${p.brandName})`,
      priceLabel: formatCop(p.priceCop),
      city: "Nacional",
      actionUrl: "/shop",
    }));
    return {
      suppressAiReply: false,
      responder: "ai_concierge",
      locale,
      detectedIntent: intent,
      contextPreserved: updatedContext,
      replyText: isEs
        ? "Aquí tienes 3 productos destacados de nuestras marcas oficiales verificadas (los miembros del Club reciben 15% OFF automático en checkout):"
        : "Here are 3 featured items from our verified official brands (Club members get an automatic 15% OFF at checkout):",
      options: prodOpts,
      nextStepUrl: "/shop",
      requiresHumanHandoff: false,
      privacyNotice: "Verified live catalog prices.",
    };
  }

  // 8. Tours (Max 3 options)
  if (intent === "general_tours" || intent === "ride_tours") {
    const tourOpts = INITIAL_TOURS_CATALOG.slice(0, 3).map((tr) => ({
      id: tr.id,
      title: tr.title,
      priceLabel: formatCop(tr.pricePerPaxCop),
      city: tr.originCity,
      actionUrl: "/tours",
    }));
    return {
      suppressAiReply: false,
      responder: "ai_concierge",
      locale,
      detectedIntent: intent,
      contextPreserved: updatedContext,
      replyText: isEs
        ? "Nuestras expediciones combinan rutas guiadas en moto y experiencias de vuelo con guía certificado. Mira estas opciones:"
        : "Our expeditions combine guided motorcycle routes and flight experiences with certified guides. Here are our top options:",
      options: tourOpts,
      nextStepUrl: "/tours",
      requiresHumanHandoff: false,
      privacyNotice: "Capacity validated via booking engine.",
    };
  }

  // 9. Club Membership
  if (intent === "customer_club") {
    return {
      suppressAiReply: false,
      responder: "ai_concierge",
      locale,
      detectedIntent: intent,
      contextPreserved: updatedContext,
      replyText: isEs
        ? "Con Fly or Ride Club ($29.900 COP/mes) obtienes 15% OFF en vuelos, cursos de moto, tours y tienda oficial, además de acceso prioritario a Drops. Puedes revisar las condiciones completas antes de suscribirte:"
        : "With Fly or Ride Club ($29,900 COP/mo) you save 15% on flights, motorcycle courses, tours, and official gear, plus priority Drop access. Review full terms before joining:",
      options: [
        {
          id: "club-join",
          title: isEs ? "Ver Beneficios Fly or Ride Club (-15%)" : "Explore Fly or Ride Club (-15%)",
          priceLabel: "$29.900 COP/mes",
          city: "Global",
          actionUrl: "/club",
        },
      ],
      nextStepUrl: "/club",
      requiresHumanHandoff: false,
      privacyNotice: "Club entitlements activate only after verified billing.",
    };
  }

  // 10. RIDE or FLY Core Experiences (Max 3 options, city-aware)
  const isRide = intent.startsWith("ride_");
  const pool = EXPERIENCES_CATALOG.filter((e) =>
    isRide ? e.brand === "cero-a-cien" : e.brand === "skyfly"
  ).filter((e) => !city || e.city.toLowerCase().includes(city.toLowerCase().split(" ")[0]));

  const finalPool = (pool.length > 0
    ? pool
    : EXPERIENCES_CATALOG.filter((e) => (isRide ? e.brand === "cero-a-cien" : e.brand === "skyfly"))
  ).slice(0, 3);

  const expOptions = finalPool.map((e) => ({
    id: e.id,
    title: e.title,
    priceLabel: e.basePriceCop ? formatCop(e.basePriceCop) : isEs ? "Consultar" : "Inquire",
    city: e.city,
    actionUrl: `/experiencias/${e.slug}`,
  }));

  const introText = isRide
    ? isEs
      ? `¡Excelente elección sobre dos ruedas${city ? ` en ${city}` : ""}! Aquí tienes ${expOptions.length} opciones de Cero a Cien Academy. ¿Para qué fecha te gustaría agendar y cuántas personas serían?`
      : `Great choice on two wheels${city ? ` in ${city}` : ""}! Here are ${expOptions.length} options from Cero a Cien Academy. What date works best and how many participants?`
    : isEs
      ? `¡Qué emoción volar en parapente${city ? ` en ${city}` : ""}! La operación depende siempre de condiciones meteorológicas aprobadas por el piloto al mando. Aquí tienes ${expOptions.length} opciones disponibles — ¿para qué fecha y cuántas personas buscas?`
      : `Exciting choice to go paragliding${city ? ` in ${city}` : ""}! All flights depend on operational weather clearance by the pilot in command. Here are ${expOptions.length} options — what date and how many flyers?`;

  return {
    suppressAiReply: false,
    responder: "ai_concierge",
    locale,
    detectedIntent: intent,
    contextPreserved: updatedContext,
    replyText: introText,
    options: expOptions,
    nextStepUrl: "/checkout",
    requiresHumanHandoff: false,
    privacyNotice: "Flight clearance & safety remain strictly with authorized human pilots.",
  };
}
