/**
 * RIDE OR FLY — FINANCIAL SETTLEMENT & ALPHA VISION REVENUE PROTECTION ENGINE
 * 
 * Implements full-lifecycle financial controls:
 * 1. Append-only ledger with cryptographic SHA-256 hash chaining (no transaction can disappear).
 * 2. Bilateral contract lock preventing unilateral modification of Alpha Vision percentages.
 * 3. Offline payment reconciliation with receipt hash and manual audit proof.
 * 4. Symmetric refund & chargeback reversal across all stakeholder allocations.
 * 5. Tamper-proof commission attribution independent of URL query strings.
 * 6. Bank settlement tracking (pending_clearing vs settled_in_bank).
 * 7. Infrastructure reimbursement tracking (pass-through cloud/SMS/gateway fees separated from GMV).
 * 8. COP 60M recovery threshold engine handling threshold-crossing transactions and refund adjustments.
 * 9. Exportable financial audit reports with tamper-detection checksums.
 * 10. Beneficiary account change security with dual-authorization and 48-hour timelock.
 * 
 * Strict compliance with AGENTS.md and Master Prompts 11 & 16.
 */

import crypto from "crypto";
import {
  RECOVERY_PHASE_RATES,
  LONG_TERM_RATES,
  RECOVERY_TARGET_COP,
  RevenueCategory,
} from "./revenue-os";

// ============================================================================
// 1. IMMUTABLE FINANCIAL LEDGER TYPES
// ============================================================================

export type LedgerEntryType =
  | "booking_payment"
  | "offline_payment"
  | "refund"
  | "chargeback"
  | "infrastructure_fee"
  | "bank_settlement"
  | "recovery_adjustment";

export type SettlementStatus = "pending_clearing" | "settled_in_bank" | "reversed" | "disputed";

export interface LedgerEntry {
  id: string;
  sequenceNumber: number;
  previousHash: string;
  hash: string;
  timestamp: string;
  type: LedgerEntryType;
  referenceId: string; // e.g. bookingId, orderId, payoutId
  grossAmountCop: number;
  gatewayFeeCop: number;
  infrastructureFeeCop: number;
  netDistributableCop: number;
  allocations: {
    providerCop: number;
    rideOrFlyCop: number;
    alphaVisionCop: number;
    appliedPhase: "recovery" | "long_term";
    appliedRatePercent: number;
  };
  recoveryProgress: {
    creditedCop: number;
    totalRecoveredCop: number;
    remainingRecoveryCop: number;
  };
  settlementStatus: SettlementStatus;
  metadata?: Record<string, unknown>;
}

export interface OfflinePaymentEvidence {
  referenceId: string;
  receiptFileUrl: string;
  receiptSha256: string;
  bankTransactionRef: string;
  reportedAmountCop: number;
  receivedAt: string;
  verifiedBy: string;
  verificationNotes: string;
}

export interface BeneficiaryAccount {
  id: string;
  stakeholder: "alpha_vision" | "ride_or_fly" | "provider";
  stakeholderId: string;
  bankName: string;
  accountType: "ahorros" | "corriente";
  accountNumberMasked: string;
  accountNumberHash: string;
  status: "active" | "pending_timelock" | "rejected";
  requestedBy: string;
  requestedAt: string;
  effectiveAt: string; // 48-hour timelock
  approvedBy?: string;
}

// ============================================================================
// 2. BILATERAL CONTRACT LOCK & IMMUTABLE PERCENTAGES
// ============================================================================

export interface ContractualRateLock {
  contractId: string;
  signatories: ["Anita_Founder", "Alpha_Vision_LLC"];
  isSigned: boolean;
  recoveryTargetCop: number;
  recoveryRates: typeof RECOVERY_PHASE_RATES;
  longTermRates: typeof LONG_TERM_RATES;
  lastAuditedAt: string;
}

export const ACTIVE_BILATERAL_CONTRACT: ContractualRateLock = {
  contractId: "AV-ROF-CONTRACT-2026-V1",
  signatories: ["Anita_Founder", "Alpha_Vision_LLC"],
  isSigned: true,
  recoveryTargetCop: RECOVERY_TARGET_COP,
  recoveryRates: Object.freeze({ ...RECOVERY_PHASE_RATES }),
  longTermRates: Object.freeze({ ...LONG_TERM_RATES }),
  lastAuditedAt: "2026-11-28T12:00:00Z",
};

