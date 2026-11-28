import { describe, it, expect } from "vitest";
import {
  recommendPartnerPlan,
  generateDirectBookingTools,
  evaluatePartnerActivationLevel,
  ActivationRequirementsCheck,
  PARTNER_JOURNEYS,
  BASE_ONBOARDING_MODULES,
  validateTemplateModifications,
  dispatchPartnerAction,
} from "./partner-engine";

describe("Universal Partner Launch Studio Engine (Master Prompt 15)", () => {
  it("recommends Adventure Pro when volume makes 4% direct commission more profitable (matching Image 5)", () => {
    // $4.000.000 COP monthly volume with 50% from provider's own channels (Exact screenshot match!)
    const result = recommendPartnerPlan({
      role: "pilot",
      monthlyBookingVolumeCop: 4000000,
      providerGeneratedSalesRatio: 0.50,
      locationsCount: 1,
      instructorsOrPilotsCount: 1,
    });

    expect(result.recommendedPlanId).toBe("pro");
    expect(result.monthlySubscriptionCop).toBe(79900);
    // On Free Partner: 4M * (0.5 * 0.18 + 0.5 * 0.08) = 4M * 0.13 = $520.000
    // On Pro: $79.900 + 4M * (0.5 * 0.10 + 0.5 * 0.04) = $79.900 + 4M * 0.07 = $79.900 + $280.000 = $359.900
    // Savings = $520.000 - $359.900 = $160.100 COP! (Exact match to uploaded Image 5!)
    expect(result.estimatedTotalPlatformCostCop).toBe(359900);
    expect(result.monthlySavingsComparedToFreeCop).toBe(160100);
  });

  it("recommends Adventure Business for academies with multiple instructors or locations", () => {
    const result = recommendPartnerPlan({
      role: "motorcycle_academy",
      monthlyBookingVolumeCop: 10000000,
      providerGeneratedSalesRatio: 0.60,
      locationsCount: 3,
      instructorsOrPilotsCount: 6,
    });

    expect(result.recommendedPlanId).toBe("business");
    expect(result.monthlySubscriptionCop).toBe(249900);
    expect(result.monthlySavingsComparedToFreeCop).toBeGreaterThan(0);
  });

  it("recommends Brand Growth or Brand Premium based on high-ticket equipment volumes", () => {
    const result = recommendPartnerPlan({
      role: "brand",
      monthlyBookingVolumeCop: 25000000,
      providerGeneratedSalesRatio: 0.40,
      locationsCount: 1,
      instructorsOrPilotsCount: 1,
    });

    expect(result.recommendedPlanId).toBe("brand_premium");
    expect(result.monthlySubscriptionCop).toBe(599900);
  });

  it("generates verified direct booking links, QR payload and dual commission rates", () => {
    const tools = generateDirectBookingTools("Carlos Mendoza", "pro");

    expect(tools.directUrl).toBe("https://anitaxfly-phi.vercel.app/providers/carlos-mendoza?src=direct_partner");
    expect(tools.qrPayload).toBe("rideorfly://book/direct/carlos-mendoza");
    expect(tools.directRate).toBe(0.04); // 4%
    expect(tools.marketplaceRate).toBe(0.10); // 10%
  });

  it("strictly enforces progressive partner activation levels", () => {
    const check1: ActivationRequirementsCheck = {
      hasApprovedProfile: true,
      hasApprovedListing: false,
      hasValidInsurance: false,
      hasValidLicense: false,
      hasPaymentConnected: false,
    };
    expect(evaluatePartnerActivationLevel(check1)).toBe("profile_approved");

    // Has listing, but insurance unverified
    const check2: ActivationRequirementsCheck = {
      hasApprovedProfile: true,
      hasApprovedListing: true,
      hasValidInsurance: false,
      hasValidLicense: true,
      hasPaymentConnected: false,
    };
    expect(evaluatePartnerActivationLevel(check2)).toBe("listing_approved");

    // Operationally eligible, but payouts not yet connected
    const check3: ActivationRequirementsCheck = {
      hasApprovedProfile: true,
      hasApprovedListing: true,
      hasValidInsurance: true,
      hasValidLicense: true,
      hasPaymentConnected: false,
    };
    expect(evaluatePartnerActivationLevel(check3)).toBe("operationally_eligible");

    // Fully live
    const check4: ActivationRequirementsCheck = {
      hasApprovedProfile: true,
      hasApprovedListing: true,
      hasValidInsurance: true,
      hasValidLicense: true,
      hasPaymentConnected: true,
    };
    expect(evaluatePartnerActivationLevel(check4)).toBe("live");
  });

  it("defines comprehensive destination journeys and revenue models for all 7 roles (Section 5)", () => {
    const roles = ["pilot", "paragliding_instructor", "motorcycle_instructor", "tour_guide", "brand", "sponsor", "club"];

    for (const r of roles) {
      const journey = PARTNER_JOURNEYS[r];
      expect(journey).toBeDefined();
      expect(journey.steps.length).toBeGreaterThanOrEqual(8);
      expect(journey.destinationPage).toBeDefined();
      expect(journey.revenueStreams.length).toBeGreaterThanOrEqual(3);
    }

    // Specific assertions
    expect(PARTNER_JOURNEYS.pilot.destinationPage).toContain("/providers/[slug]");
    expect(PARTNER_JOURNEYS.pilot.revenueStreams).toContain("Fotografía y video GoPro / 360");
    expect(PARTNER_JOURNEYS.tour_guide.destinationPage).toBe("/tours/[slug]");
    expect(PARTNER_JOURNEYS.brand.destinationPage).toBe("/brand/dashboard");
  });

  it("blocks tampering with protected legal and safety onboarding requirements (Section 6)", () => {
    // 1. Valid base modules
    const valid = validateTemplateModifications(BASE_ONBOARDING_MODULES);
    expect(valid.isValid).toBe(true);
    expect(valid.violations.length).toBe(0);

    // 2. Attempting to remove qualifications (mandatory safety)
    const tamperedRemoved = BASE_ONBOARDING_MODULES.filter((m) => m.id !== "qualifications");
    const resRemoved = validateTemplateModifications(tamperedRemoved);
    expect(resRemoved.isValid).toBe(false);
    expect(resRemoved.violations[0]).toContain("Cualificaciones & Licencias oficiales");

    // 3. Attempting to make insurance optional
    const tamperedOptional = BASE_ONBOARDING_MODULES.map((m) =>
      m.id === "insurance" ? { ...m, isRequired: false } : m
    );
    const resOptional = validateTemplateModifications(tamperedOptional);
    expect(resOptional.isValid).toBe(false);
    expect(resOptional.violations[0]).toContain("Pólizas de seguro & SOAT / Asistencia");
  });

  it("dispatches partner activation actions with clear audit trail (Section 7)", () => {
    const reminder = dispatchPartnerAction("part-01", "send_reminder", { channel: "whatsapp" });
    expect(reminder.success).toBe(true);
    expect(reminder.action).toBe("reminder_sent");
    expect(reminder.message).toContain("whatsapp");

    const delegate = dispatchPartnerAction("part-02", "delegate_review", { reviewerEmail: "legal@rideorfly.co" });
    expect(delegate.success).toBe(true);
    expect(delegate.action).toBe("review_delegated");
    expect(delegate.message).toContain("legal@rideorfly.co");

    const approve = dispatchPartnerAction("part-03", "approve_requirement", { requirementKey: "Póliza SOAT" });
    expect(approve.success).toBe(true);
    expect(approve.action).toBe("requirement_approved");

    const activate = dispatchPartnerAction("part-04", "activate_partner");
    expect(activate.success).toBe(true);
    expect(activate.action).toBe("partner_activated");
  });
});
