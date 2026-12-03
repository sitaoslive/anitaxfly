import { describe, expect, it } from "vitest";
import {
  EXPANSION_PHASES,
  GrowthBudgetPolicy,
  buildPrivacySafeAttribution,
  generateSixAgentMarketingProposal,
  rankProvidersForBookingDistribution,
  scoreExperienceForAdSpend,
  simulateMarketplaceUnitEconomics,
} from "./growth-os-engine";

const POLICY: GrowthBudgetPolicy = {
  maxDailyBudgetUsd: 100,
  maxMonthlyBudgetUsd: 2500,
  requireHumanApproval: true,
  minAvailableCapacityToAdvertise: 2,
  pauseOnWeatherUnavailable: true,
};

describe("Growth OS, 6-Agent AI & Booking Distribution Engine", () => {
  it("pauses ad spend automatically when capacity is 0 or weather is unavailable", () => {
    const soldOut = scoreExperienceForAdSpend(
      {
        serviceId: "s1",
        experienceTitle: "Guatapé Enduro",
        destination: "Guatapé",
        organizationId: "org-1",
        availableCapacity: 0,
        profitPerBookingUsd: 60,
        estimatedCacUsd: 12,
        conversionRatePct: 5,
        averageReviewScore: 4.9,
        seasonalityIndex: 1.2,
        weatherAvailable: true,
        cancellationRatePct: 2,
        partnerWalletContributionUsd: 200,
        isNewPartner: true,
      },
      POLICY
    );
    expect(soldOut.action).toBe("pause_unavailable");
    expect(soldOut.recommendedDailyBudgetUsd).toBe(0);

    const badWeather = scoreExperienceForAdSpend(
      {
        serviceId: "s2",
        experienceTitle: "Tandem Flight",
        destination: "San Félix",
        organizationId: "org-2",
        availableCapacity: 10,
        profitPerBookingUsd: 40,
        estimatedCacUsd: 10,
        conversionRatePct: 5,
        averageReviewScore: 4.9,
        seasonalityIndex: 1.2,
        weatherAvailable: false,
        cancellationRatePct: 2,
        partnerWalletContributionUsd: 100,
        isNewPartner: false,
      },
      POLICY
    );
    expect(badWeather.action).toBe("pause_unavailable");
    expect(badWeather.recommendedDailyBudgetUsd).toBe(0);
  });

  it("generates 6-agent bilingual marketing proposal requiring Anita human approval", () => {
    const proposal = generateSixAgentMarketingProposal(
      {
        serviceId: "exp-skyfly",
        experienceTitle: "Tandem Paragliding",
        destination: "Medellín",
        organizationId: "org-skyfly",
        availableCapacity: 20,
        profitPerBookingUsd: 40,
        estimatedCacUsd: 12,
        conversionRatePct: 5.0,
        averageReviewScore: 4.9,
        seasonalityIndex: 1.3,
        weatherAvailable: true,
        cancellationRatePct: 2,
        partnerWalletContributionUsd: 150,
        isNewPartner: false,
      },
      POLICY
    );

    expect(proposal.requiresHumanApproval).toBe(true);
    expect(proposal.approvalStatus).toBe("pending_anita_approval");
    expect(proposal.agents.creative.headlineEn).toContain("Tandem Paragliding");
    expect(proposal.agents.creative.headlineEs).toContain("Reserva");
    expect(proposal.agents.mediaBuyer.monthlyCapUsd).toBeLessThanOrEqual(POLICY.maxMonthlyBudgetUsd);
  });

  it("enforces safety & explicit customer selection over paid marketing boost in booking distribution", () => {
    const ranked = rankProvidersForBookingDistribution({
      requiredLanguage: "en",
      explicitProviderId: "inst-c",
      candidates: [
        {
          providerId: "inst-unsafe",
          providerName: "Unsafe Boosted",
          safetyQualified: false,
          available: true,
          languages: ["en"],
          reviewScore: 5.0,
          reliabilityScore: 100,
          priceUsd: 200,
          recentBookingsCount: 0,
          hasPaidMarketingBoost: true,
        },
        {
          providerId: "inst-a",
          providerName: "Instructor A",
          safetyQualified: true,
          available: true,
          languages: ["en", "es"],
          reviewScore: 4.95,
          reliabilityScore: 98,
          priceUsd: 200,
          recentBookingsCount: 5,
          hasPaidMarketingBoost: true,
        },
        {
          providerId: "inst-c",
          providerName: "Instructor C",
          safetyQualified: true,
          available: true,
          languages: ["en"],
          reviewScore: 4.5,
          reliabilityScore: 85,
          priceUsd: 200,
          recentBookingsCount: 12,
        },
      ],
    });

    // Explicit customer selection wins #1
    expect(ranked[0].providerId).toBe("inst-c");
    expect(ranked[0].badge).toBe("Explicit selection");
    // Unsafe provider is blocked even with paid boost
    const unsafe = ranked.find((r) => r.providerId === "inst-unsafe");
    expect(unsafe?.eligible).toBe(false);
    expect(unsafe?.badge).toBe("Safety blocked");
  });

  it("respects tracking consent in attribution & computes illustrative unit economics matching table", () => {
    const noConsent = buildPrivacySafeAttribution({
      bookingId: "BK-1",
      destination: "Medellín",
      serviceId: "s1",
      organizationId: "org-1",
      rawSource: "meta_ads",
      campaignId: "camp-123",
      consentGranted: false,
      grossAmountUsd: 200,
      flyOrRideCommissionPct: 20,
      alphaVisionCommissionPct: 5,
      estimatedCacUsd: 12,
      otherVariableCostUsd: 5,
    });
    expect(noConsent.acquisitionSource).toBe("unattributed_privacy_protected");
    expect(noConsent.campaignId).toBeNull();

    const rows = simulateMarketplaceUnitEconomics({
      averageBookingValueUsd: 200,
      flyOrRideCommissionPct: 20,
      alphaVisionCommissionPct: 5,
      averageCacUsd: 12,
      otherVariableCostPerBookingUsd: 5,
    });
    expect(rows).toHaveLength(5);
    // 100 bookings -> $20,000 sales -> $4,000 Fly or Ride -> $1,000 Alpha Vision -> $2,300 profit
    expect(rows[0].marketplaceSalesUsd).toBe(20000);
    expect(rows[0].flyOrRideRevenueUsd).toBe(4000);
    expect(rows[0].alphaVisionRevenueUsd).toBe(1000);
    expect(rows[0].flyOrRideContributionProfitUsd).toBe(2300);
    expect(EXPANSION_PHASES).toHaveLength(5);
  });
});
