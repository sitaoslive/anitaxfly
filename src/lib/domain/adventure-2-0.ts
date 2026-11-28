import {
  ExperienceItem,
  FlyingSite,
} from "@/lib/domain/types";

/* ---------- 1. ADVENTURE DNA ---------- */
export type AdventureProfileSlug =
  | "the-explorer"
  | "the-free-spirit"
  | "the-beginner"
  | "the-connector"
  | "the-curious-soul"
  | "the-challenger"
  | "the-nature-lover"
  | "the-weekend-adventurer"
  | "the-sky-explorer"
  | "the-two-wheel-explorer";

export interface AdventureProfileDefinition {
  slug: AdventureProfileSlug;
  name: string;
  tagline: string;
  description: string;
  traits: string[];
  recommendedPath: string;
}

export const ADVENTURE_PROFILES: AdventureProfileDefinition[] = [
  {
    slug: "the-beginner",
    name: "The Beginner",
    tagline: "Tu primera vez merece calma, guía y confianza",
    description:
      "Estás listo para dar el primer paso sin presión. Prefieres aprender desde cero con acompañamiento cercano y progresivo.",
    traits: ["Primer contacto seguro", "Aprendizaje guiado", "Sin afán"],
    recommendedPath: "Descubrimiento → Cero a Cien → Confianza",
  },
  {
    slug: "the-sky-explorer",
    name: "The Sky Explorer",
    tagline: "La montaña se entiende mejor desde el cielo",
    description:
      "Te atrae la perspectiva aérea, la sensación de libertad y contemplar paisajes colombianos desde las alturas.",
    traits: ["Libertad", "Vuelo tándem", "Paisajes de altura"],
    recommendedPath: "Vuelo San Félix → Colección de Voladeros",
  },
  {
    slug: "the-two-wheel-explorer",
    name: "The Two-Wheel Explorer",
    tagline: "Dominio técnico y territorio sobre dos ruedas",
    description:
      "Buscas perfeccionar tu control en moto, ganar seguridad en curva o descubrir rutas fuera del asfalto.",
    traits: ["Técnica en moto", "Control", "Rutas y Off Road"],
    recommendedPath: "Level Up → Adventure Rider → Off Road",
  },
  {
    slug: "the-connector",
    name: "The Connector",
    tagline: "Las mejores historias se viven en tribu",
    description:
      "Valoras aprender y rodar acompañado, conocer personas afines y sumar momentos memorables en comunidad.",
    traits: ["Comunidad", "Experiencias compartidas", "Costureros y rodadas"],
    recommendedPath: "Costureros W/M → Antioquia de la A a la Z",
  },
  {
    slug: "the-explorer",
    name: "The Explorer",
    tagline: "Cada municipio guarda un sello nuevo",
    description:
      "Tu motor es descubrir destinos, rutas territoriales y coleccionar vivencias auténticas en Colombia.",
    traits: ["Descubrimiento", "Destinos", "Colecciones"],
    recommendedPath: "Antioquia A–Z → Colombia por descubrir",
  },
  {
    slug: "the-free-spirit",
    name: "The Free Spirit",
    tagline: "Sin guiones rígidos, entre aire y carretera",
    description:
      "Combinas curiosidad por el cielo y ganas de explorar rutas naturales a tu propio ritmo.",
    traits: ["Espontaneidad", "Aire y tierra", "Naturaleza"],
    recommendedPath: "Vuelo Tándem + Ruta Escénica",
  },
  {
    slug: "the-curious-soul",
    name: "The Curious Soul",
    tagline: "Probar algo por primera vez cambia tu semana",
    description:
      "Te mueve la curiosidad genuina de vivir una experiencia distinta antes de decidir un programa largo.",
    traits: ["Curiosidad", "Experiencias introductorias", "Descubrimiento"],
    recommendedPath: "Experiencia Cero a Cien o Primer Vuelo",
  },
  {
    slug: "the-challenger",
    name: "The Challenger",
    tagline: "Superar límites técnicos con preparación",
    description:
      "Disfrutas retos progresivos como técnica avanzada y conducción fuera del asfalto con método seguro.",
    traits: ["Progreso técnico", "Off Road", "Precisión"],
    recommendedPath: "Level Up → Off Road",
  },
  {
    slug: "the-nature-lover",
    name: "The Nature Lover",
    tagline: "Conexión real con montañas, páramos y valles",
    description:
      "El entorno natural es el protagonista de tu aventura, ya sea volando o rodando con respeto por el territorio.",
    traits: ["Naturaleza", "Páramos y valles", "Contemplación"],
    recommendedPath: "Voladeros + Rutas naturales",
  },
  {
    slug: "the-weekend-adventurer",
    name: "The Weekend Adventurer",
    tagline: "Escapadas de alto impacto en tiempo acotado",
    description:
      "Aprovechas sábados y domingos para desconectarte de la rutina con experiencias claras de 1 día o medio día.",
    traits: ["Fines de semana", "Tiempo optimizado", "Alto impacto"],
    recommendedPath: "Salidas de fin de semana / Vuelo tándem",
  },
];

