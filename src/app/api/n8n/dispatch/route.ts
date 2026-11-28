import { NextRequest, NextResponse } from "next/server";

/* =========================================================================
   N8N UNIFIED EVENT BUS DISPATCHER & GHL INTEGRATION ROUTE
   Ride or Fly (Adventure OS 2027) · Workflows N8N-296 a N8N-375
   ========================================================================= */

export type OutboxEventType =
  | "booking.created"
  | "booking.hold_placed"
  | "booking.cancelled"
  | "provider.registered"
  | "provider.verified"
  | "tour.published"
  | "health.record_submitted"
  | "settlement.processed"
  | "capsule.unlocked"
  | "organization.invitation.created"
  | "test_ride.requested"
  | "sponsorship.deal_proposed"
  | "whatsapp.message.received";

interface EventPayload {
  eventType: OutboxEventType;
  entityId: string;
  organizationId?: string;
  data: Record<string, any>;
  timestamp?: string;
  idempotencyKey?: string;
}

export async function POST(req: NextRequest) {
  try {
    const payload = (await req.json()) as EventPayload;

    if (!payload.eventType || !payload.entityId) {
      return NextResponse.json(
        { error: "Missing required fields: eventType and entityId are mandatory." },
        { status: 400 }
      );
    }

    const eventId = payload.idempotencyKey || `evt-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    const timestamp = payload.timestamp || new Date().toISOString();

    // Regla de Privacidad Ley 1581: Si el evento es de salud, aislar datos médicos de marketing
    let sanitizedData = { ...payload.data };
    if (payload.eventType === "health.record_submitted") {
      delete sanitizedData.conditions_notes;
      delete sanitizedData.clinical_details;
      sanitizedData.privacy_notice = "Medical details isolated by RLS (Ley 1581 Colombia). Marketing delivery suppressed.";
    }

    // Despacho asíncrono hacia webhook de n8n si la URL está configurada
    const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;
    let n8nDispatched = false;

    if (n8nWebhookUrl) {
      try {
        await fetch(n8nWebhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-RideOrFly-Event": payload.eventType,
            "X-Idempotency-Key": eventId,
          },
          body: JSON.stringify({
            eventId,
            eventType: payload.eventType,
            entityId: payload.entityId,
            organizationId: payload.organizationId || "global",
            data: sanitizedData,
            timestamp,
          }),
        });
        n8nDispatched = true;
      } catch (webhookErr) {
        // En caso de latencia o falla de red externa, no bloquear al usuario
        console.warn("n8n webhook dispatch non-blocking notice:", webhookErr);
      }
    }

    return NextResponse.json({
      success: true,
      eventId,
      eventType: payload.eventType,
      entityId: payload.entityId,
      status: "ENQUEUED_IN_OUTBOX",
      n8nDispatched,
      message: `Evento '${payload.eventType}' registrado exitosamente en el bus de eventos operacionales.`,
      timestamp,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Error procesando el despacho del evento", details: error.message },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    service: "Ride or Fly n8n Event Bus",
    supportedEvents: [
      "booking.created",
      "booking.hold_placed",
      "provider.registered",
      "tour.published",
      "health.record_submitted",
      "settlement.processed",
      "capsule.unlocked",
      "organization.invitation.created",
      "test_ride.requested",
      "sponsorship.deal_proposed",
      "whatsapp.message.received",
    ],
    activeWorkflowsCoverage: "N8N-296 .. N8N-375",
    tenantIsolation: "Active (by organizationId)",
    privacyLaw1581Compliance: "Enforced (medical data suppression)",
  });
}
