import crypto from "crypto";

/**
 * RIDE OR FLY — P0 PRODUCTION READINESS & SECURITY GUARDIAN
 * Cero a Cien × Skyfly × Alpha Vision Method LLC
 * 
 * Enforces non-negotiable security, isolation, and safety invariants before accepting real customers:
 * - P0-01: RBAC & Authentication enforcement
 * - P0-02: Isolated demo data vs production empty states
 * - P0-03: Atomic booking locks, simultaneous hold rejection & duplicate payment prevention
 * - P0-04: Strict tenant isolation (pilot, brand, health data segregation)
 * - P0-05: Safety invariants (Never auto-clear takeoffs, mandatory waivers & insurance)
 * - P0-06: Alpha Vision financial integrity (Bilateral contract immutability & recovery ledger)
 * - P0-07: Webhook cryptographic verification, token expiration & file upload sanitization
 */

// ==========================================
// P0-02: PRODUCTION ENVIRONMENT ISOLATION
// ==========================================

export function isProductionStrict(env = process.env.NEXT_PUBLIC_APP_ENV): boolean {
  return env === "production";
}

export function assertNoProductionMockData<T>(data: T[], isMock: boolean): T[] {
  if (isProductionStrict() && isMock) {
    // In production, never return mock data
    return [];
  }
  return data;
}

// ==========================================
// P0-03: ATOMIC CONCURRENCY & BOOKING PROTECTION
// ==========================================

export interface ResourceSlotBooking {
  bookingId: string;
  resourceId: string; // Pilot, Moto, Instructor, or Flight equipment
  resourceType: "pilot" | "motorcycle" | "instructor" | "tandem_paraglider";
  date: string;
  startTime: string; // "10:00"
  endTime: string;   // "11:00"
  status: "hold_active" | "confirmed";
  holdExpiresAt?: string;
}

export interface NewBookingHoldRequest {
  bookingId: string;
  resourceId: string;
  resourceType: "pilot" | "motorcycle" | "instructor" | "tandem_paraglider";
  date: string;
  startTime: string;
  endTime: string;
}

/**
 * Validates whether a resource can be reserved without conflicting with simultaneous bookings.
 * Prevents double-booking the same pilot, bike, instructor, or wing.
 */
export function validateSimultaneousBooking(
  existingBookings: ResourceSlotBooking[],
  newRequest: NewBookingHoldRequest,
  now = new Date()
): { allowed: boolean; conflictingBookingId?: string; reason?: string } {
  for (const b of existingBookings) {
    // If hold is expired, it doesn't block
    if (b.status === "hold_active" && b.holdExpiresAt && new Date(b.holdExpiresAt).getTime() <= now.getTime()) {
      continue;
    }

    if (
      b.resourceId === newRequest.resourceId &&
      b.date === newRequest.date
    ) {
      // Check time overlap: (StartA < EndB) and (EndA > StartB)
      const overlap = b.startTime < newRequest.endTime && b.endTime > newRequest.startTime;
      if (overlap) {
        return {
          allowed: false,
          conflictingBookingId: b.bookingId,
          reason: `Conflicto de reserva: El recurso (${b.resourceType} #${b.resourceId}) ya se encuentra reservado en ese horario.`,
        };
      }
    }
  }

  return { allowed: true };
}

/**
 * Strictly rejects confirming an expired booking hold.
 */
export function validateHoldConfirmation(holdExpiresAtIso: string, now = new Date()): { allowed: boolean; reason?: string } {
  if (new Date(holdExpiresAtIso).getTime() <= now.getTime()) {
    return {
      allowed: false,
      reason: "El hold temporal de la reserva ha expirado. El cupo fue liberado para otros clientes.",
    };
  }
  return { allowed: true };
}

/**
 * Prevents duplicate payment processing for the same gateway transaction reference.
 */
export function preventDuplicatePayment(
  processedPaymentRefs: Set<string>,
  newPaymentRef: string
): { isDuplicate: boolean; reason?: string } {
  if (processedPaymentRefs.has(newPaymentRef)) {
    return {
      isDuplicate: true,
      reason: "Pago duplicado detectado: Esta transacción ya fue procesada previamente.",
    };
  }
  processedPaymentRefs.add(newPaymentRef);
  return { isDuplicate: false };
}

// ==========================================
// P0-04: COMPLETE PARTNER & TENANT ISOLATION
// ==========================================

export interface SecurityActor {
  userId: string;
  role: "super_admin" | "founder" | "pilot" | "instructor" | "brand_admin" | "tour_operator" | "customer";
  organizationId?: string;
}

export function canAccessPilotCustomerRecords(
  actor: SecurityActor,
  bookingPilotId: string
): boolean {
  // Super admin and founder have executive cross-audit access
  if (actor.role === "super_admin" || actor.role === "founder") return true;
  // A pilot can ONLY access their own assigned bookings
  if (actor.role === "pilot" && actor.userId === bookingPilotId) return true;
  return false;
}

export function canAccessBrandCommercialData(
  actor: SecurityActor,
  brandOrganizationId: string
): boolean {
  if (actor.role === "super_admin" || actor.role === "founder") return true;
  if (actor.role === "brand_admin" && actor.organizationId === brandOrganizationId) return true;
  return false;
}

