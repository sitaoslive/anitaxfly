import { describe, expect, it } from "vitest";
import {
  AuthActor,
  canPerformAction,
  validateAiToolCall,
} from "@/lib/security/rbac";
import {
  computeWompiSignature,
  resolveWebhookTransition,
  verifyWompiSignature,
  WompiWebhookPayload,
} from "@/lib/payments/wompi";

describe("Security RBAC, AI Guardrails & Payment Webhooks", () => {
  const pilotActor: AuthActor = { userId: "pilot-1", roles: ["pilot"] };
  const founderActor: AuthActor = { userId: "founder-1", roles: ["founder"] };
  const customerActor: AuthActor = { userId: "cust-1", roles: ["customer"] };

  it("enforces pilot isolation and blocks unauthorized financial/admin actions", () => {
    expect(canPerformAction(pilotActor, "view_other_pilot_payouts").allowed).toBe(false);
    expect(canPerformAction(customerActor, "manage_pricing").allowed).toBe(false);
    expect(canPerformAction(founderActor, "manage_pricing").allowed).toBe(true);
    expect(canPerformAction(founderActor, "authorize_flight_takeoff").allowed).toBe(false);
  });

  it("blocks AI from authorizing flights, changing prices without role, or querying peer users", () => {
    expect(validateAiToolCall(founderActor, { toolId: "authorize_takeoff" }).allowed).toBe(false);
    expect(validateAiToolCall(customerActor, { toolId: "create_price_draft" }).allowed).toBe(false);
    expect(
      validateAiToolCall(customerActor, {
        toolId: "get_own_passport_summary",
        targetUserId: "cust-2",
      }).allowed
    ).toBe(false);
    expect(
      validateAiToolCall(customerActor, {
        toolId: "get_own_passport_summary",
        targetUserId: "cust-1",
      }).allowed
    ).toBe(true);
  });

  it("verifies Wompi SHA-256 webhook signatures and rejects tampered payloads", () => {
    const secret = "test_wompi_events_secret";
    const payload: WompiWebhookPayload = {
      event: "transaction.updated",
      timestamp: 1795540000,
      data: {
        transaction: {
          id: "tx-123",
          reference: "AOS-001",
          status: "APPROVED",
          amount_in_cents: 22000000,
        },
      },
      signature: {
        properties: [
          "transaction.id",
          "transaction.status",
          "transaction.amount_in_cents",
        ],
        checksum: "",
      },
    };
    payload.signature!.checksum = computeWompiSignature(payload, secret);

    expect(verifyWompiSignature(payload, secret)).toBe(true);
    expect(verifyWompiSignature(payload, "wrong_secret")).toBe(false);
  });

  it("handles duplicate webhooks idempotently and routes late payments to reconciliation", () => {
    const seen = new Set<string>();
    const first = resolveWebhookTransition({
      txId: "tx-dup",
      txStatus: "APPROVED",
      holdExpired: false,
      processedEventIds: seen,
    });
    expect(first.duplicate).toBe(false);
    expect(first.action).toBe("confirm_booking");

    const second = resolveWebhookTransition({
      txId: "tx-dup",
      txStatus: "APPROVED",
      holdExpired: false,
      processedEventIds: seen,
    });
    expect(second.duplicate).toBe(true);
    expect(second.action).toBe("noop");

    const late = resolveWebhookTransition({
      txId: "tx-late",
      txStatus: "APPROVED",
      holdExpired: true,
      processedEventIds: seen,
    });
    expect(late.paymentState).toBe("late_payment_review");
    expect(late.action).toBe("manual_reconciliation");
  });
});