export interface AdventureDnaAnswers {
  interest: "moto-zero" | "moto-improve" | "fly" | "both" | "community";
  company: "solo" | "couple" | "group";
  landscape: "mountains" | "sky" | "offroad";
  availability: "half-day" | "weekend" | "multi-session";
  hasMotoExperience: boolean;
}

export function evaluateAdventureDna(
  answers: AdventureDnaAnswers,
  catalog: ExperienceItem[]
): {
  profile: AdventureProfileDefinition;
  compatibleExperiences: ExperienceItem[];
  nonDiagnosticNotice: string;
} {
  let slug: AdventureProfileSlug = "the-curious-soul";

  if (answers.interest === "fly") {
    slug = answers.landscape === "mountains" ? "the-nature-lover" : "the-sky-explorer";
  } else if (answers.interest === "moto-zero" && !answers.hasMotoExperience) {
    slug = "the-beginner";
  } else if (answers.interest === "moto-improve") {
    slug =
      answers.landscape === "offroad"
        ? "the-challenger"
        : "the-two-wheel-explorer";
  } else if (answers.interest === "community" || answers.company === "group") {
    slug = "the-connector";
  } else if (answers.interest === "both") {
    slug = "the-free-spirit";
  } else if (answers.availability === "weekend") {
    slug = "the-weekend-adventurer";
  } else {
    slug = "the-explorer";
  }

  const profile =
    ADVENTURE_PROFILES.find((p) => p.slug === slug) ?? ADVENTURE_PROFILES[0];

  // Safety rule: preferences never override technical prerequisites
  const compatibleExperiences = catalog.filter((exp) => {
    if (!answers.hasMotoExperience && exp.brand === "cero-a-cien") {
      return exp.level === "Sin experiencia" || exp.level === "Todos los niveles";
    }
    if (answers.interest === "fly") {
      return exp.brand === "skyfly";
    }
    if (answers.interest === "community") {
      return exp.category === "Comunidad" || exp.category === "Ruta";
    }
    return true;
  });

  return {
    profile,
    compatibleExperiences: compatibleExperiences.slice(0, 3),
    nonDiagnosticNotice:
      "Perfil orientativo y configurable; no representa un diagnóstico psicológico ni autoriza requisitos técnicos.",
  };
}

/* ---------- 2. ADVENTURE TOGETHER (GRUPOS COLABORATIVOS) ---------- */
export interface GroupParticipantState {
  id: string;
  displayAlias: string; // Privacy: organizer/peers never see full PII
  paid: boolean;
}

export type GroupCapacityState =
  | "provisional"
  | "partially_paid"
  | "confirmed"
  | "expired";

export function evaluateGroupBookingStatus(params: {
  participants: GroupParticipantState[];
  minRequired: number;
  maxAllowed: number;
  deadlineIso: string;
  now?: Date;
}): {
  state: GroupCapacityState;
  paidCount: number;
  spotsRemaining: number;
  shouldReleaseResources: boolean;
} {
  const now = params.now ?? new Date();
  const paidCount = params.participants.filter((p) => p.paid).length;
  const expired = new Date(params.deadlineIso).getTime() <= now.getTime();

  if (paidCount >= params.minRequired && paidCount <= params.maxAllowed) {
    return {
      state: "confirmed",
      paidCount,
      spotsRemaining: Math.max(0, params.maxAllowed - paidCount),
      shouldReleaseResources: false,
    };
  }

  if (expired) {
    return {
      state: "expired",
      paidCount,
      spotsRemaining: params.maxAllowed,
      shouldReleaseResources: true,
    };
  }

  return {
    state: paidCount > 0 ? "partially_paid" : "provisional",
    paidCount,
    spotsRemaining: Math.max(0, params.maxAllowed - paidCount),
    shouldReleaseResources: false,
  };
}

/* ---------- 3. ADVENTURE WALLET LEDGER ---------- */
export interface WalletLedgerEntry {
  id: string;
  kind: "credit" | "debit";
  unitType: "session_credit" | "voucher_cop" | "promo_points";
  amount: number;
  referenceId: string;
}

