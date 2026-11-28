import { NextResponse } from "next/server";
import { EXPERIENCES_CATALOG, FLYING_SITES_DEMO } from "@/lib/data/demo-catalog";
import { canAcceptNewBooking } from "@/lib/domain/booking-engine";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const slug = typeof body?.experienceSlug === "string" ? body.experienceSlug : "";
    const participants = Number(body?.participants ?? 1);

    const exp = EXPERIENCES_CATALOG.find((e) => e.slug === slug);
    if (!exp) {
      return NextResponse.json({ error: "Experience not found" }, { status: 404 });
    }

    if (exp.brand === "skyfly") {
      const site = FLYING_SITES_DEMO[0];
      const check = canAcceptNewBooking(
        site.operationalStatus,
        participants,
        site.eligiblePilotsCountDemo
      );
      if (!check.allowed) {
        return NextResponse.json({ error: check.reason }, { status: 409 });
      }
    }

    if (!Number.isInteger(participants) || participants < 1 || participants > 6) {
      return NextResponse.json(
        { error: "Participants must be between 1 and 6" },
        { status: 400 }
      );
    }

    const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();
    return NextResponse.json(
      {
        mode: "prototype_hold_simulation",
        holdId: `hold-${Date.now()}`,
        experienceSlug: exp.slug,
        participants,
        expiresAt,
        note: "In production this executes PostgreSQL RPC create_booking_hold_atomic with SELECT ... FOR UPDATE.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
