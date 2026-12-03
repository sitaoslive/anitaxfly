/**
 * FLY OR RIDE — PARTNER DISTRIBUTION, PERSONAL STOREFRONTS, AFFILIATE INFRASTRUCTURE
 * & COMMERCIAL GROWTH OS
 *
 * Reuses existing internationalization, commission principles, and marketplace types
 * while providing:
 * - Idempotent Partner Digital Business Kit provisioning
 * - Dynamic Entitlement Engine (Marketplace, Growth Partner, Strategic Partner + overrides)
 * - Public Storefronts (Standard / Co-branded / Strategic) + Link-in-Bio (/go/[slug])
 * - Universal Link Manager + Dynamic QR Code Studio + Open-Redirect Guard
 * - Secure Embeddable Booking Widget Builder
 * - Consent-Aware Attribution Engine (protecting both existing marketplace customers & partner referrals)
 * - Source-Based Commission Matrix (Scenarios A, B, C, D) & Fraud Guard
 */

import type { SupportedLocale } from "@/lib/i18n/locale-detector";

export type PlanCode = "marketplace" | "growth_partner" | "strategic_partner";

export type FeatureKey =
  | "storefront.enabled"
  | "storefront.custom_branding"
  | "storefront.custom_domain"
  | "storefront.video_hero"
  | "booking_links.enabled"
  | "booking_links.limit"
  | "qr_codes.enabled"
  | "qr_codes.limit"
  | "widget.basic"
  | "widget.advanced"
  | "widget.multi_experience"
  | "referrals.enabled"
  | "referrals.cross_provider"
  | "analytics.basic"
  | "analytics.advanced"
  | "marketing.shared"
  | "marketing.dedicated_campaigns"
  | "marketing.cofunding"
  | "marketing.wallet"
  | "marketing.ai_assistant"
  | "marketing.ai_content"
  | "marketing.content_library"
  | "marketing.growth_recommendations"
  | "sponsorship.enabled"
  | "integrations.custom"
  | "api_access.enabled"
  | "locations.limit"
  | "team_members.limit"
  | "reports.custom"
  | "support.priority";

export interface PlanEntitlementValue {
  enabled: boolean;
  limit: number | null; // null = unlimited when enabled
}

export interface PartnerGrowthPlan {
  planCode: PlanCode;
  nameEn: string;
  nameEs: string;
  commercialModel: "commission_based" | "performance_negotiated" | "custom_negotiated";
  version: number;
  entitlements: Record<FeatureKey, PlanEntitlementValue>;
}

export interface PartnerEntitlementOverride {
  partnerId: string;
  featureKey: FeatureKey;
  enabled: boolean;
  limit: number | null;
  reason: string;
  approvedBy: string;
  expiresAtIso?: string | null;
}

