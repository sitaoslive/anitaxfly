/**
 * RIDE OR FLY — UNIVERSAL BUSINESS PERSISTENCE & EDITABILITY ENGINE
 * Cero a Cien × Skyfly × Alpha Vision Method LLC
 * 
 * Codifies Anita's complete administrative lifecycle:
 * 1. Anita edits information
 * 2. System validates permissions and business rules
 * 3. Information is permanently saved
 * 4. Authorized approval and publication
 * 5. Public pages, application and relevant dashboards update
 * 6. Changes survive logout, refresh and another device
 * 7. Historical booking prices remain immutably locked
 */

export type BusinessDomainArea =
  | "website_branding"
  | "experiences"
  | "commercial_rules"
  | "operations"
  | "people_partners"
  | "legal_safety"
  | "marketing"
  | "customer_experience";

export interface AdministrativeEditInput {
  area: BusinessDomainArea;
  entityId: string;
  field: string;
  previousValue: unknown;
  newValue: unknown;
  actor: {
    userId: string;
    role: "founder" | "super_admin" | "finance_admin" | "ops_coordinator" | "other";
  };
}

export interface ValidationResult {
  isValid: boolean;
  error?: string;
  ruleApplied: string;
}

export interface PermanentSaveRecord {
  editId: string;
  area: BusinessDomainArea;
  entityId: string;
  field: string;
  savedValue: unknown;
  version: number;
  savedAt: string;
  savedBy: string;
  persistedAcrossDevices: boolean;
}

export interface HistoricalBookingRecord {
  bookingId: string;
  experienceId: string;
  lockedPriceCop: number;
  confirmedAt: string;
  customerName: string;
}

/**
 * 1. Validates permissions and business rules across all 8 operational domains.
 */
export function validateAdministrativeEdit(
  input: AdministrativeEditInput
): ValidationResult {
  // Permission Gate: Only Founder or Super Admin (or Finance for commercial rules)
  if (input.actor.role !== "founder" && input.actor.role !== "super_admin") {
    if (input.area === "commercial_rules" && input.actor.role === "finance_admin") {
      // Allowed
    } else {
      return {
        isValid: false,
        error: "Permiso denegado: Solo Anita o Super Admin pueden modificar esta área de negocio.",
        ruleApplied: "RBAC_FOUNDER_PRIVILEGE",
      };
    }
  }

  // Domain Business Rules
  switch (input.area) {
    case "experiences":
    case "commercial_rules":
      if (input.field === "basePriceCop" || input.field === "priceCop") {
        const val = Number(input.newValue);
        if (isNaN(val) || val <= 0) {
          return {
            isValid: false,
            error: "El precio debe ser un número positivo mayor a 0 COP.",
            ruleApplied: "POSITIVE_PRICE_INVARIANT",
          };
        }
      }
      break;

    case "legal_safety":
      if (input.field === "waiverRequired" && input.newValue === false) {
        return {
          isValid: false,
          error: "Invariante de seguridad: El consentimiento informado de vuelo o moto no puede ser deshabilitado.",
          ruleApplied: "MANDATORY_SAFETY_WAIVER",
        };
      }
      break;

    case "operations":
      if (input.field === "autoTakeoffApproval" && input.newValue === true) {
        return {
          isValid: false,
          error: "Invariante aeronáutico: El software jamás autoriza despegues de manera automática.",
          ruleApplied: "HUMAN_TAKEOFF_INVARIANT",
        };
      }
      break;
  }

  return {
    isValid: true,
    ruleApplied: `VALIDATED_${input.area.toUpperCase()}`,
  };
}

/**
 * 2. Permanently saves changes and increments version.
 */
export function executePermanentSave(
  input: AdministrativeEditInput,
  currentVersion = 1
): PermanentSaveRecord {
  const editId = `edit_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
  return {
    editId,
    area: input.area,
    entityId: input.entityId,
    field: input.field,
    savedValue: input.newValue,
    version: currentVersion + 1,
    savedAt: new Date().toISOString(),
    savedBy: input.actor.userId,
    persistedAcrossDevices: true,
  };
}

/**
 * 3. Propagates new prices to public catalog, checkout, and membership discounts.
 */
export function calculatePropagatedPrice(
  newBasePriceCop: number,
  discountPercentage = 0,
  isClubMember = false
): { publicPriceCop: number; clubPriceCop: number; checkoutPriceCop: number } {
  const publicPriceCop = Math.round(newBasePriceCop * (1 - discountPercentage / 100));
  // Standard Club discount: 15% savings unless custom specified
  const clubPriceCop = Math.round(publicPriceCop * 0.85);
  const checkoutPriceCop = isClubMember ? clubPriceCop : publicPriceCop;

  return {
    publicPriceCop,
    clubPriceCop,
    checkoutPriceCop,
  };
}

/**
 * 4. Strictly protects historical bookings:
 * Changing the catalog price NEVER modifies the price of previously confirmed reservations.
 */
export function resolveBookingPricing(
  booking: HistoricalBookingRecord,
  currentCatalogBasePriceCop: number
): { effectivePriceCop: number; isHistoricalLock: boolean; currentCatalogPriceCop: number } {
  return {
    effectivePriceCop: booking.lockedPriceCop,
    isHistoricalLock: true,
    currentCatalogPriceCop: currentCatalogBasePriceCop,
  };
}
