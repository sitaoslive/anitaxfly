import { describe, it, expect } from "vitest";
import {
  AlphaVisionMasterAgreement,
  BalancedFinancialSubledger,
  CommercialRuleSpec,
  calculateHierarchicalAllocations,
  resolveCommissionRule,
} from "./commercial-commission-engine";

describe("Hierarchical Commercial Commission Engine & Balanced Subledger", () => {
  const approvedMasterOptionA: AlphaVisionMasterAgreement = {
    id: "av-master-1",
    version: 1,
    option: "option_a_tx_value",
    percent: 5,
    status: "approved",
    lockedByAlphaVision: true,
  };

  it("calculates exact sandbox scenario: $1,000 sale with 20% Fly or Ride / 5% Alpha Vision / 75% Provider", () => {
    const rule: CommercialRuleSpec = {
      id: "rule-partner-1",
      version: 1,
      level: "partner_level",
      partnerId: "ptr-1",
      status: "approved",
      currency: "USD",
      formulaType: "percentage",
      flyOrRidePercent: 20,
      effectiveDate: "2026-01-01",
    };

    const res = calculateHierarchicalAllocations({
      grossAmountMinor: 100000, // $1,000.00 in cents
      currency: "USD",
      partnerRule: rule,
      alphaVisionAgreement: approvedMasterOptionA,
    });

    expect(res.valid).toBe(true);
    expect(res.flyOrRideMinor).toBe(20000); // $200.00
    expect(res.alphaVisionMinor).toBe(5000); // $50.00
    expect(res.providerNetMinor).toBe(75000); // $750.00
  });

  it("supports Option B where Alpha Vision receives a percentage of Fly or Ride's commission", () => {
    const rule: CommercialRuleSpec = {
      id: "rule-partner-2",
      version: 1,
      level: "partner_level",
      partnerId: "ptr-2",
      status: "approved",
      currency: "USD",
      formulaType: "percentage",
      flyOrRidePercent: 20,
      effectiveDate: "2026-01-01",
    };

    const masterOptionB: AlphaVisionMasterAgreement = {
      id: "av-master-opt-b",
      version: 1,
      option: "option_b_platform_commission",
      percent: 25, // 25% of Fly or Ride's $200 = $50
      status: "approved",
      lockedByAlphaVision: true,
    };

    const res = calculateHierarchicalAllocations({
      grossAmountMinor: 100000,
      currency: "USD",
      partnerRule: rule,
      alphaVisionAgreement: masterOptionB,
    });

    expect(res.valid).toBe(true);
    expect(res.alphaVisionMinor).toBe(5000); // $50.00
    expect(res.flyOrRideMinor).toBe(15000); // $150.00 net to Fly or Ride
    expect(res.providerNetMinor).toBe(80000); // $800.00 to Provider
  });

  it("enforces 5-level precedence hierarchy (offering > partner_category > partner > marketplace_category > global)", () => {
    const rules: CommercialRuleSpec[] = [
      { id: "r-global", version: 1, level: "global_marketplace", status: "approved", currency: "USD", formulaType: "percentage", flyOrRidePercent: 18, effectiveDate: "2026-01-01" },
      { id: "r-partner", version: 1, level: "partner_level", partnerId: "p1", status: "approved", currency: "USD", formulaType: "percentage", flyOrRidePercent: 15, effectiveDate: "2026-01-01" },
      { id: "r-offering", version: 1, level: "offering_specific", partnerId: "p1", offeringId: "off-vip", status: "approved", currency: "USD", formulaType: "percentage", flyOrRidePercent: 10, effectiveDate: "2026-01-01" },
    ];

    const resolvedVip = resolveCommissionRule(rules, { partnerId: "p1", offeringId: "off-vip" });
    expect(resolvedVip?.id).toBe("r-offering");

    const resolvedStandard = resolveCommissionRule(rules, { partnerId: "p1", offeringId: "off-other" });
    expect(resolvedStandard?.id).toBe("r-partner");
  });

  it("blocks paid checkout when no approved commission rule exists (never silently assumes 0%)", () => {
    const draftRule: CommercialRuleSpec = {
      id: "rule-draft",
      version: 1,
      level: "partner_level",
      partnerId: "p-draft",
      status: "draft",
      currency: "COP",
      formulaType: "percentage",
      flyOrRidePercent: 15,
      effectiveDate: "2026-01-01",
    };

    const resolved = resolveCommissionRule([draftRule], { partnerId: "p-draft" });
    expect(resolved).toBeNull();

    const alloc = calculateHierarchicalAllocations({
      grossAmountMinor: 250000,
      currency: "COP",
      partnerRule: resolved,
      alphaVisionAgreement: approvedMasterOptionA,
    });
    expect(alloc.valid).toBe(false);
    expect(alloc.error).toContain("blocked");
  });

  it("records balanced debits==credits in append-only ledger and handles proportional refunds", () => {
    const rule: CommercialRuleSpec = {
      id: "rule-led",
      version: 1,
      level: "partner_level",
      partnerId: "ptr-led",
      status: "approved",
      currency: "USD",
      formulaType: "percentage",
      flyOrRidePercent: 20,
      effectiveDate: "2026-01-01",
    };

    const alloc = calculateHierarchicalAllocations({
      grossAmountMinor: 100000,
      currency: "USD",
      partnerRule: rule,
      alphaVisionAgreement: approvedMasterOptionA,
    });

    const ledger = new BalancedFinancialSubledger();
    ledger.recordAllocation("ORD-1", "ptr-led", alloc, "idem-ord-1");
    expect(ledger.isBalanced("ORD-1")).toBe(true);

    // Partial 50% refund appends compensating entries without mutating originals
    ledger.recordProportionalRefund("ORD-1", 0.5, "idem-ord-1-refund-50");
    expect(ledger.isBalanced("ORD-1")).toBe(true);
    expect(ledger.getOrderRows("ORD-1").length).toBe(8);
  });
});