export const INITIAL_GROWTH_PLANS: Record<PlanCode, PartnerGrowthPlan> = {
  marketplace: {
    planCode: "marketplace",
    nameEn: "Marketplace",
    nameEs: "Marketplace",
    commercialModel: "commission_based",
    version: 1,
    entitlements: {
      "storefront.enabled": { enabled: true, limit: 1 },
      "storefront.custom_branding": { enabled: false, limit: null },
      "storefront.custom_domain": { enabled: false, limit: null },
      "storefront.video_hero": { enabled: false, limit: null },
      "booking_links.enabled": { enabled: true, limit: 15 },
      "booking_links.limit": { enabled: true, limit: 15 },
      "qr_codes.enabled": { enabled: true, limit: 10 },
      "qr_codes.limit": { enabled: true, limit: 10 },
      "widget.basic": { enabled: true, limit: 2 },
      "widget.advanced": { enabled: false, limit: null },
      "widget.multi_experience": { enabled: false, limit: null },
      "referrals.enabled": { enabled: true, limit: null },
      "referrals.cross_provider": { enabled: false, limit: null },
      "analytics.basic": { enabled: true, limit: null },
      "analytics.advanced": { enabled: false, limit: null },
      "marketing.shared": { enabled: true, limit: null },
      "marketing.dedicated_campaigns": { enabled: false, limit: null },
      "marketing.cofunding": { enabled: false, limit: null },
      "marketing.wallet": { enabled: false, limit: null },
      "marketing.ai_assistant": { enabled: false, limit: null },
      "marketing.ai_content": { enabled: false, limit: null },
      "marketing.content_library": { enabled: true, limit: null },
      "marketing.growth_recommendations": { enabled: false, limit: null },
      "sponsorship.enabled": { enabled: false, limit: null },
      "integrations.custom": { enabled: false, limit: null },
      "api_access.enabled": { enabled: false, limit: null },
      "locations.limit": { enabled: true, limit: 1 },
      "team_members.limit": { enabled: true, limit: 5 },
      "reports.custom": { enabled: false, limit: null },
      "support.priority": { enabled: false, limit: null },
    },
  },
  growth_partner: {
    planCode: "growth_partner",
    nameEn: "Growth Partner",
    nameEs: "Growth Partner",
    commercialModel: "performance_negotiated",
    version: 1,
    entitlements: {
      "storefront.enabled": { enabled: true, limit: 1 },
      "storefront.custom_branding": { enabled: true, limit: null },
      "storefront.custom_domain": { enabled: false, limit: null },
      "storefront.video_hero": { enabled: true, limit: null },
      "booking_links.enabled": { enabled: true, limit: 100 },
      "booking_links.limit": { enabled: true, limit: 100 },
      "qr_codes.enabled": { enabled: true, limit: 50 },
      "qr_codes.limit": { enabled: true, limit: 50 },
      "widget.basic": { enabled: true, limit: 10 },
      "widget.advanced": { enabled: true, limit: 10 },
      "widget.multi_experience": { enabled: true, limit: null },
      "referrals.enabled": { enabled: true, limit: null },
      "referrals.cross_provider": { enabled: true, limit: null },
      "analytics.basic": { enabled: true, limit: null },
      "analytics.advanced": { enabled: true, limit: null },
      "marketing.shared": { enabled: true, limit: null },
      "marketing.dedicated_campaigns": { enabled: true, limit: null },
      "marketing.cofunding": { enabled: true, limit: null },
      "marketing.wallet": { enabled: true, limit: null },
      "marketing.ai_assistant": { enabled: true, limit: null },
      "marketing.ai_content": { enabled: true, limit: null },
      "marketing.content_library": { enabled: true, limit: null },
      "marketing.growth_recommendations": { enabled: true, limit: null },
      "sponsorship.enabled": { enabled: false, limit: null },
      "integrations.custom": { enabled: false, limit: null },
      "api_access.enabled": { enabled: false, limit: null },
      "locations.limit": { enabled: true, limit: 5 },
      "team_members.limit": { enabled: true, limit: 25 },
      "reports.custom": { enabled: true, limit: null },
      "support.priority": { enabled: false, limit: null },
    },
  },
  strategic_partner: {
    planCode: "strategic_partner",
    nameEn: "Strategic Partner",
    nameEs: "Strategic Partner",
    commercialModel: "custom_negotiated",
    version: 1,
    entitlements: {
      "storefront.enabled": { enabled: true, limit: null },
      "storefront.custom_branding": { enabled: true, limit: null },
      "storefront.custom_domain": { enabled: true, limit: null },
      "storefront.video_hero": { enabled: true, limit: null },
      "booking_links.enabled": { enabled: true, limit: null },
      "booking_links.limit": { enabled: true, limit: null },
      "qr_codes.enabled": { enabled: true, limit: null },
      "qr_codes.limit": { enabled: true, limit: null },
      "widget.basic": { enabled: true, limit: null },
      "widget.advanced": { enabled: true, limit: null },
      "widget.multi_experience": { enabled: true, limit: null },
      "referrals.enabled": { enabled: true, limit: null },
      "referrals.cross_provider": { enabled: true, limit: null },
      "analytics.basic": { enabled: true, limit: null },
      "analytics.advanced": { enabled: true, limit: null },
      "marketing.shared": { enabled: true, limit: null },
      "marketing.dedicated_campaigns": { enabled: true, limit: null },
      "marketing.cofunding": { enabled: true, limit: null },
      "marketing.wallet": { enabled: true, limit: null },
      "marketing.ai_assistant": { enabled: true, limit: null },
      "marketing.ai_content": { enabled: true, limit: null },
      "marketing.content_library": { enabled: true, limit: null },
      "marketing.growth_recommendations": { enabled: true, limit: null },
      "sponsorship.enabled": { enabled: true, limit: null },
      "integrations.custom": { enabled: true, limit: null },
      "api_access.enabled": { enabled: true, limit: null },
      "locations.limit": { enabled: true, limit: null },
      "team_members.limit": { enabled: true, limit: null },
      "reports.custom": { enabled: true, limit: null },
      "support.priority": { enabled: true, limit: null },
    },
  },
};

