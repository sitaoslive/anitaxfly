import { NextRequest, NextResponse } from "next/server";
import {
  EXPANSION_PHASES,
  ExperienceGrowthInput,
  GrowthBudgetPolicy,
  ProviderDistributionCandidate,
  SixAgentMarketingProposal,
  generateSixAgentMarketingProposal,
  rankProvidersForBookingDistribution,
  scoreExperienceForAdSpend,
  simulateMarketplaceUnitEconomics,
} from "@/lib/domain/growth-os-engine";

let policy: GrowthBudgetPolicy = {
  maxDailyBudgetUsd: 100,
  maxMonthlyBudgetUsd: 2500,
  requireHumanApproval: true,
  minAvailableCapacityToAdvertise: 2,
  pauseOnWeatherUnavailable: true,
};

const DEMO_EXPERIENCES: ExperienceGrowthInput[] = [
  {
    serviceId: "exp-skyfly-tandem",
    experienceTitle: "Tandem Paragliding San Félix",
    destination: "Medellín / San Félix",
    organizationId: "org-anita-skyfly",
    availableCapacity: 18,
    profitPerBookingUsd: 40,
    estimatedCacUsd: 12,
    conversionRatePct: 5.2,
    averageReviewScore: 4.9,
    seasonalityIndex: 1.3,
    weatherAvailable: true,
    cancellationRatePct: 3.1,
    partnerWalletContributionUsd: 150,
    isNewPartner: false,
  },
  {
    serviceId: "exp-cero-a-cien-1",
    experienceTitle: "Cero a Cien Motorcycle Academy",
    destination: "Medellín / Antioquia",
    organizationId: "org-anita-cero-a-cien",
    availableCapacity: 12,
    profitPerBookingUsd: 55,
    estimatedCacUsd: 14,
    conversionRatePct: 4.6,
    averageReviewScore: 4.95,
    seasonalityIndex: 1.2,
    weatherAvailable: true,
    cancellationRatePct: 1.8,
    partnerWalletContributionUsd: 0,
    isNewPartner: false,
  },
  {
    serviceId: "exp-guatape-enduro",
    experienceTitle: "Guatapé Highlands Enduro Tour",
    destination: "Guatapé",
    organizationId: "org-andes-riders",
    availableCapacity: 0, // Sold out -> should auto-pause ads!
    profitPerBookingUsd: 65,
    estimatedCacUsd: 15,
    conversionRatePct: 4.1,
    averageReviewScore: 4.8,
    seasonalityIndex: 1.1,
    weatherAvailable: true,
    cancellationRatePct: 4.0,
    partnerWalletContributionUsd: 200,
    isNewPartner: true,
  },
];

const DEMO_CANDIDATES: ProviderDistributionCandidate[] = [
  {
    providerId: "inst-a",
    providerName: "Instructor A",
    safetyQualified: true,
    available: true,
    languages: ["en", "es"],
    reviewScore: 4.95,
    reliabilityScore: 98,
    priceUsd: 200,
    recentBookingsCount: 6,
  },
  {
    providerId: "inst-b",
    providerName: "Instructor B",
    safetyQualified: true,
    available: true,
    languages: ["en", "es"],
    reviewScore: 4.7,
    reliabilityScore: 91,
    priceUsd: 200,
    recentBookingsCount: 10,
  },
  {
    providerId: "inst-c",
    providerName: "Instructor C",
    safetyQualified: true,
    available: true,
    languages: ["en", "es"],
    reviewScore: 4.5,
    reliabilityScore: 84,
    priceUsd: 200,
    recentBookingsCount: 14,
  },
  {
    providerId: "inst-d",
    providerName: "Instructor D",
    safetyQualified: true,
    available: false,
    languages: ["es"],
    reviewScore: 4.8,
    reliabilityScore: 95,
    priceUsd: 200,
    recentBookingsCount: 4,
  },
];

const proposals: SixAgentMarketingProposal[] = [
  generateSixAgentMarketingProposal(DEMO_EXPERIENCES[0], policy),
];

const partnerRequests: Array<{
  id: string;
  organizationId: string;
  requestType: string;
  notes: string;
  status: string;
  createdAtIso: string;
}> = [];

