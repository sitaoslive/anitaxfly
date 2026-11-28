import { describe, it, expect } from "vitest";
import {
  DEMO_BRANDS,
  DEMO_COMMERCIAL_PRODUCTS,
  DEMO_SPONSORSHIP_OPPORTUNITIES,
  DEMO_TEST_RIDE_VEHICLES,
} from "./commercial-ecosystem";

describe("Ride or Fly Brand & Commercial Ecosystem — Unit Tests", () => {
  it("contiene marcas verificadas con atributos legales completos", () => {
    expect(DEMO_BRANDS.length).toBeGreaterThanOrEqual(3);
    const re = DEMO_BRANDS.find((b) => b.slug === "royal-enfield-colombia");
    expect(re).toBeDefined();
    expect(re?.verifiedStatus).toBe("elite_partner");
    expect(re?.legalEntity).toContain("Corbeta S.A.S.");
  });

  it("calcula comisiones de productos oficiales en tienda", () => {
    expect(DEMO_COMMERCIAL_PRODUCTS.length).toBeGreaterThanOrEqual(3);
    const helmet = DEMO_COMMERCIAL_PRODUCTS.find((p) => p.sku === "ARM-HELMET-ADV1");
    expect(helmet).toBeDefined();
    expect(helmet?.priceCop).toBe(1450000);
    expect(helmet?.commissionRatePct).toBe(14);

    const platformCommission = (helmet!.priceCop * helmet!.commissionRatePct) / 100;
    expect(platformCommission).toBe(203000);
  });

  it("filtra oportunidades de patrocinio con compatibilidad de Sponsor Match AI", () => {
    expect(DEMO_SPONSORSHIP_OPPORTUNITIES.length).toBeGreaterThanOrEqual(2);
    const costurero = DEMO_SPONSORSHIP_OPPORTUNITIES[0];
    expect(costurero.compatibilityScore).toBeGreaterThanOrEqual(90);
    expect(costurero.offeredDeliverables.length).toBeGreaterThan(0);
  });

  it("verifica disponibilidad de vehículos para Test Rides", () => {
    expect(DEMO_TEST_RIDE_VEHICLES.length).toBeGreaterThanOrEqual(2);
    const himalayan = DEMO_TEST_RIDE_VEHICLES[0];
    expect(himalayan.model).toContain("Himalayan 450");
    expect(himalayan.requirements).toContain("Licencia A2 vigente");
  });
});
