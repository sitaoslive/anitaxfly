/* ---------- 1. ADVENTURE ON DEMAND ---------- */
export interface DemandRequestItem {
  id: string;
  city: string;
  experienceTitle: string;
  participantsCount: number;
  budgetCapCop: number;
  stage: "interest" | "pre_registration";
}

export interface DemandCluster {
  key: string;
  city: string;
  experienceTitle: string;
  totalParticipants: number;
  requestsCount: number;
  avgBudgetCop: number;
  thresholdReached: boolean;
  requiresFounderApproval: true;
}

export function clusterDemandRequests(
  requests: DemandRequestItem[],
  minThresholdParticipants = 6
): DemandCluster[] {
  const map = new Map<string, DemandRequestItem[]>();
  for (const req of requests) {
    const key = `${req.city.toLowerCase()}::${req.experienceTitle.toLowerCase()}`;
    const list = map.get(key) ?? [];
    list.push(req);
    map.set(key, list);
  }

  return Array.from(map.entries()).map(([key, items]) => {
    const totalParticipants = items.reduce((s, x) => s + x.participantsCount, 0);
    const avgBudgetCop = Math.round(
      items.reduce((s, x) => s + x.budgetCapCop, 0) / items.length
    );
    return {
      key,
      city: items[0].city,
      experienceTitle: items[0].experienceTitle,
      totalParticipants,
      requestsCount: items.length,
      avgBudgetCop,
      thresholdReached: totalParticipants >= minThresholdParticipants,
      requiresFounderApproval: true,
    };
  });
}

/* ---------- 2. CITY EXPANSION INTELLIGENCE ---------- */
export interface ExpansionCandidateInput {
  city: string;
  department: string;
  demandSignals: number; // 0-100
  availableResources: number; // 0-100
  partnerInterest: number; // 0-100
  operationalComplexity: number; // 0-100 (higher = harder)
  sourceNote: string;
}

export interface ExpansionScoreResult {
  city: string;
  department: string;
  score: number;
  breakdown: {
    demandWeight: number;
    resourcesWeight: number;
    partnersWeight: number;
    complexityPenalty: number;
  };
  autoAuthorizeOpening: false;
  sourceNote: string;
}

export function computeCityExpansionScore(
  input: ExpansionCandidateInput
): ExpansionScoreResult {
  const demandWeight = Math.round(input.demandSignals * 0.4);
  const resourcesWeight = Math.round(input.availableResources * 0.3);
  const partnersWeight = Math.round(input.partnerInterest * 0.2);
  const complexityPenalty = Math.round(input.operationalComplexity * 0.15);
  const score = Math.max(
    0,
    Math.min(100, demandWeight + resourcesWeight + partnersWeight + 15 - complexityPenalty)
  );

  return {
    city: input.city,
    department: input.department,
    score,
    breakdown: {
      demandWeight,
      resourcesWeight,
      partnersWeight,
      complexityPenalty,
    },
    autoAuthorizeOpening: false,
    sourceNote: input.sourceNote,
  };
}

/* ---------- 3. MEMBERSHIP SAVINGS SIMULATOR ---------- */
export function calculateMembershipSavings(params: {
  nonMemberRoutePriceCop: number;
  memberRoutePriceCop: number;
  monthlyFeeCop: number;
  routesPerMonth: number;
}): {
  monthlyFeeCop: number;
  grossSavingsCop: number;
  netSavingsCop: number;
  worthIt: boolean;
} {
  const perRouteDiff = Math.max(
    0,
    params.nonMemberRoutePriceCop - params.memberRoutePriceCop
  );
  const grossSavingsCop = perRouteDiff * Math.max(0, params.routesPerMonth);
  const netSavingsCop = grossSavingsCop - params.monthlyFeeCop;
  return {
    monthlyFeeCop: params.monthlyFeeCop,
    grossSavingsCop,
    netSavingsCop,
    worthIt: netSavingsCop > 0,
  };
}

/* ---------- 4. PERSONALIZED STOREFRONT (Non-discriminatory pricing) ---------- */
export type UserJourneyStage =
  | "new_visitor"
  | "active_student"
  | "skyfly_passenger"
  | "club_member"
  | "returning_customer";

export function buildPersonalizedStorefront(stage: UserJourneyStage): {
  heroTagline: string;
  priorityModules: string[];
  discriminatoryPricingApplied: false;
} {
  const map: Record<UserJourneyStage, { heroTagline: string; priorityModules: string[] }> = {
    new_visitor: {
      heroTagline: "Comienza sin presión: descubre tu Adventure DNA o vive tu primera vez",
      priorityModules: ["Adventure DNA", "Es mi primera vez", "Smart Trust Center"],
    },
    active_student: {
      heroTagline: "Tu progreso sobre dos ruedas continúa",
      priorityModules: ["Próxima clase y saldo", "Confidence Journey", "Level Up"],
    },
    skyfly_passenger: {
      heroTagline: "Revive tu vuelo y explora nuevos cielos en Colombia",
      priorityModules: ["Adventure Memories", "Otros voladeros", "Cero a Cien Intro"],
    },
    club_member: {
      heroTagline: "Tus rutas y beneficios activos de Club Motoaventurer@s",
      priorityModules: ["Antioquia de la A a la Z", "Costureros W/M", "Ahorro verificado"],
    },
    returning_customer: {
      heroTagline: "Tu historia de aventuras sigue creciendo",
      priorityModules: ["Adventure Bucket List", "My Adventure Year", "Adventure Together"],
    },
  };

  return {
    ...map[stage],
    discriminatoryPricingApplied: false,
  };
}

/* ---------- 5. SMART SUPPORT & SERVICE RECOVERY ---------- */
export type SupportCategory =
  | "info"
  | "reschedule_within_policy"
  | "voucher_status"
  | "incident"
  | "dispute"
  | "exceptional_refund"
  | "security_privacy"
  | "payment_mismatch";

export function evaluateSupportTriage(category: SupportCategory): {
  mode: "auto_assist_with_confirmation" | "escalate_human_immediately";
  suggestedAction: string;
} {
  const escalateCategories = new Set<SupportCategory>([
    "incident",
    "dispute",
    "exceptional_refund",
    "security_privacy",
    "payment_mismatch",
  ]);

  if (escalateCategories.has(category)) {
    return {
      mode: "escalate_human_immediately",
      suggestedAction:
        "Escalamiento obligatorio a responsable humano/soporte; prohibida resolución autónoma por IA.",
    };
  }

  return {
    mode: "auto_assist_with_confirmation",
    suggestedAction:
      "Consultar política aplicable, mostrar opciones reales al cliente y solicitar confirmación antes de ejecutar.",
  };
}
