/**
 * RIDE OR FLY — REVENUE OS & SUPER ADMIN 4.0 DOMAIN ENGINE
 * 
 * Central business configuration, dual-rate commissions, provider & brand tiers,
 * setup fee catalog, multi-component booking simulations, provider upgrade calculator,
 * and monthly revenue forecasting model.
 * 
 * Powered by Alpha Vision Method.
 * Strict adherence to AGENTS.md: deterministic calculations, zero floating-point inaccuracy,
 * and clear segregation between GMV and platform revenue.
 */

// ============================================================================
// 1. PROVIDER & BRAND MEMBERSHIP PLANS (IMAGES 1 & 3)
// ============================================================================

export interface ProviderPlanTier {
  id: "partner" | "pro" | "business";
  name: string;
  monthlyFeeCop: number;
  annualFeeCop: number;
  marketplaceCommissionPercent: number; // e.g. 18% for Partner, 10% for Pro, 6% for Business
  directCommissionPercent: number;      // e.g. 8% for Partner, 4% for Pro, 2% for Business
  maxActiveListings: number;            // -1 for unlimited
  features: string[];
  recommendedFor: string;
}

export const PROVIDER_PLANS: Record<string, ProviderPlanTier> = {
  partner: {
    id: "partner",
    name: "Adventure Partner",
    monthlyFeeCop: 0,
    annualFeeCop: 0,
    marketplaceCommissionPercent: 18,
    directCommissionPercent: 8,
    maxActiveListings: 3,
    features: [
      "Professional marketplace profile",
      "Up to 3 active listings",
      "Online bookings and payments",
      "Calendar and basic customer management",
      "Upsells and reviews",
    ],
    recommendedFor: "Designed to attract new providers with minimal financial risk.",
  },
  pro: {
    id: "pro",
    name: "Adventure Pro",
    monthlyFeeCop: 79900,
    annualFeeCop: 799000, // 2 months free if annual
    marketplaceCommissionPercent: 10,
    directCommissionPercent: 4,
    maxActiveListings: -1,
    features: [
      "Everything in Adventure Partner",
      "Unlimited standard listings, subject to fair-use limits",
      "Personalized booking website",
      "Tour and course landing page builder",
      "Automated WhatsApp reminders",
      "Promotions and last-minute offers",
      "Advanced customer management",
      "Financial reporting and AI assistance",
      "Booking widget and QR links",
    ],
    recommendedFor: "Professional independent pilots, instructors and guides looking to maximize profit.",
  },
  business: {
    id: "business",
    name: "Adventure Business",
    monthlyFeeCop: 249900,
    annualFeeCop: 2499000,
    marketplaceCommissionPercent: 6,
    directCommissionPercent: 2,
    maxActiveListings: -1,
    features: [
      "Everything in Adventure Pro",
      "Multiple pilots, instructors and employees",
      "Multiple locations",
      "Advanced resource management",
      "Automated assignments",
      "Advanced Academy and Tour OS",
      "Personalized branding",
      "Sponsorship and commercial tools",
      "Advanced automation and reporting",
    ],
    recommendedFor: "Academies, established flight clubs, and multi-guide tour operators.",
  },
};

export interface BrandPlanTier {
  id: "marketplace" | "growth" | "premium" | "enterprise";
  name: string;
  monthlyFeeCop: number;
  marketplaceSalesCommissionPercent: number; // e.g. 12%, 8%, 5%, custom
  directSalesCommissionPercent: number;      // e.g. 7%, 4%, 2%, custom
  features: string[];
  recommendedFor: string;
}

