/**
 * FLY OR RIDE — HIERARCHICAL COMMERCIAL COMMISSION ENGINE & BALANCED LEDGER
 *
 * Implements Parts E, G, H, K of the International Marketplace Specification:
 * 1. Universal 14 partner types & 11 onboarding lifecycle states.
 * 2. 5-level Commission Rule Precedence Hierarchy:
 *    (1) Approved offering-specific agreement
 *    (2) Approved partner-category agreement
 *    (3) Approved partner-level agreement
 *    (4) Approved marketplace-category rule
 *    (5) Explicitly approved global marketplace rule
 *    - NEVER silently assumes an unset commission is 0%.
 * 3. Alpha Vision Master Agreement enforcement:
 *    - Option A: % of eligible transaction value
 *    - Option B: % of Fly or Ride's earned commission
 *    - Never applies both unless explicitly authorized.
 *    - Cannot be bypassed by partner or offering overrides.
 * 4. Integer minor-unit arithmetic (no binary floating-point drift).
 * 5. Immutable checkout financial snapshots + append-only balanced ledger.
 */

export type UniversalPartnerType =
  | "flight_instructor"
  | "paragliding_school"
  | "flight_operator"
  | "motorcycle_instructor"
  | "motorcycle_tour_operator"
  | "adventure_company"
  | "independent_guide"
  | "equipment_rental"
  | "product_vendor"
  | "adventure_brand"
  | "sponsor"
  | "event_organizer"
  | "accommodation_partner"
  | "other_approved";

export type PartnerLifecycleState =
  | "draft"
  | "invitation_created"
  | "invitation_sent"
  | "invitation_accepted"
  | "profile_incomplete"
  | "documents_pending"
  | "commercial_agreement_pending"
  | "payment_account_pending"
  | "awaiting_approval"
  | "active"
  | "suspended";

export type CommissionRuleLevel =
  | "offering_specific"
  | "partner_category"
  | "partner_level"
  | "marketplace_category"
  | "global_marketplace";

export type AlphaVisionCalculationOption =
  | "option_a_tx_value"
  | "option_b_platform_commission";

export type CommissionFormulaType =
  | "percentage"
  | "fixed"
  | "fixed_plus_percentage"
  | "tiered";

export interface CommercialRuleSpec {
  id: string;
  version: number;
  level: CommissionRuleLevel;
  partnerId?: string;
  offeringId?: string;
  category?: string;
  status: "draft" | "approved" | "suspended" | "expired";
  currency: "COP" | "USD" | "EUR";
  formulaType: CommissionFormulaType;
  flyOrRidePercent?: number; // e.g., 20 for 20%
  flyOrRideFixedMinor?: number; // e.g., 500000 for $5.00 USD or 5000 COP
  tiers?: { upToMinor: number; percent: number }[];
  minPriceMinor?: number;
  maxPriceMinor?: number;
  effectiveDate: string;
  endDate?: string;
  approvedBy?: string;
}

export interface AlphaVisionMasterAgreement {
  id: string;
  version: number;
  option: AlphaVisionCalculationOption;
  percent: number; // Option A: % of eligible sale; Option B: % of Fly or Ride commission
  status: "draft" | "approved";
  lockedByAlphaVision: boolean;
}

export interface CommissionAllocationResult {
  valid: boolean;
  error?: string;
  resolvedLevel?: CommissionRuleLevel;
  resolvedRuleId?: string;
  resolvedRuleVersion?: number;
  currency: "COP" | "USD" | "EUR";
  grossAmountMinor: number;
  discountMinor: number;
  eligibleAmountMinor: number;
  taxMinor: number;
  processingFeeMinor: number;
  flyOrRideMinor: number;
  alphaVisionMinor: number;
  providerNetMinor: number;
  alphaVisionOption: AlphaVisionCalculationOption;
}

/**
 * Resolves the highest-precedence APPROVED commercial rule for a transaction.
 * Draft, suspended, or expired rules are ignored. If no valid rule exists,
 * returns null so paid checkout is strictly blocked (never defaults to 0%).
 */
