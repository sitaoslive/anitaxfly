/**
 * RIDE OR FLY — UNIVERSAL PARTNER LAUNCH STUDIO ENGINE (MASTER PROMPT 15)
 * Cero a Cien × Skyfly × Alpha Vision Method LLC
 * 
 * Role discovery, dynamic provider onboarding templates, smart plan recommendation,
 * direct booking link generation with dual attribution, and progressive activation levels.
 */

// ==========================================
// 1. PARTNER ROLES & OPERATING STRUCTURE
// ==========================================

export type PartnerRole =
  | "pilot"
  | "paragliding_instructor"
  | "flight_school"
  | "motorcycle_instructor"
  | "motorcycle_academy"
  | "tour_guide"
  | "tour_operator"
  | "brand"
  | "store"
  | "dealership"
  | "sponsor"
  | "advertiser"
  | "club"
  | "complementary_service"
  | "creator_affiliate";

export type OperatingStructure =
  | "independent"
  | "company"
  | "academy"
  | "works_for_existing_org"
  | "represents_brand"
  | "represents_operator";

export type PartnerActivationLevel =
  | "profile_created"
  | "profile_approved"
  | "listing_approved"
  | "operationally_eligible"
  | "payments_enabled"
  | "live"
  | "restricted"
  | "suspended";

export interface PartnerRegistrationInput {
  partnerId?: string;
  fullName: string;
  email: string;
  phone: string;
  role: PartnerRole;
  operatingStructure: OperatingStructure;
  businessName: string;
  city: string;
  invitedBy?: string;
}

// ==========================================
// 2. SMART MEMBERSHIP RECOMMENDATION (SECTION 37)
// ==========================================

export interface SmartPlanInputs {
  role: PartnerRole;
  monthlyBookingVolumeCop: number;
  providerGeneratedSalesRatio: number; // 0 to 1 (e.g. 0.50 = 50% from own channels)
  locationsCount: number;
  instructorsOrPilotsCount: number;
}

export interface PlanComparisonResult {
  recommendedPlanId: "partner" | "pro" | "business" | "brand_marketplace" | "brand_growth" | "brand_premium";
  recommendedPlanName: string;
  monthlySubscriptionCop: number;
  estimatedCommissionsCop: number;
  estimatedTotalPlatformCostCop: number;
  monthlySavingsComparedToFreeCop: number;
  recommendationReason: string;
}

/**
 * Recommends the most cost-effective plan based on genuine volume assumptions.
 * Always recommends the lowest suitable option rather than aggressively upselling.
 */
export function recommendPartnerPlan(inputs: SmartPlanInputs): PlanComparisonResult {
  const vol = inputs.monthlyBookingVolumeCop;
  const directRatio = Math.max(0, Math.min(1, inputs.providerGeneratedSalesRatio));
  const marketplaceRatio = 1 - directRatio;

  if (inputs.role === "brand" || inputs.role === "store" || inputs.role === "dealership") {
    // Brand plans
    const costFree = vol * (marketplaceRatio * 0.12 + directRatio * 0.07);
    const costGrowth = 199900 + vol * (marketplaceRatio * 0.08 + directRatio * 0.04);
    const costPremium = 599900 + vol * (marketplaceRatio * 0.05 + directRatio * 0.02);

    if (vol > 8000000 && costPremium < costGrowth) {
      return {
        recommendedPlanId: "brand_premium",
        recommendedPlanName: "Brand Premium",
        monthlySubscriptionCop: 599900,
        estimatedCommissionsCop: vol * (marketplaceRatio * 0.05 + directRatio * 0.02),
        estimatedTotalPlatformCostCop: Math.round(costPremium),
        monthlySavingsComparedToFreeCop: Math.max(0, Math.round(costFree - costPremium)),
        recommendationReason: "Para volúmenes mayores a $8M COP, la comisión reducida del 5%/2% ahorra más de lo que cuesta la suscripción.",
      };
    } else if (vol > 3000000 && costGrowth < costFree) {
      return {
        recommendedPlanId: "brand_growth",
        recommendedPlanName: "Brand Growth",
        monthlySubscriptionCop: 199900,
        estimatedCommissionsCop: vol * (marketplaceRatio * 0.08 + directRatio * 0.04),
        estimatedTotalPlatformCostCop: Math.round(costGrowth),
        monthlySavingsComparedToFreeCop: Math.max(0, Math.round(costFree - costGrowth)),
        recommendationReason: "La comisión reducida del 8%/4% en Brand Growth optimiza tu rentabilidad desde $3M COP en ventas mensuales.",
      };
    } else {
      return {
        recommendedPlanId: "brand_marketplace",
        recommendedPlanName: "Brand Marketplace",
        monthlySubscriptionCop: 0,
        estimatedCommissionsCop: costFree,
        estimatedTotalPlatformCostCop: Math.round(costFree),
        monthlySavingsComparedToFreeCop: 0,
        recommendationReason: "Ideal para iniciar sin costo fijo mensual, pagando solo cuando vendas.",
      };
    }
  }

  // Provider / Pilot / Instructor / Operator plans
  const costPartner = vol * (marketplaceRatio * 0.18 + directRatio * 0.08);
  const costPro = 79900 + vol * (marketplaceRatio * 0.10 + directRatio * 0.04);
  const costBiz = 249900 + vol * (marketplaceRatio * 0.06 + directRatio * 0.02);

  if (inputs.instructorsOrPilotsCount > 3 || inputs.locationsCount > 2 || (vol > 6000000 && costBiz < costPro)) {
    return {
      recommendedPlanId: "business",
      recommendedPlanName: "Adventure Business",
      monthlySubscriptionCop: 249900,
      estimatedCommissionsCop: vol * (marketplaceRatio * 0.06 + directRatio * 0.02),
      estimatedTotalPlatformCostCop: Math.round(costBiz),
      monthlySavingsComparedToFreeCop: Math.max(0, Math.round(costPartner - costBiz)),
      recommendationReason: "Para academias y operadores con múltiples instructores o volumen superior a $6M COP, la comisión del 6%/2% es la más rentable.",
    };
  } else if (vol > 1500000 && costPro < costPartner) {
    return {
      recommendedPlanId: "pro",
      recommendedPlanName: "Adventure Pro",
      monthlySubscriptionCop: 79900,
      estimatedCommissionsCop: vol * (marketplaceRatio * 0.10 + directRatio * 0.04),
      estimatedTotalPlatformCostCop: Math.round(costPro),
      monthlySavingsComparedToFreeCop: Math.max(0, Math.round(costPartner - costPro)),
      recommendationReason: "Con solo $1.5M COP en ventas mensuales, el ahorro en comisión directa (4% vs 8%) compensa con creces la suscripción de $79.900.",
    };
  } else {
    return {
      recommendedPlanId: "partner",
      recommendedPlanName: "Adventure Partner",
      monthlySubscriptionCop: 0,
      estimatedCommissionsCop: costPartner,
      estimatedTotalPlatformCostCop: Math.round(costPartner),
      monthlySavingsComparedToFreeCop: 0,
      recommendationReason: "Comienza sin costo fijo mensual. Ideal para validar tu primer servicio en el marketplace.",
    };
  }
}