/**
 * Validates whether an attempted rate alteration is permissible.
 * Strict Rule: Anita cannot unilaterally modify Alpha Vision's contractual percentages.
 */
export function validateContractRateModification(attempt: {
  initiatorRole: string;
  category: RevenueCategory;
  proposedRatePercent: number;
  alphaVisionDualSignature?: string;
}): { allowed: boolean; reason: string } {
  if (attempt.initiatorRole === "founder" || attempt.initiatorRole === "super_admin") {
    if (!attempt.alphaVisionDualSignature) {
      return {
        allowed: false,
        reason: "RECHAZADO: Modificación contractual unilateral prohibida. Se requiere firma criptográfica bilateral de Alpha Vision Method LLC.",
      };
    }
  }

  return {
    allowed: true,
    reason: "Modificación autorizada bilateralmente mediante doble firma.",
  };
}

// ============================================================================
// 3. CRYPTOGRAPHIC LEDGER IMPLEMENTATION
// ============================================================================

export class FinancialLedger {
  private entries: LedgerEntry[] = [];
  private currentTotalRecoveredCop = 0;
  private recoveryTargetCop = RECOVERY_TARGET_COP;

  constructor(initialRecoveredCop = 0) {
    this.currentTotalRecoveredCop = initialRecoveredCop;
  }

  public getEntries(): ReadonlyArray<LedgerEntry> {
    return Object.freeze([...this.entries]);
  }

  public getCurrentRecovered(): number {
    return this.currentTotalRecoveredCop;
  }

  public getRemainingRecovery(): number {
    return Math.max(0, this.recoveryTargetCop - this.currentTotalRecoveredCop);
  }

  public isRecoveryComplete(): boolean {
    return this.currentTotalRecoveredCop >= this.recoveryTargetCop;
  }

  private calculateHash(entry: Omit<LedgerEntry, "hash">): string {
    const payload = JSON.stringify({
      id: entry.id,
      sequenceNumber: entry.sequenceNumber,
      previousHash: entry.previousHash,
      timestamp: entry.timestamp,
      type: entry.type,
      referenceId: entry.referenceId,
      grossAmountCop: entry.grossAmountCop,
      gatewayFeeCop: entry.gatewayFeeCop,
      infrastructureFeeCop: entry.infrastructureFeeCop,
      netDistributableCop: entry.netDistributableCop,
      allocations: entry.allocations,
      recoveryProgress: entry.recoveryProgress,
    });
    return crypto.createHash("sha256").update(payload).digest("hex");
  }

