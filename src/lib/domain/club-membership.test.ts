import { describe, it, expect } from "vitest";
import {
  calculateMemberPrice,
  computeMembershipSavings,
  generateDigitalClubCard,
  CLUB_MEMBERSHIP_PLANS,
} from "./club-membership";

describe("Ride or Fly Club Membership & Pricing Engine", () => {
  it("defines Explorer ($0) and Ride or Fly Club plans", () => {
    expect(CLUB_MEMBERSHIP_PLANS.length).toBe(3);
    const explorer = CLUB_MEMBERSHIP_PLANS.find((p) => p.tier === "explorer");
    const annualClub = CLUB_MEMBERSHIP_PLANS.find(
      (p) => p.tier === "club" && p.billingCycle === "annual"
    );
    expect(explorer?.priceCop).toBe(0);
    expect(annualClub?.priceCop).toBe(249000);
  });

  it("calculates member price correctly with real percentage discount", () => {
    // Flight: $240.000 regular -> $216.000 member price (10% off)
    const flightPricing = calculateMemberPrice(240000, true, 10);
    expect(flightPricing.memberPriceCop).toBe(216000);
    expect(flightPricing.discountCop).toBe(24000);
    expect(flightPricing.isEligible).toBe(true);

    // Non-member: no discount
    const nonMemberPricing = calculateMemberPrice(240000, false, 10);
    expect(nonMemberPricing.memberPriceCop).toBe(240000);
    expect(nonMemberPricing.discountCop).toBe(0);
    expect(nonMemberPricing.isEligible).toBe(false);
  });

  it("computes membership savings matching the Image 4 example", () => {
    // Inputs from image:
    // Flights: 2 per year ($48.000)
    // Courses: 1 per year ($50.000)
    // Tours: 1 per year ($120.000)
    // Equipment: $1.000.000 ($112.000)
    // Total potential discounts: $330.000
    // Annual membership: $249.000
    // Net savings: $81.000
    const savings = computeMembershipSavings({
      flightsPerYear: 2,
      coursesPerYear: 1,
      toursPerYear: 1,
      annualEquipmentPurchasesCop: 1000000,
      billingCycle: "annual",
    });

    expect(savings.potentialDiscountsCop).toBe(330000);
    expect(savings.membershipCostCop).toBe(249000);
    expect(savings.netSavingsCop).toBe(81000);
    expect(savings.hasNetSavings).toBe(true);
  });

  it("generates a secure digital club card without sensitive health data", () => {
    const card = generateDigitalClubCard("Daniel Osorio", "club", 186000);
    expect(card.memberName).toBe("Daniel Osorio");
    expect(card.tier).toBe("club");
    expect(card.status).toBe("active");
    expect(card.totalSavedCop).toBe(186000);
    expect(card.qrPayload).toContain("rof:club:");
    expect(card.qrPayload).not.toContain("health");
  });
});
