import { NextRequest, NextResponse } from "next/server";
import {
  INITIAL_LIVE_APPLICATIONS,
  PartnerApplicationRecord,
  PartnerInviteRecord,
  PartnerOnboardingRole,
} from "@/lib/data/live-platform-store";

/* =========================================================================
   UNIVERSAL PARTNER INVITATIONS & ONBOARDING API (GET / POST / PATCH)
   Ride or Fly — Super Admin Invites + Pilot / Instructor / Brand / Guide Onboarding
   ========================================================================= */

let serverInvites: PartnerInviteRecord[] = [
  {
    inviteCode: "INV-PILOT-DEMO1",
    inviteeName: "Daniel Osorio",
    businessName: "Vuelos Antioquia Pro",
    role: "pilot",
    contactPhone: "+57 310 555 0199",
    email: "daniel.osorio@skyfly-demo.co",
    invitedBy: "Anita (Super Admin)",
    inviteUrl: "/partners/join?invite=INV-PILOT-DEMO1&role=pilot&name=Daniel%20Osorio&business=Vuelos%20Antioquia%20Pro",
    status: "sent",
    createdAt: "2026-11-30T14:00:00Z",
    expiresAt: new Date(Date.now() + 72 * 3600 * 1000).toISOString(),
  },
];

let serverApplications: PartnerApplicationRecord[] = [...INITIAL_LIVE_APPLICATIONS];

export async function GET(req: NextRequest) {
  const inviteCode = req.nextUrl.searchParams.get("invite");

  if (inviteCode) {
    const invite = serverInvites.find((i) => i.inviteCode === inviteCode) || null;
    return NextResponse.json({ invite });
  }

  return NextResponse.json({
    invites: serverInvites,
    applications: serverApplications,
    counts: {
      totalInvites: serverInvites.length,
      totalApplications: serverApplications.length,
      pendingReview: serverApplications.filter((a) => a.status === "under_review").length,
      approvedActive: serverApplications.filter((a) => a.status === "approved_active").length,
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // MODE A: Super Admin creates a tokenized invitation link for a Pilot, Instructor, Brand, Guide, or Sponsor
    if (body.action === "create_invite") {
      const inviteeName = String(body.inviteeName || "").trim();
      const businessName = String(body.businessName || "").trim();
      const role = (body.role || "pilot") as PartnerOnboardingRole;
      const contactPhone = String(body.contactPhone || "").trim();
      const email = String(body.email || "").trim();

      if (!inviteeName || (!contactPhone && !email)) {
        return NextResponse.json(
          { error: "Nombre y teléfono/correo son obligatorios para generar la invitación." },
          { status: 400 }
        );
      }

      const code = `INV-${role.slice(0, 3).toUpperCase()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
      const params = new URLSearchParams({
        invite: code,
        role,
        name: inviteeName,
      });
      if (businessName) params.set("business", businessName);
      if (email) params.set("email", email);
      if (contactPhone) params.set("phone", contactPhone);

      const invite: PartnerInviteRecord = {
        inviteCode: code,
        inviteeName,
        businessName: businessName || undefined,
        role,
        contactPhone,
        email,
        invitedBy: body.invitedBy || "Anita (Super Admin)",
        inviteUrl: `/partners/join?${params.toString()}`,
        status: "sent",
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 72 * 3600 * 1000).toISOString(),
      };

      serverInvites = [invite, ...serverInvites];

      return NextResponse.json({
        success: true,
        message: `Invitación generada para ${inviteeName}. Comparte el enlace seguro para que complete todos sus datos.`,
        invite,
      });
    }

    // MODE B: Partner submits full onboarding application (with all role-specific details)
    const fullName = String(body.fullName || body.contactPerson || "").trim();
    const businessName = String(body.businessName || body.commercialName || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const city = String(body.city || "Medellín").trim();
    const role = (body.role || body.providerType || "pilot") as PartnerOnboardingRole;

    if (!fullName || !businessName || !email || !phone) {
      return NextResponse.json(
        { error: "Completa nombre completo, nombre comercial, correo y teléfono." },
        { status: 400 }
      );
    }

    const id = `app-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const now = new Date().toISOString();

    const application: PartnerApplicationRecord = {
      id,
      inviteCode: body.inviteCode || undefined,
      role,
      fullName,
      businessName,
      email,
      phone,
      city,
      taxId: String(body.taxId || "En trámite"),
      operatingStructure: body.operatingStructure || "independent",
      pilotLicenseNumber: body.pilotLicenseNumber || undefined,
      flyingSites: Array.isArray(body.flyingSites) ? body.flyingSites : undefined,
      gliderEquipment: body.gliderEquipment || undefined,
      instructorCertification: body.instructorCertification || undefined,
      motorcyclesFleet: body.motorcyclesFleet || undefined,
      tourRoutesOffered: body.tourRoutesOffered || undefined,
      maxGroupCapacity: body.maxGroupCapacity ? Number(body.maxGroupCapacity) : undefined,
      brandCategory: body.brandCategory || undefined,
      catalogSize: body.catalogSize || undefined,
      shippingCoverage: body.shippingCoverage || undefined,
      primaryOfferTitle: String(body.primaryOfferTitle || "Servicio Principal Ride or Fly"),
      primaryOfferPriceCop: Number(body.primaryOfferPriceCop) || 250000,
      selectedPlan: body.selectedPlan || "pro",
      bankName: String(body.bankName || "Bancolombia"),
      bankAccountType: body.bankAccountType === "Corriente" ? "Corriente" : "Ahorros",
      bankAccountNumber: String(body.bankAccountNumber || "Por verificar"),
      documentsSubmitted: Array.isArray(body.documentsSubmitted) && body.documentsSubmitted.length > 0
        ? body.documentsSubmitted
        : [{ name: "Documento de Identidad / RUT", fileName: "doc_adjunto.pdf", status: "uploaded" }],
      status: "under_review",
      createdAt: now,
      updatedAt: now,
    };

    serverApplications = [application, ...serverApplications];

    // Mark matching invite as completed
    if (application.inviteCode) {
      serverInvites = serverInvites.map((inv) =>
        inv.inviteCode === application.inviteCode ? { ...inv, status: "completed" } : inv
      );
    }

    return NextResponse.json({
      success: true,
      message: "Solicitud completa enviada a Super Admin para revisión y activación.",
      application,
      provider: application,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Error procesando solicitud de aliado", details: error?.message },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status, reviewNotes, approveDocumentName } = body;

    if (!id) {
      return NextResponse.json({ error: "ID de solicitud requerido." }, { status: 400 });
    }

    let updatedRecord: PartnerApplicationRecord | null = null;
    serverApplications = serverApplications.map((app) => {
      if (app.id !== id) return app;
      const nextDocs = approveDocumentName
        ? app.documentsSubmitted.map((d) =>
            d.name === approveDocumentName ? { ...d, status: "approved" as const } : d
          )
        : app.documentsSubmitted;

      updatedRecord = {
        ...app,
        status: status || app.status,
        reviewNotes: reviewNotes ?? app.reviewNotes,
        documentsSubmitted: nextDocs,
        updatedAt: new Date().toISOString(),
      };
      return updatedRecord;
    });

    return NextResponse.json({
      success: true,
      application: updatedRecord,
      message:
        status === "approved_active"
          ? "Aliado aprobado y activado en el Marketplace."
          : "Estado de solicitud actualizado.",
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Error actualizando solicitud", details: error?.message },
      { status: 500 }
    );
  }
}
