import { NextRequest, NextResponse } from "next/server";

/**
 * WHOP CONNECT & AUTOMATED COMMISSION SPLIT ENGINE
 * Handles 3-way marketplace payout calculation & Whop Transfers/Connected Accounts readiness:
 * 1) Partner / Brand / Pilot Connected Account (Whop Company/User ID)
 * 2) Ride or Fly Platform Company Account (Anita)
 * 3) Alpha Vision Method LLC Account (Phase 1 Recovery vs Phase 2 Ongoing)
 */
export async function GET(req: NextRequest) {
  const origin = new URL(req.url).origin;
  const envStatus = {
    WHOP_API_KEY: Boolean(process.env.WHOP_API_KEY && process.env.WHOP_API_KEY !== "whop_demo_key"),
    WHOP_APP_ID: Boolean(process.env.WHOP_APP_ID),
    WHOP_COMPANY_ID: Boolean(process.env.WHOP_COMPANY_ID),
    WHOP_WEBHOOK_SECRET: Boolean(process.env.WHOP_WEBHOOK_SECRET && process.env.WHOP_WEBHOOK_SECRET !== "whop_secret"),
    WHOP_ALPHA_VISION_ACCOUNT_ID: Boolean(process.env.WHOP_ALPHA_VISION_ACCOUNT_ID),
  };

  const liveReady = envStatus.WHOP_API_KEY && envStatus.WHOP_COMPANY_ID && envStatus.WHOP_WEBHOOK_SECRET;

  return NextResponse.json({
    mode: liveReady ? "live_connected" : "sandbox_ready",
    webhookEndpointUrl: `${origin}/api/whop/webhook`,
    envStatus,
    supportedSplitFlows: [
      {
        id: "whop_checkout_application_fee",
        name: "Whop Marketplace Checkout (Application Fee)",
        description: "Automatic platform fee deducted at checkout; partner receives net directly into their Whop balance.",
      },
      {
        id: "whop_transfers_api",
        name: "Whop Ledger Transfers API (3-Way Split)",
        description: "On payment.succeeded webhook, executes idempotent Whop Transfers to Partner, Ride or Fly (Anita), and Alpha Vision Method LLC.",
      },
      {
        id: "hybrid_wompi_whop",
        name: "Hybrid Colombia + Global Routing",
        description: "Wompi for local Colombian PSE/Nequi COP payments + Whop for USD/EUR international cards, memberships & instant partner payouts.",
      },
    ],
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = body.action || "simulate_split";

    if (action === "create_partner_onboarding_link") {
      const partnerName = String(body.partnerName || "Partner");
      const partnerEmail = String(body.partnerEmail || "partner@rideorfly.co");
      const partnerRole = String(body.partnerRole || "brand");
      const companyId = process.env.WHOP_COMPANY_ID || "biz_rideorfly_hq";

      return NextResponse.json({
        ok: true,
        mode: process.env.WHOP_API_KEY ? "live_ready" : "sandbox_simulation",
        partnerName,
        partnerEmail,
        partnerRole,
        whopOnboardingUrl: `https://whop.com/dashboard/settings/payouts/?referrer=${encodeURIComponent(companyId)}&partner=${encodeURIComponent(partnerName)}`,
        instructions:
          "El aliado crea o conecta su cuenta de pagos en Whop (KYC + cuenta bancaria o USDC/USD) y pega su Company/User ID (biz_... o user_...) en Brand OS o Partner Onboarding.",
      });
    }

    // 3-Way Commission Split Calculation (COP & USD)
    const grossCop = Math.max(0, Number(body.grossAmountCop || 500000));
    const usdRate = Number(body.usdExchangeRate || 4000);
    const partnerCommissionPct = Math.min(50, Math.max(0, Number(body.platformCommissionPct ?? 12)));
    const phase = body.partnershipPhase === "phase_2_ongoing" ? "phase_2_ongoing" : "phase_1_recovery";
    const isOwnOperation = Boolean(body.isOwnOperation);
    const whopFeePct = 0.03; // ~3% Whop card processing estimate

    const whopProcessingFeeCop = Math.round(grossCop * whopFeePct);
    const platformCommissionCop = isOwnOperation
      ? grossCop - whopProcessingFeeCop
      : Math.round(grossCop * (partnerCommissionPct / 100));
    const partnerPayoutCop = isOwnOperation
      ? 0
      : Math.max(0, grossCop - platformCommissionCop - whopProcessingFeeCop);

    // Contractual Alpha Vision allocation per Master Audit (Draft contractual rates)
    const alphaVisionPctOfBase = isOwnOperation
      ? phase === "phase_1_recovery"
        ? 0.08
        : 0.04
      : phase === "phase_1_recovery"
        ? 0.40
        : 0.25;

    const alphaVisionShareCop = Math.round(
      (isOwnOperation ? grossCop : platformCommissionCop) * alphaVisionPctOfBase
    );
    const anitaNetShareCop = Math.max(0, platformCommissionCop - alphaVisionShareCop);

    const idempotencyKey = `whop_split_${Date.now()}`;

    return NextResponse.json({
      ok: true,
      idempotencyKey,
      phase,
      isOwnOperation,
      breakdownCop: {
        grossCop,
        whopProcessingFeeCop,
        partnerPayoutCop,
        platformCommissionCop,
        anitaNetShareCop,
        alphaVisionShareCop,
      },
      breakdownUsd: {
        grossUsd: Number((grossCop / usdRate).toFixed(2)),
        whopProcessingFeeUsd: Number((whopProcessingFeeCop / usdRate).toFixed(2)),
        partnerPayoutUsd: Number((partnerPayoutCop / usdRate).toFixed(2)),
        anitaNetShareUsd: Number((anitaNetShareCop / usdRate).toFixed(2)),
        alphaVisionShareUsd: Number((alphaVisionShareCop / usdRate).toFixed(2)),
      },
      whopTransfersPayload: [
        ...(partnerPayoutCop > 0
          ? [
              {
                destination_id: String(body.partnerWhopAccountId || "biz_partner_connected_id"),
                amount: Number((partnerPayoutCop / usdRate).toFixed(2)),
                currency: "usd",
                notes: `Partner net payout (${100 - partnerCommissionPct}%)`,
                idempotence_key: `${idempotencyKey}_partner`,
              },
            ]
          : []),
        {
          destination_id: process.env.WHOP_ALPHA_VISION_ACCOUNT_ID || "biz_alpha_vision_method_llc",
          amount: Number((alphaVisionShareCop / usdRate).toFixed(2)),
          currency: "usd",
          notes: `Alpha Vision Method LLC contractual split (${phase})`,
          idempotence_key: `${idempotencyKey}_alphavision`,
        },
      ],
    });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Error calculando split de Whop" }, { status: 500 });
  }
}
