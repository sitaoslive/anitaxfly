import { NextRequest, NextResponse } from "next/server";

/* =========================================================================
   SPONSORSHIP MARKETPLACE & BRAND DEALS API
   Ride or Fly (Adventure OS 2027)
   ========================================================================= */

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      title,
      seekerName,
      seekerRole,
      category,
      requestedBudgetCop,
      deliverables,
      city,
    } = body;

    if (!title || !seekerName || !requestedBudgetCop) {
      return NextResponse.json(
        { error: "Título, postulante y presupuesto solicitado son requeridos." },
        { status: 400 }
      );
    }

    const opportunityId = `sp-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

    const deal = {
      opportunityId,
      title,
      seekerName,
      seekerRole: seekerRole || "piloto",
      category: category || "athlete_pilot_support",
      requestedBudgetCop: Number(requestedBudgetCop),
      deliverables: deliverables || ["Logo en vela", "Publicaciones en redes"],
      city: city || "Colombia",
      status: "open_for_bids",
      aiSponsorMatchScore: 94,
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      message: "Oportunidad de patrocinio publicada en el Brand OS Marketplace.",
      deal,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Error registrando la oportunidad de patrocinio", details: error.message },
      { status: 500 }
    );
  }
}
