import { NextRequest, NextResponse } from "next/server";
import { generateDigitalClubCard, BillingCycle, MembershipTier } from "@/lib/domain/club-membership";

/* =========================================================================
   CLUB MEMBERSHIP SUBSCRIPTION API
   Ride or Fly (Adventure OS 2027) · Master Prompt 07 — Part 2
   ========================================================================= */

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { userName, userEmail, userPhone, planTier = "club", billingCycle = "annual" } = body;

    if (!userName || !userEmail) {
      return NextResponse.json(
        { error: "Nombre completo y correo electrónico son requeridos." },
        { status: 400 }
      );
    }

    const subscriptionId = `sub-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    const priceCop = billingCycle === "annual" ? 249000 : 29900;

    const digitalCard = generateDigitalClubCard(userName, planTier as MembershipTier);

    const subscriptionRecord = {
      subscriptionId,
      userName,
      userEmail,
      userPhone: userPhone || "",
      tier: planTier,
      billingCycle: billingCycle as BillingCycle,
      priceCop,
      status: "active",
      entitlements: [
        "member_pricing_up_to_20_pct",
        "last_minute_flash_deals",
        "brand_equipment_discounts",
        "rewards_multiplier_2x",
        "early_event_access",
        "partner_benefits_glamping_workshops",
      ],
      digitalCard,
      activatedAt: new Date().toISOString(),
      nextRenewalAt: new Date(Date.now() + (billingCycle === "annual" ? 365 : 30) * 24 * 60 * 60 * 1000).toISOString(),
    };

    return NextResponse.json({
      success: true,
      message: "¡Bienvenido a Ride or Fly Club! Tu membresía ha sido activada con éxito.",
      subscription: subscriptionRecord,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Error procesando la suscripción al Club", details: error.message },
      { status: 500 }
    );
  }
}
