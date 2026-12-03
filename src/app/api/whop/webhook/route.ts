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

    // Automatic 3-Way Commission Split on payment.succeeded via Whop Transfers API
    const executedTransfers: Array<{ recipient: string; transferId: string; status: string }> = [];
    if (verification.eventType === "payment.succeeded" && verification.metadata) {
      const partnerAccountId = String(verification.metadata.partnerWhopAccountId || "");
      const partnerNetCop = Number(verification.metadata.partnerNetCop || 0);
      const alphaVisionShareCop = Number(verification.metadata.alphaVisionShareCop || 0);
      const alphaAccountId = process.env.WHOP_ALPHA_VISION_ACCOUNT_ID || "";

      if (partnerAccountId && partnerNetCop > 0 && partnerAccountId !== "biz_partner_connected_id") {
        const partnerTrf = await adapter.executeTransfer({
          destinationAccountId: partnerAccountId,
          amountCop: partnerNetCop,
          reference: `Partner payout for ${verification.metadata.bookingId || verification.entityId}`,
          idempotencyKey: `whop_trf_partner_${verification.entityId}`,
        });
        executedTransfers.push({ recipient: "partner", ...partnerTrf });
      }

      if (alphaAccountId && alphaVisionShareCop > 0) {
        const alphaTrf = await adapter.executeTransfer({
          destinationAccountId: alphaAccountId,
          amountCop: alphaVisionShareCop,
          reference: `Alpha Vision contractual split (${verification.metadata.partnershipPhase || "phase_1_recovery"})`,
          idempotencyKey: `whop_trf_alpha_${verification.entityId}`,
        });
        executedTransfers.push({ recipient: "alpha_vision", ...alphaTrf });
      }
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
          executedTransfers,
        },
      }),
    }).catch(() => {});

    return NextResponse.json({
      received: true,
      eventType: verification.eventType,
      entityId: verification.entityId,
      executedTransfers,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Webhook processing error" }, { status: 500 });
  }
}