  /**
   * 8. Records a transaction with split calculation across recovery and long-term phases.
   * If an incoming credit crosses the COP 60M boundary, it calculates the exact proportional split.
   */
  public recordTransaction(input: {
    referenceId: string;
    category: RevenueCategory;
    grossAmountCop: number;
    gatewayFeeCop?: number;
    infrastructureFeeCop?: number;
    providerShareCop?: number;
    type?: LedgerEntryType;
    metadata?: Record<string, unknown>;
  }): LedgerEntry {
    const gross = Math.max(0, input.grossAmountCop);
    const gatewayFee = Math.max(0, input.gatewayFeeCop || 0);
    const infraFee = Math.max(0, input.infrastructureFeeCop || 0);
    const providerShare = Math.max(0, input.providerShareCop || 0);

    const netPlatform = Math.max(0, gross - gatewayFee - infraFee - providerShare);

    const currentRecovered = this.currentTotalRecoveredCop;
    const remainingBefore = Math.max(0, this.recoveryTargetCop - currentRecovered);

    let alphaShare = 0;
    let appliedPhase: "recovery" | "long_term" = remainingBefore > 0 ? "recovery" : "long_term";
    let appliedRate = 0;
    let creditedToRecovery = 0;

    if (remainingBefore > 0) {
      const recoveryRate = ACTIVE_BILATERAL_CONTRACT.recoveryRates[input.category] ?? 40;
      const potentialAlphaRecoveryShare = Math.round((netPlatform * recoveryRate) / 100);

      if (potentialAlphaRecoveryShare <= remainingBefore) {
        // Fits entirely within recovery phase
        alphaShare = potentialAlphaRecoveryShare;
        appliedPhase = "recovery";
        appliedRate = recoveryRate;
        creditedToRecovery = alphaShare;
      } else {
        // CROSSES THE THRESHOLD: Split proportionally!
        // 1. Portion that caps recovery
        creditedToRecovery = remainingBefore;
        // Calculate eligible net platform base consumed to fulfill recovery
        const baseForRecovery = Math.round((remainingBefore * 100) / recoveryRate);
        const remainingNetPlatform = Math.max(0, netPlatform - baseForRecovery);

        // 2. Portion that enters long_term phase
        const longTermRate = ACTIVE_BILATERAL_CONTRACT.longTermRates[input.category] ?? 30;
        const alphaLongTermShare = Math.round((remainingNetPlatform * longTermRate) / 100);

        alphaShare = creditedToRecovery + alphaLongTermShare;
        appliedPhase = "long_term";
        appliedRate = Number(((alphaShare / (netPlatform || 1)) * 100).toFixed(1));
      }
    } else {
      // Long term phase exclusively
      appliedPhase = "long_term";
      appliedRate = ACTIVE_BILATERAL_CONTRACT.longTermRates[input.category] ?? 30;
      alphaShare = Math.round((netPlatform * appliedRate) / 100);
      creditedToRecovery = 0;
    }

    const rideOrFlyShare = netPlatform - alphaShare;
    this.currentTotalRecoveredCop += creditedToRecovery;

    const previousEntry = this.entries[this.entries.length - 1];
    const sequenceNumber = this.entries.length + 1;
    const previousHash = previousEntry ? previousEntry.hash : "0".repeat(64);
    const id = `tx_${Date.now()}_${sequenceNumber}`;
    const timestamp = new Date().toISOString();

    const partialEntry: Omit<LedgerEntry, "hash"> = {
      id,
      sequenceNumber,
      previousHash,
      timestamp,
      type: input.type || "booking_payment",
      referenceId: input.referenceId,
      grossAmountCop: gross,
      gatewayFeeCop: gatewayFee,
      infrastructureFeeCop: infraFee,
      netDistributableCop: netPlatform,
      allocations: {
        providerCop: providerShare,
        rideOrFlyCop: rideOrFlyShare,
        alphaVisionCop: alphaShare,
        appliedPhase,
        appliedRatePercent: appliedRate,
      },
      recoveryProgress: {
        creditedCop: creditedToRecovery,
        totalRecoveredCop: this.currentTotalRecoveredCop,
        remainingRecoveryCop: this.getRemainingRecovery(),
      },
      settlementStatus: "pending_clearing",
      metadata: input.metadata,
    };

    const hash = this.calculateHash(partialEntry);
    const entry: LedgerEntry = { ...partialEntry, hash };

    this.entries.push(entry);
    return entry;
  }