export const BRAND_PLANS: Record<string, BrandPlanTier> = {
  marketplace: {
    id: "marketplace",
    name: "Brand Marketplace",
    monthlyFeeCop: 0,
    marketplaceSalesCommissionPercent: 12,
    directSalesCommissionPercent: 7,
    features: [
      "Basic storefront",
      "Product listings",
      "Order management",
      "Reviews",
      "Participation in approved promotions",
    ],
    recommendedFor: "Small businesses & local stores",
  },
  growth: {
    id: "growth",
    name: "Brand Growth",
    monthlyFeeCop: 199900,
    marketplaceSalesCommissionPercent: 8,
    directSalesCommissionPercent: 4,
    features: [
      "Advanced storefront",
      "Bulk product upload",
      "Automated promotions",
      "Member discounts",
      "Customer insights",
      "Product campaigns & commercial reporting",
    ],
    recommendedFor: "Established brands & distributors",
  },
  premium: {
    id: "premium",
    name: "Brand Premium",
    monthlyFeeCop: 599900,
    marketplaceSalesCommissionPercent: 5,
    directSalesCommissionPercent: 2,
    features: [
      "Multiple locations",
      "Advanced integrations",
      "Test Ride Manager",
      "Lead management",
      "Launch pages",
      "Sponsorship marketplace",
      "Campaign tools & advanced analytics",
    ],
    recommendedFor: "Manufacturers & dealerships",
  },
  enterprise: {
    id: "enterprise",
    name: "Enterprise Brand Partner",
    monthlyFeeCop: 1990000,
    marketplaceSalesCommissionPercent: 3, // starting negotiation
    directSalesCommissionPercent: 1.5,
    features: [
      "Negotiated commissions",
      "Dedicated commercial support",
      "Customized integrations",
      "Brand activations",
      "Co-branded experiences",
      "Sponsorship management & market intelligence",
    ],
    recommendedFor: "Strategic corporate partners & global vehicle OEMs",
  },
};

// ============================================================================
// 2. SETUP FEES & COMMERCIAL RATE CARD (IMAGES 1 & 3)
// ============================================================================

export interface SetupFeeItem {
  id: string;
  service: string;
  proposedFeeCop: number;
  isOptional: boolean;
  deliverables: string;
}

export const SETUP_FEE_CATALOG: SetupFeeItem[] = [
  {
    id: "self-service",
    service: "Self-service onboarding",
    proposedFeeCop: 0,
    isOptional: true,
    deliverables: "Automated profile creation, documentation upload and instant listing activation.",
  },
  {
    id: "assisted-setup",
    service: "Assisted professional setup",
    proposedFeeCop: 149000,
    isOptional: true,
    deliverables: "1-on-1 concierge session, photo optimization, schedule & policy tuning.",
  },
  {
    id: "premium-website",
    service: "Premium personalized website setup",
    proposedFeeCop: 399000,
    isOptional: true,
    deliverables: "Custom branded subdomain, SEO metadata, hero video integration & direct booking widget.",
  },
  {
    id: "academy-migration",
    service: "Academy or operator migration",
    proposedFeeCop: 690000,
    isOptional: true,
    deliverables: "Full migration of students, flight hours, equipment inventory & instructor rosters.",
  },
  {
    id: "catalog-import",
    service: "Existing customer and catalog import",
    proposedFeeCop: 199000,
    isOptional: true,
    deliverables: "CSV/Excel data cleanup, past booking history ingestion & customer profile mapping.",
  },
  {
    id: "custom-integrations",
    service: "Custom business integrations",
    proposedFeeCop: 0, // Quoted individually
    isOptional: true,
    deliverables: "Dedicated webhook listeners, ERP/accounting sync, external calendar bridging.",
  },
];

export interface CommercialRateCardItem {
  id: string;
  service: string;
  proposedMonetization: string;
  minPriceCop: number;
  maxPriceCop: number;
  billingModel: "campaign" | "monthly" | "fixed" | "per_unit";
}