export function evaluateEntitlement(params: {
  planCode: PlanCode;
  featureKey: FeatureKey;
  overrides?: PartnerEntitlementOverride[];
  nowIso?: string;
}): PlanEntitlementValue {
  const nowMs = params.nowIso ? new Date(params.nowIso).getTime() : Date.now();
  const activeOverride = (params.overrides ?? []).find((o) => {
    if (o.featureKey !== params.featureKey) return false;
    if (!o.expiresAtIso) return true;
    return new Date(o.expiresAtIso).getTime() > nowMs;
  });

  if (activeOverride) {
    return { enabled: activeOverride.enabled, limit: activeOverride.limit };
  }

  return INITIAL_GROWTH_PLANS[params.planCode].entitlements[params.featureKey];
}

export type PartnerCategoryType =
  | "flight_instructor"
  | "motorcycle_instructor"
  | "paragliding_school"
  | "motorcycle_tour_operator"
  | "adventure_company"
  | "equipment_rental"
  | "adventure_brand"
  | "training_academy"
  | "hotel_referral"
  | "tourism_agency";

export type BrandingMode = "standard" | "co_branded" | "strategic";

export interface PartnerStorefrontConfig {
  partnerId: string;
  businessName: string;
  partnerType: PartnerCategoryType;
  city: string;
  country: string;
  currentSlug: string;
  previousSlugs: string[];
  stableReferralCode: string;
  brandingMode: BrandingMode;
  publicationStatus: "draft" | "published" | "suspended";
  customDomain?: string | null;
  customDomainVerified?: boolean;
  coverImageUrl: string;
  avatarUrl: string;
  bioEn: string;
  bioEs: string;
  languagesSpoken: SupportedLocale[];
  verifiedCredentials: string[];
  accentColor: string;
  approvedServiceIds: string[];
  startingPriceUsd: number;
  safetyDisclosureEn: string;
  safetyDisclosureEs: string;
  requiredFlyOrRideFooterLocked: true;
  faqs: Array<{ qEn: string; aEn: string; qEs: string; aEs: string }>;
  socialLinks: {
    instagram?: string;
    whatsapp?: string;
    youtube?: string;
    website?: string;
  };
}

export interface PartnerBookingLink {
  linkCode: string;
  partnerId: string;
  destinationCity: string;
  serviceId?: string | null;
  channel:
    | "instagram"
    | "facebook"
    | "tiktok"
    | "youtube"
    | "whatsapp"
    | "email"
    | "website"
    | "hotel_referral"
    | "print"
    | "event"
    | "custom";
  targetPath: string;
  clicksCount: number;
  verifiedBookingsCount: number;
}

export interface DynamicQrCodeRecord {
  qrCodeId: string;
  partnerId: string;
  label: string;
  placementType: string;
  currentTargetPath: string;
  accentColor: string;
  scanCount: number;
  estimatedUniqueScans: number;
  verifiedBookingsCount: number;
}

export interface BookingWidgetConfig {
  widgetId: string;
  partnerId: string;
  widgetType:
    | "booking_button"
    | "experience_card"
    | "experience_catalog"
    | "availability_calendar"
    | "floating_button"
    | "hotel_concierge";
  allowedDomains: string[];
  theme: "dark" | "light";
  accentColor: string;
  locale: SupportedLocale;
  configSignature: string;
}

export interface PartnerDigitalBusinessKit {
  partnerId: string;
  planCode: PlanCode;
  storefront: PartnerStorefrontConfig;
  urls: {
    storefrontMain: string;
    storefrontEn: string;
    storefrontEs: string;
    linkInBio: string;
    directBook: string;
    referralShort: string;
  };
  bookingLinks: PartnerBookingLink[];
  qrCodes: DynamicQrCodeRecord[];
  widgets: BookingWidgetConfig[];
  socialKit: {
    instagramBioCta: string;
    whatsappShareEs: string;
    whatsappShareEn: string;
  };
  checklist: Array<{ id: string; labelEn: string; labelEs: string; verified: boolean }>;
  provisioningCount: number;
}

/**
 * Validates internal destination paths to block open redirects (e.g. //evil.com, https://evil.com, javascript:).
 */
