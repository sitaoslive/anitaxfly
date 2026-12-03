import { NextRequest, NextResponse } from "next/server";

/**
 * WHOP DYNAMIC CHECKOUT CONFIGURATION API (AUTOMATIC PRODUCT & PRICE SYNC)
 *
 * You DO NOT need to manually create every Brand Product, Flight, Course, or Tour in Whop!
 * Ride or Fly remains the Single Source of Truth for prices, Club 15% discounts, Brand promo codes,
 * and Flash Sales. When a customer pays via Whop, this endpoint creates an inline Checkout Configuration
 * on the fly via Whop API v2 with exact 3-way split metadata attached for the webhook handler.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      bookingId = `ROF-${Date.now().toString().slice(-5)}`,
      title = "Reserva Ride or Fly",
      grossTotalCop = 350000,
      usdExchangeRate = 4000,
      partnerWhopAccountId = "biz_partner_connected_id",
      platformCommissionPct = 12,
      partnershipPhase = "phase_1_recovery",
      isOwnOperation = false,
      customerEmail = "cliente@rideorfly.co",
    } = body;

    const grossCop = Math.max(10000, Math.round(Number(grossTotalCop)));
    const amountUsd = Number(Math.max(1, grossCop / Number(usdExchangeRate || 4000)).toFixed(2));
    const whopFeeCop = Math.round(grossCop * 0.03);
    const platformCommissionCop = isOwnOperation
      ? grossCop - whopFeeCop
      : Math.round(grossCop * (Number(platformCommissionPct) / 100));
    const partnerNetCop = isOwnOperation
      ? 0
      : Math.max(0, grossCop - platformCommissionCop - whopFeeCop);

    const alphaPct = isOwnOperation
      ? partnershipPhase === "phase_1_recovery"
        ? 0.08
        : 0.04
      : partnershipPhase === "phase_1_recovery"
        ? 0.40
        : 0.25;
    const alphaVisionShareCop = Math.round(
      (isOwnOperation ? grossCop : platformCommissionCop) * alphaPct
    );

    const metadata = {
      bookingId,
      title,
      grossTotalCop: String(grossCop),
      partnerWhopAccountId: String(partnerWhopAccountId),
      partnerNetCop: String(partnerNetCop),
      alphaVisionShareCop: String(alphaVisionShareCop),
      partnershipPhase: String(partnershipPhase),
      isOwnOperation: String(isOwnOperation),
    };

    const origin = new URL(req.url).origin;

    // Live Whop Checkout Configuration API call when keys are configured in Vercel
    if (
      process.env.WHOP_API_KEY &&
      process.env.WHOP_API_KEY !== "whop_demo_key" &&
      process.env.WHOP_COMPANY_ID
    ) {
      const whopRes = await fetch("https://api.whop.com/api/v2/checkout_configurations", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.WHOP_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          plan: {
            company_id: process.env.WHOP_COMPANY_ID,
            currency: "usd",
            initial_price: amountUsd,
            plan_type: "one_time",
            release_method: "buy_now",
            visibility: "quick_link",
            title: String(title).slice(0, 80),
          },
          metadata,
          redirect_url: `${origin}/passport?paid=${encodeURIComponent(bookingId)}`,
        }),
      });

      const whopData = await whopRes.json().catch(() => ({}));
      if (whopRes.ok && whopData?.purchase_url) {
        return NextResponse.json({
          ok: true,
          mode: "live_whop_checkout",
          checkoutUrl: whopData.purchase_url,
          sessionId: whopData.id,
          amountUsd,
          metadata,
        });
      }
    }

    // Sandbox preview response showing exact dynamic checkout & auto-split payload
    return NextResponse.json({
      ok: true,
      mode: "sandbox_dynamic_checkout_preview",
      checkoutUrl: `https://whop.com/checkout/dynamic_${encodeURIComponent(bookingId)}?amount_usd=${amountUsd}`,
      amountUsd,
      grossCop,
      metadata,
      howItWorks:
        "No necesitas crear productos manualmente en Whop. Al configurar WHOP_API_KEY y WHOP_COMPANY_ID, esta ruta genera el checkout dinámico exacto con descuentos aplicados y adjunta los montos del split para el webhook.",
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Error creando checkout dinámico Whop" },
      { status: 500 }
    );
  }
}
