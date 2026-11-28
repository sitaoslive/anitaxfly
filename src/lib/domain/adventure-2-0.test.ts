import { describe, expect, it } from "vitest";
import { EXPERIENCES_CATALOG, FLYING_SITES_DEMO } from "@/lib/data/demo-catalog";
import {
  applyWalletEntry,
  evaluateAdventureDna,
  evaluateGroupBookingStatus,
  rankRescueAlternatives,
  runBusinessSimulation,
} from "@/lib/domain/adventure-2-0";

describe("Adventure OS 2.0 Domain Engines", () => {
  it("evaluates Adventure DNA without overriding beginner safety prerequisites", () => {
    const result = evaluateAdventureDna(
      {
        interest: "moto-zero",
        company: "solo",
        landscape: "mountains",
        availability: "weekend",
        hasMotoExperience: false,
      },
      EXPERIENCES_CATALOG
    );
    expect(result.profile.slug).toBe("the-beginner");
    expect(
      result.compatibleExperiences.every(
        (e) => e.level === "Sin experiencia" || e.level === "Todos los niveles"
      )
    ).toBe(true);
  });

  it("tracks Adventure Together group confirmation and releases expired holds", () => {
    const confirmed = evaluateGroupBookingStatus({
      participants: [
        { id: "p1", displayAlias: "Participante 1", paid: true },
        { id: "p2", displayAlias: "Participante 2", paid: true },
      ],
      minRequired: 2,
      maxAllowed: 4,
      deadlineIso: "2027-02-01T00:00:00Z",
      now: new Date("2027-01-10T00:00:00Z"),
    });
    expect(confirmed.state).toBe("confirmed");
    expect(confirmed.shouldReleaseResources).toBe(false);

    const expired = evaluateGroupBookingStatus({
      participants: [{ id: "p1", displayAlias: "Participante 1", paid: true }],
      minRequired: 2,
      maxAllowed: 4,
      deadlineIso: "2027-01-01T00:00:00Z",
      now: new Date("2027-01-10T00:00:00Z"),
    });
    expect(expired.state).toBe("expired");
    expect(expired.shouldReleaseResources).toBe(true);
  });

  it("prevents negative wallet balance and duplicate reference redemptions", () => {
    const initial = [
      {
        id: "w1",
        kind: "credit" as const,
        unitType: "session_credit" as const,
        amount: 3,
        referenceId: "pkg-1",
      },
    ];
    const dup = applyWalletEntry(initial, initial[0]);
    expect(dup.ok).toBe(false);

    const overdraw = applyWalletEntry(initial, {
      id: "w2",
      kind: "debit",
      unitType: "session_credit",
      amount: 5,
      referenceId: "use-1",
    });
    expect(overdraw.ok).toBe(false);
    expect(overdraw.balance).toBe(3);
  });

  it("always preserves refund option in Smart Weather Rescue", () => {
    const options = rankRescueAlternatives(FLYING_SITES_DEMO, 220000);
    expect(options.some((o) => o.type === "same_site_reschedule")).toBe(true);
    expect(options.some((o) => o.type === "full_refund")).toBe(true);
  });

  it("produces Conservative, Base, and Optimistic simulator scenarios without side effects", () => {
    const sim = runBusinessSimulation({
      avgPriceCop: 220000,
      monthlyBookings: 60,
      occupancyLiftPct: 20,
      platformCommissionPct: 25,
      monthlyFixedCostCop: 2000000,
    });
    expect(sim.scenarios).toHaveLength(3);
    expect(sim.scenarios[0].grossVolumeCop).toBeLessThan(sim.scenarios[2].grossVolumeCop);
  });
});