export function resolveCommissionRule(
  rules: CommercialRuleSpec[],
  query: {
    partnerId: string;
    offeringId?: string;
    category?: string;
    asOfIso?: string;
  }
): CommercialRuleSpec | null {
  const asOf = query.asOfIso ? new Date(query.asOfIso).getTime() : Date.now();

  const activeApproved = rules.filter((r) => {
    if (r.status !== "approved") return false;
    if (r.flyOrRidePercent === undefined && r.flyOrRideFixedMinor === undefined && !r.tiers?.length) {
      return false;
    }
    const start = new Date(r.effectiveDate).getTime();
    if (Number.isFinite(start) && asOf < start) return false;
    if (r.endDate) {
      const end = new Date(r.endDate).getTime();
      if (Number.isFinite(end) && asOf > end) return false;
    }
    return true;
  });

  // 1. Offering-specific
  if (query.offeringId) {
    const match = activeApproved.find(
      (r) =>
        r.level === "offering_specific" &&
        r.partnerId === query.partnerId &&
        r.offeringId === query.offeringId
    );
    if (match) return match;
  }

  // 2. Partner-category
  if (query.category) {
    const match = activeApproved.find(
      (r) =>
        r.level === "partner_category" &&
        r.partnerId === query.partnerId &&
        r.category === query.category
    );
    if (match) return match;
  }

  // 3. Partner-level
  const partnerMatch = activeApproved.find(
    (r) => r.level === "partner_level" && r.partnerId === query.partnerId
  );
  if (partnerMatch) return partnerMatch;

  // 4. Marketplace-category
  if (query.category) {
    const catMatch = activeApproved.find(
      (r) => r.level === "marketplace_category" && r.category === query.category
    );
    if (catMatch) return catMatch;
  }

  // 5. Global marketplace
  return activeApproved.find((r) => r.level === "global_marketplace") || null;
}

/**
 * Calculates deterministic integer minor-unit allocations for Fly or Ride,
 * Alpha Vision, and the Service Provider.
 */