export function resolveSafeTargetUrl(rawPath: string): { safe: boolean; normalizedPath: string } {
  const trimmed = rawPath.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.toLowerCase().includes("javascript:")) {
    return { safe: false, normalizedPath: "/explore" };
  }
  return { safe: true, normalizedPath: trimmed };
}

function buildPublicSignature(widgetId: string, partnerId: string): string {
  return `sig_${partnerId.slice(0, 6)}_${widgetId.slice(-6)}_v1`;
}

export function buildWidgetEmbedSnippet(widget: BookingWidgetConfig, baseDomain: string): {
  iframeHtml: string;
  scriptTag: string;
  directUrl: string;
} {
  const cleanDomain = baseDomain.replace(/\/$/, "");
  const directUrl = `${cleanDomain}/widget/${widget.widgetId}?sig=${widget.configSignature}`;
  const iframeHtml = `<iframe src="${directUrl}" title="Fly or Ride Booking Widget" style="width:100%;min-height:420px;border:0;border-radius:16px;" loading="lazy"></iframe>`;
  const scriptTag = `<div data-rof-widget="${widget.widgetId}" data-sig="${widget.configSignature}"></div>\n<script async src="${cleanDomain}/widget/${widget.widgetId}"></script>`;
  return { iframeHtml, scriptTag, directUrl };
}

/**
 * Central idempotent manager for Partner Digital Business Kits, Links, QR Codes & Plan Downgrades.
 */
export class PartnerDistributionOS {
  private kits = new Map<string, PartnerDigitalBusinessKit>();
  private slugIndex = new Map<string, string>(); // slug -> partnerId (preserves old redirects)
  private referralIndex = new Map<string, string>(); // referralCode -> partnerId
  private historicalBookingsPreserved = new Map<string, number>();

