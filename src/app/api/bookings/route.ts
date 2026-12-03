import { NextRequest, NextResponse } from "next/server";
import {
  BookingOrderKind,
  INITIAL_LIVE_BOOKINGS,
  LiveBookingOrderRecord,
} from "@/lib/data/live-platform-store";

/* =========================================================================
   UNIFIED LIVE BOOKINGS & SHOP ORDERS API (GET / POST / PATCH)
   Connects Customer Checkout (/checkout) -> Customer Passport (/passport)
   -> Pilot Cockpit (/pilot) / Instructor OS (/instructor) / Brand OS (/brand/dashboard)
   -> Provider OS (/provider/dashboard) -> Super Admin (/admin/super).
   ========================================================================= */

let serverBookings: LiveBookingOrderRecord[] = [...INITIAL_LIVE_BOOKINGS];

export async function GET(req: NextRequest) {
  const kind = req.nextUrl.searchParams.get("kind");
  const list = kind && kind !== "all"
    ? serverBookings.filter((b) => b.kind === kind)
    : serverBookings;

  return NextResponse.json({
    total: list.length,
    bookings: list,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      kind = "flight",
      title,
      itemId,
      providerOrBrandName,
      customerName,
      customerEmail,
      customerPhone,
      customerCity,
      scheduledDate,
      quantity = 1,
      passengerWeightKg,
      isClubMember = false,
      isGiftVoucher = false,
      healthWaiverAccepted = true,
      grossTotalCop,
      clubSavingsCop = 0,
    } = body;

    if (!title || !customerName || !grossTotalCop) {
      return NextResponse.json(
        { error: "Título, nombre del cliente y monto son obligatorios." },
        { status: 400 }
      );
    }

    const numericGross = Math.max(0, Math.round(Number(grossTotalCop)));
    const bookingKind = kind as BookingOrderKind;

    // Contractual commission & Alpha Vision recovery phase allocation
    const isThirdPartyOrShop = bookingKind === "shop_order";
    const platformCommissionPct = isThirdPartyOrShop ? 0.12 : 0.08;
    const platformCommissionCop = Math.round(numericGross * platformCommissionPct);
    const alphaVisionShareCop = isThirdPartyOrShop
      ? Math.round(platformCommissionCop * 0.4) // 40% of 3rd party commission in recovery phase
      : platformCommissionCop; // 8% of own flights/courses/tours in recovery phase
    const providerNetCop = Math.max(0, numericGross - platformCommissionCop);

    const prefix =
      bookingKind === "flight"
        ? "BK-SKY"
        : bookingKind === "moto_class"
          ? "BK-MOTO"
          : bookingKind === "tour"
            ? "BK-TOUR"
            : "ORD-SHOP";
    const suffix = Date.now().toString().slice(-4);
    const id = `${prefix}-${suffix}`;
    const qrToken = `QR-ROF-${id}`;
    const now = new Date().toISOString();

    const record: LiveBookingOrderRecord = {
      id,
      kind: bookingKind,
      qrToken,
      title: String(title),
      itemId: String(itemId || id),
      providerOrBrandName: String(
        providerOrBrandName ||
          (bookingKind === "flight"
            ? "Skyfly Oficial"
            : bookingKind === "moto_class"
              ? "Cero a Cien Academy"
              : bookingKind === "tour"
                ? "Ride or Fly Tours"
                : "Marca Oficial Ride or Fly")
      ),
      customerName: String(customerName).trim(),
      customerEmail: String(customerEmail || "cliente@rideorfly.co").trim(),
      customerPhone: String(customerPhone || "+57 300 000 0000").trim(),
      customerCity: String(customerCity || "Medellín").trim(),
      scheduledDate: String(scheduledDate || "Próximo fin de semana · 10:00 AM"),
      quantity: Math.max(1, Number(quantity) || 1),
      passengerWeightKg: passengerWeightKg ? Number(passengerWeightKg) : undefined,
      isClubMember: Boolean(isClubMember),
      isGiftVoucher: Boolean(isGiftVoucher),
      healthWaiverAccepted: Boolean(healthWaiverAccepted),
      grossTotalCop: numericGross,
      clubSavingsCop: Math.max(0, Math.round(Number(clubSavingsCop) || 0)),
      platformCommissionCop,
      alphaVisionShareCop,
      providerNetCop,
      status: "confirmed",
      pointsEarned: Math.max(50, Math.round(numericGross / 1000)),
      createdAt: now,
      updatedAt: now,
    };

    serverBookings = [record, ...serverBookings];

    // Privacy-safe commercial sync to GoHighLevel (ZERO medical/weight fields transmitted)
    fetch(new URL("/api/ghl/sync", req.url).toString(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventType: bookingKind === "shop_order" ? "shop.order_paid" : "booking.confirmed",
        customerName: record.customerName,
        customerEmail: record.customerEmail,
        customerPhone: record.customerPhone,
        customerCity: record.customerCity,
        title: record.title,
        grossTotalCop: record.grossTotalCop,
        tags: [
          "ride-or-fly",
          bookingKind,
          record.isClubMember ? "club-member" : "standard-client",
        ],
      }),
    }).catch(() => {});

    return NextResponse.json({
      success: true,
      message: `Reserva/Pedido ${record.id} confirmado y enrutado a todos los paneles en tiempo real.`,
      booking: record,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Error creando reserva o pedido", details: error?.message },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status, mediaDeliveredUrl, shippingTrackingNumber, instructorNote } = body;
    if (!id) {
      return NextResponse.json({ error: "ID de reserva/pedido requerido." }, { status: 400 });
    }

    let updated: LiveBookingOrderRecord | null = null;
    serverBookings = serverBookings.map((b) => {
      if (b.id !== id) return b;
      const next: LiveBookingOrderRecord = {
        ...b,
        status: status || b.status,
        mediaDeliveredUrl: mediaDeliveredUrl ?? b.mediaDeliveredUrl,
        shippingTrackingNumber: shippingTrackingNumber ?? b.shippingTrackingNumber,
        instructorNote: instructorNote ?? b.instructorNote,
        updatedAt: new Date().toISOString(),
      };
      updated = next;
      return next;
    });

    return NextResponse.json({
      success: true,
      booking: updated,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Error actualizando estado de reserva", details: error?.message },
      { status: 500 }
    );
  }
}