export function calculateHierarchicalAllocations(params: {
  grossAmountMinor: number;
  discountMinor?: number;
  taxMinor?: number;
  processingFeeMinor?: number;
  currency: "COP" | "USD" | "EUR";
  partnerRule: CommercialRuleSpec | null;
  alphaVisionAgreement: AlphaVisionMasterAgreement;
}): CommissionAllocationResult {
  const discountMinor = Math.max(0, Math.round(params.discountMinor || 0));
  const taxMinor = Math.max(0, Math.round(params.taxMinor || 0));
  const processingFeeMinor = Math.max(0, Math.round(params.processingFeeMinor || 0));
  const grossAmountMinor = Math.max(0, Math.round(params.grossAmountMinor));
  const eligibleAmountMinor = Math.max(0, grossAmountMinor - discountMinor);

  if (!params.partnerRule || params.partnerRule.status !== "approved") {
    return {
      valid: false,
      error: "No approved commercial commission rule exists for this partner/offering. Paid checkout blocked.",
      currency: params.currency,
      grossAmountMinor,
      discountMinor,
      eligibleAmountMinor,
      taxMinor,
      processingFeeMinor,
      flyOrRideMinor: 0,
      alphaVisionMinor: 0,
      providerNetMinor: 0,
      alphaVisionOption: params.alphaVisionAgreement.option,
    };
  }

  if (params.alphaVisionAgreement.status !== "approved") {
    return {
      valid: false,
      error: "Alpha Vision master commercial agreement is not approved.",
      currency: params.currency,
      grossAmountMinor,
      discountMinor,
      eligibleAmountMinor,
      taxMinor,
      processingFeeMinor,
      flyOrRideMinor: 0,
      alphaVisionMinor: 0,
      providerNetMinor: 0,
      alphaVisionOption: params.alphaVisionAgreement.option,
    };
  }

  const rule = params.partnerRule;
  let flyOrRideMinor = 0;

  if (rule.formulaType === "percentage") {
    flyOrRideMinor = Math.round((eligibleAmountMinor * (rule.flyOrRidePercent || 0)) / 100);
  } else if (rule.formulaType === "fixed") {
    flyOrRideMinor = Math.min(eligibleAmountMinor, Math.round(rule.flyOrRideFixedMinor || 0));
  } else if (rule.formulaType === "fixed_plus_percentage") {
    flyOrRideMinor =
      Math.round(rule.flyOrRideFixedMinor || 0) +
      Math.round((eligibleAmountMinor * (rule.flyOrRidePercent || 0)) / 100);
  } else if (rule.formulaType === "tiered" && rule.tiers?.length) {
    const sorted = [...rule.tiers].sort((a, b) => a.upToMinor - b.upToMinor);
    const tier = sorted.find((t) => eligibleAmountMinor <= t.upToMinor) || sorted[sorted.length - 1];
    flyOrRideMinor = Math.round((eligibleAmountMinor * tier.percent) / 100);
  }

  // Alpha Vision Option A (% of eligible transaction) vs Option B (% of Fly or Ride's commission)
  const alphaVisionMinor =
    params.alphaVisionAgreement.option === "option_a_tx_value"
      ? Math.round((eligibleAmountMinor * params.alphaVisionAgreement.percent) / 100)
      : Math.round((flyOrRideMinor * params.alphaVisionAgreement.percent) / 100);

  const totalPlatformTakeMinor =
    params.alphaVisionAgreement.option === "option_a_tx_value"
      ? flyOrRideMinor + alphaVisionMinor
      : flyOrRideMinor; // In Option B, Alpha Vision is paid out of Fly or Ride's earned commission

  const flyOrRideNetMinor =
    params.alphaVisionAgreement.option === "option_b_platform_commission"
      ? Math.max(0, flyOrRideMinor - alphaVisionMinor)
      : flyOrRideMinor;

  const providerNetMinor = eligibleAmountMinor - totalPlatformTakeMinor - taxMinor - processingFeeMinor;

  if (providerNetMinor < 0 || flyOrRideNetMinor < 0 || alphaVisionMinor < 0) {
    return {
      valid: false,
      error: "Invalid commission allocation: deductions exceed eligible sale value (negative balance blocked).",
      currency: params.currency,
      grossAmountMinor,
      discountMinor,
      eligibleAmountMinor,
      taxMinor,
      processingFeeMinor,
      flyOrRideMinor: 0,
      alphaVisionMinor: 0,
      providerNetMinor: 0,
      alphaVisionOption: params.alphaVisionAgreement.option,
    };
  }

  return {
    valid: true,
    resolvedLevel: rule.level,
    resolvedRuleId: rule.id,
    resolvedRuleVersion: rule.version,
    currency: params.currency,
    grossAmountMinor,
    discountMinor,
    eligibleAmountMinor,
    taxMinor,
    processingFeeMinor,
    flyOrRideMinor: flyOrRideNetMinor,
    alphaVisionMinor,
    providerNetMinor,
    alphaVisionOption: params.alphaVisionAgreement.option,
  };
}

export interface BalancedLedgerRow {
  id: string;
  orderId: string;
  entryType:
    | "customer_payment"
    | "provider_liability"
    | "fly_or_ride_revenue"
    | "alpha_vision_revenue"
    | "processing_fee"
    | "tax"
    | "refund_reversal";
  accountOwner: string;
  currency: "COP" | "USD" | "EUR";
  debitMinor: number;
  creditMinor: number;
  idempotencyKey: string;
  createdAt: string;
}

/**
 * Append-only balanced subledger: every confirmed transaction records debits == credits
 * in its original currency, and refunds append compensating reversal entries without
 * mutating or deleting historical rows.
 */
export class BalancedFinancialSubledger {
  private rows: BalancedLedgerRow[] = [];
  private seenKeys = new Set<string>();