  /**
   * Idempotently provisions the complete Digital Business Kit when Anita approves a partner.
   * Repeated triggers return the existing kit without duplicating storefronts, codes, or links.
   */
  provisionDigitalBusinessKit(params: {
    partnerId: string;
    businessName: string;
    slug: string;
    partnerType: PartnerCategoryType;
    city: string;
    country: string;
    planCode: PlanCode;
    approvedServiceIds: string[];
    startingPriceUsd: number;
    coverImageUrl?: string;
    avatarUrl?: string;
    bioEn?: string;
    bioEs?: string;
    brandingMode?: BrandingMode;
    isDemo?: boolean;
  }): PartnerDigitalBusinessKit {
    const existing = this.kits.get(params.partnerId);
    if (existing) {
      return existing;
    }

    const cleanSlug = params.slug.toLowerCase().replace(/[^a-z0-9-]/g, "-");
    const stableReferralCode = `ROF-${cleanSlug.slice(0, 6).toUpperCase()}-01`;
    const brandingMode: BrandingMode =
      params.brandingMode ??
      (params.planCode === "strategic_partner"
        ? "strategic"
        : params.planCode === "growth_partner"
          ? "co_branded"
          : "standard");

    const storefront: PartnerStorefrontConfig = {
      partnerId: params.partnerId,
      businessName: params.businessName,
      partnerType: params.partnerType,
      city: params.city,
      country: params.country,
      currentSlug: cleanSlug,
      previousSlugs: [],
      stableReferralCode,
      brandingMode,
      publicationStatus: "published",
      coverImageUrl:
        params.coverImageUrl ||
        "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1400&q=80",
      avatarUrl:
        params.avatarUrl ||
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80",
      bioEn:
        params.bioEn ||
        `${params.businessName} is a verified Fly or Ride partner operating in ${params.city}, ${params.country}.`,
      bioEs:
        params.bioEs ||
        `${params.businessName} es un aliado verificado de Fly or Ride operando en ${params.city}, ${params.country}.`,
      languagesSpoken: ["es", "en"],
      verifiedCredentials: ["RNT / Safety Checked", "Fly or Ride Verified"],
      accentColor: "#F2C894",
      approvedServiceIds: params.approvedServiceIds,
      startingPriceUsd: params.startingPriceUsd,
      safetyDisclosureEn:
        "All bookings, weather decisions, and safety waivers are governed by Fly or Ride operational protocols.",
      safetyDisclosureEs:
        "Todas las reservas, decisiones climáticas y exoneraciones se rigen por los protocolos operativos de Fly or Ride.",
      requiredFlyOrRideFooterLocked: true,
      faqs: [
        {
          qEn: "How does my booking confirmation work?",
          aEn: "You receive an instant Fly or Ride digital QR pass protected by our centralized checkout.",
          qEs: "¿Cómo funciona la confirmación de mi reserva?",
          aEs: "Recibes un pase QR digital inmediato protegido por la infraestructura central de Fly or Ride.",
        },
      ],
      socialLinks: {
        instagram: `https://instagram.com/${cleanSlug}`,
      },
    };

    const primaryLink: PartnerBookingLink = {
      linkCode: `lnk-${cleanSlug}-main`,
      partnerId: params.partnerId,
      destinationCity: params.city,
      serviceId: params.approvedServiceIds[0] ?? null,
      channel: "instagram",
      targetPath: `/partner/${cleanSlug}`,
      clicksCount: 0,
      verifiedBookingsCount: 0,
    };

    const primaryQr: DynamicQrCodeRecord = {
      qrCodeId: `QR-${cleanSlug.toUpperCase()}`,
      partnerId: params.partnerId,
      label: `${params.businessName} — Main Storefront QR`,
      placementType: "primary_storefront",
      currentTargetPath: `/partner/${cleanSlug}`,
      accentColor: "#F2C894",
      scanCount: 0,
      estimatedUniqueScans: 0,
      verifiedBookingsCount: 0,
    };

    const widgetId = `wgt-${cleanSlug}-01`;
    const primaryWidget: BookingWidgetConfig = {
      widgetId,
      partnerId: params.partnerId,
      widgetType: params.partnerType === "hotel_referral" ? "hotel_concierge" : "experience_card",
      allowedDomains: ["*"],
      theme: "dark",
      accentColor: "#F2C894",
      locale: "es",
      configSignature: buildPublicSignature(widgetId, params.partnerId),
    };

    const kit: PartnerDigitalBusinessKit = {
      partnerId: params.partnerId,
      planCode: params.planCode,
      storefront,
      urls: {
        storefrontMain: `/partner/${cleanSlug}`,
        storefrontEn: `/en/partner/${cleanSlug}`,
        storefrontEs: `/es/aliado/${cleanSlug}`,
        linkInBio: `/go/${cleanSlug}`,
        directBook: `/partner/${cleanSlug}?book=1`,
        referralShort: `/r/${stableReferralCode}`,
      },
      bookingLinks: [primaryLink],
      qrCodes: [primaryQr],
      widgets: [primaryWidget],
      socialKit: {
        instagramBioCta: `Book your adventure with ${params.businessName}: /go/${cleanSlug}`,
        whatsappShareEs: `¡Reserva tu aventura con ${params.businessName} en ${params.city} vía Fly or Ride! 👉 /r/${stableReferralCode}`,
        whatsappShareEn: `Book your ${params.city} adventure with ${params.businessName} on Fly or Ride! 👉 /r/${stableReferralCode}`,
      },
      checklist: [
        { id: "chk-storefront", labelEn: "Storefront published", labelEs: "Vitrina publicada", verified: true },
        { id: "chk-links", labelEn: "Booking links generated", labelEs: "Enlaces de reserva generados", verified: true },
        { id: "chk-qr", labelEn: "Dynamic QR code ready", labelEs: "Código QR dinámico listo", verified: true },
        { id: "chk-widget", labelEn: "Website widget provisioned", labelEs: "Widget web provisionado", verified: true },
        { id: "chk-calendar", labelEn: "Calendar connected", labelEs: "Calendario conectado", verified: false },
      ],
      provisioningCount: 1,
    };

    this.kits.set(params.partnerId, kit);
    this.slugIndex.set(cleanSlug, params.partnerId);
    this.referralIndex.set(stableReferralCode, params.partnerId);
    return kit;
  }

  getKitByPartnerId(partnerId: string): PartnerDigitalBusinessKit | undefined {
    return this.kits.get(partnerId);
  }

  getKitBySlug(slug: string): PartnerDigitalBusinessKit | undefined {
    const clean = slug.toLowerCase();
    const pid = this.slugIndex.get(clean);
    return pid ? this.kits.get(pid) : undefined;
  }

  getKitByReferralCode(code: string): PartnerDigitalBusinessKit | undefined {
    const pid = this.referralIndex.get(code.toUpperCase());
    return pid ? this.kits.get(pid) : undefined;
  }