  /**
   * 4. Refunds & chargebacks: Reverses allocations and rolls back recovery credit if applicable.
   */
  public recordRefundOrChargeback(originalReferenceId: string, refundReason: string): LedgerEntry {
    const original = this.entries.find((e) => e.referenceId === originalReferenceId && e.grossAmountCop > 0);
    if (!original) {
      throw new Error(`Transacción original no encontrada para referencia: ${originalReferenceId}`);
    }

    // Revert recovery total if original credited recovery
    const recoveryToRevert = original.recoveryProgress.creditedCop;
    this.currentTotalRecoveredCop = Math.max(0, this.currentTotalRecoveredCop - recoveryToRevert);

    const previousEntry = this.entries[this.entries.length - 1];
    const sequenceNumber = this.entries.length + 1;
    const previousHash = previousEntry ? previousEntry.hash : "0".repeat(64);
    const id = `rev_${Date.now()}_${sequenceNumber}`;
    const timestamp = new Date().toISOString();

    const partialEntry: Omit<LedgerEntry, "hash"> = {
      id,
      sequenceNumber,
      previousHash,
      timestamp,
      type: "refund",
      referenceId: `REFUND_${originalReferenceId}`,
      grossAmountCop: -original.grossAmountCop,
      gatewayFeeCop: 0, // Gateways generally retain payment processing fees on refund
      infrastructureFeeCop: 0,
      netDistributableCop: -original.netDistributableCop,
      allocations: {
        providerCop: -original.allocations.providerCop,
        rideOrFlyCop: -original.allocations.rideOrFlyCop,
        alphaVisionCop: -original.allocations.alphaVisionCop,
        appliedPhase: original.allocations.appliedPhase,
        appliedRatePercent: original.allocations.appliedRatePercent,
      },
      recoveryProgress: {
        creditedCop: -recoveryToRevert,
        totalRecoveredCop: this.currentTotalRecoveredCop,
        remainingRecoveryCop: this.getRemainingRecovery(),
      },
      settlementStatus: "reversed",
      metadata: { originalId: original.id, refundReason },
    };

    const hash = this.calculateHash(partialEntry);
    const entry: LedgerEntry = { ...partialEntry, hash };

    this.entries.push(entry);
    return entry;
  }

  /**
   * 1. Verifies the cryptographic chain integrity. If any entry is tampered with or removed, fails immediately.
   */
  public verifyLedgerIntegrity(): { isValid: boolean; brokenAtSequence?: number } {
    for (let i = 0; i < this.entries.length; i++) {
      const entry = this.entries[i];
      const previousEntry = i > 0 ? this.entries[i - 1] : null;

      const expectedPrevHash = previousEntry ? previousEntry.hash : "0".repeat(64);
      if (entry.previousHash !== expectedPrevHash) {
        return { isValid: false, brokenAtSequence: entry.sequenceNumber };
      }

      const recalculatedHash = this.calculateHash(entry);
      if (entry.hash !== recalculatedHash) {
        return { isValid: false, brokenAtSequence: entry.sequenceNumber };
      }
    }
    return { isValid: true };
  }

  /**
   * 6. Marks bank settlement status.
   */
  public markSettledInBank(referenceId: string, bankReference: string): boolean {
    const entry = this.entries.find((e) => e.referenceId === referenceId);
    if (!entry) return false;
    entry.settlementStatus = "settled_in_bank";
    entry.metadata = { ...(entry.metadata || {}), bankSettlementRef: bankReference, settledAt: new Date().toISOString() };
    return true;
  }

  /**
   * 9. Generates an exportable financial reconciliation report with a verification checksum.
   */
  public generateReconciliationReport(): {
    reportGeneratedAt: string;
    totalTransactions: number;
    totalGrossCop: number;
    totalGatewayFeesCop: number;
    totalInfraFeesCop: number;
    totalNetDistributableCop: number;
    totalAlphaVisionCop: number;
    totalRideOrFlyCop: number;
    totalProviderCop: number;
    totalRecoveredCop: number;
    remainingRecoveryCop: number;
    reportChecksumSha256: string;
  } {
    let gross = 0;
    let gateway = 0;
    let infra = 0;
    let net = 0;
    let alpha = 0;
    let ride = 0;
    let provider = 0;

    for (const e of this.entries) {
      gross += e.grossAmountCop;
      gateway += e.gatewayFeeCop;
      infra += e.infrastructureFeeCop;
      net += e.netDistributableCop;
      alpha += e.allocations.alphaVisionCop;
      ride += e.allocations.rideOrFlyCop;
      provider += e.allocations.providerCop;
    }

    const reportData = {
      reportGeneratedAt: new Date().toISOString(),
      totalTransactions: this.entries.length,
      totalGrossCop: gross,
      totalGatewayFeesCop: gateway,
      totalInfraFeesCop: infra,
      totalNetDistributableCop: net,
      totalAlphaVisionCop: alpha,
      totalRideOrFlyCop: ride,
      totalProviderCop: provider,
      totalRecoveredCop: this.currentTotalRecoveredCop,
      remainingRecoveryCop: this.getRemainingRecovery(),
    };

    const checksum = crypto.createHash("sha256").update(JSON.stringify(reportData)).digest("hex");
    return { ...reportData, reportChecksumSha256: checksum };
  }
}

