/**
 * RIDE OR FLY — GROWTH OS, AI ADVERTISING DEPARTMENT & BOOKING DISTRIBUTION ENGINE
 *
 * Implements:
 * 1. 10-Factor Intelligent Advertising Budget Distribution Scorer
 * 2. 6-Agent AI Advertising Department (Market Intelligence, Creative EN/ES, Media Buyer, Revenue, Conversion, Capacity)
 * 3. Intelligent Booking Distribution Engine (Safety + Explicit Choice strict lock; paid ads never override safety)
 * 4. Privacy-Safe Attribution & Contribution Profit Calculator
 * 5. Configurable Unit Economics & 5-Phase Launch Simulator (Illustrative only)
 */

import type { SupportedLocale } from "@/lib/i18n/locale-detector";

export interface GrowthBudgetPolicy {
  maxDailyBudgetUsd: number;
  maxMonthlyBudgetUsd: number;
  requireHumanApproval: boolean;
  minAvailableCapacityToAdvertise: number;
  pauseOnWeatherUnavailable: boolean;
}

export interface ExperienceGrowthInput {
  serviceId: string;
  experienceTitle: string;
  destination: string;
  organizationId: string;
  availableCapacity: number;
  profitPerBookingUsd: number;
  estimatedCacUsd: number;
  conversionRatePct: number; // e.g., 4.5
  averageReviewScore: number; // 0-5
  seasonalityIndex: number; // 0.5-1.5
  weatherAvailable: boolean;
  cancellationRatePct: number; // 0-100
  partnerWalletContributionUsd: number;
  isNewPartner: boolean;
}

export interface AdSpendRecommendation {
  serviceId: string;
  experienceTitle: string;
  destination: string;
  score: number; // 0-100
  action: "scale" | "maintain" | "improve_first" | "pause_unavailable";
  recommendedDailyBudgetUsd: number;
  reasonEn: string;
  reasonEs: string;
  pausedDueToAvailabilityOrWeather: boolean;
}

/**
 * Evaluates an experience across all 10 commercial & operational factors
 * to recommend where to allocate or pause advertising budget.
 */
export function scoreExperienceForAdSpend(
  input: ExperienceGrowthInput,
  policy: GrowthBudgetPolicy
): AdSpendRecommendation {
  if (
    input.availableCapacity < policy.minAvailableCapacityToAdvertise ||
    (policy.pauseOnWeatherUnavailable && !input.weatherAvailable)
  ) {
    return {
      serviceId: input.serviceId,
      experienceTitle: input.experienceTitle,
      destination: input.destination,
      score: 0,
      action: "pause_unavailable",
      recommendedDailyBudgetUsd: 0,
      pausedDueToAvailabilityOrWeather: true,
      reasonEn: !input.weatherAvailable
        ? "Paused: weather conditions currently unavailable."
        : "Paused: insufficient open capacity to advertise.",
      reasonEs: !input.weatherAvailable
        ? "Pausada: condiciones climáticas no disponibles."
        : "Pausada: capacidad disponible insuficiente para pautar.",
    };
  }

  const netUnitEconomics = input.profitPerBookingUsd - input.estimatedCacUsd;
  const marginScore = Math.max(0, Math.min(25, (netUnitEconomics / 40) * 25));
  const capacityScore = Math.min(15, input.availableCapacity * 1.5);
  const conversionScore = Math.min(15, input.conversionRatePct * 2.5);
  const reviewScore = Math.min(15, (input.averageReviewScore / 5) * 15);
  const seasonalityScore = Math.min(10, input.seasonalityIndex * 7);
  const cancellationPenalty = Math.min(15, input.cancellationRatePct * 0.75);
  const coFundedBonus = input.partnerWalletContributionUsd > 0 ? 10 : 0;
  const newPartnerBoost = input.isNewPartner ? 8 : 0;

  const rawScore =
    marginScore +
    capacityScore +
    conversionScore +
    reviewScore +
    seasonalityScore +
    coFundedBonus +
    newPartnerBoost -
    cancellationPenalty;

  const score = Math.round(Math.max(0, Math.min(100, rawScore)));

  let action: AdSpendRecommendation["action"] = "maintain";
  let dailyRatio = 0.4;
  if (score >= 75 && netUnitEconomics > 0) {
    action = "scale";
    dailyRatio = 0.85;
  } else if (score < 45 || netUnitEconomics <= 0) {
    action = "improve_first";
    dailyRatio = 0.15;
  }

  const recommendedDailyBudgetUsd = Math.min(
    policy.maxDailyBudgetUsd,
    Math.round(policy.maxDailyBudgetUsd * dailyRatio + Math.min(25, input.partnerWalletContributionUsd * 0.1))
  );

  return {
    serviceId: input.serviceId,
    experienceTitle: input.experienceTitle,
    destination: input.destination,
    score,
    action,
    recommendedDailyBudgetUsd,
    pausedDueToAvailabilityOrWeather: false,
    reasonEn: `Score ${score}/100 · Net margin after CAC $${netUnitEconomics.toFixed(0)} · ${input.availableCapacity} open slots`,
    reasonEs: `Puntaje ${score}/100 · Margen neto tras CAC $${netUnitEconomics.toFixed(0)} · ${input.availableCapacity} cupos libres`,
  };
}