  listAllKits(): PartnerDigitalBusinessKit[] {
    return Array.from(this.kits.values());
  }

  /**
   * Renames a storefront slug safely: preserves the previous slug as a redirect
   * and NEVER modifies `stableReferralCode`.
   */
  changePartnerSlugSafely(partnerId: string, newSlugRaw: string): PartnerDigitalBusinessKit {
    const kit = this.kits.get(partnerId);
    if (!kit) throw new Error("Partner kit not found");

    const newSlug = newSlugRaw.toLowerCase().replace(/[^a-z0-9-]/g, "-");
    const oldSlug = kit.storefront.currentSlug;
    if (oldSlug !== newSlug) {
      kit.storefront.previousSlugs.push(oldSlug);
      kit.storefront.currentSlug = newSlug;
      this.slugIndex.set(newSlug, partnerId);
      this.slugIndex.set(oldSlug, partnerId); // Preserves redirect lookup!
      kit.urls.storefrontMain = `/partner/${newSlug}`;
      kit.urls.storefrontEn = `/en/partner/${newSlug}`;
      kit.urls.storefrontEs = `/es/aliado/${newSlug}`;
      kit.urls.linkInBio = `/go/${newSlug}`;
    }
    return kit;
  }

  /**
   * Updates a dynamic QR destination without changing its printed qrCodeId.
   */
  updateQrDestination(partnerId: string, qrCodeId: string, newTargetPath: string): DynamicQrCodeRecord {
    const kit = this.kits.get(partnerId);
    if (!kit) throw new Error("Partner kit not found");
    const qr = kit.qrCodes.find((q) => q.qrCodeId === qrCodeId);
    if (!qr) throw new Error("QR code not found");
    const check = resolveSafeTargetUrl(newTargetPath);
    if (!check.safe) throw new Error("Unsafe redirect URL rejected");
    qr.currentTargetPath = check.normalizedPath;
    return qr;
  }

  /**
   * Records a QR scan event without inflating verified bookings.
   */
  recordQrScan(qrCodeId: string, isUniqueSession: boolean): void {
    for (const kit of this.kits.values()) {
      const qr = kit.qrCodes.find((q) => q.qrCodeId === qrCodeId);
      if (qr) {
        qr.scanCount += 1;
        if (isUniqueSession) qr.estimatedUniqueScans += 1;
        return;
      }
    }
  }

  /**
   * Downgrades a partner plan safely while preserving historical bookings and agreements.
   */
  changePartnerPlan(partnerId: string, newPlan: PlanCode, preservedHistoricalBookings = 0): PartnerDigitalBusinessKit {
    const kit = this.kits.get(partnerId);
    if (!kit) throw new Error("Partner kit not found");
    kit.planCode = newPlan;
    this.historicalBookingsPreserved.set(
      partnerId,
      (this.historicalBookingsPreserved.get(partnerId) ?? 0) + preservedHistoricalBookings
    );
    return kit;
  }

  getPreservedHistoricalBookings(partnerId: string): number {
    return this.historicalBookingsPreserved.get(partnerId) ?? 0;
  }
}

export type AcquisitionSource =
  | "fly_or_ride_marketplace"
  | "partner_generated"
  | "hotel_referral"
  | "tourism_agency_referral"
  | "influencer_referral"
  | "cross_provider_referral"
  | "paid_advertising"
  | "returning_marketplace_protected"
  | "unattributed";

export interface AttributionPolicyConfig {
  attributionWindowDays: number;
  protectExistingMarketplaceCustomers: boolean;
  allowCrossProviderReferrals: boolean;
  exceptionFallbackSource: AcquisitionSource;
}

export interface AttributionDecision {
  acquisitionSource: AcquisitionSource;
  fulfillingProviderId: string;
  referringPartnerId: string | null;
  reason: string;
  abuseBlocked: boolean;
}

/**
 * Resolves unambiguous financial attribution while protecting BOTH:
 * 1) Existing marketplace-acquired customers from being reclassified by a later instructor click
 * 2) Genuinely new partner-referred customers from losing attribution across sessions
 * 3) Self-referrals and unauthorized cross-provider referral claims
 */
