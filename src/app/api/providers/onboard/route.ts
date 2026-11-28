import { NextRequest, NextResponse } from "next/server";

/* =========================================================================
   PROVIDER ONBOARDING & TENANT REGISTRATION API
   Ride or Fly (Adventure OS 2027)
   ========================================================================= */

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      providerType,
      commercialName,
      contactPerson,
      email,
      phone,
      city,
      taxId,
      licenses,
      soatValid,
      plan = "free",
    } = body;

    if (!providerType || !commercialName || !email || !phone || !city) {
      return NextResponse.json(
        { error: "Faltan campos obligatorios para el registro del prestador." },
        { status: 400 }
      );
    }

    const organizationId = `org-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    const slug = commercialName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    // Asignación de tasa de comisión reglamentaria
    // 15% para ventas orgánicas del Marketplace · 8% para clientes referidos por el proveedor
    const commissionRates = {
      marketplaceOrganicPct: 15.0,
      providerReferralPct: 8.0,
    };

    const newProviderRecord = {
      organizationId,
      slug,
      commercialName,
      contactPerson,
      providerType,
      email,
      phone,
      city,
      taxId: taxId || "En trámite",
      licenses: licenses || [],
      soatValid: Boolean(soatValid),
      plan,
      commissionRates,
      status: "under_review",
      tenantIsolationKey: `tenant_${organizationId}`,
      createdAt: new Date().toISOString(),
      auditTrail: "Registro recibido desde Onboarding Wizard v3.0. En espera de aprobación por Super Admin.",
    };

    return NextResponse.json({
      success: true,
      message: "Solicitud de afiliación recibida exitosamente.",
      provider: newProviderRecord,
      nextStep: "Un oficial de operaciones revisará las pólizas y licencias en un plazo máximo de 24 horas hábiles.",
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Error procesando el onboarding del prestador", details: error.message },
      { status: 500 }
    );
  }
}