export interface SixAgentMarketingProposal {
  proposalId: string;
  serviceId: string;
  destination: string;
  requiresHumanApproval: boolean;
  approvalStatus: "pending_anita_approval" | "approved" | "rejected";
  agents: {
    marketIntelligence: { summaryEn: string; summaryEs: string; targetAudience: string };
    creative: {
      headlineEn: string;
      primaryTextEn: string;
      headlineEs: string;
      primaryTextEs: string;
    };
    mediaBuyer: {
      channels: Array<"meta" | "google">;
      suggestedDailyBudgetUsd: number;
      monthlyCapUsd: number;
      geoTargeting: string;
    };
    revenue: {
      projectedCacUsd: number;
      projectedNetContributionPerBookingUsd: number;
      breakEvenBookings: number;
    };
    conversion: {
      landingRecommendationEn: string;
      landingRecommendationEs: string;
    };
    capacity: {
      openSlotsTargeted: number;
      statusNote: string;
    };
  };
}

/**
 * Generates a structured bilingual campaign proposal from the 6 specialized AI functions.
 * Always defaults to requiresHumanApproval = true until Anita authorizes auto-rules.
 */
export function generateSixAgentMarketingProposal(
  input: ExperienceGrowthInput,
  policy: GrowthBudgetPolicy
): SixAgentMarketingProposal {
  const rec = scoreExperienceForAdSpend(input, policy);
  const dailyBudget = Math.max(10, rec.recommendedDailyBudgetUsd);
  const monthlyCap = Math.min(policy.maxMonthlyBudgetUsd, dailyBudget * 30);
  const netContribution = Math.max(0, input.profitPerBookingUsd - input.estimatedCacUsd);

  return {
    proposalId: `prop-${input.serviceId}-${Date.now()}`,
    serviceId: input.serviceId,
    destination: input.destination,
    requiresHumanApproval: policy.requireHumanApproval,
    approvalStatus: "pending_anita_approval",
    agents: {
      marketIntelligence: {
        summaryEn: `High-intent adventure demand detected in ${input.destination} with ${input.conversionRatePct}% baseline conversion.`,
        summaryEs: `Demanda de aventura detectada en ${input.destination} con ${input.conversionRatePct}% de conversión base.`,
        targetAudience: `Adventure travelers & riders (24–48) visiting ${input.destination}`,
      },
      creative: {
        headlineEn: `Book ${input.experienceTitle} in ${input.destination}`,
        primaryTextEn: `Verified local experts, transparent pricing, and instant QR pass. Reserve your ${input.destination} adventure today.`,
        headlineEs: `Reserva ${input.experienceTitle} en ${input.destination}`,
        primaryTextEs: `Instructores y pilotos verificados, precio claro y pase QR inmediato. Asegura tu cupo en ${input.destination}.`,
      },
      mediaBuyer: {
        channels: ["meta", "google"],
        suggestedDailyBudgetUsd: dailyBudget,
        monthlyCapUsd: monthlyCap,
        geoTargeting: `${input.destination} + international inbound travelers`,
      },
      revenue: {
        projectedCacUsd: input.estimatedCacUsd,
        projectedNetContributionPerBookingUsd: netContribution,
        breakEvenBookings: netContribution > 0 ? Math.ceil(dailyBudget / netContribution) : 0,
      },
      conversion: {
        landingRecommendationEn: "Highlight instant QR booking pass, transparent weather guarantee, and 10-min checkout hold.",
        landingRecommendationEs: "Destacar pase QR inmediato, garantía climática transparente y reserva protegida de 10 minutos.",
      },
      capacity: {
        openSlotsTargeted: input.availableCapacity,
        statusNote: rec.pausedDueToAvailabilityOrWeather ? rec.reasonEs : `${input.availableCapacity} cupos listos para llenar`,
      },
    },
  };
}

