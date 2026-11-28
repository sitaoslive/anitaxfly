import {
  BookingState,
  CollaboratorDemo,
  ExperienceItem,
  OperationalStatus,
} from "@/lib/domain/types";

export interface AdventureFinderInput {
  goal: "learn" | "improve" | "explore" | "fly" | "community";
  hasMotoExperience: boolean;
  ownsMoto: boolean;
  isGift: boolean;
  city: string;
}

export interface PricingRuleInput {
  basePriceCop: number;
  isClubMember: boolean;
  memberPriceCop?: number | null;
  groupSize: number;
  groupDiscountPercent?: number;
  seasonMultiplier?: number;
  promoDiscountPercent?: number;
}

export interface PricingSimulationResult {
  unitBaseCop: number;
  effectiveUnitCop: number;
  subtotalCop: number;
  discountCop: number;
  finalTotalCop: number;
  appliedRuleLabel: string;
}

/**
 * Recommends compatible experiences from the real catalog without inventing availability.
 */
export function recommendExperiences(
  catalog: ExperienceItem[],
  input: AdventureFinderInput
): ExperienceItem[] {
  return catalog.filter((exp) => {
    if (input.isGift && !exp.giftable) return false;
    if (input.goal === "fly") return exp.brand === "skyfly";
    if (input.goal === "community") return exp.category === "Comunidad";
    if (input.goal === "explore") {
      return exp.category === "Ruta" || exp.category === "Off Road";
    }
    if (input.goal === "learn") {
      return exp.brand === "cero-a-cien" && exp.level === "Sin experiencia";
    }
    if (input.goal === "improve") {
      if (!input.hasMotoExperience) return exp.level === "Sin experiencia";
      return exp.category === "Academia" || exp.category === "Programa" || exp.category === "Off Road";
    }
    return true;
  });
}

/**
 * Pure pricing simulator used in Checkout and Command Center Price Manager.
 * Guarantees historical bookings remain untouched when rules change.
 */
export function simulateExperiencePrice(input: PricingRuleInput): PricingSimulationResult {
  const season = input.seasonMultiplier ?? 1;
  const adjustedBase = Math.round(input.basePriceCop * season);

  let effectiveUnit = adjustedBase;
  let appliedRuleLabel = "Tarifa base";

  if (input.isClubMember && typeof input.memberPriceCop === "number") {
    effectiveUnit = input.memberPriceCop;
    appliedRuleLabel = "Tarifa preferencial Club Motoaventurer@s";
  }

  const subtotal = effectiveUnit * Math.max(1, input.groupSize);

  const promoPct = input.promoDiscountPercent ?? 0;
  const groupPct = input.groupSize >= 4 ? (input.groupDiscountPercent ?? 0) : 0;
  const bestDiscountPct = Math.max(promoPct, groupPct);
  const discountCop = Math.round((subtotal * bestDiscountPct) / 100);

  if (bestDiscountPct > 0) {
    appliedRuleLabel =
      groupPct >= promoPct && groupPct > 0
        ? `Descuento grupal (${groupPct}%)`
        : `Promoción activa (${promoPct}%)`;
  }

  return {
    unitBaseCop: input.basePriceCop,
    effectiveUnitCop: effectiveUnit,
    subtotalCop: subtotal,
    discountCop,
    finalTotalCop: Math.max(0, subtotal - discountCop),
    appliedRuleLabel,
  };
}

/**
 * Enforces safety eligibility for pilots/instructors. Expired or unapproved docs block assignment.
 */
export function isCollaboratorEligibleForSite(
  collaborator: CollaboratorDemo,
  siteName: string
): { eligible: boolean; reason: string } {
  if (collaborator.status === "suspended") {
    return { eligible: false, reason: "Colaborador suspendido" };
  }
  if (collaborator.status === "pending_docs" || collaborator.docsStatus === "Pendiente revisión") {
    return { eligible: false, reason: "Documentación pendiente de aprobación administrativa" };
  }
  if (!collaborator.eligibility) {
    return { eligible: false, reason: "No cumple criterios de elegibilidad activos" };
  }
  if (!collaborator.sites.some((s) => s.toLowerCase() === siteName.toLowerCase())) {
    return { eligible: false, reason: `No habilitado para ${siteName}` };
  }
  return { eligible: true, reason: "Elegible y verificado" };
}

/**
 * Prevents bookings when a flying site or venue is suspended or pending opening.
 */
export function canAcceptNewBooking(
  siteStatus: OperationalStatus,
  requestedSlots: number,
  availableSlots: number
): { allowed: boolean; reason?: string } {
  if (siteStatus === "suspended" || siteStatus === "temporarily_closed") {
    return { allowed: false, reason: "Operaciones suspendidas temporalmente en esta ubicación." };
  }
  if (siteStatus === "pending_opening" || siteStatus === "under_review") {
    return { allowed: false, reason: "Ubicación aún pendiente de apertura operativa." };
  }
  if (requestedSlots <= 0) {
    return { allowed: false, reason: "Selecciona al menos 1 participante." };
  }
  if (requestedSlots > availableSlots) {
    return {
      allowed: false,
      reason: `Cupo insuficiente: solicitados ${requestedSlots}, disponibles ${availableSlots}.`,
    };
  }
  return { allowed: true };
}

export function isHoldExpired(expiresAtIso: string, now = new Date()): boolean {
  return new Date(expiresAtIso).getTime() <= now.getTime();
}

export function canTransitionBookingState(from: BookingState, to: BookingState): boolean {
  const transitions: Record<BookingState, BookingState[]> = {
    draft: ["hold_active", "cancelled"],
    hold_active: ["pending_payment", "expired", "cancelled"],
    pending_payment: ["paid_pending_assignment", "confirmed", "expired", "cancelled"],
    paid_pending_assignment: ["confirmed", "rescheduled", "cancelled"],
    confirmed: ["rescheduled", "completed", "cancelled"],
    rescheduled: ["confirmed", "completed", "cancelled"],
    completed: [],
    cancelled: [],
    expired: [],
  };
  return transitions[from].includes(to);
}