export async function GET() {
  const recommendations = DEMO_EXPERIENCES.map((exp) => scoreExperienceForAdSpend(exp, policy)).sort(
    (a, b) => b.score - a.score
  );

  const unitEconomics = simulateMarketplaceUnitEconomics({
    averageBookingValueUsd: 200,
    flyOrRideCommissionPct: 20,
    alphaVisionCommissionPct: 5,
    averageCacUsd: 12,
    otherVariableCostPerBookingUsd: 5,
  });

  return NextResponse.json({
    ok: true,
    policy,
    recommendations,
    proposals,
    partnerRequests,
    unitEconomics,
    expansionPhases: EXPANSION_PHASES,
    integrationsStatus: {
      metaMarketingApi: Boolean(process.env.META_ACCESS_TOKEN),
      googleAdsApi: Boolean(process.env.GOOGLE_ADS_DEVELOPER_TOKEN),
      ga4: Boolean(process.env.NEXT_PUBLIC_GA4_ID),
      ghl: Boolean(process.env.GHL_API_KEY),
      n8n: Boolean(process.env.N8N_WEBHOOK_URL),
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = String(body.action ?? "");

    if (action === "submit_partner_marketing_request") {
      const item = {
        id: `mreq-${Date.now()}`,
        organizationId: String(body.organizationId ?? "org-anita-skyfly"),
        requestType: String(body.requestType ?? "promote_experience"),
        notes: String(body.notes ?? ""),
        status: "pending_anita_approval",
        createdAtIso: new Date().toISOString(),
      };
      partnerRequests.unshift(item);
      return NextResponse.json({ ok: true, request: item });
    }

    if (action === "generate_ai_proposal") {
      const target =
        DEMO_EXPERIENCES.find((e) => e.serviceId === body.serviceId) ?? DEMO_EXPERIENCES[0];
      const prop = generateSixAgentMarketingProposal(target, policy);
      proposals.unshift(prop);
      return NextResponse.json({ ok: true, proposal: prop });
    }

    if (action === "approve_or_reject_proposal") {
      const target = proposals.find((p) => p.proposalId === body.proposalId);
      if (!target) {
        return NextResponse.json({ ok: false, error: "Proposal not found" }, { status: 404 });
      }
      target.approvalStatus = body.decision === "approve" ? "approved" : "rejected";
      return NextResponse.json({ ok: true, proposal: target });
    }

    if (action === "distribute_booking") {
      const ranked = rankProvidersForBookingDistribution({
        candidates: DEMO_CANDIDATES,
        requiredLanguage: body.requiredLanguage === "es" ? "es" : "en",
        explicitProviderId: body.explicitProviderId ? String(body.explicitProviderId) : null,
      });
      return NextResponse.json({ ok: true, ranked });
    }

    if (action === "simulate_economics") {
      const rows = simulateMarketplaceUnitEconomics({
        averageBookingValueUsd: Number(body.averageBookingValueUsd ?? 200),
        flyOrRideCommissionPct: Number(body.flyOrRideCommissionPct ?? 20),
        alphaVisionCommissionPct: Number(body.alphaVisionCommissionPct ?? 5),
        averageCacUsd: Number(body.averageCacUsd ?? 12),
        otherVariableCostPerBookingUsd: Number(body.otherVariableCostPerBookingUsd ?? 5),
      });
      return NextResponse.json({ ok: true, rows });
    }

    if (action === "update_budget_policy") {
      policy = {
        ...policy,
        maxDailyBudgetUsd: Number(body.maxDailyBudgetUsd ?? policy.maxDailyBudgetUsd),
        maxMonthlyBudgetUsd: Number(body.maxMonthlyBudgetUsd ?? policy.maxMonthlyBudgetUsd),
        requireHumanApproval: Boolean(body.requireHumanApproval ?? policy.requireHumanApproval),
      };
      return NextResponse.json({ ok: true, policy });
    }

    return NextResponse.json({ ok: false, error: `Unknown Growth OS action: ${action}` }, { status: 400 });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Growth OS error" },
      { status: 400 }
    );
  }
}