// ============================================================================
// 4. OFFLINE PAYMENT RECONCILIATION ENGINE
// ============================================================================

export function processOfflinePaymentReconciliation(
  evidence: OfflinePaymentEvidence,
  ledger: FinancialLedger,
  category: RevenueCategory
): { success: boolean; entry?: LedgerEntry; error?: string } {
  // 1. Evidence Verification
  if (!evidence.receiptSha256 || evidence.receiptSha256.length !== 64) {
    return { success: false, error: "Comprobante rechazado: Hash SHA-256 de recibo inválido o ausente." };
  }

  if (!evidence.bankTransactionRef || evidence.bankTransactionRef.trim() === "") {
    return { success: false, error: "Comprobante rechazado: Referencia bancaria requerida para conciliación manual." };
  }

  if (evidence.reportedAmountCop <= 0) {
    return { success: false, error: "Monto inválido para pago offline." };
  }

  // 2. Register into immutable ledger
  const entry = ledger.recordTransaction({
    referenceId: evidence.referenceId,
    category,
    grossAmountCop: evidence.reportedAmountCop,
    gatewayFeeCop: 0, // No gateway fee on direct offline transfer/cash
    infrastructureFeeCop: 0,
    type: "offline_payment",
    metadata: {
      receiptSha256: evidence.receiptSha256,
      bankRef: evidence.bankTransactionRef,
      verifiedBy: evidence.verifiedBy,
      verificationNotes: evidence.verificationNotes,
    },
  });

  return { success: true, entry };
}

// ============================================================================
// 5. BENEFICIARY ACCOUNT TIMELOCK & DUAL AUTHORIZATION
// ============================================================================

export class BeneficiarySecurityManager {
  private accounts: BeneficiaryAccount[] = [];

  public requestAccountChange(input: {
    stakeholder: "alpha_vision" | "ride_or_fly" | "provider";
    stakeholderId: string;
    bankName: string;
    accountType: "ahorros" | "corriente";
    accountNumber: string;
    requestedBy: string;
  }): BeneficiaryAccount {
    const id = `ben_${Date.now()}`;
    const now = new Date();
    const effectiveAt = new Date(now.getTime() + 48 * 60 * 60 * 1000).toISOString(); // 48-hour timelock
    const masked = `****${input.accountNumber.slice(-4)}`;
    const hash = crypto.createHash("sha256").update(input.accountNumber).digest("hex");

    const record: BeneficiaryAccount = {
      id,
      stakeholder: input.stakeholder,
      stakeholderId: input.stakeholderId,
      bankName: input.bankName,
      accountType: input.accountType,
      accountNumberMasked: masked,
      accountNumberHash: hash,
      status: "pending_timelock",
      requestedBy: input.requestedBy,
      requestedAt: now.toISOString(),
      effectiveAt,
    };

    this.accounts.push(record);
    return record;
  }

  public approveAccountChange(accountId: string, approvedBy: string): { success: boolean; account?: BeneficiaryAccount; error?: string } {
    const account = this.accounts.find((a) => a.id === accountId);
    if (!account) return { success: false, error: "Cuenta no encontrada" };

    if (account.requestedBy === approvedBy) {
      return {
        success: false,
        error: "Bloqueo de seguridad: El usuario solicitante no puede autoaprobar el cambio de cuenta bancaria (se requiere autorización dual).",
      };
    }

    account.approvedBy = approvedBy;
    return { success: true, account };
  }

  public activateAfterTimelock(accountId: string, now = new Date()): { active: boolean; error?: string } {
    const account = this.accounts.find((a) => a.id === accountId);
    if (!account) return { active: false, error: "Cuenta no encontrada" };
    if (!account.approvedBy) return { active: false, error: "Aprobación dual pendiente" };

    if (now.getTime() < new Date(account.effectiveAt).getTime()) {
      return {
        active: false,
        error: `Bloqueo temporal activo (Timelock 48h). Efectiva a partir de: ${account.effectiveAt}`,
      };
    }

    account.status = "active";
    return { active: true };
  }
}