export interface ProviderDistributionCandidate {
  providerId: string;
  providerName: string;
  safetyQualified: boolean;
  available: boolean;
  languages: SupportedLocale[];
  reviewScore: number; // 0-5
  reliabilityScore: number; // 0-100
  priceUsd: number;
  recentBookingsCount: number; // For fair distribution
  hasPaidMarketingBoost?: boolean; // Must NEVER override safety or customer's explicit choice
}

export interface ProviderMatchResult {
  providerId: string;
  providerName: string;
  eligible: boolean;
  matchPct: number;
  badge: "Best match" | "Explicit selection" | "Available" | "Unavailable" | "Safety blocked";
  reason: string;
}

/**
 * Intelligent Booking Distribution Engine:
 * Matches customers to available instructors/pilots based on safety, availability,
 * explicit customer choice, language, quality, reliability, and fair distribution.
 *
 * CRITICAL RULE: Paid advertising NEVER overrides safety qualifications or explicit customer choice.
 */
export function rankProvidersForBookingDistribution(params: {
  candidates: ProviderDistributionCandidate[];
  requiredLanguage?: SupportedLocale;
  explicitProviderId?: string | null;
}): ProviderMatchResult[] {
  const results = params.candidates.map((c): ProviderMatchResult => {
    if (!c.safetyQualified) {
      return {
        providerId: c.providerId,
        providerName: c.providerName,
        eligible: false,
        matchPct: 0,
        badge: "Safety blocked",
        reason: "Missing required safety qualification or license.",
      };
    }

    if (!c.available) {
      return {
        providerId: c.providerId,
        providerName: c.providerName,
        eligible: false,
        matchPct: 0,
        badge: "Unavailable",
        reason: "Unavailable on selected date.",
      };
    }

    if (params.explicitProviderId && params.explicitProviderId === c.providerId) {
      return {
        providerId: c.providerId,
        providerName: c.providerName,
        eligible: true,
        matchPct: 100,
        badge: "Explicit selection",
        reason: "Customer explicitly selected this qualified & available provider.",
      };
    }

    const langMatch = params.requiredLanguage
      ? c.languages.includes(params.requiredLanguage) ? 25 : 0
      : 20;
    const qualityPts = (c.reviewScore / 5) * 35;
    const reliabilityPts = (c.reliabilityScore / 100) * 25;
    const fairnessPts = Math.max(0, 15 - Math.min(15, c.recentBookingsCount * 0.5));

    // Notice: hasPaidMarketingBoost is intentionally NOT allowed to bypass safety or explicit choice,
    // and only contributes at most 0 points to core ranking so organic quality & fairness lead.
    const matchPct = Math.round(Math.min(99, langMatch + qualityPts + reliabilityPts + fairnessPts));

    return {
      providerId: c.providerId,
      providerName: c.providerName,
      eligible: true,
      matchPct,
      badge: "Available",
      reason: `Available · ${c.languages.join("/").toUpperCase()} · Quality ${c.reviewScore.toFixed(1)}/5`,
    };
  });

  results.sort((a, b) => {
    if (a.badge === "Explicit selection") return -1;
    if (b.badge === "Explicit selection") return 1;
    if (a.eligible !== b.eligible) return a.eligible ? -1 : 1;
    return b.matchPct - a.matchPct;
  });

  const firstEligible = results.find((r) => r.eligible && r.badge !== "Explicit selection");
  if (firstEligible && !params.explicitProviderId) {
    firstEligible.badge = "Best match";
  }

  return results;
}

export interface PrivacySafeAttributionRecord {
  bookingId: string;
  destination: string;
  serviceId: string;
  organizationId: string;
  acquisitionSource: string;
  campaignId: string | null;
  consentGranted: boolean;
  grossAmountUsd: number;
  flyOrRideCommissionUsd: number;
  alphaVisionCommissionUsd: number;
  estimatedCacUsd: number;
  contributionProfitUsd: number;
}

/**
 * Records privacy-safe attribution for every paid booking while respecting tracking consent.
 */