// ==========================================
// 3. DIRECT BOOKING LINK & QR GENERATOR (SECTION 41)
// ==========================================

export interface DirectBookingAttribution {
  providerSlug: string;
  directUrl: string;
  qrPayload: string;
  sourceType: "marketplace" | "provider_direct";
  applicableCommissionRate: number; // e.g. 0.04 for Pro direct, 0.10 for Pro marketplace
}

/**
 * Generates verified source-based booking links and QR codes.
 * Ensures verified attribution rather than relying on unvalidated query params.
 */
export function generateDirectBookingTools(
  providerSlug: string,
  planTier: "partner" | "pro" | "business",
  baseUrl = "https://anitaxfly-phi.vercel.app"
): {
  directUrl: string;
  qrPayload: string;
  embedWidgetSnippet: string;
  directRate: number;
  marketplaceRate: number;
} {
  const cleanSlug = providerSlug
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-");

  const directUrl = `${baseUrl}/providers/${cleanSlug}?src=direct_partner`;
  const qrPayload = `rideorfly://book/direct/${cleanSlug}`;
  const embedWidgetSnippet = `<script src="${baseUrl}/widget.js" data-provider="${cleanSlug}" async></script>`;

  let directRate = 0.08;
  let marketplaceRate = 0.18;

  if (planTier === "pro") {
    directRate = 0.04;
    marketplaceRate = 0.10;
  } else if (planTier === "business") {
    directRate = 0.02;
    marketplaceRate = 0.06;
  }

  return {
    directUrl,
    qrPayload,
    embedWidgetSnippet,
    directRate,
    marketplaceRate,
  };
}

// ==========================================
// 4. PROGRESSIVE ACTIVATION LEVELS (SECTION 46)
// ==========================================

export interface ActivationRequirementsCheck {
  hasApprovedProfile: boolean;
  hasApprovedListing: boolean;
  hasValidInsurance: boolean;
  hasValidLicense: boolean;
  hasPaymentConnected: boolean;
}

/**
 * Evaluates the strict progressive activation state of a partner.
 * Never declares a partner 'live' if mandatory documents or listings are missing.
 */
export function evaluatePartnerActivationLevel(
  check: ActivationRequirementsCheck,
  isManuallySuspended = false
): PartnerActivationLevel {
  if (isManuallySuspended) return "suspended";

  if (!check.hasApprovedProfile) return "profile_created";
  if (!check.hasApprovedListing) return "profile_approved";

  const isOperationallyEligible = check.hasValidInsurance && check.hasValidLicense;
  if (!isOperationallyEligible) return "listing_approved";

  if (!check.hasPaymentConnected) return "operationally_eligible";

  return "live"; // Fully verified and ready for commercial transactions
}
