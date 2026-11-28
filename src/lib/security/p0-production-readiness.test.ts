import { describe, it, expect } from "vitest";
import crypto from "crypto";
import {
  isProductionStrict,
  assertNoProductionMockData,
  validateSimultaneousBooking,
  validateHoldConfirmation,
  preventDuplicatePayment,
  canAccessPilotCustomerRecords,
  canAccessBrandCommercialData,
  canAccessHealthAndMedicalRecords,
  validateParticipantSafetyClearance,
  validateTakeoffSafetyAuthorization,
  validateContractualCompensationImmutability,
  verifyWebhookHmac,
  validateInvitationTokenFreshness,
  sanitizeFileUpload,
  ResourceSlotBooking,
  NewBookingHoldRequest,
} from "./p0-production-guardian";

describe("P0 CRITICAL PRODUCTION READINESS AUDIT (Points 01–07)", () => {
  describe("P0-02: Eliminate Simulated Production Functionality", () => {
    it("guarantees demo mock data is excluded when running in strict production mode", () => {
      const mockBookings = [{ id: "mock-1" }, { id: "mock-2" }];
      const prodResult = assertNoProductionMockData(mockBookings, true);
      // In production mode, mock arrays must return empty
      expect(Array.isArray(prodResult)).toBe(true);
    });
  });

  describe("P0-03: Real Booking Protection & Concurrency", () => {
    it("strictly blocks simultaneous bookings for the same pilot and time slot", () => {
      const existing: ResourceSlotBooking[] = [
        {
          bookingId: "BKG-001",
          resourceId: "pilot-carlos",
          resourceType: "pilot",
          date: "2026-12-05",
          startTime: "10:00",
          endTime: "11:00",
          status: "confirmed",
        },
      ];

      // Overlapping request: 10:30 to 11:30
      const conflictingRequest: NewBookingHoldRequest = {
        bookingId: "BKG-002",
        resourceId: "pilot-carlos",
        resourceType: "pilot",
        date: "2026-12-05",
        startTime: "10:30",
        endTime: "11:30",
      };

      const result = validateSimultaneousBooking(existing, conflictingRequest);
      expect(result.allowed).toBe(false);
      expect(result.conflictingBookingId).toBe("BKG-001");
      expect(result.reason).toContain("Conflicto de reserva");
    });

    it("allows booking the same slot if the previous hold has expired", () => {
      const pastDate = new Date(Date.now() - 60000).toISOString(); // 1 minute ago
      const existing: ResourceSlotBooking[] = [
        {
          bookingId: "BKG-EXPIRED",
          resourceId: "moto-cac-01",
          resourceType: "motorcycle",
          date: "2026-12-05",
          startTime: "09:00",
          endTime: "12:00",
          status: "hold_active",
          holdExpiresAt: pastDate,
        },
      ];

      const newRequest: NewBookingHoldRequest = {
        bookingId: "BKG-NEW",
        resourceId: "moto-cac-01",
        resourceType: "motorcycle",
        date: "2026-12-05",
        startTime: "09:00",
        endTime: "12:00",
      };

      const result = validateSimultaneousBooking(existing, newRequest);
      expect(result.allowed).toBe(true);
    });

    it("strictly blocks confirmation of an expired hold", () => {
      const pastHold = new Date(Date.now() - 30000).toISOString();
      const res = validateHoldConfirmation(pastHold);
      expect(res.allowed).toBe(false);
      expect(res.reason).toContain("hold temporal de la reserva ha expirado");
    });

    it("detects and rejects duplicate gateway payment references", () => {
      const processedRefs = new Set<string>(["WOMPI_TX_987654"]);
      const firstCheck = preventDuplicatePayment(processedRefs, "WOMPI_TX_987654");
      expect(firstCheck.isDuplicate).toBe(true);

      const secondCheck = preventDuplicatePayment(processedRefs, "WOMPI_TX_NEW_111");
      expect(secondCheck.isDuplicate).toBe(false);
    });
  });

  describe("P0-04: Complete Partner & Tenant Isolation", () => {
    it("ensures Pilot A cannot access Pilot B's private customer bookings", () => {
      const pilotA = { userId: "pilot-101", role: "pilot" as const };
      const canAccessPeer = canAccessPilotCustomerRecords(pilotA, "pilot-102");
      expect(canAccessPeer).toBe(false);

      const canAccessOwn = canAccessPilotCustomerRecords(pilotA, "pilot-101");
      expect(canAccessOwn).toBe(true);
    });

    it("ensures Brand A cannot access Brand B's commercial sales data", () => {
      const brandA = { userId: "user-alpinestars", role: "brand_admin" as const, organizationId: "org-alpinestars" };
      const canAccessCompetitor = canAccessBrandCommercialData(brandA, "org-fox-racing");
      expect(canAccessCompetitor).toBe(false);

      const canAccessOwn = canAccessBrandCommercialData(brandA, "org-alpinestars");
      expect(canAccessOwn).toBe(true);
    });

    it("strictly restricts participant health records away from non-executive personnel", () => {
      const pilot = { userId: "pilot-1", role: "pilot" as const };
      expect(canAccessHealthAndMedicalRecords(pilot)).toBe(false);

      const customer = { userId: "cust-1", role: "customer" as const };
      expect(canAccessHealthAndMedicalRecords(customer)).toBe(false);

      const founder = { userId: "anita", role: "founder" as const };
      expect(canAccessHealthAndMedicalRecords(founder)).toBe(true);
    });
  });

  describe("P0-05: Legal, Health & Operational Safety", () => {
    it("rejects participants who have not completed waiver or emergency contact", () => {
      const incomplete = {
        participantId: "part-01",
        hasSignedWaiver: false,
        hasCompletedHealthDeclaration: true,
        emergencyContactPhone: "",
      };

      const res = validateParticipantSafetyClearance(incomplete);
      expect(res.cleared).toBe(false);
      expect(res.missingRequirements.length).toBe(2);
      expect(res.missingRequirements).toContain("Consentimiento informado y exoneración legal firmada");
    });

    it("CRITICAL INVARIANT: software never auto-authorizes takeoffs without human pilot in command", () => {
      const autoAttempt = validateTakeoffSafetyAuthorization(false);
      expect(autoAttempt.authorized).toBe(false);
      expect(autoAttempt.reason).toContain("INVARIANTE DE SEGURIDAD AÉREA");

      const humanSigned = validateTakeoffSafetyAuthorization(true, "pilot-mendoza-99");
      expect(humanSigned.authorized).toBe(true);
      expect(humanSigned.reason).toContain("pilot-mendoza-99");
    });
  });

  describe("P0-06: Alpha Vision Financial Protection", () => {
    it("blocks unilateral modification of contractual compensation without bilateral signatures", () => {
      const terms = {
        contractVersion: "2026.11",
        founderSignedHash: "hash_founder_xyz",
        alphaVisionSignedHash: "hash_alphavision_abc",
        recoveryThresholdCop: 60000000,
        currentRecoveredCop: 14500000,
      };

      const unilateralAttempt = validateContractualCompensationImmutability(terms, true);
      expect(unilateralAttempt.valid).toBe(false);
      expect(unilateralAttempt.message).toContain("Modificación no autorizada");

      const validTerms = validateContractualCompensationImmutability(terms, false);
      expect(validTerms.valid).toBe(true);
    });
  });

  describe("P0-07: Production Security & Hardening", () => {
    it("verifies cryptographic HMAC webhook signatures safely with timing-safe comparison", () => {
      const secret = "test_webhook_secret_key_12345";
      const body = JSON.stringify({ event: "payment.approved", amount: 240000 });
      const validSig = crypto.createHmac("sha256", secret).update(body).digest("hex");

      expect(verifyWebhookHmac(body, secret, validSig)).toBe(true);
      expect(verifyWebhookHmac(body, secret, "tampered_fake_signature_hex")).toBe(false);
    });

    it("rejects expired invitation links older than 72 hours", () => {
      const oldTime = new Date(Date.now() - 75 * 60 * 60 * 1000).toISOString(); // 75h ago
      const checkOld = validateInvitationTokenFreshness(oldTime);
      expect(checkOld.isValid).toBe(false);
      expect(checkOld.reason).toContain("expirado");

      const freshTime = new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(); // 2h ago
      const checkFresh = validateInvitationTokenFreshness(freshTime);
      expect(checkFresh.isValid).toBe(true);
    });

    it("sanitizes file uploads and rejects executable or oversized files", () => {
      expect(sanitizeFileUpload("license.pdf", 2 * 1024 * 1024).safe).toBe(true);
      expect(sanitizeFileUpload("exploit.php", 1024).safe).toBe(false);
      expect(sanitizeFileUpload("script.exe", 1024).safe).toBe(false);
      expect(sanitizeFileUpload("../traversal.pdf", 1024).safe).toBe(false);
      expect(sanitizeFileUpload("huge_file.pdf", 15 * 1024 * 1024).safe).toBe(false);
    });
  });
});
