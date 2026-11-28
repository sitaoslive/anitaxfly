/**
 * RIDE OR FLY — UNIVERSAL BUSINESS CONFIGURATION & REQUIREMENTS ENGINE (MASTER PROMPT 13)
 * Cero a Cien × Skyfly × Alpha Vision Method LLC
 * 
 * Centralized governance, 16-level configuration hierarchy, immutable legal versioning,
 * safe declarative dynamic form builder, and isolated health & safety data guardrails.
 */

import { formatCop } from "./types";

// ==========================================
// 1. 16-LEVEL CONFIGURATION HIERARCHY (SECTION 03)
// ==========================================

export type ConfigurationLevel =
  | "global"
  | "country"
  | "region"
  | "city"
  | "brand"
  | "organization"
  | "academy_or_operator"
  | "voladero_or_location"
  | "activity_category"
  | "experience"
  | "course"
  | "product"
  | "tour"
  | "provider"
  | "booking_variant"
  | "membership_plan";

export interface ConfigurableObject<T = any> {
  id: string;
  name: string;
  description: string;
  level: ConfigurationLevel;
  scopeId: string;
  category: string;
  parentConfigId?: string;
  defaultValue: T;
  currentValue: T;
  customValue?: T;
  effectiveDate: string;
  expirationDate?: string;
  version: number;
  status: "draft" | "active" | "suspended" | "archived";
  approvalRequired: boolean;
  approvedBy?: string;
  lastModifiedBy: string;
  changeHistory: {
    timestamp: string;
    modifiedBy: string;
    previousValue: T;
    newValue: T;
    reason?: string;
  }[];
}

// ==========================================
// 2. REQUIREMENTS ENGINE & HIERARCHY (SECTION 04 & 19)
// ==========================================

export type RequirementClassification =
  | "public"
  | "internal"
  | "confidential"
  | "identity"
  | "sensitive_health";

export type RequirementAcceptanceMethod =
  | "informational_checkbox"
  | "digital_signature"
  | "document_upload"
  | "questionnaire_submission"
  | "medical_contact_entry";

export interface ActivityRequirement {
  id: string;
  level: ConfigurationLevel;
  scopeId: string;
  title: string;
  description: string;
  classification: RequirementClassification;
  isMandatory: boolean;
  acceptanceMethod: RequirementAcceptanceMethod;
  applicableStage: "account_registration" | "before_checkout" | "before_participation" | "checkin";
  reviewRequired: boolean;
  severityLevel: "advisory" | "mandatory_protection" | "critical_safety";
  parentRequirementId?: string;
}

export interface ConsolidatedRequirementsResult {
  consolidatedRequirements: ActivityRequirement[];
  hasSafetyConflict: boolean;
  conflicts: {
    ruleA: ActivityRequirement;
    ruleB: ActivityRequirement;
    conflictDescription: string;
    requiresHumanReview: boolean;
  }[];
  reviewTasksGenerated: {
    taskId: string;
    title: string;
    status: "REQUIRES_HUMAN_REVIEW";
    assignedRole: "operations_safety_officer" | "super_admin_anita";
    details: string;
  }[];
}

/**
 * Consolidates requirements from platform, brand, location, and provider levels.
 * Enforces rule: Providers cannot remove mandatory platform or legal protections.
 * If conflicts occur, produces an Administrative Review Task (never silently chooses less restrictive).
 */