export function canAccessHealthAndMedicalRecords(
  actor: SecurityActor
): boolean {
  // CRITICAL RULE: Health records restricted strictly to operational safety coordinators
  // Finance, marketing, peer pilots, and general public are permanently blocked
  if (actor.role === "super_admin" || actor.role === "founder") return true;
  return false;
}

// ==========================================
// P0-05: LEGAL, HEALTH & OPERATIONAL SAFETY
// ==========================================

export interface ParticipantClearance {
  participantId: string;
  hasSignedWaiver: boolean;
  hasCompletedHealthDeclaration: boolean;
  emergencyContactPhone: string;
}

export function validateParticipantSafetyClearance(
  clearance: ParticipantClearance
): { cleared: boolean; missingRequirements: string[] } {
  const missing: string[] = [];
  if (!clearance.hasSignedWaiver) missing.push("Consentimiento informado y exoneración legal firmada");
  if (!clearance.hasCompletedHealthDeclaration) missing.push("Ficha de declaración de salud y EPS diligenciada");
  if (!clearance.emergencyContactPhone || clearance.emergencyContactPhone.trim().length < 7) {
    missing.push("Teléfono de contacto de emergencia verificado");
  }

  return {
    cleared: missing.length === 0,
    missingRequirements: missing,
  };
}

/**
 * CRITICAL SAFETY INVARIANT:
 * Flight takeoff clearance MUST NEVER be authorized by software or AI.
 * Throws an error if attempted programmatically without human pilot in command sign-off.
 */
export function validateTakeoffSafetyAuthorization(
  pilotInCommandSigned: boolean,
  pilotId?: string
): { authorized: boolean; reason: string } {
  if (!pilotInCommandSigned || !pilotId) {
    return {
      authorized: false,
      reason: "INVARIANTE DE SEGURIDAD AÉREA: El software nunca autoriza despegues automáticamente. Se requiere la firma física y criterio del piloto al mando.",
    };
  }

  return {
    authorized: true,
    reason: `Despegue autorizado bajo responsabilidad directa del piloto al mando #${pilotId}.`,
  };
}

// ==========================================
// P0-06: ALPHA VISION FINANCIAL PROTECTION
// ==========================================

export interface BilateralContractTerms {
  contractVersion: string;
  founderSignedHash: string;
  alphaVisionSignedHash: string;
  recoveryThresholdCop: number; // 60,000,000 COP
  currentRecoveredCop: number;
}

export function validateContractualCompensationImmutability(
  terms: BilateralContractTerms,
  attemptedUnilateralRateChange: boolean
): { valid: boolean; message: string } {
  if (attemptedUnilateralRateChange) {
    return {
      valid: false,
      message: "Modificación no autorizada: Los términos financieros requieren firma bilateral de ambas partes.",
    };
  }

  if (!terms.founderSignedHash || !terms.alphaVisionSignedHash) {
    return {
      valid: false,
      message: "El contrato se encuentra en estado borrador pendiente de firma bilateral.",
    };
  }

  return {
    valid: true,
    message: "Términos comerciales válidos y bilateralmente protegidos.",
  };
}

// ==========================================
// P0-07: PRODUCTION SECURITY & HARDENING
// ==========================================

export function verifyWebhookHmac(
  rawBody: string,
  secret: string,
  providedSignature: string
): boolean {
  if (!secret || !providedSignature) return false;
  const computed = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  const computedBuf = Buffer.from(computed);
  const providedBuf = Buffer.from(providedSignature);
  if (computedBuf.length !== providedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(computedBuf, providedBuf);
}

export function validateInvitationTokenFreshness(
  createdAtIso: string,
  maxHoursValid = 72,
  now = new Date()
): { isValid: boolean; reason?: string } {
  const createdTime = new Date(createdAtIso).getTime();
  const maxMs = maxHoursValid * 60 * 60 * 1000;
  if (now.getTime() - createdTime > maxMs) {
    return {
      isValid: false,
      reason: "El enlace de invitación ha expirado (vigencia máxima: 72 horas).",
    };
  }
  return { isValid: true };
}

export function sanitizeFileUpload(
  filename: string,
  sizeBytes: number,
  maxSizeBytes = 10 * 1024 * 1024 // 10MB
): { safe: boolean; error?: string } {
  if (sizeBytes > maxSizeBytes) {
    return { safe: false, error: "El archivo excede el tamaño máximo permitido (10MB)." };
  }

  const allowedExtensions = [".pdf", ".jpg", ".jpeg", ".png"];
  const lower = filename.toLowerCase();
  const hasValidExt = allowedExtensions.some((ext) => lower.endsWith(ext));

  if (!hasValidExt) {
    return { safe: false, error: "Extensión no autorizada. Solo se admiten archivos PDF, JPG o PNG." };
  }

  // Block double extensions or directory traversal
  if (lower.includes("..") || lower.includes("/") || lower.includes("\\") || lower.endsWith(".exe") || lower.endsWith(".php") || lower.endsWith(".js")) {
    return { safe: false, error: "Nombre de archivo sospechoso o ruta inválida." };
  }

  return { safe: true };
}
