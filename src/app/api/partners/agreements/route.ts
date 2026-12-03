import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import {
  AlphaVisionCalculationOption,
  PartnerLifecycleState,
  UniversalPartnerType,
} from "@/lib/domain/commercial-commission-engine";

export interface PartnerServiceDraft {
  id: string;
  internalName: string;
  category: string;
  offeringType: "experience" | "tour" | "training" | "rental" | "product";
  currency: "COP" | "USD" | "EUR";
  approvedPriceMinor: number;
  durationMinutes: number;
  maxParticipants: number;
  customCommissionPct?: number | null;
  status: "draft" | "approved" | "pending_approval";
}

export interface ManagedPartnerAgreementRecord {
  id: string;
  partnerName: string;
  businessName: string;
  partnerType: UniversalPartnerType;
  contactPerson: string;
  email: string;
  whatsapp: string;
  country: string;
  city: string;
  preferredLanguage: "es" | "en";
  websiteOrSocial?: string;
  lifecycleState: PartnerLifecycleState;
  agreement: {
    id: string;
    version: number;
    name: string;
    status: "draft" | "approved";
    effectiveDate: string;
    currency: "COP" | "USD" | "EUR";
    flyOrRideCommissionPct: number | null; // null => "Por definir" (blocks paid publication)
    alphaVisionOption: AlphaVisionCalculationOption;
    alphaVisionCommissionPct: number | null;
    payoutFrequency: "after_completion" | "weekly" | "monthly" | "manual";
    feeResponsibility: "provider" | "platform" | "shared";
    notes?: string;
  };
  offerings: PartnerServiceDraft[];
  invitation?: {
    token: string;
    inviteUrl: string;
    status: "created" | "sent" | "accepted" | "revoked" | "expired";
    singleUse: true;
    expiresAt: string;
    sentVia?: "link" | "email" | "whatsapp";
  };
  createdAt: string;
  updatedAt: string;
}

let partnersStore: ManagedPartnerAgreementRecord[] = [
  {
    id: "ptr-demo-flight-01",
    partnerName: "Capitán Alejandro Vélez (Demo)",
    businessName: "Skyfly San Félix Team (Demo)",
    partnerType: "flight_instructor",
    contactPerson: "Alejandro Vélez",
    email: "alejandro.demo@flyorride.co",
    whatsapp: "+57 300 111 2233",
    country: "Colombia",
    city: "Medellín",
    preferredLanguage: "es",
    lifecycleState: "active",
    agreement: {
      id: "agr-demo-01",
      version: 1,
      name: "Acuerdo Piloto Tándem San Félix 2027",
      status: "approved",
      effectiveDate: "2026-12-01",
      currency: "COP",
      flyOrRideCommissionPct: 20,
      alphaVisionOption: "option_a_tx_value",
      alphaVisionCommissionPct: 5,
      payoutFrequency: "after_completion",
      feeResponsibility: "provider",
    },
    offerings: [
      {
        id: "off-demo-01",
        internalName: "Tandem Paragliding San Félix",
        category: "fly",
        offeringType: "experience",
        currency: "COP",
        approvedPriceMinor: 250000,
        durationMinutes: 30,
        maxParticipants: 1,
        status: "approved",
      },
    ],
    createdAt: "2026-12-01T10:00:00Z",
    updatedAt: "2026-12-01T10:00:00Z",
  },
];

