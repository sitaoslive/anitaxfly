import { describe, it, expect } from 'vitest';
import {
  FinancialLedger,
  validateContractRateModification,
  processOfflinePaymentReconciliation,
  BeneficiarySecurityManager,
  ACTIVE_BILATERAL_CONTRACT,
} from './financial-settlement-engine';

describe('Financial Settlement & Alpha Vision Revenue Protection Engine', () => {
  describe('Control 1: Cryptographic Append-Only Ledger Integrity', () => {
    it('guarantees no transaction can disappear or be altered without breaking SHA-256 hash chaining', () => {
      const ledger = new FinancialLedger();

      const tx1 = ledger.recordTransaction({
        referenceId: 'book_001',
        category: 'own_flights',
        grossAmountCop: 250000,
        gatewayFeeCop: 8750,
      });

      const tx2 = ledger.recordTransaction({
        referenceId: 'book_002',
        category: 'own_courses',
        grossAmountCop: 350000,
        gatewayFeeCop: 12250,
      });

      expect(tx1.sequenceNumber).toBe(1);
      expect(tx2.sequenceNumber).toBe(2);
      expect(tx2.previousHash).toBe(tx1.hash);

      // Verify intact ledger
      const integrityCheck = ledger.verifyLedgerIntegrity();
      expect(integrityCheck.isValid).toBe(true);

      // Attempt tampering with tx1's amount
      const entries = ledger.getEntries() as any[];
      // In a mutable object simulation, tamper with internal record:
      (ledger as any).entries[0].grossAmountCop = 999999;
      const brokenCheck = ledger.verifyLedgerIntegrity();
      expect(brokenCheck.isValid).toBe(false);
      expect(brokenCheck.brokenAtSequence).toBe(1);
    });
  });

  describe('Control 2: Immutability of Bilateral Contract Percentages', () => {
    it('blocks Anita or any admin from unilaterally modifying Alpha Vision contractual percentages', () => {
      const unilateralAttempt = validateContractRateModification({
        initiatorRole: 'founder',
        category: 'own_flights',
        proposedRatePercent: 2, // Attempting to lower Alpha Vision's 8% rate to 2%
      });

      expect(unilateralAttempt.allowed).toBe(false);
      expect(unilateralAttempt.reason).toContain('Modificación contractual unilateral prohibida');

      // Valid bilateral modification with dual signature
      const bilateralAttempt = validateContractRateModification({
        initiatorRole: 'founder',
        category: 'own_flights',
        proposedRatePercent: 9,
        alphaVisionDualSignature: 'SIG_ALPHA_VISION_METHOD_LLC_APPROVED',
      });
      expect(bilateralAttempt.allowed).toBe(true);
    });
  });

  describe('Control 3: Offline Payments Require Cryptographic Receipt & Audit Reconciliation', () => {
    it('rejects offline payments missing receipt SHA-256 or bank transaction reference', () => {
      const ledger = new FinancialLedger();

      // Missing receipt hash
      const invalidReceipt = processOfflinePaymentReconciliation(
        {
          referenceId: 'offline_01',
          receiptFileUrl: 'https://storage/receipts/rec_01.jpg',
          receiptSha256: 'short_invalid_hash',
          bankTransactionRef: 'TX_BANCOLOMBIA_88192',
          reportedAmountCop: 300000,
          receivedAt: new Date().toISOString(),
          verifiedBy: 'anita_founder_01',
          verificationNotes: 'Comprobante verificado en cuenta',
        },
        ledger,
        'own_courses'
      );
      expect(invalidReceipt.success).toBe(false);
      expect(invalidReceipt.error).toContain('Hash SHA-256 de recibo inválido');

      // Valid offline payment with full cryptographic evidence
      const validReceipt = processOfflinePaymentReconciliation(
        {
          referenceId: 'offline_02',
          receiptFileUrl: 'https://storage/receipts/rec_02.jpg',
          receiptSha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
          bankTransactionRef: 'TX_BANCOLOMBIA_99482',
          reportedAmountCop: 300000,
          receivedAt: new Date().toISOString(),
          verifiedBy: 'anita_founder_01',
          verificationNotes: 'Comprobante verificado en cuenta',
        },
        ledger,
        'own_courses'
      );
      expect(validReceipt.success).toBe(true);
      expect(validReceipt.entry?.type).toBe('offline_payment');
      expect(validReceipt.entry?.grossAmountCop).toBe(300000);
    });
  });

  describe('Control 4: Refunds & Chargebacks Symmetrically Reverse Allocations', () => {
    it('reverses Alpha Vision and Ride or Fly shares symmetrically and adjusts recovery progress', () => {
      const ledger = new FinancialLedger();

      // 1. Transaction: Flight of $250.000 COP with $8.750 gateway fee -> Net $241.250
      // In recovery phase, own_flights rate is 8% -> Alpha Vision: $19.300 COP, Ride or Fly: $221.950 COP
      const sale = ledger.recordTransaction({
        referenceId: 'flight_refund_test',
        category: 'own_flights',
        grossAmountCop: 250000,
        gatewayFeeCop: 8750,
      });

      expect(sale.allocations.alphaVisionCop).toBe(19300);
      expect(ledger.getCurrentRecovered()).toBe(19300);

      // 2. Refund issued
      const refund = ledger.recordRefundOrChargeback('flight_refund_test', 'Cancelación por mal tiempo');

      expect(refund.grossAmountCop).toBe(-250000);
      expect(refund.allocations.alphaVisionCop).toBe(-19300);
      expect(refund.allocations.rideOrFlyCop).toBe(-221950);
      // Recovery progress rolled back
      expect(ledger.getCurrentRecovered()).toBe(0);
    });
  });

  describe('Control 6 & 7: Bank Settlements & Infrastructure Fee Pass-through Tracking', () => {
    it('tracks infrastructure fees separately from net distributable GMV and marks bank settlements', () => {
      const ledger = new FinancialLedger();

      const tx = ledger.recordTransaction({
        referenceId: 'order_with_infra',
        category: 'third_party_booking_commissions',
        grossAmountCop: 200000,
        gatewayFeeCop: 7000,
        infrastructureFeeCop: 3000, // Pass-through cloud & SMS infrastructure cost
        providerShareCop: 160000,
      });

      // Net distributable: 200.000 - 7.000 - 3.000 - 160.000 = 30.000 COP
      expect(tx.netDistributableCop).toBe(30000);
      expect(tx.settlementStatus).toBe('pending_clearing');

      // Mark settled in bank
      const settled = ledger.markSettledInBank('order_with_infra', 'ACH_COL_778192');
      expect(settled).toBe(true);

      const entry = ledger.getEntries().find((e) => e.referenceId === 'order_with_infra');
      expect(entry?.settlementStatus).toBe('settled_in_bank');
    });
  });

  describe('Control 8: COP 60M Recovery Threshold Proportional Split Calculation', () => {
    it('handles threshold-crossing transactions by splitting exactly between recovery and long-term rates', () => {
      // Set ledger with initial recovered at COP 59.900.000 (only COP 100.000 remaining to recover!)
      const ledger = new FinancialLedger(59900000);
      expect(ledger.getRemainingRecovery()).toBe(100000);

      // Third party booking commission: $1.000.000 net platform income
      // Recovery rate: 40% ($400.000 potential). But only $100.000 needed to complete recovery!
      // Eligible net base consumed for recovery: $100.000 / 0.40 = $250.000
      // Remaining net platform base: $1.000.000 - $250.000 = $750.000
      // Long-term rate: 30% of $750.000 = $225.000
      // Total Alpha Vision allocation: $100.000 + $225.000 = $325.000 COP
      const tx = ledger.recordTransaction({
        referenceId: 'tx_crossing_threshold',
        category: 'third_party_booking_commissions',
        grossAmountCop: 1000000,
      });

      expect(tx.allocations.alphaVisionCop).toBe(325000);
      expect(tx.allocations.appliedPhase).toBe('long_term');
      expect(ledger.getCurrentRecovered()).toBe(60000000);
      expect(ledger.isRecoveryComplete()).toBe(true);
      expect(ledger.getRemainingRecovery()).toBe(0);

      // Next transaction is strictly at long_term rate (30%)
      const nextTx = ledger.recordTransaction({
        referenceId: 'tx_after_recovery',
        category: 'third_party_booking_commissions',
        grossAmountCop: 500000,
      });

      expect(nextTx.allocations.appliedPhase).toBe('long_term');
      expect(nextTx.allocations.appliedRatePercent).toBe(30);
      expect(nextTx.allocations.alphaVisionCop).toBe(150000); // 30% of 500.000
    });
  });

  describe('Control 9: Exportable Financial Reconciliation Report with Checksum', () => {
    it('generates deterministic financial reports with verifiable SHA-256 checksums', () => {
      const ledger = new FinancialLedger();
      ledger.recordTransaction({
        referenceId: 'rec_tx_1',
        category: 'own_flights',
        grossAmountCop: 250000,
      });

      const report = ledger.generateReconciliationReport();
      expect(report.totalTransactions).toBe(1);
      expect(report.totalGrossCop).toBe(250000);
      expect(report.reportChecksumSha256).toBeDefined();
      expect(report.reportChecksumSha256.length).toBe(64);
    });
  });

  describe('Control 10: Beneficiary Account Timelock & Dual Authorization', () => {
    it('prevents self-approval of bank account changes and enforces a 48-hour timelock', () => {
      const security = new BeneficiarySecurityManager();

      // 1. Request account change
      const requested = security.requestAccountChange({
        stakeholder: 'alpha_vision',
        stakeholderId: 'alpha_vision_main',
        bankName: 'Bancolombia',
        accountType: 'corriente',
        accountNumber: '98765432101',
        requestedBy: 'operator_alpha',
      });

      expect(requested.status).toBe('pending_timelock');
      expect(requested.accountNumberMasked).toBe('****2101');

      // 2. Reject self-approval
      const selfApproval = security.approveAccountChange(requested.id, 'operator_alpha');
      expect(selfApproval.success).toBe(false);
      expect(selfApproval.error).toContain('autorización dual');

      // 3. Approve with distinct authorized user
      const validApproval = security.approveAccountChange(requested.id, 'anita_founder_01');
      expect(validApproval.success).toBe(true);

      // 4. Timelock prevents immediate activation
      const immediateActivation = security.activateAfterTimelock(requested.id, new Date());
      expect(immediateActivation.active).toBe(false);
      expect(immediateActivation.error).toContain('Timelock 48h');

      // 5. Activation succeeds after 48 hours
      const after49Hours = new Date(Date.now() + 49 * 60 * 60 * 1000);
      const matureActivation = security.activateAfterTimelock(requested.id, after49Hours);
      expect(matureActivation.active).toBe(true);
    });
  });
});