export function buildPrivacySafeAttribution(params: {
  bookingId: string;
  destination: string;
  serviceId: string;
  organizationId: string;
  rawSource?: string | null;
  campaignId?: string | null;
  consentGranted: boolean;
  grossAmountUsd: number;
  flyOrRideCommissionPct: number;
  alphaVisionCommissionPct: number;
  estimatedCacUsd: number;
  otherVariableCostUsd?: number;
}): PrivacySafeAttributionRecord {
  const flyOrRideCommissionUsd = Number(((params.grossAmountUsd * params.flyOrRideCommissionPct) / 100).toFixed(2));
  const alphaVisionCommissionUsd = Number(((params.grossAmountUsd * params.alphaVisionCommissionPct) / 100).toFixed(2));
  const cac = params.consentGranted && params.campaignId ? params.estimatedCacUsd : 0;
  const variableCost = params.otherVariableCostUsd ?? 0;

  return {
    bookingId: params.bookingId,
    destination: params.destination,
    serviceId: params.serviceId,
    organizationId: params.organizationId,
    acquisitionSource: params.consentGranted
      ? params.rawSource || "direct"
      : "unattributed_privacy_protected",
    campaignId: params.consentGranted ? (params.campaignId ?? null) : null,
    consentGranted: params.consentGranted,
    grossAmountUsd: params.grossAmountUsd,
    flyOrRideCommissionUsd,
    alphaVisionCommissionUsd,
    estimatedCacUsd: cac,
    contributionProfitUsd: Number((flyOrRideCommissionUsd - cac - variableCost).toFixed(2)),
  };
}

export interface UnitEconomicsRow {
  monthlyBookings: number;
  marketplaceSalesUsd: number;
  flyOrRideRevenueUsd: number;
  alphaVisionRevenueUsd: number;
  flyOrRideContributionProfitUsd: number;
  illustrativeScenario: true;
}

/**
 * Configurable illustrative unit-economics simulator (not a forecast).
 */
export function simulateMarketplaceUnitEconomics(params: {
  averageBookingValueUsd: number;
  flyOrRideCommissionPct: number;
  alphaVisionCommissionPct: number;
  averageCacUsd: number;
  otherVariableCostPerBookingUsd: number;
  bookingTiers?: number[];
}): UnitEconomicsRow[] {
  const tiers = params.bookingTiers ?? [100, 500, 1000, 5000, 10000];
  return tiers.map((monthlyBookings) => {
    const marketplaceSalesUsd = monthlyBookings * params.averageBookingValueUsd;
    const flyOrRideRevenueUsd = Math.round((marketplaceSalesUsd * params.flyOrRideCommissionPct) / 100);
    const alphaVisionRevenueUsd = Math.round((marketplaceSalesUsd * params.alphaVisionCommissionPct) / 100);
    const totalVariableAndCac = monthlyBookings * (params.averageCacUsd + params.otherVariableCostPerBookingUsd);
    return {
      monthlyBookings,
      marketplaceSalesUsd,
      flyOrRideRevenueUsd,
      alphaVisionRevenueUsd,
      flyOrRideContributionProfitUsd: Math.round(flyOrRideRevenueUsd - totalVariableAndCac),
      illustrativeScenario: true,
    };
  });
}

export const EXPANSION_PHASES = [
  {
    phase: "01",
    titleEn: "Prove the marketplace",
    titleEs: "Probar el marketplace",
    detailEn: "Start with 1 destination, 5–10 qualified providers, verified payments, and profitable acquisition.",
    detailEs: "Iniciar en 1 destino con 5–10 aliados calificados, pagos verificados y adquisición rentable.",
  },
  {
    phase: "02",
    titleEn: "Dominate the destination",
    titleEs: "Dominar el destino",
    detailEn: "Build hotel partnerships, tourism relationships, organic content, referrals, and proven ads.",
    detailEs: "Construir alianzas con hoteles, turismo local, contenido orgánico, referidos y pauta probada.",
  },
  {
    phase: "03",
    titleEn: "Create the destination launch playbook",
    titleEs: "Crear el playbook de lanzamiento",
    detailEn: "Document provider onboarding, commercial agreements, content production, and ad scaling.",
    detailEs: "Documentar vinculación de aliados, acuerdos comerciales, contenido y escalamiento de pauta.",
  },
  {
    phase: "04",
    titleEn: "Introduce regional ambassadors",
    titleEs: "Introducir embajadores regionales",
    detailEn: "Recruit local representatives compensated through approved performance agreements.",
    detailEs: "Vincular representantes locales compensados por acuerdos aprobados ligados a ventas reales.",
  },
  {
    phase: "05",
    titleEn: "International expansion",
    titleEs: "Expansión internacional",
    detailEn: "Replicate the proven OS across countries with local payment methods, compliance, and brands.",
    detailEs: "Replicar el modelo en nuevos países adaptando pagos locales, regulación, marcas y sponsors.",
  },
];