export const COMMERCIAL_RATE_CARD: CommercialRateCardItem[] = [
  {
    id: "featured-tour-flight",
    service: "Featured tour or flight",
    proposedMonetization: "$49.900–$199.900 per campaign",
    minPriceCop: 49900,
    maxPriceCop: 199900,
    billingModel: "campaign",
  },
  {
    id: "featured-equipment",
    service: "Featured equipment collection",
    proposedMonetization: "$99.900–$499.900 per campaign",
    minPriceCop: 99900,
    maxPriceCop: 499900,
    billingModel: "campaign",
  },
  {
    id: "category-sponsorship",
    service: "Category sponsorship",
    proposedMonetization: "Negotiated monthly fee ($500.000–$2.500.000)",
    minPriceCop: 500000,
    maxPriceCop: 2500000,
    billingModel: "monthly",
  },
  {
    id: "sponsor-banner",
    service: "RIDE or FLY sponsor banner",
    proposedMonetization: "$199.900–$990.000 per campaign",
    minPriceCop: 199900,
    maxPriceCop: 990000,
    billingModel: "campaign",
  },
  {
    id: "sponsored-newsletter",
    service: "Sponsored newsletter",
    proposedMonetization: "Fixed campaign fee ($250.000)",
    minPriceCop: 250000,
    maxPriceCop: 250000,
    billingModel: "fixed",
  },
  {
    id: "dealership-lead",
    service: "Qualified dealership lead",
    proposedMonetization: "$15.000–$50.000 per lead",
    minPriceCop: 15000,
    maxPriceCop: 50000,
    billingModel: "per_unit",
  },
  {
    id: "completed-test-ride",
    service: "Completed Test Ride",
    proposedMonetization: "$30.000–$100.000 per completed ride",
    minPriceCop: 30000,
    maxPriceCop: 100000,
    billingModel: "per_unit",
  },
  {
    id: "sponsorship-management",
    service: "Sponsorship management",
    proposedMonetization: "10–15% of monetary agreement",
    minPriceCop: 0,
    maxPriceCop: 0,
    billingModel: "fixed",
  },
  {
    id: "product-launch-microsite",
    service: "Product launch microsite",
    proposedMonetization: "From $490.000",
    minPriceCop: 490000,
    maxPriceCop: 1500000,
    billingModel: "fixed",
  },
];

// ============================================================================
// 3. MULTI-COMPONENT LIVE COMMISSION SIMULATOR (IMAGE 5)
// ============================================================================

export interface BookingComponentItem {
  name: string;
  grossAmountCop: number;
  platformCommissionPercent: number;
}

export interface MultiComponentSimulationResult {
  totalPaidByCustomerCop: number;
  components: Array<{
    name: string;
    grossAmountCop: number;
    platformCommissionPercent: number;
    platformCommissionCop: number;
    providerAllocationCop: number;
  }>;
  combinedProviderAllocationsCop: number;
  grossPlatformCommissionCop: number;
  paymentProcessingFeePercent: number;
  processingFeesAbsorbedByPlatformCop: number;
  platformContributionAfterProcessingCop: number;
  // Alpha Vision × Ride or Fly Partnership Distribution (Image 1)
  alphaVisionTechShareCop: number;
  rideOrFlyPlatformShareCop: number;
}

/**
 * Calculates financial allocations for multi-component bookings exactly matching Image 5.
 * Example:
 * Flight $250.000 @ 10% -> Provider $225.000, Platform $25.000
 * Photo  $60.000  @ 20% -> Provider $48.000,  Platform $12.000
 * Transp $50.000  @ 10% -> Provider $45.000,  Platform $5.000
 * Total Customer: $360.000
 * Combined Providers: $318.000
 * Gross Platform: $42.000
 * Payment fee (3.5% of $360.000): $12.600
 * Platform contribution: $42.000 - $12.600 = $29.400 COP
 */
export function simulateMultiComponentCommission(
  items: BookingComponentItem[],
  processingFeePercent: number = 3.5
): MultiComponentSimulationResult {
  let totalPaid = 0;
  let combinedProviderAllocations = 0;
  let grossPlatformCommission = 0;

  const components = items.map((item) => {
    const gross = Math.round(item.grossAmountCop);
    const commPercent = item.platformCommissionPercent;
    const commissionCop = Math.round((gross * commPercent) / 100);
    const providerCop = gross - commissionCop;

    totalPaid += gross;
    combinedProviderAllocations += providerCop;
    grossPlatformCommission += commissionCop;

    return {
      name: item.name,
      grossAmountCop: gross,
      platformCommissionPercent: commPercent,
      platformCommissionCop: commissionCop,
      providerAllocationCop: providerCop,
    };
  });

  const processingFeesAbsorbed = Math.round((totalPaid * processingFeePercent) / 100);
  const platformContribution = grossPlatformCommission - processingFeesAbsorbed;
  const alphaVisionTechShare = Math.round(platformContribution * 0.30);
  const rideOrFlyPlatformShare = platformContribution - alphaVisionTechShare;

  return {
    totalPaidByCustomerCop: totalPaid,
    components,
    combinedProviderAllocationsCop: combinedProviderAllocations,
    grossPlatformCommissionCop: grossPlatformCommission,
    paymentProcessingFeePercent: processingFeePercent,
    processingFeesAbsorbedByPlatformCop: processingFeesAbsorbed,
    platformContributionAfterProcessingCop: platformContribution,
    alphaVisionTechShareCop: alphaVisionTechShare,
    rideOrFlyPlatformShareCop: rideOrFlyPlatformShare,
  };
}

