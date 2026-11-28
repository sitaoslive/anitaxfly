/**
 * RIDE OR FLY — FOUNDER BUSINESS LAUNCH STUDIO ENGINE (MASTER PROMPT 14)
 * Cero a Cien × Skyfly × Alpha Vision Method LLC
 * 
 * Reusable dynamic onboarding architecture, scoped collaborative delegation,
 * intelligent catalog extraction, content completeness guardian, and dual launch gates.
 */

// ==========================================
// 1. MODULE & ONBOARDING STATE DEFINITION
// ==========================================

export type OnboardingSpace =
  | "configuracion"
  | "equipo"
  | "plataforma"
  | "alpha_vision"
  | "lanzamiento";

export type OnboardingModuleId =
  | "empresa"
  | "marcas"
  | "ride"
  | "fly"
  | "tours"
  | "equipo"
  | "recursos"
  | "tienda"
  | "partners"
  | "membresias"
  | "comercial"
  | "legal"
  | "pagos"
  | "canales"
  | "website"
  | "lanzamiento";

export type ModuleStatus =
  | "sin_comenzar"
  | "en_progreso"
  | "guardado"
  | "pendiente_informacion"
  | "pendiente_revision"
  | "requiere_cambios"
  | "aprobado"
  | "configurado"
  | "verificado"
  | "no_aplica";

export interface OnboardingModuleState {
  id: OnboardingModuleId;
  title: string;
  category: "core" | "operations" | "commercial" | "compliance" | "growth";
  isMandatory: boolean;
  status: ModuleStatus;
  completionScore: number; // 0 to 100
  lastSavedAt?: string;
  assignedDelegateEmail?: string;
  blockingReason?: string;
}

export interface FounderOnboardingInstance {
  instanceId: string;
  founderName: string;
  businessName: string;
  currentSpace: OnboardingSpace;
  modules: Record<OnboardingModuleId, OnboardingModuleState>;
  lastSavedAt: string;
  businessLaunchApproved: boolean;
  businessApprovalTimestamp?: string;
  technicalGateApproved: boolean;
  technicalApprovalTimestamp?: string;
}

// ==========================================
// 2. REAL PROGRESS CALCULATION (SECTION 06)
// ==========================================

/**
 * Calculates genuine mathematical progress based on mandatory module completion,
 * avoiding arbitrary or hardcoded completion figures.
 */
export function calculateOnboardingProgress(
  modules: Record<OnboardingModuleId, OnboardingModuleState>
): {
  overallPercentage: number;
  mandatoryCompletedCount: number;
  mandatoryTotalCount: number;
  isReadyForLaunchReview: boolean;
} {
  const moduleList = Object.values(modules);
  const mandatoryModules = moduleList.filter((m) => m.isMandatory);

  if (mandatoryModules.length === 0) {
    return { overallPercentage: 100, mandatoryCompletedCount: 0, mandatoryTotalCount: 0, isReadyForLaunchReview: true };
  }

  const completedMandatory = mandatoryModules.filter(
    (m) => m.status === "aprobado" || m.status === "configurado" || m.status === "verificado"
  );

  const totalScore = moduleList.reduce((acc, curr) => acc + curr.completionScore, 0);
  const overallPercentage = Math.round(totalScore / moduleList.length);

  const isReadyForLaunchReview = completedMandatory.length === mandatoryModules.length;

  return {
    overallPercentage,
    mandatoryCompletedCount: completedMandatory.length,
    mandatoryTotalCount: mandatoryModules.length,
    isReadyForLaunchReview,
  };
}

// ==========================================
// 3. COLLABORATIVE TASK DELEGATION (SECTION 21 & 46)
// ==========================================

export type DelegateRole =
  | "accountant"
  | "academy_manager"
  | "operations_manager"
  | "pilot"
  | "designer"
  | "legal_adviser"
  | "commercial_manager";

export interface DelegationInvite {
  inviteId: string;
  delegateName: string;
  delegateEmail: string;
  delegateRole: DelegateRole;
  assignedModules: OnboardingModuleId[];
  invitedBy: string;
  expiresAt: string;
  status: "pending" | "accepted" | "revoked";
}

/**
 * Creates a securely scoped delegation invite.
 * Ensures a delegate (e.g. lawyer, designer, accountant) CANNOT access unrelated modules.
 */