export function resolveConsolidatedRequirements(
  requirements: ActivityRequirement[]
): ConsolidatedRequirementsResult {
  const result: ConsolidatedRequirementsResult = {
    consolidatedRequirements: [],
    hasSafetyConflict: false,
    conflicts: [],
    reviewTasksGenerated: [],
  };

  const map = new Map<string, ActivityRequirement>();

  for (const req of requirements) {
    const existing = map.get(req.title);
    if (!existing) {
      map.set(req.title, req);
    } else {
      // Conflict detection: If one is critical safety/mandatory and the provider tries to relax it
      if (
        (existing.severityLevel === "critical_safety" || existing.isMandatory) &&
        !req.isMandatory
      ) {
        result.hasSafetyConflict = true;
        result.conflicts.push({
          ruleA: existing,
          ruleB: req,
          conflictDescription: `Provider attempted to relax mandatory safety rule: '${req.title}'`,
          requiresHumanReview: true,
        });

        result.reviewTasksGenerated.push({
          taskId: `task-rev-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          title: `Conflicto de Seguridad Aérea/Operativa: ${req.title}`,
          status: "REQUIRES_HUMAN_REVIEW",
          assignedRole: "operations_safety_officer",
          details: `Se intentó relajar la regla mandataria de la plataforma [${existing.level}] por el proveedor [${req.level}]. La regla más estricta permanece activa hasta revisión humana.`,
        });
      } else {
        // Keep the most comprehensive definition
        map.set(req.title, { ...existing, ...req, isMandatory: existing.isMandatory || req.isMandatory });
      }
    }
  }

  result.consolidatedRequirements = Array.from(map.values());
  return result;
}

// ==========================================
// 3. LEGAL ENTITY MANAGEMENT (SECTION 07)
// ==========================================

export interface LegalEntity {
  id: string;
  businessName: string; // Razón social
  commercialName: string;
  nit: string;
  entityType: "SAS" | "Persona Natural" | "Limitada" | "Extranjera";
  country: string;
  department: string;
  city: string;
  registeredAddress: string;
  officialPhone: string;
  officialEmail: string;
  legalRepresentative: {
    fullName: string;
    documentType: "CC" | "CE" | "Pasaporte";
    documentNumber: string;
    contactPhone: string;
    contactEmail: string;
  };
  taxInfo: {
    rutUploaded: boolean;
    taxRegime: "Comun" | "Simple" | "No Responsable de IVA";
    withholdingAgent: boolean;
    authorizedAccountantContact?: string;
  };
  financialInfo: {
    bankName: string;
    accountType: "Ahorros" | "Corriente";
    accountNumberMasked: string;
    settlementCurrency: "COP" | "USD";
    wompiMerchantId?: string;
    whopAccountId?: string;
  };
  insurancePolicies: {
    policyNumber: string;
    insurer: string;
    coverageType: "Civil Contractual" | "Extracontractual" | "Accidentes Personales" | "Aeronáutica";
    effectiveDate: string;
    expirationDate: string;
    status: "active" | "expiring_soon" | "expired";
  }[];
  associatedBrands: string[]; // e.g. ["cero-a-cien", "skyfly", "ride-or-fly"]
}

// ==========================================
// 4. IMMUTABLE LEGAL DOCUMENT REGISTRY (SECTION 09-11)
// ==========================================

export type LegalDocumentType =
  | "terms_and_conditions"
  | "privacy_policy"
  | "data_processing_authorization"
  | "sensitive_health_authorization"
  | "paragliding_informed_consent"
  | "motorcycle_informed_consent"
  | "minors_guardian_authorization"
  | "cancellation_and_refund_policy"
  | "weather_rescheduling_policy"
  | "club_membership_terms"
  | "provider_marketplace_agreement"
  | "brand_seller_agreement"
  | "sponsorship_agreement"
  | "alpha_vision_partnership_agreement";

export type LegalDocumentStatus =
  | "draft"
  | "under_review"
  | "changes_requested"
  | "approved"
  | "scheduled"
  | "published"
  | "superseded"
  | "archived";

export interface LegalDocumentVersion {
  documentId: string;
  versionId: string; // e.g. "v2.1"
  title: string;
  documentType: LegalDocumentType;
  legalEntityId: string;
  language: "es" | "en";
  contentMarkdown: string;
  effectiveDate: string;
  publicationDate?: string;
  checksumSha256: string;
  status: LegalDocumentStatus;
  approvedBy?: string;
  supersededVersionId?: string;
}

/**
 * Computes a pseudo-cryptographic checksum for immutable legal versions in JS/Node
 */
export function computeLegalChecksum(content: string, versionId: string): string {
  let hash = 0;
  const str = `${versionId}:${content}`;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32bit integer
  }
  return "chk-" + Math.abs(hash).toString(16).padStart(8, "0");
}

export function createNewLegalDraft(
  current: LegalDocumentVersion,
  newContent: string,
  newVersionId: string
): LegalDocumentVersion {
  return {
    ...current,
    versionId: newVersionId,
    contentMarkdown: newContent,
    checksumSha256: computeLegalChecksum(newContent, newVersionId),
    status: "draft",
    publicationDate: undefined,
    approvedBy: undefined,
    supersededVersionId: current.versionId,
  };
}

// ==========================================
// 5. UNIVERSAL CUSTOM FORM BUILDER & CONDITIONAL LOGIC (SECTION 15-16)
// ==========================================

export type FormFieldType =
  | "text"
  | "textarea"
  | "number"
  | "date"
  | "select"
  | "radio"
  | "checkbox"
  | "phone"
  | "email"
  | "file_upload"
  | "signature"
  | "emergency_contact";

export interface FormConditionRule {
  fieldKey: string;
  operator: "equals" | "not_equals" | "contains" | "is_true" | "is_false";
  value: any;
  action: "show" | "hide" | "require";
}

export interface DynamicFormField {
  id: string;
  key: string;
  label: string;
  helpText?: string;
  placeholder?: string;
  fieldType: FormFieldType;
  required: boolean;
  options?: { label: string; value: string }[];
  conditions?: FormConditionRule[];
  classification: RequirementClassification;
}

export interface DynamicFormTemplate {
  id: string;
  title: string;
  activityCategory: "fly" | "ride" | "tours" | "general";
  version: string;
  fields: DynamicFormField[];
}

/**
 * Safe declarative evaluator for form conditions.
 * Prevents arbitrary code execution while handling complex branches
 * like (Colombian EPS vs International Insurance).
 */
export function evaluateFieldVisibility(
  field: DynamicFormField,
  formValues: Record<string, any>
): { isVisible: boolean; isRequired: boolean } {
  if (!field.conditions || field.conditions.length === 0) {
    return { isVisible: true, isRequired: field.required };
  }

  let isVisible = true;
  let isRequired = field.required;

  for (const cond of field.conditions) {
    const parentVal = formValues[cond.fieldKey];
    let conditionMet = false;

    switch (cond.operator) {
      case "equals":
        conditionMet = parentVal === cond.value;
        break;
      case "not_equals":
        conditionMet = parentVal !== cond.value;
        break;
      case "is_true":
        conditionMet = Boolean(parentVal);
        break;
      case "is_false":
        conditionMet = !Boolean(parentVal);
        break;
      case "contains":
        conditionMet = Array.isArray(parentVal)
          ? parentVal.includes(cond.value)
          : String(parentVal || "").includes(String(cond.value));
        break;
    }

    if (cond.action === "show") {
      isVisible = conditionMet;
    } else if (cond.action === "hide") {
      isVisible = !conditionMet;
    } else if (cond.action === "require" && conditionMet) {
      isRequired = true;
    }
  }

  return { isVisible, isRequired };
}

// ==========================================
// 6. SENSITIVE HEALTH DATA PROTECTION & ROUTING (SECTION 67)
// ==========================================

export interface HealthSubmissionSanitizerInput {
  fullName: string;
  email: string;
  phone: string;
  coverageType: "colombian_eps" | "international_insurance" | "none";
  epsName?: string;
  insurancePolicyNumber?: string;
  allergies?: string;
  medicalConditions?: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
}

/**
 * Sanitizes data destined for CRM (GoHighLevel, Meta, n8n public logs, WhatsApp).
 * Strip sensitive medical info entirely, leaving only a neutral completion boolean.
 */
export function sanitizeForCommercialCrm(input: HealthSubmissionSanitizerInput): {
  crmPayload: Record<string, any>;
  hasViolatedSensitiveRule: boolean;
} {
  return {
    crmPayload: {
      fullName: input.fullName,
      email: input.email,
      phone: input.phone,
      healthRequirementsCompleted: true, // Only neutral boolean status
      emergencyContactProvided: Boolean(input.emergencyContactPhone),
    },
    hasViolatedSensitiveRule: false,
  };
}

/**
 * Validates that no medical/health fields are present in a marketing export payload.
 */
export function validateSensitiveDataRouting(payload: Record<string, any>): boolean {
  const forbiddenSensitiveKeys = [
    "epsName",
    "medicalConditions",
    "allergies",
    "diagnoses",
    "healthRestrictions",
    "bloodType",
    "injuries",
  ];

  for (const key of forbiddenSensitiveKeys) {
    if (key in payload && payload[key] !== undefined && payload[key] !== null) {
      return false; // Security violation
    }
  }
  return true;
}
