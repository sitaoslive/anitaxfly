import { describe, it, expect } from "vitest";
import {
  resolveConsolidatedRequirements,
  ActivityRequirement,
  computeLegalChecksum,
  createNewLegalDraft,
  LegalDocumentVersion,
  evaluateFieldVisibility,
  DynamicFormField,
  sanitizeForCommercialCrm,
  validateSensitiveDataRouting,
} from "./business-engine";

describe("Universal Business & Requirements Engine (Master Prompt 13)", () => {
  it("consolidates hierarchical requirements from platform and voladero levels without duplication", () => {
    const requirements: ActivityRequirement[] = [
      {
        id: "req-01",
        level: "global",
        scopeId: "ride-or-fly-global",
        title: "Términos y Condiciones Generales",
        description: "Aceptación obligatoria de términos de plataforma",
        classification: "public",
        isMandatory: true,
        acceptanceMethod: "informational_checkbox",
        applicableStage: "before_checkout",
        reviewRequired: false,
        severityLevel: "mandatory_protection",
      },
      {
        id: "req-02",
        level: "activity_category",
        scopeId: "cat-fly",
        title: "Consentimiento Informado de Vuelo Tándem",
        description: "Exoneración y declaración de conocimiento de riesgo aeronáutico",
        classification: "confidential",
        isMandatory: true,
        acceptanceMethod: "digital_signature",
        applicableStage: "before_participation",
        reviewRequired: false,
        severityLevel: "critical_safety",
      },
      {
        id: "req-03",
        level: "voladero_or_location",
        scopeId: "vol-san-felix",
        title: "Instrucciones de Despegue San Félix",
        description: "Uso de calzado cerrado y cortavientos obligatorio",
        classification: "public",
        isMandatory: true,
        acceptanceMethod: "informational_checkbox",
        applicableStage: "before_participation",
        reviewRequired: false,
        severityLevel: "mandatory_protection",
      },
    ];

    const result = resolveConsolidatedRequirements(requirements);
    expect(result.consolidatedRequirements).toHaveLength(3);
    expect(result.hasSafetyConflict).toBe(false);
    expect(result.reviewTasksGenerated).toHaveLength(0);
  });

  it("detects safety conflicts when a provider attempts to relax mandatory platform protections", () => {
    const requirements: ActivityRequirement[] = [
      {
        id: "req-plat-01",
        level: "global",
        scopeId: "ride-or-fly-global",
        title: "Póliza de Asistencia Médica Aeronáutica",
        description: "Póliza obligatoria para todos los pasajeros en tándem",
        classification: "confidential",
        isMandatory: true,
        acceptanceMethod: "document_upload",
        applicableStage: "before_participation",
        reviewRequired: true,
        severityLevel: "critical_safety",
      },
      {
        id: "req-prov-01",
        level: "provider",
        scopeId: "pilot-independent-09",
        title: "Póliza de Asistencia Médica Aeronáutica",
        description: "Opcional según criterio del piloto",
        classification: "confidential",
        isMandatory: false, // Provider attempts to relax mandatory protection!
        acceptanceMethod: "informational_checkbox",
        applicableStage: "before_participation",
        reviewRequired: false,
        severityLevel: "advisory",
      },
    ];

    const result = resolveConsolidatedRequirements(requirements);
    expect(result.hasSafetyConflict).toBe(true);
    expect(result.conflicts).toHaveLength(1);
    expect(result.reviewTasksGenerated).toHaveLength(1);
    expect(result.reviewTasksGenerated[0].status).toBe("REQUIRES_HUMAN_REVIEW");
    // Ensure the resulting rule remains mandatory
    const resolvedRule = result.consolidatedRequirements.find(
      (r) => r.title === "Póliza de Asistencia Médica Aeronáutica"
    );
    expect(resolvedRule?.isMandatory).toBe(true);
  });

  it("calculates cryptographic checksums and manages immutable legal document drafts", () => {
    const v1Content = "Términos del Club Ride or Fly v1.0...";
    const checksum1 = computeLegalChecksum(v1Content, "v1.0");
    expect(checksum1).toMatch(/^chk-[0-9a-f]{8}$/);

    const docV1: LegalDocumentVersion = {
      documentId: "doc-club-terms",
      versionId: "v1.0",
      title: "Términos de Membresía Club Ride or Fly",
      documentType: "club_membership_terms",
      legalEntityId: "ent-skyfly-sas",
      language: "es",
      contentMarkdown: v1Content,
      effectiveDate: "2026-01-01",
      checksumSha256: checksum1,
      status: "published",
      approvedBy: "Anita (Fundadora)",
    };

    const v2Draft = createNewLegalDraft(
      docV1,
      "Términos del Club Ride or Fly v2.0 actualizados con política de desistimiento...",
      "v2.0"
    );

    expect(v2Draft.versionId).toBe("v2.0");
    expect(v2Draft.status).toBe("draft");
    expect(v2Draft.supersededVersionId).toBe("v1.0");
    expect(v2Draft.checksumSha256).not.toBe(checksum1);
  });

  it("evaluates safe declarative form conditional logic for Colombian EPS vs International Insurance", () => {
    const epsField: DynamicFormField = {
      id: "f-01",
      key: "epsName",
      label: "¿A cuál EPS colombiana estás afiliado?",
      fieldType: "select",
      required: false,
      classification: "sensitive_health",
      conditions: [
        {
          fieldKey: "coverageType",
          operator: "equals",
          value: "colombian_eps",
          action: "show",
        },
        {
          fieldKey: "coverageType",
          operator: "equals",
          value: "colombian_eps",
          action: "require",
        },
      ],
    };

    const internationalField: DynamicFormField = {
      id: "f-02",
      key: "policyNumber",
      label: "Número de Póliza Internacional de Viajes",
      fieldType: "text",
      required: false,
      classification: "sensitive_health",
      conditions: [
        {
          fieldKey: "coverageType",
          operator: "equals",
          value: "international_insurance",
          action: "show",
        },
      ],
    };

    // Scenario 1: Colombian customer
    const resCol = evaluateFieldVisibility(epsField, { coverageType: "colombian_eps" });
    expect(resCol.isVisible).toBe(true);
    expect(resCol.isRequired).toBe(true);

    const resColOther = evaluateFieldVisibility(internationalField, { coverageType: "colombian_eps" });
    expect(resColOther.isVisible).toBe(false);

    // Scenario 2: International tourist
    const resIntl = evaluateFieldVisibility(epsField, { coverageType: "international_insurance" });
    expect(resIntl.isVisible).toBe(false);

    const resIntlOther = evaluateFieldVisibility(internationalField, { coverageType: "international_insurance" });
    expect(resIntlOther.isVisible).toBe(true);
  });

  it("strictly protects sensitive health data and verifies isolation from commercial CRM", () => {
    const rawSubmission = {
      fullName: "Camilo Torres",
      email: "camilo@turismo.co",
      phone: "+573001234567",
      coverageType: "colombian_eps" as const,
      epsName: "Sura EPS",
      allergies: "Penicilina",
      medicalConditions: "Asma leve controlada",
      emergencyContactName: "Laura Torres",
      emergencyContactPhone: "+573119876543",
    };

    // Sanitize for CRM (GHL, WhatsApp, n8n)
    const { crmPayload } = sanitizeForCommercialCrm(rawSubmission);
    expect(crmPayload.healthRequirementsCompleted).toBe(true);
    expect(crmPayload.fullName).toBe("Camilo Torres");

    // Must NOT contain sensitive health fields
    expect(crmPayload.epsName).toBeUndefined();
    expect(crmPayload.allergies).toBeUndefined();
    expect(crmPayload.medicalConditions).toBeUndefined();

    // Verify router validation
    expect(validateSensitiveDataRouting(crmPayload)).toBe(true);

    // If an unauthorized export payload contains health details, it must fail routing validation
    const leakingPayload = { ...crmPayload, epsName: "Sura EPS" };
    expect(validateSensitiveDataRouting(leakingPayload)).toBe(false);
  });
});
