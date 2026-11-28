/**
 * RIDE OR FLY CLUB — MEMBERSHIP & PRICING ENGINE DOMAIN MODEL
 * Master Prompt 07 — Part 2: Customer Experience & Club Economy
 * Powered by Alpha Vision Method · Adventure OS 2027
 */

export type MembershipTier = "explorer" | "club" | "family" | "corporate";

export type BillingCycle = "monthly" | "annual";

export interface MembershipPlan {
  id: string;
  name: string;
  tier: MembershipTier;
  priceCop: number;
  billingCycle: BillingCycle;
  tagline: string;
  features: string[];
  isPopular?: boolean;
}

export const CLUB_MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "plan-explorer",
    name: "Explorer",
    tier: "explorer",
    priceCop: 0,
    billingCycle: "monthly",
    tagline: "Explora y reserva con garantía oficial.",
    features: [
      "Explora y reserva en todo el catálogo",
      "Adventure Passport 3.0",
      "Guardar favoritos y listas",
      "Acceso a comunidades y clubes abiertos",
      "Recompensas básicas (1x puntos)",
      "Registro en Garaje y Flight Logbook",
    ],
  },
  {
    id: "plan-club-monthly",
    name: "Ride or Fly Club (Mensual)",
    tier: "club",
    priceCop: 29900,
    billingCycle: "monthly",
    tagline: "More adventure. Less spending.",
    isPopular: false,
    features: [
      "Todo lo incluido en Explorer",
      "Precios exclusivos para miembros (hasta 20% off)",
      "Oportunidades de último minuto (Last-minute flash deals)",
      "Descuentos en indumentaria y marcas oficiales",
      "Recompensas multiplicadas (2x puntos)",
      "Acceso anticipado a eventos y travesías",
      "Beneficios exclusivos en red de aliados (talleres, glamping, cafés)",
    ],
  },
  {
    id: "plan-club-annual",
    name: "Ride or Fly Club (Anual)",
    tier: "club",
    priceCop: 249000,
    billingCycle: "annual",
    tagline: "Tu pasión tiene privilegios todo el año.",
    isPopular: true,
    features: [
      "Todo lo incluido en plan mensual",
      "Ahorro de $109.800 COP frente a mensualidad",
      "Pase digital verificado en Apple Wallet / Google Wallet",
      "Bono de bienvenida de 500 puntos Adventure Rewards",
      "Prioridad en lista de espera y rescate de cupos",
      "Descuento en paquete audiovisual 4K en vuelos y cursos",
    ],
  },
];

export interface MemberPriceCalculation {
  listingId: string;
  regularPriceCop: number;
  memberPriceCop: number;
  discountCop: number;
  discountPercentage: number;
  fundingParty: "provider" | "platform" | "brand" | "shared";
  isEligible: boolean;
}

/**
 * Motor de precios para miembros: calcula descuento elegible sin precios ficticios
 */
export function calculateMemberPrice(
  regularPriceCop: number,
  isMember: boolean,
  discountPercentage: number = 10
): MemberPriceCalculation {
  if (!isMember || regularPriceCop <= 0) {
    return {
      listingId: "listing",
      regularPriceCop,
      memberPriceCop: regularPriceCop,
      discountCop: 0,
      discountPercentage: 0,
      fundingParty: "provider",
      isEligible: false,
    };
  }

  const discountCop = Math.round(regularPriceCop * (discountPercentage / 100));
  const memberPriceCop = Math.max(0, regularPriceCop - discountCop);

  return {
    listingId: "listing",
    regularPriceCop,
    memberPriceCop,
    discountCop,
    discountPercentage,
    fundingParty: "shared",
    isEligible: true,
  };
}

export interface SavingsCalculatorInputs {
  flightsPerYear: number;
  coursesPerYear: number;
  toursPerYear: number;
  annualEquipmentPurchasesCop: number;
  billingCycle: BillingCycle;
}

export interface SavingsCalculatorOutputs {
  potentialDiscountsCop: number;
  membershipCostCop: number;
  netSavingsCop: number;
  hasNetSavings: boolean;
  breakdown: {
    flightsSavingsCop: number;
    coursesSavingsCop: number;
    toursSavingsCop: number;
    equipmentSavingsCop: number;
  };
}

/**
 * Calculadora interactiva de ahorro con datos transparentes (Image 4)
 */
export function computeMembershipSavings(
  inputs: SavingsCalculatorInputs
): SavingsCalculatorOutputs {
  // Ahorro promedio documentado por categoría:
  // Vuelo tándem: $24.000 por vuelo (10% sobre $240.000)
  // Curso de moto: $50.000 por curso (10% sobre $500.000)
  // Tour multi-día: $120.000 por tour (10% sobre $1.200.000)
  // Indumentaria/equipo: 11.2% sobre compras de tienda
  const flightsSavingsCop = inputs.flightsPerYear * 24000;
  const coursesSavingsCop = inputs.coursesPerYear * 50000;
  const toursSavingsCop = inputs.toursPerYear * 120000;
  const equipmentSavingsCop = Math.round(inputs.annualEquipmentPurchasesCop * 0.112);

  const potentialDiscountsCop =
    flightsSavingsCop + coursesSavingsCop + toursSavingsCop + equipmentSavingsCop;

  const membershipCostCop =
    inputs.billingCycle === "annual" ? 249000 : 29900 * 12;

  const netSavingsCop = potentialDiscountsCop - membershipCostCop;

  return {
    potentialDiscountsCop,
    membershipCostCop,
    netSavingsCop,
    hasNetSavings: netSavingsCop > 0,
    breakdown: {
      flightsSavingsCop,
      coursesSavingsCop,
      toursSavingsCop,
      equipmentSavingsCop,
    },
  };
}

export interface DigitalClubCard {
  membershipNumber: string;
  memberName: string;
  tier: MembershipTier;
  status: "active" | "grace_period" | "expired";
  pointsBalance: number;
  validUntil: string;
  totalSavedCop: number;
  qrPayload: string;
}

export function generateDigitalClubCard(
  userName: string,
  tier: MembershipTier = "club",
  totalSavedCop: number = 186000
): DigitalClubCard {
  const membershipNumber = `ROF-${Math.floor(100000 + Math.random() * 900000)}`;
  const validUntil = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];

  return {
    membershipNumber,
    memberName: userName,
    tier,
    status: "active",
    pointsBalance: 2450,
    validUntil,
    totalSavedCop,
    qrPayload: `rof:club:${membershipNumber}:${userName}`,
  };
}