export async function GET() {
  return NextResponse.json({
    total: partnersStore.length,
    partners: partnersStore,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = body.action || "create_partner";

    if (action === "revoke_invite" || action === "resend_invite") {
      const idx = partnersStore.findIndex((p) => p.id === body.partnerId);
      if (idx === -1) return NextResponse.json({ error: "Aliado no encontrado" }, { status: 404 });
      const target = partnersStore[idx];

      if (action === "revoke_invite" && target.invitation) {
        target.invitation.status = "revoked";
        target.lifecycleState = "suspended";
      } else if (action === "resend_invite") {
        const token = crypto.randomBytes(12).toString("hex");
        target.invitation = {
          token,
          inviteUrl: `/partners/join?invite=${encodeURIComponent(token)}&role=${encodeURIComponent(target.partnerType)}&name=${encodeURIComponent(target.partnerName)}`,
          status: "sent",
          singleUse: true,
          expiresAt: new Date(Date.now() + 72 * 3600 * 1000).toISOString(),
          sentVia: body.sentVia || "link",
        };
        target.lifecycleState = "invitation_sent";
      }
      target.updatedAt = new Date().toISOString();
      partnersStore[idx] = { ...target };
      return NextResponse.json({ ok: true, partner: partnersStore[idx] });
    }

    const flyPct =
      body.flyOrRideCommissionPct === "" || body.flyOrRideCommissionPct === null || body.flyOrRideCommissionPct === undefined
        ? null
        : Number(body.flyOrRideCommissionPct);
    const alphaPct =
      body.alphaVisionCommissionPct === "" || body.alphaVisionCommissionPct === null || body.alphaVisionCommissionPct === undefined
        ? null
        : Number(body.alphaVisionCommissionPct);

    const hasValidAgreement =
      flyPct !== null &&
      alphaPct !== null &&
      Number.isFinite(flyPct) &&
      Number.isFinite(alphaPct) &&
      flyPct >= 0 &&
      alphaPct >= 0 &&
      flyPct + alphaPct <= 95;

    const saveAsDraft = Boolean(body.saveAsDraft) || !hasValidAgreement;
    const token = crypto.randomBytes(12).toString("hex");
    const now = new Date().toISOString();
    const id = `ptr-${Date.now()}`;

    const offerings: PartnerServiceDraft[] = Array.isArray(body.offerings)
      ? body.offerings.map((o: any, i: number) => ({
          id: `off-${Date.now()}-${i}`,
          internalName: String(o.internalName || `Servicio ${i + 1}`),
          category: String(o.category || "fly"),
          offeringType: o.offeringType || "experience",
          currency: o.currency || body.currency || "COP",
          approvedPriceMinor: Math.max(0, Number(o.approvedPriceMinor || 0)),
          durationMinutes: Math.max(15, Number(o.durationMinutes || 60)),
          maxParticipants: Math.max(1, Number(o.maxParticipants || 4)),
          customCommissionPct: o.customCommissionPct ?? null,
          status: saveAsDraft ? "draft" : "approved",
        }))
      : [];

    const record: ManagedPartnerAgreementRecord = {
      id,
      partnerName: String(body.partnerName || "Nuevo Aliado").trim(),
      businessName: String(body.businessName || body.partnerName || "").trim(),
      partnerType: (body.partnerType || "flight_instructor") as UniversalPartnerType,
      contactPerson: String(body.contactPerson || body.partnerName || "").trim(),
      email: String(body.email || "").trim(),
      whatsapp: String(body.whatsapp || "").trim(),
      country: String(body.country || "Colombia").trim(),
      city: String(body.city || "Medellín").trim(),
      preferredLanguage: body.preferredLanguage === "en" ? "en" : "es",
      websiteOrSocial: body.websiteOrSocial ? String(body.websiteOrSocial) : undefined,
      lifecycleState: saveAsDraft
        ? hasValidAgreement
          ? "draft"
          : "commercial_agreement_pending"
        : "invitation_sent",
      agreement: {
        id: `agr-${Date.now()}`,
        version: 1,
        name: String(body.agreementName || `Acuerdo ${body.partnerName || "Aliado"}`).trim(),
        status: saveAsDraft || !hasValidAgreement ? "draft" : "approved",
        effectiveDate: String(body.effectiveDate || now.slice(0, 10)),
        currency: body.currency || "COP",
        flyOrRideCommissionPct: flyPct,
        alphaVisionOption:
          body.alphaVisionOption === "option_b_platform_commission"
            ? "option_b_platform_commission"
            : "option_a_tx_value",
        alphaVisionCommissionPct: alphaPct,
        payoutFrequency: body.payoutFrequency || "after_completion",
        feeResponsibility: body.feeResponsibility || "provider",
        notes: body.notes ? String(body.notes) : undefined,
      },
      offerings,
      invitation: saveAsDraft
        ? undefined
        : {
            token,
            inviteUrl: `/partners/join?invite=${encodeURIComponent(token)}&role=${encodeURIComponent(String(body.partnerType || "pilot"))}&name=${encodeURIComponent(String(body.partnerName || ""))}&email=${encodeURIComponent(String(body.email || ""))}&phone=${encodeURIComponent(String(body.whatsapp || ""))}`,
            status: "sent",
            singleUse: true,
            expiresAt: new Date(Date.now() + 72 * 3600 * 1000).toISOString(),
            sentVia: body.sentVia || "link",
          },
      createdAt: now,
      updatedAt: now,
    };

    partnersStore = [record, ...partnersStore];
    return NextResponse.json({
      ok: true,
      hasValidAgreement,
      paidPublicationBlocked: !hasValidAgreement,
      partner: record,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Error guardando aliado y acuerdo comercial" },
      { status: 500 }
    );
  }
}