export function createDelegationInvite(
  delegateName: string,
  delegateEmail: string,
  delegateRole: DelegateRole,
  assignedModules: OnboardingModuleId[],
  invitedBy = "Anita (Fundadora)"
): DelegationInvite {
  const expires = new Date();
  expires.setDate(expires.getDate() + 7); // 7-day expiration

  return {
    inviteId: `inv-del-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    delegateName,
    delegateEmail,
    delegateRole,
    assignedModules,
    invitedBy,
    expiresAt: expires.toISOString(),
    status: "pending",
  };
}

/**
 * Validates whether a delegate has permission to view/edit a specific module.
 */
export function validateDelegatedAccess(
  invite: DelegationInvite,
  targetModuleId: OnboardingModuleId
): boolean {
  if (invite.status !== "accepted" && invite.status !== "pending") return false;
  if (new Date(invite.expiresAt) < new Date()) return false;
  return invite.assignedModules.includes(targetModuleId);
}

// ==========================================
// 4. INTELLIGENT ASSISTED IMPORT (SECTION 08)
// ==========================================

export interface ExtractedCourseProposal {
  courseName: string;
  estimatedPriceCop: number;
  durationHours: number;
  modality: "in_person" | "hybrid" | "online";
  confidenceScore: number; // 0 to 1
  requiresConfirmation: boolean;
}

/**
 * Parses unstructured or semi-structured brochure/price list text into verified catalog proposals.
 * Never silently saves: always flags for founder confirmation before entering canonical DB.
 */
export function extractStructuredCatalogFromText(rawText: string): ExtractedCourseProposal[] {
  const lines = rawText.split("\n");
  const proposals: ExtractedCourseProposal[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    // Detect currency or price patterns e.g. "$620.000", "620000", "$4.400.000"
    const priceMatch = trimmed.match(/\$?(\d{1,3}(?:\.\d{3})*|\d+)(?:\s*(?:COP|pesos))?/i);
    let priceCop = 0;
    if (priceMatch) {
      const cleanNum = priceMatch[1].replace(/\./g, "");
      priceCop = parseInt(cleanNum, 10);
    }

    // Clean title
    const titleCandidate = trimmed
      .replace(/\$?(\d{1,3}(?:\.\d{3})*|\d+)(?:\s*(?:COP|pesos))?/i, "")
      .replace(/[-–:]/g, "")
      .trim();

    if (titleCandidate.length > 3 && priceCop > 10000) {
      proposals.push({
        courseName: titleCandidate,
        estimatedPriceCop: priceCop,
        durationHours: titleCandidate.toLowerCase().includes("programa") ? 20 : 4,
        modality: "in_person",
        confidenceScore: 0.88,
        requiresConfirmation: true, // Anita must explicitly approve
      });
    }
  }

  return proposals;
}

// ==========================================
// 5. CONTENT COMPLETENESS GUARDIAN (SECTION 34)
// ==========================================

export interface ContentIssue {
  moduleId: OnboardingModuleId;
  field: string;
  severity: "blocker" | "warning";
  friendlyMessage: string;
  actionRoute: string;
}

/**
 * Audits company configuration to provide human-friendly, actionable feedback without stack traces.
 */
export function evaluateContentCompleteness(state: {
  legalName?: string;
  nit?: string;
  hasLogo?: boolean;
  coursesCount: number;
  flightsCount: number;
  voladerosCount: number;
  hasLegalConsent?: boolean;
  hasBankInfo?: boolean;
}): {
  isLaunchReady: boolean;
  issues: ContentIssue[];
} {
  const issues: ContentIssue[] = [];

  if (!state.legalName || !state.nit) {
    issues.push({
      moduleId: "empresa",
      field: "nit",
      severity: "blocker",
      friendlyMessage: "Tu empresa necesita Razón Social y NIT oficial para habilitar pagos bancarios.",
      actionRoute: "/onboarding/founder?tab=empresa",
    });
  }

  if (!state.hasLogo) {
    issues.push({
      moduleId: "marcas",
      field: "logo",
      severity: "warning",
      friendlyMessage: "Aún no has subido el logo oficial de Cero a Cien o Skyfly.",
      actionRoute: "/onboarding/founder?tab=marcas",
    });
  }

  if (state.coursesCount === 0) {
    issues.push({
      moduleId: "ride",
      field: "courses",
      severity: "blocker",
      friendlyMessage: "Cero a Cien requiere al menos un curso o experiencia activo para recibir estudiantes.",
      actionRoute: "/onboarding/founder?tab=ride",
    });
  }

  if (state.flightsCount === 0 || state.voladerosCount === 0) {
    issues.push({
      moduleId: "fly",
      field: "voladeros",
      severity: "blocker",
      friendlyMessage: "Skyfly necesita al menos un voladero verificado y un paquete de vuelo tándem.",
      actionRoute: "/onboarding/founder?tab=fly",
    });
  }

  if (!state.hasLegalConsent) {
    issues.push({
      moduleId: "legal",
      field: "informed_consent",
      severity: "blocker",
      friendlyMessage: "Es indispensable publicar los Términos y el Consentimiento Informado antes de vender.",
      actionRoute: "/onboarding/founder?tab=legal",
    });
  }

  const blockers = issues.filter((i) => i.severity === "blocker");
  return {
    isLaunchReady: blockers.length === 0,
    issues,
  };
}

// ==========================================
// 6. DUAL LAUNCH GATES (SECTION 39 & 40)
// ==========================================

export interface DualLaunchGateEvaluation {
  canGoLive: boolean;
  businessGateApproved: boolean;
  technicalGateApproved: boolean;
  activeBlockers: string[];
}

/**
 * Enforces strict separation between Business Approval (Anita) and Technical Release Approval (Alpha Vision).
 * Both must be true for production commercial transaction activation.
 */
export function evaluateDualLaunchGates(
  businessApproval: boolean,
  technicalApproval: boolean,
  unresolvedIssues: ContentIssue[]
): DualLaunchGateEvaluation {
  const blockers: string[] = [];

  if (!businessApproval) {
    blockers.push("Aprobación comercial de la fundadora (Anita) pendiente.");
  }

  if (!technicalApproval) {
    blockers.push("Verificación de compuerta técnica (Alpha Vision Method) pendiente.");
  }

  const criticalIssues = unresolvedIssues.filter((i) => i.severity === "blocker");
  if (criticalIssues.length > 0) {
    blockers.push(`Existen ${criticalIssues.length} requisitos obligatorios de contenido sin completar.`);
  }

  return {
    canGoLive: businessApproval && technicalApproval && criticalIssues.length === 0,
    businessGateApproved: businessApproval,
    technicalGateApproved: technicalApproval,
    activeBlockers: blockers,
  };
}