// ============================================================================
// 4. PROVIDER MEMBERSHIP ECONOMICS & UPGRADE CALCULATOR (IMAGE 2)
// ============================================================================

export interface ProviderEconomicsInput {
  monthlyBookingVolumeCop: number;
  salesFromProviderOwnChannelsPercent: number; // 0 to 100%
}

export interface PlanComparisonResult {
  planId: "partner" | "pro" | "business";
  planName: string;
  monthlyFeeCop: number;
  marketplaceCommissionsCop: number;
  directCommissionsCop: number;
  totalPlatformCostCop: number; // monthly fee + commissions
}

export interface ProviderUpgradeSavingsResult {
  monthlyBookingVolumeCop: number;
  ownChannelsPercent: number;
  marketplaceVolumeCop: number;
  directVolumeCop: number;
  plans: Record<"partner" | "pro" | "business", PlanComparisonResult>;
  lowestCostPlanId: "partner" | "pro" | "business";
  potentialMonthlySavingsCop: number; // vs Partner plan
  shouldUpgradeFromPartner: boolean;
}

/**
 * Calculates which provider tier is mathematically optimal for a given volume.
 * Matches Image 2 test case:
 * Volume: $4.000.000 COP, 50% own channels ($2M mkt, $2M direct)
 * Partner: $0 fee + (18% of $2M = $360.000) + (8% of $2M = $160.000) = $520.000 COP
 * Pro: $79.900 fee + (10% of $2M = $200.000) + (4% of $2M = $80.000) = $359.900 COP
 * Business: $249.900 fee + (6% of $2M = $120.000) + (2% of $2M = $40.000) = $409.900 COP
 * Lowest-cost: Pro ($359.900)
 * Savings vs Partner: $520.000 - $359.900 = $160.100 COP!
 */
export function calculateProviderUpgradeSavings(
  input: ProviderEconomicsInput
): ProviderUpgradeSavingsResult {
  const volume = Math.max(0, Math.round(input.monthlyBookingVolumeCop));
  const ownPct = Math.min(100, Math.max(0, input.salesFromProviderOwnChannelsPercent));
  const directVolume = Math.round((volume * ownPct) / 100);
  const marketplaceVolume = volume - directVolume;

  const calculatePlanCost = (tier: ProviderPlanTier): PlanComparisonResult => {
    const mktComm = Math.round((marketplaceVolume * tier.marketplaceCommissionPercent) / 100);
    const dirComm = Math.round((directVolume * tier.directCommissionPercent) / 100);
    const totalCost = tier.monthlyFeeCop + mktComm + dirComm;

    return {
      planId: tier.id,
      planName: tier.name,
      monthlyFeeCop: tier.monthlyFeeCop,
      marketplaceCommissionsCop: mktComm,
      directCommissionsCop: dirComm,
      totalPlatformCostCop: totalCost,
    };
  };

  const partnerRes = calculatePlanCost(PROVIDER_PLANS.partner);
  const proRes = calculatePlanCost(PROVIDER_PLANS.pro);
  const businessRes = calculatePlanCost(PROVIDER_PLANS.business);

  // Determinar el plan de menor costo
  let lowestPlanId: "partner" | "pro" | "business" = "partner";
  let minCost = partnerRes.totalPlatformCostCop;

  if (proRes.totalPlatformCostCop < minCost) {
    lowestPlanId = "pro";
    minCost = proRes.totalPlatformCostCop;
  }
  if (businessRes.totalPlatformCostCop < minCost) {
    lowestPlanId = "business";
    minCost = businessRes.totalPlatformCostCop;
  }

  const potentialMonthlySavings = partnerRes.totalPlatformCostCop - minCost;
  const shouldUpgrade = lowestPlanId !== "partner" && potentialMonthlySavings > 0;

  return {
    monthlyBookingVolumeCop: volume,
    ownChannelsPercent: ownPct,
    marketplaceVolumeCop: marketplaceVolume,
    directVolumeCop: directVolume,
    plans: {
      partner: partnerRes,
      pro: proRes,
      business: businessRes,
    },
    lowestCostPlanId: lowestPlanId,
    potentialMonthlySavingsCop: potentialMonthlySavings,
    shouldUpgradeFromPartner: shouldUpgrade,
  };
}

