import { describe, expect, it } from "vitest";
import { EXPERIENCES_CATALOG, COLLABORATORS_DEMO } from "@/lib/data/demo-catalog";
import {
  canAcceptNewBooking,
  canTransitionBookingState,
  isCollaboratorEligibleForSite,
  isHoldExpired,
  recommendExperiences,
  simulateExperiencePrice,
} from "@/lib/domain/booking-engine";

describe("Adventure OS Booking & Pricing Engine", () => {
  it("recommends beginner moto experience without requiring login", () => {
    const recs = recommendExperiences(EXPERIENCES_CATALOG, {
      goal: "learn",
      hasMotoExperience: false,
      ownsMoto: false,
      isGift: false,
      city: "Medellín",
    });
    expect(recs.some((r) => r.slug === "experiencia-cero-a-cien")).toBe(true);
    expect(recs.some((r) => r.brand === "skyfly")).toBe(false);
  });

  it("excludes non-giftable experiences when buying a gift", () => {
    const recs = recommendExperiences(EXPERIENCES_CATALOG, {
      goal: "community",
      hasMotoExperience: true,
      ownsMoto: true,
      isGift: true,
      city: "Medellín",
    });
    expect(recs).toHaveLength(0);
  });

  it("applies Club Motoaventurer@s preferential price cleanly", () => {
    const sim = simulateExperiencePrice({
      basePriceCop: 80000,
      isClubMember: true,
      memberPriceCop: 30000,
      groupSize: 2,
    });
    expect(sim.effectiveUnitCop).toBe(30000);
    expect(sim.finalTotalCop).toBe(60000);
  });

  it("blocks collaborator with pending documentation from assignment", () => {
    const pendingPilot = COLLABORATORS_DEMO.find((c) => c.status === "pending_docs")!;
    const result = isCollaboratorEligibleForSite(pendingPilot, pendingPilot.sites[0]);
    expect(result.eligible).toBe(false);
  });

  it("blocks bookings when site is suspended or capacity insufficient", () => {
    expect(canAcceptNewBooking("suspended", 1, 5).allowed).toBe(false);
    expect(canAcceptNewBooking("pending_opening", 1, 5).allowed).toBe(false);
    expect(canAcceptNewBooking("operational_demo", 4, 2).allowed).toBe(false);
    expect(canAcceptNewBooking("operational_demo", 2, 4).allowed).toBe(true);
  });

  it("enforces checkout hold expiration and valid state transitions", () => {
    expect(isHoldExpired("2020-01-01T00:00:00Z", new Date("2026-01-01T00:00:00Z"))).toBe(true);
    expect(canTransitionBookingState("hold_active", "pending_payment")).toBe(true);
    expect(canTransitionBookingState("expired", "confirmed")).toBe(false);
  });
});
