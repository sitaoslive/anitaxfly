import { describe, it, expect } from "vitest";
import {
  INITIAL_SMART_ADDONS,
  INITIAL_TOURS_CATALOG,
} from "./tours-and-upsells";

describe("Ride or Fly Global Integration & Production Readiness — E2E Unit Tests", () => {
  it("valida la estructura de tours multi-etapa con distancias e itinerario completo", () => {
    expect(INITIAL_TOURS_CATALOG.length).toBeGreaterThanOrEqual(1);
    const tour = INITIAL_TOURS_CATALOG[0];
    expect(tour.durationDays).toBe(2);
    expect(tour.stages.length).toBe(2);
    expect(tour.pricePerPaxCop).toBe(1250000);
    expect(tour.stages[0].startPoint).toContain("Medellín");
    expect(tour.stages[1].highlights).toContain("Despegue matutino en parapente");
  });

  it("calcula comisiones de Smart Add-ons y verifica condiciones de despacho", () => {
    expect(INITIAL_SMART_ADDONS.length).toBeGreaterThanOrEqual(3);
    const mediaPack = INITIAL_SMART_ADDONS.find((a) => a.id === "add-media-sky");
    expect(mediaPack).toBeDefined();
    expect(mediaPack?.priceCop).toBe(60000);
    expect(mediaPack?.commissionRatePct).toBe(20);

    const platformCommission = (mediaPack!.priceCop * mediaPack!.commissionRatePct) / 100;
    expect(platformCommission).toBe(12000);
  });

  it("garantiza que los add-ons de vuelo tándem respetan la autoridad operativa", () => {
    const mediaPack = INITIAL_SMART_ADDONS.find((a) => a.id === "add-media-sky");
    expect(mediaPack?.applicableBrand).toBe("skyfly");
    expect(mediaPack?.requiresOperationalClearance).toBe(false);
  });
});