// ============================================================================
// 5. REVENUE FORECASTING & PROFITABILITY CENTER (IMAGE 8)
// ============================================================================

export interface RevenueForecastInputs {
  providerProMembers: number;        // default 100
  providerBusinessMembers: number;   // default 25
  brandGrowthMembers: number;        // default 30
  customerClubMembers: number;       // default 1.000
  externalMonthlyBookingGmvCop: number; // default $200.000.000 COP
  effectiveBookingCommissionPercent: number; // default 9%
  externalProductSalesGmvCop: number;   // default $100.000.000 COP
  effectiveProductCommissionPercent: number; // default 8%
  sponsorshipAndAdvertisingFeesCop: number; // default $10.000.000 COP
}

export interface RevenueForecastOutputs {
  // Recurring Subscriptions
  providerProSubscriptionsCop: number;
  businessSubscriptionsCop: number;
  brandGrowthSubscriptionsCop: number;
  customerClubMembershipsCop: number;
  totalMonthlyRecurringSubscriptionRevenueCop: number;

  // Commissions & Services
  bookingCommissionsCop: number;
  productCommissionsCop: number;
  sponsorshipAndAdvertisingFeesCop: number;

  // Totals
  totalMonthlyPlatformRevenueCop: number;
  annualizedGrossPlatformRevenueCop: number;

  // Alpha Vision × Ride or Fly Partnership Distribution (Image 1)
  alphaVisionMonthlyShareCop: number;
  rideOrFlyMonthlyShareCop: number;
  alphaVisionAnnualizedShareCop: number;
  rideOrFlyAnnualizedShareCop: number;
}

/**
 * Calculates monthly platform revenue scenario matching Image 8:
 * Inputs:
 * - 100 Provider Pro ($79.900) = $7.990.000
 * - 25 Business ($249.900) = $6.247.500
 * - 30 Brand Growth ($199.900) = $5.997.000
 * - 1.000 Customer Club ($29.900) = $29.900.000
 * -> Subtotal MRR: $50.134.500 COP
 * - Booking commissions (9% of $200M) = $18.000.000
 * - Product commissions (8% of $100M) = $8.000.000
 * - Sponsorship & Ads = $10.000.000
 * -> Total Monthly Platform Revenue: $86.134.500 COP
 * -> Annualized: $86.134.500 * 12 = $1.033.614.000 COP!
 */
export function calculateRevenueForecast(
  inputs: RevenueForecastInputs
): RevenueForecastOutputs {
  const proSubs = inputs.providerProMembers * PROVIDER_PLANS.pro.monthlyFeeCop;
  const bizSubs = inputs.providerBusinessMembers * PROVIDER_PLANS.business.monthlyFeeCop;
  const brandSubs = inputs.brandGrowthMembers * BRAND_PLANS.growth.monthlyFeeCop;
  const clubSubs = inputs.customerClubMembers * 29900; // Customer Club standard monthly fee

  const totalMrr = proSubs + bizSubs + brandSubs + clubSubs;

  const bookingComms = Math.round(
    (inputs.externalMonthlyBookingGmvCop * inputs.effectiveBookingCommissionPercent) / 100
  );
  const productComms = Math.round(
    (inputs.externalProductSalesGmvCop * inputs.effectiveProductCommissionPercent) / 100
  );
  const ads = Math.round(inputs.sponsorshipAndAdvertisingFeesCop);

  const totalMonthlyPlatformRevenue = totalMrr + bookingComms + productComms + ads;
  const annualizedGrossPlatformRevenue = totalMonthlyPlatformRevenue * 12;

  // Partnership Distribution: Alpha Vision (50% SaaS + 30% take-rate/ads)
  const alphaVisionMonthlyShare = Math.round(totalMrr * 0.50) + Math.round((bookingComms + productComms + ads) * 0.30);
  const rideOrFlyMonthlyShare = totalMonthlyPlatformRevenue - alphaVisionMonthlyShare;
  const alphaVisionAnnualizedShare = alphaVisionMonthlyShare * 12;
  const rideOrFlyAnnualizedShare = rideOrFlyMonthlyShare * 12;

  return {
    providerProSubscriptionsCop: proSubs,
    businessSubscriptionsCop: bizSubs,
    brandGrowthSubscriptionsCop: brandSubs,
    customerClubMembershipsCop: clubSubs,
    totalMonthlyRecurringSubscriptionRevenueCop: totalMrr,

    bookingCommissionsCop: bookingComms,
    productCommissionsCop: productComms,
    sponsorshipAndAdvertisingFeesCop: ads,

    totalMonthlyPlatformRevenueCop: totalMonthlyPlatformRevenue,
    annualizedGrossPlatformRevenueCop: annualizedGrossPlatformRevenue,

    alphaVisionMonthlyShareCop: alphaVisionMonthlyShare,
    rideOrFlyMonthlyShareCop: rideOrFlyMonthlyShare,
    alphaVisionAnnualizedShareCop: alphaVisionAnnualizedShare,
    rideOrFlyAnnualizedShareCop: rideOrFlyAnnualizedShare,
  };
}

