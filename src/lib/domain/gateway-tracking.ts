import { GatewayLang } from "@/lib/domain/gateway-config";

export type GatewayEventName =
  | "gateway_viewed"
  | "ride_selected"
  | "fly_selected"
  | "language_changed"
  | "customer_portal_opened";

export interface GatewayAnalyticsRecord {
  id: string;
  event: GatewayEventName;
  timestamp: string;
  lang: GatewayLang;
  utmSource?: string;
  utmCampaign?: string;
  targetUrl?: string;
  /** Policy: Never auto-create anonymous fake CRM/GHL leads from unauthenticated visits */
  crmSyncEligible: false;
}

const EVENTS_STORAGE_KEY = "adventure_os_gateway_events_v1";

export function createGatewayEvent(
  event: GatewayEventName,
  lang: GatewayLang,
  search = "",
  targetUrl?: string
): GatewayAnalyticsRecord {
  const params = new URLSearchParams(search);
  return {
    id: `gw-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    event,
    timestamp: new Date().toISOString(),
    lang,
    utmSource: params.get("utm_source") ?? undefined,
    utmCampaign: params.get("utm_campaign") ?? undefined,
    targetUrl,
    crmSyncEligible: false,
  };
}

export function trackGatewayEvent(
  event: GatewayEventName,
  lang: GatewayLang,
  search = "",
  targetUrl?: string
): GatewayAnalyticsRecord {
  const record = createGatewayEvent(event, lang, search, targetUrl);
  if (typeof window !== "undefined") {
    try {
      const existing = readGatewayEvents();
      const updated = [record, ...existing].slice(0, 50);
      window.localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors in private browsing
    }

    // Best-effort non-blocking beacon to local analytics endpoint
    try {
      if (typeof navigator !== "undefined" && "sendBeacon" in navigator) {
        const blob = new Blob([JSON.stringify(record)], {
          type: "application/json",
        });
        navigator.sendBeacon("/api/analytics/gateway", blob);
      }
    } catch {
      // Never block user navigation
    }
  }
  return record;
}

export function readGatewayEvents(): GatewayAnalyticsRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(EVENTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