  recordAllocation(orderId: string, partnerId: string, alloc: CommissionAllocationResult, idempotencyKey: string) {
    if (!alloc.valid) throw new Error(alloc.error || "Invalid allocation");
    if (this.seenKeys.has(idempotencyKey)) return this.getOrderRows(orderId);
    this.seenKeys.add(idempotencyKey);

    const now = new Date().toISOString();
    const newRows: BalancedLedgerRow[] = [
      {
        id: `led-${Date.now()}-1`,
        orderId,
        entryType: "customer_payment",
        accountOwner: "clearing_escrow",
        currency: alloc.currency,
        debitMinor: alloc.eligibleAmountMinor,
        creditMinor: 0,
        idempotencyKey: `${idempotencyKey}:clearing`,
        createdAt: now,
      },
      {
        id: `led-${Date.now()}-2`,
        orderId,
        entryType: "provider_liability",
        accountOwner: partnerId,
        currency: alloc.currency,
        debitMinor: 0,
        creditMinor: alloc.providerNetMinor,
        idempotencyKey: `${idempotencyKey}:provider`,
        createdAt: now,
      },
      {
        id: `led-${Date.now()}-3`,
        orderId,
        entryType: "fly_or_ride_revenue",
        accountOwner: "fly_or_ride_hq",
        currency: alloc.currency,
        debitMinor: 0,
        creditMinor: alloc.flyOrRideMinor,
        idempotencyKey: `${idempotencyKey}:flyorride`,
        createdAt: now,
      },
      {
        id: `led-${Date.now()}-4`,
        orderId,
        entryType: "alpha_vision_revenue",
        accountOwner: "alpha_vision_llc",
        currency: alloc.currency,
        debitMinor: 0,
        creditMinor: alloc.alphaVisionMinor,
        idempotencyKey: `${idempotencyKey}:alphavision`,
        createdAt: now,
      },
    ];

    if (alloc.processingFeeMinor > 0) {
      newRows.push({
        id: `led-${Date.now()}-5`,
        orderId,
        entryType: "processing_fee",
        accountOwner: "payment_processor",
        currency: alloc.currency,
        debitMinor: 0,
        creditMinor: alloc.processingFeeMinor,
        idempotencyKey: `${idempotencyKey}:fee`,
        createdAt: now,
      });
    }

    if (alloc.taxMinor > 0) {
      newRows.push({
        id: `led-${Date.now()}-6`,
        orderId,
        entryType: "tax",
        accountOwner: "tax_reserve",
        currency: alloc.currency,
        debitMinor: 0,
        creditMinor: alloc.taxMinor,
        idempotencyKey: `${idempotencyKey}:tax`,
        createdAt: now,
      });
    }

    this.rows.push(...newRows);
    return newRows;
  }

  recordProportionalRefund(orderId: string, refundRatio: number, idempotencyKey: string) {
    if (this.seenKeys.has(idempotencyKey)) return this.getOrderRows(orderId);
    this.seenKeys.add(idempotencyKey);

    const ratio = Math.min(1, Math.max(0, refundRatio));
    const originals = this.rows.filter((r) => r.orderId === orderId && r.entryType !== "refund_reversal");
    const now = new Date().toISOString();

    const reversals: BalancedLedgerRow[] = originals.map((orig, idx) => ({
      id: `led-rev-${Date.now()}-${idx}`,
      orderId,
      entryType: "refund_reversal",
      accountOwner: orig.accountOwner,
      currency: orig.currency,
      debitMinor: Math.round(orig.creditMinor * ratio),
      creditMinor: Math.round(orig.debitMinor * ratio),
      idempotencyKey: `${idempotencyKey}:rev:${idx}`,
      createdAt: now,
    }));

    this.rows.push(...reversals);
    return reversals;
  }

  isBalanced(orderId: string): boolean {
    const orderRows = this.getOrderRows(orderId);
    const totalDebits = orderRows.reduce((s, r) => s + r.debitMinor, 0);
    const totalCredits = orderRows.reduce((s, r) => s + r.creditMinor, 0);
    return totalDebits === totalCredits;
  }

  getOrderRows(orderId: string): BalancedLedgerRow[] {
    return this.rows.filter((r) => r.orderId === orderId);
  }
}
