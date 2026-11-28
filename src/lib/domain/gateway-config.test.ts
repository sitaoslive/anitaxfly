import { describe, expect, it } from "vitest";
import {
  buildAttributedUrl,
  DEFAULT_GATEWAY_CONFIG,
} from "@/lib/domain/gateway-config";
import { createGatewayEvent } from "@/lib/domain/gateway-tracking";

describe("Ride or Fly Cinematic Gateway", () => {
  it("preserves UTM attribution and ref parameters when navigating", () => {
    const url = buildAttributedUrl(
      "/cero-a-cien",
      "?utm_source=instagram&utm_campaign=launch2027&unused=123",
      { lang: "es" }
    );
    expect(url).toContain("/cero-a-cien?");
    expect(url).toContain("utm_source=instagram");
    expect(url).toContain("utm_campaign=launch2027");
    expect(url).toContain("lang=es");
    expect(url).not.toContain("unused=123");
  });

  it("exposes valid default CMS config for both RIDE and FLY panels", () => {
    expect(DEFAULT_GATEWAY_CONFIG.ride.headline).toBe("RIDE");
    expect(DEFAULT_GATEWAY_CONFIG.fly.headline).toBe("FLY");
    expect(DEFAULT_GATEWAY_CONFIG.ride.targetUrl).toBe("/cero-a-cien");
    expect(DEFAULT_GATEWAY_CONFIG.fly.targetUrl).toBe("/skyfly");
  });

  it("records gateway analytics without creating anonymous fake CRM contacts", () => {
    const evt = createGatewayEvent(
      "ride_selected",
      "en",
      "?utm_source=meta&utm_campaign=ride",
      "/cero-a-cien"
    );
    expect(evt.event).toBe("ride_selected");
    expect(evt.lang).toBe("en");
    expect(evt.utmSource).toBe("meta");
    expect(evt.crmSyncEligible).toBe(false);
  });
});