// ============================================================================
// 6. WHOP & PAYMENT ADAPTER ARCHITECTURE (IMAGE 4)
// ============================================================================

export type PaymentProcessorType = "whop" | "wompi" | "mercadopago" | "sandbox";

export interface PaymentRouteDecision {
  processor: PaymentProcessorType;
  supportsCopDirect: boolean;
  supportsConnectedSplit: boolean;
  requiresEscrowHold: boolean;
  reason: string;
}

/**
 * Determines which payment processor handles the transaction based on
 * adventure activity category and Colombian legal/currency requirements.
 */
export function determinePaymentRoute(
  category: "paragliding" | "motorcycle_tour" | "academy_course" | "physical_product" | "club_subscription" | "sponsorship",
  currency: "COP" | "USD"
): PaymentRouteDecision {
  if (currency === "COP") {
    if (category === "club_subscription") {
      // Subscriptions can be processed via Whop or Wompi recurring
      return {
        processor: "whop",
        supportsCopDirect: true,
        supportsConnectedSplit: true,
        requiresEscrowHold: false,
        reason: "Whop recurring subscription with connected ledger",
      };
    }

    if (category === "paragliding" || category === "motorcycle_tour") {
      // High-risk adventure activities require certified Colombian payout rails (Wompi PSE/Bancolombia)
      return {
        processor: "wompi",
        supportsCopDirect: true,
        supportsConnectedSplit: true,
        requiresEscrowHold: true,
        reason: "Local COP settlement with PSE & verified Colombian pilot payout authorization",
      };
    }
  }

  return {
    processor: "whop",
    supportsCopDirect: true,
    supportsConnectedSplit: true,
    requiresEscrowHold: false,
    reason: "Standard multi-currency digital checkout with platform fee transfer",
  };
}

// ============================================================================
// 7. ALPHA VISION VERSIONED PARTNERSHIP AGREEMENT & RECOVERY ENGINE (MASTER PROMPT 11, SECTION 20)
// ============================================================================

export type RevenueCategory =
  | "own_flights"
  | "own_courses"
  | "own_tours"
  | "third_party_booking_commissions"
  | "third_party_product_commissions"
  | "provider_memberships"
  | "brand_memberships"
  | "customer_club"
  | "advertising"
  | "sponsorship_management"
  | "software_addons"
  | "white_label_licensing"
  | "setup_services"
  | "joint_digital_products"
  | "dealership_leads";

export interface PartnershipAgreementRates {
  own_flights: number;
  own_courses: number;
  own_tours: number;
  third_party_booking_commissions: number;
  third_party_product_commissions: number;
  provider_memberships: number;
  brand_memberships: number;
  customer_club: number;
  advertising: number;
  sponsorship_management: number;
  software_addons: number;
  white_label_licensing: number;
  setup_services: number;
  joint_digital_products: number;
  dealership_leads: number;
}

