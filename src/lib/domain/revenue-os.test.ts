import { describe, it, expect } from "vitest";
import {
  simulateMultiComponentCommission,
  calculateProviderUpgradeSavings,
  calculateRevenueForecast,
  determinePaymentRoute,
  calculateCategoryAllocation,
  evaluateRecoveryThreshold,
  PROVIDER_PLANS,
  BRAND_PLANS,
  SETUP_FEE_CATALOG,
  COMMERCIAL_RATE_CARD,
} from "./revenue-os";

describe("REVENUE OS & SUPER ADMIN 4.0 DOMAIN TESTS", () => {
  // =========================================================================
  // TEST 1: Multi-Component Commission Simulation (Image 5 exact numbers)
  // =========================================================================
  it("calculates multi-component booking allocations and platform contribution matching Image 5", () => {
    const items = [
      { name: "Flight", grossAmountCop: 250000, platformCommissionPercent: 10 },
      { name: "Photography", grossAmountCop: 60000, platformCommissionPercent: 20 },
      { name: "Transportation", grossAmountCop: 50000, platformCommissionPercent: 10 },
    ];

    const result = simulateMultiComponentCommission(items, 3.5);

    // Total Paid: 250k + 60k + 50k = $360.000 COP
    expect(result.totalPaidByCustomerCop).toBe(360000);

    // Flight: Provider $225.000, Platform $25.000
    expect(result.components[0].providerAllocationCop).toBe(225000);
    expect(result.components[0].platformCommissionCop).toBe(25000);

    // Photography: Provider $48.000, Platform $12.000
    expect(result.components[1].providerAllocationCop).toBe(48000);
    expect(result.components[1].platformCommissionCop).toBe(12000);

    // Transportation: Provider $45.000, Platform $5.000
    expect(result.components[2].providerAllocationCop).toBe(45000);
    expect(result.components[2].platformCommissionCop).toBe(5000);

    // Combined Providers: 225k + 48k + 45k = $318.000 COP
    expect(result.combinedProviderAllocationsCop).toBe(318000);

    // Gross Platform Commission: 25k + 12k + 5k = $42.000 COP
    expect(result.grossPlatformCommissionCop).toBe(42000);

    // Processing Fee (3.5% of $360.000): $12.600 COP
    expect(result.processingFeesAbsorbedByPlatformCop).toBe(12600);

    // Net Platform Contribution: $42.000 - $12.600 = $29.400 COP
    expect(result.platformContributionAfterProcessingCop).toBe(29400);

    // Alpha Vision × Ride or Fly Partnership Distribution (Image 1)
    // Alpha Vision Tech Share (30% of $29.400): $8.820 COP
    expect(result.alphaVisionTechShareCop).toBe(8820);
    // Ride or Fly Share (70%): $20.580 COP
    expect(result.rideOrFlyPlatformShareCop).toBe(20580);
  });

  // =========================================================================
  // TEST 2: Provider Upgrade Economics (Image 2 exact numbers)
  // =========================================================================
  it("determines the optimal provider tier and savings matching Image 2", () => {
    // $4.000.000 COP monthly volume, 50% own channels
    const result = calculateProviderUpgradeSavings({
      monthlyBookingVolumeCop: 4000000,
      salesFromProviderOwnChannelsPercent: 50,
    });

    // Marketplace: $2.000.000, Direct: $2.000.000
    expect(result.marketplaceVolumeCop).toBe(2000000);
    expect(result.directVolumeCop).toBe(2000000);

    // Partner Plan: $0 + (18% of 2M = 360k) + (8% of 2M = 160k) = $520.000 COP
    expect(result.plans.partner.totalPlatformCostCop).toBe(520000);

    // Pro Plan: $79.900 + (10% of 2M = 200k) + (4% of 2M = 80k) = $359.900 COP
    expect(result.plans.pro.totalPlatformCostCop).toBe(359900);

    // Business Plan: $249.900 + (6% of 2M = 120k) + (2% of 2M = 40k) = $409.900 COP
    expect(result.plans.business.totalPlatformCostCop).toBe(409900);

    // Lowest Cost: Pro
    expect(result.lowestCostPlanId).toBe("pro");

    // Potential Monthly Savings vs Partner: $520.000 - $359.900 = $160.100 COP!
    expect(result.potentialMonthlySavingsCop).toBe(160100);
    expect(result.shouldUpgradeFromPartner).toBe(true);
  });

  // =========================================================================
  // TEST 3: Revenue Forecasting Model (Image 8 exact numbers)
  // =========================================================================
  it("calculates platform revenue scenarios matching Image 8", () => {
    const inputs = {
      providerProMembers: 100,
      providerBusinessMembers: 25,
      brandGrowthMembers: 30,
      customerClubMembers: 1000,
      externalMonthlyBookingGmvCop: 200000000,
      effectiveBookingCommissionPercent: 9,
      externalProductSalesGmvCop: 100000000,
      effectiveProductCommissionPercent: 8,
      sponsorshipAndAdvertisingFeesCop: 10000000,
    };

    const result = calculateRevenueForecast(inputs);

    // Subscriptions
    // Pro: 100 * $79.900 = $7.990.000
    expect(result.providerProSubscriptionsCop).toBe(7990000);
    // Business: 25 * $249.900 = $6.247.500
    expect(result.businessSubscriptionsCop).toBe(6247500);
    // Brand Growth: 30 * $199.900 = $5.997.000
    expect(result.brandGrowthSubscriptionsCop).toBe(5997000);
    // Customer Club: 1000 * $29.900 = $29.900.000
    expect(result.customerClubMembershipsCop).toBe(29900000);

    // Total MRR: $50.134.500 COP
    expect(result.totalMonthlyRecurringSubscriptionRevenueCop).toBe(50134500);

    // Commissions
    // Booking: 9% of $200M = $18.000.000
    expect(result.bookingCommissionsCop).toBe(18000000);
    // Products: 8% of $100M = $8.000.000
    expect(result.productCommissionsCop).toBe(8000000);
    // Ads: $10.000.000
    expect(result.sponsorshipAndAdvertisingFeesCop).toBe(10000000);

    // Total Monthly Platform Revenue: $50.134.500 + $18M + $8M + $10M = $86.134.500 COP
    expect(result.totalMonthlyPlatformRevenueCop).toBe(86134500);

    // Annualized: $86.134.500 * 12 = $1.033.614.000 COP
    expect(result.annualizedGrossPlatformRevenueCop).toBe(1033614000);

    // Alpha Vision × Ride or Fly Partnership Distribution (Image 1)
    // 50% of MRR ($25.067.250) + 30% of Take-rate/Ads ($10.800.000) = $35.867.250 COP/mo
    expect(result.alphaVisionMonthlyShareCop).toBe(35867250);
    // Ride or Fly Share: $86.134.500 - $35.867.250 = $50.267.250 COP/mo
    expect(result.rideOrFlyMonthlyShareCop).toBe(50267250);

    // Annualized Alpha Vision Tech License Revenue: $430.407.000 COP/yr
    expect(result.alphaVisionAnnualizedShareCop).toBe(430407000);
    // Annualized Ride or Fly Operational Revenue: $603.207.000 COP/yr
    expect(result.rideOrFlyAnnualizedShareCop).toBe(603207000);
  });

  // =========================================================================
  // TEST 4: Setup Fees Catalog and Rate Card completeness
  // =========================================================================
  it("maintains the full setup fee catalog and commercial rate card", () => {
    expect(SETUP_FEE_CATALOG.length).toBeGreaterThanOrEqual(6);
    expect(COMMERCIAL_RATE_CARD.length).toBeGreaterThanOrEqual(9);

    // High-ticket dealership completed test ride should be between $30.000 and $100.000
    const testRide = COMMERCIAL_RATE_CARD.find((item) => item.id === "completed-test-ride");
    expect(testRide).toBeDefined();
    expect(testRide?.minPriceCop).toBe(30000);
    expect(testRide?.maxPriceCop).toBe(100000);

    // Qualified lead should be between $15.000 and $50.000
    const lead = COMMERCIAL_RATE_CARD.find((item) => item.id === "dealership-lead");
    expect(lead).toBeDefined();
    expect(lead?.minPriceCop).toBe(15000);
    expect(lead?.maxPriceCop).toBe(50000);
  });

  // =========================================================================
  // TEST 5: Payment Router Safety & Colombian Rails
  // =========================================================================
  it("routes high-risk paragliding in COP to certified Colombian settlement rails", () => {
    const route = determinePaymentRoute("paragliding", "COP");
    expect(route.processor).toBe("wompi");
    expect(route.requiresEscrowHold).toBe(true);
    expect(route.supportsCopDirect).toBe(true);

    const subRoute = determinePaymentRoute("club_subscription", "COP");
    expect(subRoute.processor).toBe("whop");
    expect(subRoute.supportsConnectedSplit).toBe(true);
  });

  // =========================================================================
  // TEST 6: Versioned Agreement Recovery vs Long-Term Rates (Master Prompt 11, Section 20)
  // =========================================================================
  it("computes exact category revenue shares for Recovery and Long-Term phases", () => {
    // 1. Own flight (COP 250.000): Recovery rate 8% = $20.000 COP; Long-term rate 5% = $12.500 COP
    const flightRecovery = calculateCategoryAllocation("own_flights", 250000, { phase: "recovery" });
    expect(flightRecovery.appliedRatePercent).toBe(8);
    expect(flightRecovery.alphaVisionAllocationCop).toBe(20000);
    expect(flightRecovery.rideOrFlyAllocationCop).toBe(230000);

    const flightLongTerm = calculateCategoryAllocation("own_flights", 250000, { phase: "long_term" });
    expect(flightLongTerm.appliedRatePercent).toBe(5);
    expect(flightLongTerm.alphaVisionAllocationCop).toBe(12500);
    expect(flightLongTerm.rideOrFlyAllocationCop).toBe(237500);

    // 2. Customer Club (COP 29.900): Recovery 40% = $11.960 COP; Long-term 30% = $8.970 COP
    const clubRecovery = calculateCategoryAllocation("customer_club", 29900, { phase: "recovery" });
    expect(clubRecovery.appliedRatePercent).toBe(40);
    expect(clubRecovery.alphaVisionAllocationCop).toBe(11960);

    const clubLongTerm = calculateCategoryAllocation("customer_club", 29900, { phase: "long_term" });
    expect(clubLongTerm.appliedRatePercent).toBe(30);
    expect(clubLongTerm.alphaVisionAllocationCop).toBe(8970);

    // 3. Setup Services delivered exclusively by Alpha Vision: 100% allocation
    const setup = calculateCategoryAllocation("setup_services", 399000);
    expect(setup.appliedRatePercent).toBe(100);
    expect(setup.alphaVisionAllocationCop).toBe(399000);
    expect(setup.rideOrFlyAllocationCop).toBe(0);
  });

  // =========================================================================
  // TEST 7: Investment Recovery Target (COP 60,000,000) & Threshold Crossing
  // =========================================================================
  it("tracks the COP 60.000.000 recovery target and activates long-term rates upon completion", () => {
    // Initial state: $50.000.000 COP already recovered out of $60.000.000
    const eval1 = evaluateRecoveryThreshold(50000000, 5000000);
    expect(eval1.creditedToRecoveryCop).toBe(5000000);
    expect(eval1.newRecoveredTotalCop).toBe(55000000);
    expect(eval1.remainingRecoveryBalanceCop).toBe(5000000);
    expect(eval1.recoveryCompleted).toBe(false);
    expect(eval1.phaseAfterTransaction).toBe("recovery");

    // Crossing transaction: $55.000.000 current + $10.000.000 incoming
    const evalCross = evaluateRecoveryThreshold(55000000, 10000000);
    expect(evalCross.creditedToRecoveryCop).toBe(5000000); // Only remaining $5M is credited
    expect(evalCross.newRecoveredTotalCop).toBe(60000000);
    expect(evalCross.remainingRecoveryBalanceCop).toBe(0);
    expect(evalCross.recoveryCompleted).toBe(true);
    expect(evalCross.phaseAfterTransaction).toBe("long_term");
  });
});
