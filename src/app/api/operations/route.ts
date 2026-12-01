import { NextRequest, NextResponse } from "next/server";
import {
  INITIAL_OPS_LISTINGS,
  LiveOperationalListing,
} from "@/lib/data/live-platform-store";

/* =========================================================================
   UNIFIED OPERATIONS BACKEND API (PILOTS, INSTRUCTORS & TOUR OPERATORS)
   Lets Pilots add flight packages, Instructors schedule moto classes,
   and Tour Guides manage routes — synced with Super Admin.
   ========================================================================= */

let serverOpsListings: LiveOperationalListing[] = [...INITIAL_OPS_LISTINGS];

export async function GET(req: NextRequest) {
  const ownerRole = req.nextUrl.searchParams.get("ownerRole");
  const list = ownerRole
    ? serverOpsListings.filter((item) => item.ownerRole === ownerRole)
    : serverOpsListings;

  return NextResponse.json({
    total: list.length,
    listings: list,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      ownerRole,
      ownerName,
      title,
      city,
      venue,
      priceCop,
      duration,
      maxCapacity,
      scheduleSummary,
      equipmentIncluded,
    } = body;

    if (!title || !priceCop || !ownerRole) {
      return NextResponse.json(
        { error: "Rol, título y tarifa son obligatorios." },
        { status: 400 }
      );
    }

    const listing: LiveOperationalListing = {
      id: `ops-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      ownerRole,
      ownerName: ownerName || "Operador Ride or Fly",
      title: String(title).trim(),
      city: String(city || "Medellín"),
      venue: String(venue || "Sede Principal"),
      priceCop: Math.round(Number(priceCop)),
      duration: String(duration || "2 horas"),
      maxCapacity: Math.max(1, Number(maxCapacity || 4)),
      scheduleSummary: String(scheduleSummary || "Sábados y Domingos · 9:00 AM"),
      equipmentIncluded: String(equipmentIncluded || "Equipo certificado y seguro incluido"),
      status: "active",
      createdAt: new Date().toISOString(),
    };

    serverOpsListings = [listing, ...serverOpsListings];

    return NextResponse.json({
      success: true,
      message: `"${listing.title}" publicado y sincronizado con el Marketplace y Super Admin.`,
      listing,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Error guardando servicio operativo", details: error?.message },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status } = body;
    if (!id) return NextResponse.json({ error: "ID requerido" }, { status: 400 });

    let updated: LiveOperationalListing | null = null;
    serverOpsListings = serverOpsListings.map((item) => {
      if (item.id !== id) return item;
      updated = { ...item, status: status || (item.status === "active" ? "paused" : "active") };
      return updated;
    });

    return NextResponse.json({ success: true, listing: updated });
  } catch (error: any) {
    return NextResponse.json({ error: "Error actualizando servicio", details: error?.message }, { status: 500 });
  }
}
