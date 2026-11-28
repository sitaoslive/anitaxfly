import { NextResponse } from "next/server";
import {
  resolveWebhookTransition,
  verifyWompiSignature,
  WompiWebhookPayload,
} from "@/lib/payments/wompi";

// Process-local idempotency cache for prototype verification; DB payment_events table handles persistence
const processedEvents = new Set<string>();

export async function POST(request: Request) {
  const secret = process.env.WOMPI_EVENTS_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: "Payment webhook secret not configured" },
      { status: 503 }
    );
  }

  try {
    const payload = (await request.json()) as WompiWebhookPayload;
    if (!verifyWompiSignature(payload, secret)) {
      return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
    }

    const tx = payload.data?.transaction;
    if (!tx?.id || !tx?.status) {
      return NextResponse.json({ error: "Malformed transaction payload" }, { status: 400 });
    }

    const result = resolveWebhookTransition({
      txId: tx.id,
      txStatus: tx.status,
      holdExpired: false,
      processedEventIds: processedEvents,
    });

    return NextResponse.json({ received: true, ...result }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
}