/**
 * Draft Recovery-Phase Rates (until COP 60,000,000 recovery target is reached)
 */
export const RECOVERY_PHASE_RATES: PartnershipAgreementRates = {
  own_flights: 8,
  own_courses: 8,
  own_tours: 8,
  third_party_booking_commissions: 40,
  third_party_product_commissions: 40,
  provider_memberships: 50,
  brand_memberships: 50,
  customer_club: 40,
  advertising: 40,
  sponsorship_management: 35,
  software_addons: 60,
  white_label_licensing: 70,
  setup_services: 100,
  joint_digital_products: 30,
  dealership_leads: 30,
};

/**
 * Draft Long-Term Rates (after recovery target is achieved)
 */
export const LONG_TERM_RATES: PartnershipAgreementRates = {
  own_flights: 5,
  own_courses: 5,
  own_tours: 5,
  third_party_booking_commissions: 30,
  third_party_product_commissions: 30,
  provider_memberships: 35,
  brand_memberships: 35,
  customer_club: 30,
  advertising: 30,
  sponsorship_management: 25,
  software_addons: 50,
  white_label_licensing: 70,
  setup_services: 100,
  joint_digital_products: 30,
  dealership_leads: 30,
};

export const RECOVERY_TARGET_COP = 60000000;
export const AGREEMENT_INITIAL_TERM_MONTHS = 36;

export interface CategoryAllocationResult {
  category: RevenueCategory;
  phase: "recovery" | "long_term";
  grossAmountCop: number;
  passThroughCop: number;
  deductionsCop: number;
  eligibleBaseCop: number;
  appliedRatePercent: number;
  alphaVisionAllocationCop: number;
  rideOrFlyAllocationCop: number;
}

export function calculateCategoryAllocation(
  category: RevenueCategory,
  grossAmountCop: number,
  options: {
    phase?: "recovery" | "long_term";
    passThroughCop?: number;
    deductionsCop?: number;
  } = {}
): CategoryAllocationResult {
  const phase = options.phase || "recovery";
  const passThrough = Math.max(0, options.passThroughCop || 0);
  const deductions = Math.max(0, options.deductionsCop || 0);
  const eligibleBase = Math.max(0, grossAmountCop - passThrough - deductions);

  const rateTable = phase === "recovery" ? RECOVERY_PHASE_RATES : LONG_TERM_RATES;
  const appliedRate = rateTable[category] ?? (phase === "recovery" ? 40 : 30);

  const alphaShare = Math.round((eligibleBase * appliedRate) / 100);
  const rideOrFlyShare = eligibleBase - alphaShare;

  return {
    category,
    phase,
    grossAmountCop,
    passThroughCop: passThrough,
    deductionsCop: deductions,
    eligibleBaseCop: eligibleBase,
    appliedRatePercent: appliedRate,
    alphaVisionAllocationCop: alphaShare,
    rideOrFlyAllocationCop: rideOrFlyShare,
  };
}

export interface RecoveryThresholdEvaluation {
  initialRecoveredCop: number;
  incomingAllocationCop: number;
  targetCop: number;
  creditedToRecoveryCop: number;
  newRecoveredTotalCop: number;
  remainingRecoveryBalanceCop: number;
  recoveryCompleted: boolean;
  phaseAfterTransaction: "recovery" | "long_term";
}

export function evaluateRecoveryThreshold(
  initialRecoveredCop: number,
  incomingAllocationCop: number,
  targetCop: number = RECOVERY_TARGET_COP
): RecoveryThresholdEvaluation {
  const current = Math.max(0, initialRecoveredCop);
  const incoming = Math.max(0, incomingAllocationCop);
  const remainingBefore = Math.max(0, targetCop - current);

  const credited = Math.min(incoming, remainingBefore);
  const newTotal = current + credited;
  const remainingAfter = Math.max(0, targetCop - newTotal);
  const completed = newTotal >= targetCop;

  return {
    initialRecoveredCop: current,
    incomingAllocationCop: incoming,
    targetCop,
    creditedToRecoveryCop: credited,
    newRecoveredTotalCop: newTotal,
    remainingRecoveryBalanceCop: remainingAfter,
    recoveryCompleted: completed,
    phaseAfterTransaction: completed ? "long_term" : "recovery",
  };
}
