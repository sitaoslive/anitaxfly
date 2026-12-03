import { NextRequest, NextResponse } from "next/server";
import {
  AttributionPolicyConfig,
  INITIAL_GROWTH_PLANS,
  PartnerCategoryType,
  PlanCode,
  buildWidgetEmbedSnippet,
  calculateAcquisitionCommissionSplit,
  createDemoDistributionOS,
  evaluateEntitlement,
  resolveAttributionDecision,
} from "@/lib/domain/partner-distribution-os";

const sharedDistributionOS = createDemoDistributionOS();

let attributionPolicy: AttributionPolicyConfig = {
  attributionWindowDays: 30,
  protectExistingMarketplaceCustomers: true,
  allowCrossProviderReferrals: true,
  exceptionFallbackSource: "fly_or_ride_marketplace",
};

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug");
  const code = req.nextUrl.searchParams.get("code");

  if (slug) {
    const kit = sharedDistributionOS.getKitBySlug(slug);
    if (!kit) return NextResponse.json({ ok: false, error: "Storefront not found" }, { status: 404 });
    return NextResponse.json({ ok: true, kit });
  }

  if (code) {
    const kit = sharedDistributionOS.getKitByReferralCode(code);
    if (!kit) return NextResponse.json({ ok: false, error: "Referral code not found" }, { status: 404 });
    return NextResponse.json({ ok: true, kit });
  }

  return NextResponse.json({
    ok: true,
    kits: sharedDistributionOS.listAllKits(),
    plans: INITIAL_GROWTH_PLANS,
    attributionPolicy,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = String(body.action ?? "");

    if (action === "provision_kit") {
      const kit = sharedDistributionOS.provisionDigitalBusinessKit({
        partnerId: String(body.partnerId ?? `ptr-${Date.now()}`),
        businessName: String(body.businessName ?? "New Adventure Partner"),
        slug: String(body.slug ?? `partner-${Date.now()}`),
        partnerType: (body.partnerType as PartnerCategoryType) ?? "flight_instructor",
        city: String(body.city ?? "Medellín"),
        country: String(body.country ?? "Colombia"),
        planCode: (body.planCode as PlanCode) ?? "marketplace",
        approvedServiceIds: Array.isArray(body.approvedServiceIds) ? body.approvedServiceIds : ["exp-skyfly-tandem"],
        startingPriceUsd: Number(body.startingPriceUsd ?? 75),
      });
      return NextResponse.json({ ok: true, kit });
    }

    if (action === "update_qr_destination") {
      const qr = sharedDistributionOS.updateQrDestination(
        String(body.partnerId),
        String(body.qrCodeId),
        String(body.newTargetPath)
      );
      return NextResponse.json({ ok: true, qr });
    }

    if (action === "change_plan") {
      const kit = sharedDistributionOS.changePartnerPlan(
        String(body.partnerId),
        body.newPlan as PlanCode,
        Number(body.preservedBookings ?? 0)
      );
      return NextResponse.json({ ok: true, kit });
    }

    if (action === "check_entitlement") {
      const ent = evaluateEntitlement({
        planCode: (body.planCode as PlanCode) ?? "marketplace",
        featureKey: body.featureKey,
      });
      return NextResponse.json({ ok: true, entitlement: ent });
    }

    if (action === "generate_widget_snippet") {
      const kit = sharedDistributionOS.getKitByPartnerId(String(body.partnerId ?? "demo-carlos-paragliding"));
      if (!kit || kit.widgets.length === 0) {
        return NextResponse.json({ ok: false, error: "Partner widget not found" }, { status: 404 });
      }
      const snippet = buildWidgetEmbedSnippet(
        kit.widgets[0],
        String(body.baseDomain ?? process.env.NEXT_PUBLIC_SITE_URL ?? "https://anitaxfly-phi.vercel.app")
      );
      return NextResponse.json({ ok: true, widget: kit.widgets[0], snippet });
    }

    if (action === "preview_attribution_split") {
      const decision = resolveAttributionDecision({
        customerId: String(body.customerId ?? "cust-new"),
        fulfillingProviderId: String(body.fulfillingProviderId ?? "demo-carlos-paragliding"),
        firstRecordedSource: body.firstRecordedSource ?? null,
        latestReferralPartnerId: body.latestReferralPartnerId ?? null,
        latestReferralPartnerRole: body.latestReferralPartnerRole ?? null,
        latestTouchAgeDays: Number(body.latestTouchAgeDays ?? 1),
        consentGranted: Boolean(body.consentGranted ?? true),
        policy: attributionPolicy,
      });

      const split = calculateAcquisitionCommissionSplit({
        grossAmountCents: Number(body.grossAmountCents ?? 20000),
        attribution: decision,
        rules: [
          { partnerId: "demo-carlos-paragliding", acquisitionSource: "fly_or_ride_marketplace", flyOrRideBps: 2000, alphaVisionBps: 500, referringPartnerBps: 0, approvalStatus: "approved" },
          { partnerId: "demo-carlos-paragliding", acquisitionSource: "returning_marketplace_protected", flyOrRideBps: 2000, alphaVisionBps: 500, referringPartnerBps: 0, approvalStatus: "approved" },
          { partnerId: "demo-carlos-paragliding", acquisitionSource: "partner_generated", flyOrRideBps: 800, alphaVisionBps: 500, referringPartnerBps: 0, approvalStatus: "approved" },
          { partnerId: "demo-carlos-paragliding", acquisitionSource: "hotel_referral", flyOrRideBps: 1000, alphaVisionBps: 500, referringPartnerBps: 1000, approvalStatus: "approved" },
          { partnerId: "demo-carlos-paragliding", acquisitionSource: "cross_provider_referral", flyOrRideBps: 1200, alphaVisionBps: 500, referringPartnerBps: 800, approvalStatus: "approved" },
        ],
      });

      return NextResponse.json({ ok: true, decision, split });
    }

    if (action === "update_attribution_policy") {
      attributionPolicy = {
        ...attributionPolicy,
        protectExistingMarketplaceCustomers: Boolean(
          body.protectExistingMarketplaceCustomers ?? attributionPolicy.protectExistingMarketplaceCustomers
        ),
        allowCrossProviderReferrals: Boolean(
          body.allowCrossProviderReferrals ?? attributionPolicy.allowCrossProviderReferrals
        ),
      };
      return NextResponse.json({ ok: true, attributionPolicy });
    }

    return NextResponse.json({ ok: false, error: `Unknown distribution action: ${action}` }, { status: 400 });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Distribution OS error" },
      { status: 400 }
    );
  }
}
