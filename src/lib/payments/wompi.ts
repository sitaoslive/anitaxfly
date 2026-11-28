import crypto from "crypto";

export interface WompiWebhookPayload {
  event: string;
  data: {
    transaction: {
      id: string;
      reference: string;
      status: "APPROVED" | "DECLINED" | "VOIDED" | "ERROR" | string;
      amount_in_cents: number;
    };
  };
  signature?: {
    properties: string[];
    checksum: string;
  };
  timestamp: number;
}

/**
 * Computes Wompi SHA-256 event signature over concatenated properties + timestamp + eventsSecret.
 */
export function computeWompiSignature(
  payload: WompiWebhookPayload,
  eventsSecret: string
): string {
  const tx = payload.data?.transaction;
  const props = payload.signature?.properties ?? [
    "transaction.id",
    "transaction.status",
    "transaction.amount_in_cents",
  ];

  const values = props.map((propPath) => {
    if (propPath === "transaction.id") return String(tx?.id ?? "");
    if (propPath === "transaction.status") return String(tx?.status ?? "");
    if (propPath === "transaction.amount_in_cents") return String(tx?.amount_in_cents ?? "");
    return "";
  });

  const raw = `${values.join("")}${payload.timestamp}${eventsSecret}`;
  return crypto.createHash("sha256").update(raw).digest("hex");
}

export function verifyWompiSignature(
  payload: WompiWebhookPayload,
  eventsSecret: string
): boolean {
  if (!eventsSecret || !payload.signature?.checksum) return false;
  const expected = computeWompiSignature(payload, eventsSecret);
  const expectedBuf = Buffer.from(expected, "utf8");
  const actualBuf = Buffer.from(payload.signature.checksum, "utf8");
  if (expectedBuf.length !== actualBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

export interface WebhookProcessingResult {
  duplicate: boolean;
  paymentState: "approved" | "declined" | "late_payment_review";
  action: "confirm_booking" | "release_hold" | "manual_reconciliation" | "noop";
}

export function resolveWebhookTransition(params: {
  txId: string;
  txStatus: string;
  holdExpired: boolean;
  processedEventIds: Set<string>;
}): WebhookProcessingResult {
  if (params.processedEventIds.has(params.txId)) {
    return {
      duplicate: true,
      paymentState: params.txStatus === "APPROVED" ? "approved" : "declined",
      action: "noop",
    };
  }

  params.processedEventIds.add(params.txId);

  if (params.txStatus === "APPROVED") {
    if (params.holdExpired) {
      return {
        duplicate: false,
        paymentState: "late_payment_review",
        action: "manual_reconciliation",
      };
    }
    return {
      duplicate: false,
      paymentState: "approved",
      action: "confirm_booking",
    };
  }

  return {
    duplicate: false,
    paymentState: "declined",
    action: "release_hold",
  };
}