export function resolveAttributionDecision(params: {
  customerId: string;
  fulfillingProviderId: string;
  firstRecordedSource?: AcquisitionSource | null;
  latestReferralPartnerId?: string | null;
  latestReferralPartnerRole?: PartnerCategoryType | null;
  latestTouchAgeDays?: number;
  consentGranted: boolean;
  policy: AttributionPolicyConfig;
}): AttributionDecision {
  if (!params.consentGranted && !params.firstRecordedSource) {
    return {
      acquisitionSource: params.policy.exceptionFallbackSource,
      fulfillingProviderId: params.fulfillingProviderId,
      referringPartnerId: null,
      reason: "Consent not granted for tracking; resolved to configured fallback source.",
      abuseBlocked: false,
    };
  }

  // Rule 1: Protect existing marketplace customer relationship
  if (
    params.policy.protectExistingMarketplaceCustomers &&
    (params.firstRecordedSource === "fly_or_ride_marketplace" ||
      params.firstRecordedSource === "paid_advertising")
  ) {
    return {
      acquisitionSource: "returning_marketplace_protected",
      fulfillingProviderId: params.fulfillingProviderId,
      referringPartnerId: null,
      reason: "Existing marketplace customer protected; later partner link click does not reclassify acquisition.",
      abuseBlocked: false,
    };
  }

  const refId = params.latestReferralPartnerId ?? null;
  const withinWindow = (params.latestTouchAgeDays ?? 0) <= params.policy.attributionWindowDays;

  if (!refId || !withinWindow) {
    return {
      acquisitionSource: "fly_or_ride_marketplace",
      fulfillingProviderId: params.fulfillingProviderId,
      referringPartnerId: null,
      reason: "No valid referral within attribution window.",
      abuseBlocked: false,
    };
  }

  // Rule 2: Self-referral protection
  if (refId === params.customerId) {
    return {
      acquisitionSource: "fly_or_ride_marketplace",
      fulfillingProviderId: params.fulfillingProviderId,
      referringPartnerId: null,
      reason: "Self-referral blocked by anti-abuse policy.",
      abuseBlocked: true,
    };
  }

  // Rule 3: Same provider generated their own customer
  if (refId === params.fulfillingProviderId) {
    return {
      acquisitionSource: "partner_generated",
      fulfillingProviderId: params.fulfillingProviderId,
      referringPartnerId: refId,
      reason: "Partner generated their own customer via approved link/QR/widget.",
      abuseBlocked: false,
    };
  }

  // Rule 4: Hotel or Tourism Agency referral
  if (params.latestReferralPartnerRole === "hotel_referral") {
    return {
      acquisitionSource: "hotel_referral",
      fulfillingProviderId: params.fulfillingProviderId,
      referringPartnerId: refId,
      reason: "Hotel referral partner introduced new customer.",
      abuseBlocked: false,
    };
  }
  if (params.latestReferralPartnerRole === "tourism_agency") {
    return {
      acquisitionSource: "tourism_agency_referral",
      fulfillingProviderId: params.fulfillingProviderId,
      referringPartnerId: refId,
      reason: "Tourism agency referral partner introduced new customer.",
      abuseBlocked: false,
    };
  }

  // Rule 5: Cross-provider referral (only when explicitly enabled by policy)
  if (!params.policy.allowCrossProviderReferrals) {
    return {
      acquisitionSource: "fly_or_ride_marketplace",
      fulfillingProviderId: params.fulfillingProviderId,
      referringPartnerId: null,
      reason: "Cross-provider referral policy disabled; resolved to marketplace.",
      abuseBlocked: false,
    };
  }

  return {
    acquisitionSource: "cross_provider_referral",
    fulfillingProviderId: params.fulfillingProviderId,
    referringPartnerId: refId,
    reason: "Authorized cross-provider referral.",
    abuseBlocked: false,
  };
}

export interface AcquisitionCommissionRule {
  partnerId: string;
  acquisitionSource: AcquisitionSource;
  flyOrRideBps: number; // e.g., 2000 = 20%
  alphaVisionBps: number; // e.g., 500 = 5%
  referringPartnerBps: number; // e.g., 1000 = 10% for hotel/cross-provider
  approvalStatus: "draft" | "approved" | "suspended";
}

export interface AcquisitionSplitSnapshot {
  grossAmountCents: number;
  flyOrRideCents: number;
  alphaVisionCents: number;
  referringPartnerCents: number;
  fulfillingProviderCents: number;
  acquisitionSource: AcquisitionSource;
}

