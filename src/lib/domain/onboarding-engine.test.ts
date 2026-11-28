import { describe, it, expect } from "vitest";
import {
  calculateOnboardingProgress,
  OnboardingModuleState,
  OnboardingModuleId,
  createDelegationInvite,
  validateDelegatedAccess,
  extractStructuredCatalogFromText,
  evaluateContentCompleteness,
  evaluateDualLaunchGates,
} from "./onboarding-engine";

describe("Founder Business Launch Studio Engine (Master Prompt 14)", () => {
  it("calculates authentic mathematical progress across mandatory modules", () => {
    const modules: Record<OnboardingModuleId, OnboardingModuleState> = {
      empresa: { id: "empresa", title: "Mi Empresa", category: "core", isMandatory: true, status: "aprobado", completionScore: 100 },
      marcas: { id: "marcas", title: "Mis Marcas", category: "core", isMandatory: true, status: "configurado", completionScore: 100 },
      ride: { id: "ride", title: "RIDE Studio", category: "operations", isMandatory: true, status: "en_progreso", completionScore: 50 },
      fly: { id: "fly", title: "FLY Studio", category: "operations", isMandatory: true, status: "sin_comenzar", completionScore: 0 },
      tours: { id: "tours", title: "Tours", category: "operations", isMandatory: false, status: "sin_comenzar", completionScore: 0 },
      equipo: { id: "equipo", title: "Mi Equipo", category: "operations", isMandatory: true, status: "en_progreso", completionScore: 50 },
      recursos: { id: "recursos", title: "Recursos", category: "operations", isMandatory: false, status: "sin_comenzar", completionScore: 0 },
      tienda: { id: "tienda", title: "Tienda", category: "commercial", isMandatory: false, status: "sin_comenzar", completionScore: 0 },
      partners: { id: "partners", title: "Partners", category: "commercial", isMandatory: false, status: "sin_comenzar", completionScore: 0 },
      membresias: { id: "membresias", title: "Membresías", category: "commercial", isMandatory: true, status: "configurado", completionScore: 100 },
      comercial: { id: "comercial", title: "Comisiones", category: "commercial", isMandatory: true, status: "aprobado", completionScore: 100 },
      legal: { id: "legal", title: "Legal & Seguridad", category: "compliance", isMandatory: true, status: "en_progreso", completionScore: 50 },
      pagos: { id: "pagos", title: "Pagos", category: "compliance", isMandatory: true, status: "en_progreso", completionScore: 50 },
      canales: { id: "canales", title: "Canales", category: "growth", isMandatory: false, status: "sin_comenzar", completionScore: 0 },
      website: { id: "website", title: "Website", category: "growth", isMandatory: true, status: "configurado", completionScore: 100 },
      lanzamiento: { id: "lanzamiento", title: "Lanzamiento", category: "core", isMandatory: true, status: "sin_comenzar", completionScore: 0 },
    };

    const progress = calculateOnboardingProgress(modules);
    expect(progress.overallPercentage).toBeGreaterThan(0);
    expect(progress.overallPercentage).toBeLessThan(100);
    expect(progress.isReadyForLaunchReview).toBe(false);
    expect(progress.mandatoryTotalCount).toBe(11);
    expect(progress.mandatoryCompletedCount).toBe(5);
  });

  it("enforces strict scoped access for collaborative delegation", () => {
    // Invite lawyer for legal module only
    const lawyerInvite = createDelegationInvite(
      "Dra. Natalia Gómez",
      "natalia@asesoresjuridicos.co",
      "legal_adviser",
      ["legal"]
    );

    expect(validateDelegatedAccess(lawyerInvite, "legal")).toBe(true);
    // Must NOT have access to financial commissions or company bank accounts
    expect(validateDelegatedAccess(lawyerInvite, "comercial")).toBe(false);
    expect(validateDelegatedAccess(lawyerInvite, "pagos")).toBe(false);
    expect(validateDelegatedAccess(lawyerInvite, "empresa")).toBe(false);

    // Invite designer for brands and website
    const designerInvite = createDelegationInvite(
      "Carlos Art Director",
      "carlos@designstudio.co",
      "designer",
      ["marcas", "website"]
    );

    expect(validateDelegatedAccess(designerInvite, "marcas")).toBe(true);
    expect(validateDelegatedAccess(designerInvite, "website")).toBe(true);
    expect(validateDelegatedAccess(designerInvite, "legal")).toBe(false);
  });

  it("extracts structured catalog proposals from text and marks confirmation requirement", () => {
    const rawBrochure = `
      CURSOS DE MOTO CERO A CIEN:
      Experiencia Cero a Cien - $620.000 COP
      Programa Cero a Cien con moto propia: $2.600.000
      Experiencia Level Up con moto academia - $530.000
    `;

    const extracted = extractStructuredCatalogFromText(rawBrochure);
    expect(extracted).toHaveLength(3);
    expect(extracted[0].courseName).toBe("Experiencia Cero a Cien");
    expect(extracted[0].estimatedPriceCop).toBe(620000);
    expect(extracted[0].requiresConfirmation).toBe(true);

    expect(extracted[1].courseName).toBe("Programa Cero a Cien con moto propia");
    expect(extracted[1].estimatedPriceCop).toBe(2600000);
  });

  it("audits content completeness and flags critical launch blockers", () => {
    const incompleteState = {
      legalName: "Cero a Cien S.A.S.",
      nit: "901.849.201-4",
      hasLogo: false, // warning
      coursesCount: 0, // blocker
      flightsCount: 2,
      voladerosCount: 1,
      hasLegalConsent: false, // blocker
    };

    const audit = evaluateContentCompleteness(incompleteState);
    expect(audit.isLaunchReady).toBe(false);
    expect(audit.issues).toHaveLength(3);

    const blockers = audit.issues.filter((i) => i.severity === "blocker");
    expect(blockers).toHaveLength(2); // courses and legal consent
  });

  it("enforces independent Dual Launch Gates (Founder Business + Alpha Vision Technical)", () => {
    const unresolvedIssues = [{
      moduleId: "legal" as OnboardingModuleId,
      field: "informed_consent",
      severity: "blocker" as const,
      friendlyMessage: "Falta consentimiento",
      actionRoute: "/onboarding/founder",
    }];

    // Scenario 1: Anita approved, but Alpha Vision technical gate pending & blockers exist
    const eval1 = evaluateDualLaunchGates(true, false, unresolvedIssues);
    expect(eval1.canGoLive).toBe(false);
    expect(eval1.businessGateApproved).toBe(true);
    expect(eval1.technicalGateApproved).toBe(false);
    expect(eval1.activeBlockers.length).toBeGreaterThan(0);

    // Scenario 2: Both approved, no blockers
    const eval2 = evaluateDualLaunchGates(true, true, []);
    expect(eval2.canGoLive).toBe(true);
    expect(eval2.activeBlockers).toHaveLength(0);
  });
});
