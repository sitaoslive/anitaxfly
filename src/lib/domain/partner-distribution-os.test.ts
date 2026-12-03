import { describe, expect, it } from "vitest";
import {
  AttributionPolicyConfig,
  PartnerDistributionOS,
  buildWidgetEmbedSnippet,
  calculateAcquisitionCommissionSplit,
  createDemoDistributionOS,
  evaluateEntitlement,
  resolveAttributionDecision,
  resolveSafeTargetUrl,
} from "./partner-distribution-os";

const DEFAULT_POLICY: AttributionPolicyConfig = {
  attributionWindowDays: 30,
  protectExistingMarketplaceCustomers: true,
  allowCrossProviderReferrals: true,
  exceptionFallbackSource: "fly_or_ride_marketplace",
};

const TEST_RULES = [
  { partnerId: "p-carlos", acquisitionSource: "fly_or_ride_marketplace" as const, flyOrRideBps: 2000, alphaVisionBps: 500, referringPartnerBps: 0, approvalStatus: "approved" as const },
  { partnerId: "p-carlos", acquisitionSource: "returning_marketplace_protected" as const, flyOrRideBps: 2000, alphaVisionBps: 500, referringPartnerBps: 0, approvalStatus: "approved" as const },
  { partnerId: "p-carlos", acquisitionSource: "partner_generated" as const, flyOrRideBps: 800, alphaVisionBps: 500, referringPartnerBps: 0, approvalStatus: "approved" as const },
  { partnerId: "p-carlos", acquisitionSource: "hotel_referral" as const, flyOrRideBps: 1000, alphaVisionBps: 500, referringPartnerBps: 1000, approvalStatus: "approved" as const },
  { partnerId: "p-carlos", acquisitionSource: "cross_provider_referral" as const, flyOrRideBps: 1200, alphaVisionBps: 500, referringPartnerBps: 800, approvalStatus: "approved" as const },
];

