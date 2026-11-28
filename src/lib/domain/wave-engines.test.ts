import { describe, expect, it } from "vitest";
import {
  buildPersonalizedStorefront,
  calculateMembershipSavings,
  clusterDemandRequests,
  computeCityExpansionScore,
  evaluateSupportTriage,
} from "@/lib/domain/wave-engines";

describe("Adventure OS 2.0 Wave 02-06 Engines", () => {
  it("clusters demand requests by city and flags threshold without auto-publishing", () => {
    const clusters = clusterDemandRequests(
      [
        {
          id: "d1",
          city: "Cocorná",
          experienceTitle: "Vuelo Tándem",
          participantsCount: 4,
          budgetCapCop: 250000,
          stage: "interest",
        },
        {
          id: "d2",
          city: "Cocorná",
          experienceTitle: "Vuelo Tándem",
          participantsCount: 3,
          budgetCapCop: 230000,
          stage: "pre_registration",
        },
      ],
      6
    );
    expect(clusters).toHaveLength(1);
    expect(clusters[0].totalParticipants).toBe(7);
    expect(clusters[0].thresholdReached).toBe(true);
    expect(clusters[0].requiresFounderApproval).toBe(true);
  });

  it("computes explainable City Expansion Score without auto-authorizing launch", () => {
    const score = computeCityExpansionScore({
      city: "Roldanillo",
      department: "Valle del Cauca",
      demandSignals: 85,
      availableResources: 60,
      partnerInterest: 70,
      operationalComplexity: 40,
      sourceNote: "Demo + interés registrado",
    });
    expect(score.score).toBeGreaterThan(50);
    expect(score.autoAuthorizeOpening).toBe(false);
  });

  it("calculates verifiable membership savings from brief preliminary prices", () => {
    const savings = calculateMembershipSavings({
      nonMemberRoutePriceCop: 80000,
      memberRoutePriceCop: 30000,
      monthlyFeeCop: 10000,
      routesPerMonth: 1,
    });
    expect(savings.grossSavingsCop).toBe(50000);
    expect(savings.netSavingsCop).toBe(40000);
    expect(savings.worthIt).toBe(true);
  });

  it("personalizes storefront modules without discriminatory pricing", () => {
    const storefront = buildPersonalizedStorefront("active_student");
    expect(storefront.priorityModules).toContain("Confidence Journey");
    expect(storefront.discriminatoryPricingApplied).toBe(false);
  });

  it("escalates sensitive support cases immediately while assisting routine requests", () => {
    expect(evaluateSupportTriage("incident").mode).toBe("escalate_human_immediately");
    expect(evaluateSupportTriage("payment_mismatch").mode).toBe("escalate_human_immediately");
    expect(evaluateSupportTriage("reschedule_within_policy").mode).toBe(
      "auto_assist_with_confirmation"
    );
  });
});
