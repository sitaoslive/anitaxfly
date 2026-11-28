import { describe, it, expect } from "vitest";
import {
  calculateMarketplaceCommission,
  CommissionRule,
  DEMO_ORGANIZATIONS,
} from "./marketplace";

describe("Ride or Fly Marketplace — Multi-Vendor Commission Engine", () => {
  const standardRule: CommissionRule = {
    id: "rule-15-pct",
    commissionType: "percentage",
    percentageRate: 15,
    flatFeeCop: 0,
    priorityOrder: 1,
    validFrom: "2027-01-01",
  };

  it("calcula la comisión orgánica estándar del 15% y los ingresos netos del proveedor", () => {
    const grossAmount = 1000000; // $1.000.000 COP
    const snapshot = calculateMarketplaceCommission(grossAmount, standardRule, "marketplace_organic");

    expect(snapshot.grossAmountCop).toBe(1000000);
    expect(snapshot.platformCommissionCop).toBe(150000); // 15%
    // Pasarela estimada: 2.6% ($26.000) + $900 = $26.900
    expect(snapshot.gatewayFeeCop).toBe(26900);
    // Neto proveedor: 1.000.000 - 150.000 - 26.900 = 823.100
    expect(snapshot.providerNetEarningsCop).toBe(823100);
  });

  it("aplica comisión reducida preferencial cuando el cliente es referido por el proveedor", () => {
    const grossAmount = 1000000;
    const snapshot = calculateMarketplaceCommission(grossAmount, standardRule, "provider_referral");

    // Tasa preferencial: 15% - 7% = 8%
    expect(snapshot.platformCommissionCop).toBe(80000);
    expect(snapshot.providerNetEarningsCop).toBe(893100);
  });

  it("mantiene aisladas las organizaciones y no mezcla identificadores", () => {
    const internalOrg = DEMO_ORGANIZATIONS.find((o) => o.id === "org-cero-a-cien");
    const externalOrg = DEMO_ORGANIZATIONS.find((o) => o.id === "org-andes-riders");

    expect(internalOrg).toBeDefined();
    expect(externalOrg).toBeDefined();
    expect(internalOrg?.isInternal).toBe(true);
    expect(externalOrg?.isInternal).toBe(false);
    expect(internalOrg?.slug).not.toBe(externalOrg?.slug);
  });
});
