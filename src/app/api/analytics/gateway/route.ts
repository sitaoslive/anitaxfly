import { NextResponse } from "next/server";

const ALLOWED_EVENTS = new Set([
  "gateway_viewed",
  "ride_selected",
  "fly_selected",
  "language_changed",
  "customer_portal_opened",
]);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body || typeof body.event !== "string" || !ALLOWED_EVENTS.has(body.event)) {
      return NextResponse.json({ error: "Invalid gateway event" }, { status: 400 });
    }

    // Note: Anonymous gateway visits are aggregated ONLY for analytics;
    // never creates anonymous fake contacts in GoHighLevel CRM.
    return NextResponse.json(
      {
        accepted: true,
        event: body.event,
        crmCreated: false,
      },
      { status: 202 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }
}