describe("Partner Distribution, Storefronts, Attribution & Entitlements OS", () => {
  it("provisions Partner Digital Business Kit idempotently without duplicates", () => {
    const os = new PartnerDistributionOS();
    const kit1 = os.provisionDigitalBusinessKit({
      partnerId: "p-carlos",
      businessName: "Carlos Vuelo Libre",
      slug: "carlos-paragliding",
      partnerType: "flight_instructor",
      city: "Medellín",
      country: "Colombia",
      planCode: "marketplace",
      approvedServiceIds: ["exp-skyfly-tandem"],
      startingPriceUsd: 75,
    });

    const kit2 = os.provisionDigitalBusinessKit({
      partnerId: "p-carlos",
      businessName: "Carlos Vuelo Libre",
      slug: "carlos-paragliding",
      partnerType: "flight_instructor",
      city: "Medellín",
      country: "Colombia",
      planCode: "marketplace",
      approvedServiceIds: ["exp-skyfly-tandem"],
      startingPriceUsd: 75,
    });

    expect(kit1).toBe(kit2);
    expect(os.listAllKits()).toHaveLength(1);
    expect(kit1.urls.storefrontEn).toBe("/en/partner/carlos-paragliding");
    expect(kit1.urls.storefrontEs).toBe("/es/aliado/carlos-paragliding");
    expect(kit1.urls.linkInBio).toBe("/go/carlos-paragliding");
    expect(kit1.storefront.requiredFlyOrRideFooterLocked).toBe(true);
  });

  it("preserves stable referral code & old slug redirect on rename, and updates dynamic QR without reprinting", () => {
    const os = createDemoDistributionOS();
    const before = os.getKitByPartnerId("demo-carlos-paragliding")!;
    const originalRef = before.storefront.stableReferralCode;

    os.changePartnerSlugSafely("demo-carlos-paragliding", "carlos-medellin-fly");

    // Old slug still resolves safely; stable referral code unchanged
    expect(os.getKitBySlug("carlos-paragliding")?.partnerId).toBe("demo-carlos-paragliding");
    expect(os.getKitBySlug("carlos-medellin-fly")?.storefront.stableReferralCode).toBe(originalRef);

    // Dynamic QR update
    const qr = os.updateQrDestination("demo-carlos-paragliding", before.qrCodes[0].qrCodeId, "/experiencias/vuelo-tandem");
    expect(qr.currentTargetPath).toBe("/experiencias/vuelo-tandem");

    // Open redirect protection
    expect(() =>
      os.updateQrDestination("demo-carlos-paragliding", before.qrCodes[0].qrCodeId, "https://evil.com/phish")
    ).toThrow();
    expect(resolveSafeTargetUrl("//evil.com").safe).toBe(false);

    // Raw QR scans separated from verified bookings
    os.recordQrScan(before.qrCodes[0].qrCodeId, true);
    os.recordQrScan(before.qrCodes[0].qrCodeId, false);
    expect(before.qrCodes[0].scanCount).toBe(2);
    expect(before.qrCodes[0].estimatedUniqueScans).toBe(1);
    expect(before.qrCodes[0].verifiedBookingsCount).toBe(0);
  });

  it("generates signed widget embed snippets without exposing private keys", () => {
    const os = createDemoDistributionOS();
    const kit = os.getKitByPartnerId("demo-andes-moto-tours")!;
    const snippet = buildWidgetEmbedSnippet(kit.widgets[0], "https://anitaxfly-phi.vercel.app");
    expect(snippet.iframeHtml).toContain("/widget/wgt-andes-moto-tours-01?sig=");
    expect(snippet.iframeHtml).not.toContain("SUPABASE_SERVICE_ROLE_KEY");
  });

  it("resolves Scenarios A, B, C, D & protects existing marketplace customers & blocks self-referrals", () => {
    // Scenario A: Fly or Ride marketplace generated ($200 -> $40 FoR, $10 AV, $150 Provider)
    const decA = resolveAttributionDecision({
      customerId: "cust-1",
      fulfillingProviderId: "p-carlos",
      consentGranted: true,
      policy: DEFAULT_POLICY,
    });
    const splitA = calculateAcquisitionCommissionSplit({ grossAmountCents: 20000, attribution: decA, rules: TEST_RULES });
    expect(splitA.flyOrRideCents).toBe(4000);
    expect(splitA.alphaVisionCents).toBe(1000);
    expect(splitA.fulfillingProviderCents).toBe(15000);

    // Scenario B: Instructor generated ($200 -> $16 FoR, $10 AV, $174 Provider)
    const decB = resolveAttributionDecision({
      customerId: "cust-2",
      fulfillingProviderId: "p-carlos",
      latestReferralPartnerId: "p-carlos",
      latestReferralPartnerRole: "flight_instructor",
      latestTouchAgeDays: 2,
      consentGranted: true,
      policy: DEFAULT_POLICY,
    });
    const splitB = calculateAcquisitionCommissionSplit({ grossAmountCents: 20000, attribution: decB, rules: TEST_RULES });
    expect(splitB.flyOrRideCents).toBe(1600);
    expect(splitB.alphaVisionCents).toBe(1000);
    expect(splitB.fulfillingProviderCents).toBe(17400);

    // Scenario C: Hotel referral
    const decC = resolveAttributionDecision({
      customerId: "cust-3",
      fulfillingProviderId: "p-carlos",
      latestReferralPartnerId: "hotel-1",
      latestReferralPartnerRole: "hotel_referral",
      latestTouchAgeDays: 1,
      consentGranted: true,
      policy: DEFAULT_POLICY,
    });
    const splitC = calculateAcquisitionCommissionSplit({ grossAmountCents: 20000, attribution: decC, rules: TEST_RULES });
    expect(splitC.referringPartnerCents).toBe(2000);
    expect(splitC.alphaVisionCents).toBe(1000);

    // Existing marketplace customer protection: later instructor link click does NOT reclassify
    const protectedCustomer = resolveAttributionDecision({
      customerId: "cust-existing",
      fulfillingProviderId: "p-carlos",
      firstRecordedSource: "fly_or_ride_marketplace",
      latestReferralPartnerId: "p-carlos",
      latestTouchAgeDays: 1,
      consentGranted: true,
      policy: DEFAULT_POLICY,
    });
    expect(protectedCustomer.acquisitionSource).toBe("returning_marketplace_protected");
    expect(protectedCustomer.referringPartnerId).toBeNull();

    // Self-referral blocked
    const selfRef = resolveAttributionDecision({
      customerId: "p-carlos",
      fulfillingProviderId: "p-carlos",
      latestReferralPartnerId: "p-carlos",
      consentGranted: true,
      policy: DEFAULT_POLICY,
    });
    expect(selfRef.abuseBlocked).toBe(true);
    expect(selfRef.referringPartnerId).toBeNull();

    // Unapproved/missing commercial rule throws rather than defaulting to 0%
    expect(() =>
      calculateAcquisitionCommissionSplit({
        grossAmountCents: 20000,
        attribution: decA,
        rules: [{ partnerId: "p-carlos", acquisitionSource: "fly_or_ride_marketplace", flyOrRideBps: 2000, alphaVisionBps: 500, referringPartnerBps: 0, approvalStatus: "draft" }],
      })
    ).toThrow();
  });

  it("enforces dynamic plan entitlements, overrides & preserves historical bookings on downgrade", () => {
    expect(
      evaluateEntitlement({ planCode: "marketplace", featureKey: "marketing.ai_assistant" }).enabled
    ).toBe(false);
    expect(
      evaluateEntitlement({ planCode: "growth_partner", featureKey: "marketing.ai_assistant" }).enabled
    ).toBe(true);

    // Partner-specific override on Marketplace
    const override = evaluateEntitlement({
      planCode: "marketplace",
      featureKey: "widget.advanced",
      overrides: [
        {
          partnerId: "p-carlos",
          featureKey: "widget.advanced",
          enabled: true,
          limit: 5,
          reason: "Approved exception by Anita",
          approvedBy: "Anita",
        },
      ],
    });
    expect(override.enabled).toBe(true);
    expect(override.limit).toBe(5);

    // Downgrade preserves historical bookings
    const os = createDemoDistributionOS();
    os.changePartnerPlan("demo-andes-moto-tours", "marketplace", 42);
    expect(os.getKitByPartnerId("demo-andes-moto-tours")?.planCode).toBe("marketplace");
    expect(os.getPreservedHistoricalBookings("demo-andes-moto-tours")).toBe(42);
  });
});
