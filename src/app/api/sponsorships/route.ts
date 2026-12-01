import { NextRequest, NextResponse } from "next/server";
import {
  INITIAL_LIVE_SPONSORSHIPS,
  LiveSponsorshipDeal,
  SponsorshipTargetType,
} from "@/lib/data/live-platform-store";

/* =========================================================================
   SPONSORSHIP MARKETPLACE & TARGETED DEAL ROOM API (GET / POST / PATCH)
   Supports sponsoring specific Tours, Motorcycle Classes, Paragliding Flights,
   Flying Sites, and Events — with live badges on public pages once active!
   ========================================================================= */

let serverSponsorships: LiveSponsorshipDeal[] = [...INITIAL_LIVE_SPONSORSHIPS];

export async function GET(req: NextRequest) {
  const status = req.nextUrl.searchParams.get("status");
  const targetType = req.nextUrl.searchParams.get("targetType");

  const deals = serverSponsorships.filter((d) => {
    if (status && status !== "all" && d.status !== status) return false;
    if (targetType && targetType !== "all" && d.targetType !== targetType) return false;
    return true;
  });

  return NextResponse.json({
    total: deals.length,
    deals,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      targetType = "tour",
      targetId,
      targetTitle,
      targetCity,
      sponsorBrandName,
      sponsorContactName,
      sponsorEmail,
      tier = "title_sponsor",
      budgetCop,
      badgeText,
      participantPerk,
      deliverables,
      autoActivate,
    } = body;

    if (!targetTitle || !sponsorBrandName || !budgetCop) {
      return NextResponse.json(
        { error: "Experiencia/Tour a patrocinar, nombre de marca y presupuesto son obligatorios." },
        { status: 400 }
      );
    }

    const newDeal: LiveSponsorshipDeal = {
      id: `sp-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      targetType: targetType as SponsorshipTargetType,
      targetId: targetId || `target-${Date.now()}`,
      targetTitle: String(targetTitle),
      targetCity: String(targetCity || "Colombia"),
      sponsorBrandName: String(sponsorBrandName).trim(),
      sponsorContactName: String(sponsorContactName || "Representante Comercial").trim(),
      sponsorEmail: String(sponsorEmail || "patrocinios@marca.co").trim(),
      tier,
      budgetCop: Math.round(Number(budgetCop)),
      badgeText: String(badgeText || `Patrocinado por ${sponsorBrandName}`).trim(),
      participantPerk: String(participantPerk || "Beneficio exclusivo para participantes de esta experiencia"),
      deliverables: Array.isArray(deliverables) && deliverables.length > 0
        ? deliverables
        : ["Sello oficial en la experiencia", "Logo en material audiovisual", "Mención en Adventure Passport"],
      status: autoActivate ? "active" : "proposed",
      createdAt: new Date().toISOString(),
    };

    serverSponsorships = [newDeal, ...serverSponsorships];

    return NextResponse.json({
      success: true,
      message: autoActivate
        ? `Patrocinio activado en vivo para "${newDeal.targetTitle}".`
        : `Propuesta de patrocinio enviada para "${newDeal.targetTitle}". Anita puede aprobarla desde Super Admin.`,
      deal: newDeal,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Error registrando el patrocinio", details: error?.message },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status } = body;
    if (!id || !status) {
      return NextResponse.json({ error: "ID y nuevo estado son requeridos." }, { status: 400 });
    }

    let updated: LiveSponsorshipDeal | null = null;
    serverSponsorships = serverSponsorships.map((d) => {
      if (d.id !== id) return d;
      updated = { ...d, status };
      return updated;
    });

    return NextResponse.json({
      success: true,
      deal: updated,
      message: status === "active" ? "Patrocinio activado y visible en la web pública." : "Estado actualizado.",
    });
  } catch (error: any) {
    return NextResponse.json({ error: "Error actualizando patrocinio", details: error?.message }, { status: 500 });
  }
}