export function applyWalletEntry(
  existing: WalletLedgerEntry[],
  next: WalletLedgerEntry
): { ok: boolean; balance: number; error?: string } {
  if (existing.some((e) => e.referenceId === next.referenceId && e.kind === next.kind)) {
    return {
      ok: false,
      balance: computeWalletBalance(existing, next.unitType),
      error: "Movimiento duplicado bloqueado por idempotencia.",
    };
  }

  const current = computeWalletBalance(existing, next.unitType);
  if (next.kind === "debit" && current - next.amount < 0) {
    return {
      ok: false,
      balance: current,
      error: "Saldo insuficiente; no se permite saldo negativo no autorizado.",
    };
  }

  const updated = [...existing, next];
  return {
    ok: true,
    balance: computeWalletBalance(updated, next.unitType),
  };
}

export function computeWalletBalance(
  entries: WalletLedgerEntry[],
  unitType: WalletLedgerEntry["unitType"]
): number {
  return entries
    .filter((e) => e.unitType === unitType)
    .reduce((acc, e) => (e.kind === "credit" ? acc + e.amount : acc - e.amount), 0);
}

/* ---------- 4. SMART WEATHER RESCUE ---------- */
export interface RescueAlternative {
  id: string;
  type: "same_site_reschedule" | "alternate_site" | "open_voucher" | "full_refund";
  label: string;
  priceDeltaCop: number;
  availableCapacity: number;
}

export function rankRescueAlternatives(
  sites: FlyingSite[],
  paidAmountCop: number
): RescueAlternative[] {
  const alternatives: RescueAlternative[] = [
    {
      id: "alt-same-site",
      type: "same_site_reschedule",
      label: "Reprogramar nueva fecha en el mismo voladero (Sin costo adicional)",
      priceDeltaCop: 0,
      availableCapacity: 4,
    },
  ];

  const openOtherSites = sites.filter(
    (s) => s.operationalStatus === "operational_demo" && s.eligiblePilotsCountDemo > 0
  );
  if (openOtherSites.length > 1) {
    alternatives.push({
      id: "alt-other-site",
      type: "alternate_site",
      label: `Mover a ${openOtherSites[1].name}`,
      priceDeltaCop: (openOtherSites[1].basePriceCop ?? paidAmountCop) - paidAmountCop,
      availableCapacity: openOtherSites[1].eligiblePilotsCountDemo,
    });
  }

  alternatives.push(
    {
      id: "alt-voucher",
      type: "open_voucher",
      label: "Convertir a bono abierto Adventure Wallet (vigencia configurable)",
      priceDeltaCop: 0,
      availableCapacity: 999,
    },
    {
      id: "alt-refund",
      type: "full_refund",
      label: "Solicitar devolución conforme a política por suspensión operativa",
      priceDeltaCop: -paidAmountCop,
      availableCapacity: 999,
    }
  );

  return alternatives;
}

/* ---------- 5. BUSINESS SIMULATOR ---------- */
export interface BusinessSimInput {
  avgPriceCop: number;
  monthlyBookings: number;
  occupancyLiftPct: number;
  platformCommissionPct: number;
  monthlyFixedCostCop: number;
}

export interface BusinessSimScenario {
  name: "Conservador" | "Base" | "Optimista";
  projectedBookings: number;
  grossVolumeCop: number;
  netRevenueCop: number;
  estimatedMarginCop: number;
}

export function runBusinessSimulation(input: BusinessSimInput): {
  scenarios: BusinessSimScenario[];
  assumptions: string[];
} {
  const build = (
    name: BusinessSimScenario["name"],
    multiplier: number
  ): BusinessSimScenario => {
    const projectedBookings = Math.round(
      input.monthlyBookings * (1 + (input.occupancyLiftPct / 100) * multiplier)
    );
    const grossVolumeCop = projectedBookings * input.avgPriceCop;
    const netRevenueCop = Math.round(
      grossVolumeCop * (input.platformCommissionPct / 100)
    );
    return {
      name,
      projectedBookings,
      grossVolumeCop,
      netRevenueCop,
      estimatedMarginCop: netRevenueCop - input.monthlyFixedCostCop,
    };
  };

  return {
    scenarios: [
      build("Conservador", 0.5),
      build("Base", 1.0),
      build("Optimista", 1.4),
    ],
    assumptions: [
      "Simulación aislada: no modifica precios ni recursos de producción.",
      "Los resultados dependen de ocupación real y aprobación de tarifas 2027.",
    ],
  };
}
