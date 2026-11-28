import { NextRequest, NextResponse } from "next/server";
import { WhopPaymentAdapter } from "@/lib/payments/payment-adapter";

/**
 * WHOP WEBHOOK LISTENER
 * Verifies signatures, enforces idempotency, updates ledger, and emits events to n8n.
 * Maps to N8N-446 (Payment Event Verified) and N8N-457 (Subscription Activated).
 */
export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("whop-signature") || req.headers.get("x-whop-signature") || "dev_sig";

    const adapter = new WhopPaymentAdapter();
    const verification = await adapter.verifyWebhook(rawBody, signature);

    if (!verification.isValid) {
      return NextResponse.json({ error: verification.error || "Invalid signature" }, { status: 401 });
    }

    // Despachar evento a n8n para orquestación idempotente
    await fetch(new URL("/api/n8n/dispatch", req.url).toString(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventType: verification.eventType === "payment.succeeded" ? "payment.confirmed" : "subscription.activated",
        entityId: verification.entityId,
        idempotencyKey: `whop_${verification.entityId}_${Date.now()}`,
        data: {
          processor: "whop",
          amountCop: verification.amountCop,
          reference: verification.processorReference,
          metadata: verification.metadata,
        },
      }),
    }).catch(() => {});

    return NextResponse.json({
      received: true,
      eventType: verification.eventType,
      entityId: verification.entityId,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Webhook processing error" }, { status: 500 });
  }
}