/**
 * Calculates exact checkout financial split based on the resolved acquisition source.
 * Strictly requires an APPROVED commercial rule — never silently defaults to 0%.
 */
export function calculateAcquisitionCommissionSplit(params: {
  grossAmountCents: number;
  attribution: AttributionDecision;
  rules: AcquisitionCommissionRule[];
}): AcquisitionSplitSnapshot {
  const rule = params.rules.find(
    (r) =>
      r.partnerId === params.attribution.fulfillingProviderId &&
      r.acquisitionSource === params.attribution.acquisitionSource &&
      r.approvalStatus === "approved"
  );

  if (!rule) {
    throw new Error(
      `Missing or unapproved acquisition commission rule for ${params.attribution.fulfillingProviderId} (${params.attribution.acquisitionSource}).`
    );
  }

  const flyOrRideCents = Math.round((params.grossAmountCents * rule.flyOrRideBps) / 10_000);
  const alphaVisionCents = Math.round((params.grossAmountCents * rule.alphaVisionBps) / 10_000);
  const referringPartnerCents =
    params.attribution.referringPartnerId &&
    params.attribution.referringPartnerId !== params.attribution.fulfillingProviderId
      ? Math.round((params.grossAmountCents * rule.referringPartnerBps) / 10_000)
      : 0;

  const fulfillingProviderCents =
    params.grossAmountCents - flyOrRideCents - alphaVisionCents - referringPartnerCents;

  if (fulfillingProviderCents < 0) {
    throw new Error("Invalid commission rule: total deductions exceed gross transaction amount.");
  }

  return {
    grossAmountCents: params.grossAmountCents,
    flyOrRideCents,
    alphaVisionCents,
    referringPartnerCents,
    fulfillingProviderCents,
    acquisitionSource: params.attribution.acquisitionSource,
  };
}

/**
 * Pre-seeded Demonstration Partners (clearly flagged as Demo, separated from live production listings).
 */
export function createDemoDistributionOS(): PartnerDistributionOS {
  const os = new PartnerDistributionOS();
  os.provisionDigitalBusinessKit({
    partnerId: "demo-carlos-paragliding",
    businessName: "Carlos Vuelo Libre (Demo)",
    slug: "carlos-paragliding",
    partnerType: "flight_instructor",
    city: "Medellín",
    country: "Colombia",
    planCode: "marketplace",
    approvedServiceIds: ["exp-skyfly-tandem"],
    startingPriceUsd: 75,
    isDemo: true,
  });
  os.provisionDigitalBusinessKit({
    partnerId: "demo-andes-moto-tours",
    businessName: "Andes Moto Tours (Demo)",
    slug: "andes-moto-tours",
    partnerType: "motorcycle_tour_operator",
    city: "Guatapé",
    country: "Colombia",
    planCode: "growth_partner",
    approvedServiceIds: ["exp-cero-a-cien-1"],
    startingPriceUsd: 180,
    isDemo: true,
  });
  os.provisionDigitalBusinessKit({
    partnerId: "demo-alpine-moto-gear",
    businessName: "Alpine Moto Gear (Demo)",
    slug: "alpine-moto-gear",
    partnerType: "adventure_brand",
    city: "Bogotá",
    country: "Colombia",
    planCode: "strategic_partner",
    approvedServiceIds: ["prod-helmet-pro"],
    startingPriceUsd: 240,
    isDemo: true,
  });
  os.provisionDigitalBusinessKit({
    partnerId: "demo-casa-medellin-hotel",
    businessName: "Casa Medellín Boutique Hotel (Demo)",
    slug: "casa-medellin-hotel",
    partnerType: "hotel_referral",
    city: "Medellín",
    country: "Colombia",
    planCode: "marketplace",
    approvedServiceIds: ["exp-skyfly-tandem", "exp-cero-a-cien-1"],
    startingPriceUsd: 75,
    isDemo: true,
  });
  os.provisionDigitalBusinessKit({
    partnerId: "demo-colombia-wild-travel",
    businessName: "Colombia Wild Travel Agency (Demo)",
    slug: "colombia-wild-travel",
    partnerType: "tourism_agency",
    city: "Cartagena / Medellín",
    country: "Colombia",
    planCode: "growth_partner",
    approvedServiceIds: ["exp-skyfly-tandem", "exp-cero-a-cien-1"],
    startingPriceUsd: 95,
    isDemo: true,
  });
  return os;
}
