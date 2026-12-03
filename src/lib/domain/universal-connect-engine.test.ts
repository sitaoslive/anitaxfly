import { describe, expect, it } from "vitest";
import {
  APPLE_CALENDAR_CAPABILITY,
  UniversalConnectOS,
  buildCalendarOAuthStart,
  buildIntegrationAuditRegister,
  buildPartnerConnectChecklist,
  selectPayoutOnboardingRail,
} from "./universal-connect-engine";

describe("Universal Partner Connect & Integration Audit OS", () => {
  it("adapts onboarding checklist dynamically by role and multi-role without irrelevant steps", () => {
    const sponsorSteps = buildPartnerConnectChecklist(["sponsor"]);
    expect(sponsorSteps.some((s) => s.stepKey === "calendar")).toBe(false);
    expect(sponsorSteps.some((s) => s.stepKey === "inventory")).toBe(false);
    expect(sponsorSteps.some((s) => s.stepKey === "documents")).toBe(false);
    expect(sponsorSteps.some((s) => s.stepKey === "payments")).toBe(true);

    const instructorSteps = buildPartnerConnectChecklist(["flight_instructor"]);
    expect(instructorSteps.some((s) => s.stepKey === "calendar")).toBe(true);
    expect(instructorSteps.some((s) => s.stepKey === "documents")).toBe(true);
    expect(instructorSteps.some((s) => s.stepKey === "inventory")).toBe(false);

    const hybridSteps = buildPartnerConnectChecklist(["tour_operator", "physical_product_vendor"]);
    expect(hybridSteps.some((s) => s.stepKey === "calendar")).toBe(true);
    expect(hybridSteps.some((s) => s.stepKey === "inventory")).toBe(true);
  });

  it("creates high-entropy zero-PII invitations, validates acceptance & blocks revoked/expired tokens", () => {
    const os = new UniversalConnectOS();
    const inv = os.createInvitation({
      partnerId: "ptr-100",
      recipientName: "Mateo Restrepo",
      recipientEmail: "mateo@skyfly.co",
      roles: ["flight_instructor"],
      country: "Colombia",
    });

    expect(inv.invitePath).toMatch(/^\/connect\/inv_[0-9a-f]{24}$/);
    expect(inv.invitePath).not.toContain("mateo");
    expect(inv.invitePath).not.toContain("@");

    expect(os.validateInvitation(inv.token).valid).toBe(true);
    os.acceptInvitation(inv.token);
    expect(os.validateInvitation(inv.token).reason).toBe("already_accepted");

    const inv2 = os.createInvitation({
      partnerId: "ptr-101",
      recipientName: "Revoked Partner",
      recipientEmail: "revoked@test.co",
      roles: ["hotel"],
      country: "Colombia",
    });
    os.revokeInvitation(inv2.token);
    expect(os.validateInvitation(inv2.token).reason).toBe("revoked");
  });

  it("never fakes OAuth when credentials are missing & honestly labels Apple Calendar ICS", () => {
    const noGoogle = buildCalendarOAuthStart({
      vendor: "google",
      partnerId: "ptr-1",
      redirectUri: "https://anitaxfly-phi.vercel.app/api/connect/callback",
    });
    expect(noGoogle.ready).toBe(false);
    expect(noGoogle.classification).toBe("Requires credentials");
    expect(noGoogle.missingCredential).toBe("GOOGLE_CLIENT_ID");

    const withGoogle = buildCalendarOAuthStart({
      vendor: "google",
      partnerId: "ptr-1",
      redirectUri: "https://anitaxfly-phi.vercel.app/api/connect/callback",
      clientId: "google-client-123",
    });
    expect(withGoogle.ready).toBe(true);
    expect(withGoogle.authorizationUrl).toContain("accounts.google.com/o/oauth2/v2/auth");

    expect(APPLE_CALENDAR_CAPABILITY.supportsOAuth).toBe(false);
    expect(APPLE_CALENDAR_CAPABILITY.supportsRealTimeTwoWaySync).toBe(false);
  });

  it("routes Colombia COP payouts to Wompi Pagos a Terceros & international to Whop", () => {
    const co = selectPayoutOnboardingRail({ country: "Colombia", currency: "COP" });
    expect(co.rail).toBe("wompi_pagos_a_terceros");
    expect(co.partnerNeedsOwnMerchantAccount).toBe(false);

    const us = selectPayoutOnboardingRail({ country: "United States", currency: "USD" });
    expect(us.rail).toBe("whop_marketplace_payouts");
    expect(us.partnerNeedsOwnMerchantAccount).toBe(false);
  });

  it("prevents automation loops across Fly or Ride Backend, GHL & n8n and reports honest audit status", () => {
    const os = new UniversalConnectOS();
    // Echo from same origin blocked
    expect(
      os.shouldProcessExternalEvent({
        eventId: "evt-1",
        originSystem: "ghl",
        targetSystem: "ghl",
      })
    ).toBe(false);

    // First delivery processed; duplicate eventId blocked
    expect(
      os.shouldProcessExternalEvent({
        eventId: "evt-2",
        originSystem: "fly_or_ride_backend",
        targetSystem: "ghl",
      })
    ).toBe(true);
    expect(
      os.shouldProcessExternalEvent({
        eventId: "evt-2",
        originSystem: "fly_or_ride_backend",
        targetSystem: "ghl",
      })
    ).toBe(false);

    // Honest audit classification when payment keys are absent
    const audit = buildIntegrationAuditRegister({
      NEXT_PUBLIC_SUPABASE_URL: "https://upgxqqvsbgnwoybmwlsr.supabase.co",
      SUPABASE_SERVICE_ROLE_KEY: "srv-key",
      GHL_API_KEY: "ghl-key",
      GHL_LOCATION_ID: "nSi7gzoDrZ5H3cw76kkC",
      GHL_PIPELINE_ID: "fJKzgqoUIsCGiChohKkv",
      N8N_WEBHOOK_URL: "https://anitaceroacien.app.n8n.cloud/webhook/rideorfly-dispatcher",
    });
    const whop = audit.find((a) => a.key === "whop");
    const supabase = audit.find((a) => a.key === "supabase");
    expect(supabase?.healthy).toBe(true);
    expect(whop?.healthy).toBe(false);
    expect(whop?.classification).toBe("Requires provider approval");
  });
});
