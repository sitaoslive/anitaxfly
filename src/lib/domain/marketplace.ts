import { BrandId, ExperienceItem, PriceStatus } from "@/lib/domain/types";

/* =========================================================================
   RIDE OR FLY — MULTI-VENDOR MARKETPLACE ARCHITECTURE
   Platform → Organization → Brand → Location → Team → Resource → Experience → Booking
   ========================================================================= */

export type ProviderType =
  | "internal_cero_a_cien"
  | "internal_skyfly"
  | "independent_pilot"
  | "independent_instructor"
  | "moto_academy"
  | "paragliding_school"
  | "tour_operator"
  | "flying_site_operator"
  | "moto_club"
  | "paragliding_group"
  | "event_organizer"
  | "gear_merchant"
  | "photographer"
  | "tourism_ally";

export type ProviderStatus =
  | "draft"
  | "submitted"
  | "under_review"
  | "changes_required"
  | "approved"
  | "active"
  | "suspended"
  | "rejected"
  | "archived";

export type ProviderPlan = "free" | "pro" | "business";

export type CommissionType =
  | "percentage"
  | "flat"
  | "percentage_plus_flat"
  | "tiered"
  | "preferential";

export type AttributionSource =
  | "marketplace_organic"
  | "provider_referral"
  | "partner_referral"
  | "recurring_customer"
  | "campaign"
  | "direct_widget";

export interface Organization {
  id: string;
  slug: string;
  commercialName: string;
  legalName?: string;
  taxId?: string; // NIT / RUT
  providerType: ProviderType;
  status: ProviderStatus;
  plan: ProviderPlan;
  city: string;
  address?: string;
  phone: string;
  email: string;
  websiteUrl?: string;
  logoUrl?: string;
  coverImageUrl?: string;
  bio: string;
  isInternal: boolean; // true para Cero a Cien y Skyfly
  paymentAccountConnected: boolean;
  paymentGatewayProvider: "mercadopago_split" | "wompi_payouts" | "independent_direct";
  paymentAccountId?: string;
  ratingAverage: number;
  reviewsCount: number;
  verifiedBadges: string[];
  createdAt: string;
}

export interface CommissionRule {
  id: string;
  organizationId?: string;
  providerType?: ProviderType;
  category?: string;
  experienceId?: string;
  attributionSource?: AttributionSource;
  commissionType: CommissionType;
  percentageRate: number; // Ej: 15 para 15%
  flatFeeCop: number;
  priorityOrder: number;
  validFrom: string;
  validUntil?: string;
  notes?: string;
}

export interface CommissionSnapshot {
  bookingId: string;
  grossAmountCop: number;
  platformCommissionCop: number;
  gatewayFeeCop: number;
  partnerFeeCop: number;
  taxesCop: number;
  providerNetEarningsCop: number;
  appliedRuleId: string;
  appliedRuleSummary: string;
  attributionSource: AttributionSource;
  createdAt: string;
}

export interface SettlementBatch {
  id: string;
  organizationId: string;
  periodStart: string;
  periodEnd: string;
  totalGrossCop: number;
  totalCommissionCop: number;
  totalFeesCop: number;
  netPayoutCop: number;
  status:
    | "calculated"
    | "pending_eligibility"
    | "eligible"
    | "pending_approval"
    | "approved"
    | "processing"
    | "paid"
    | "failed"
    | "reconciled"
    | "disputed"
    | "reversed";
  payoutDate?: string;
  payoutReference?: string;
  bankAccountMasked?: string;
  itemsCount: number;
  createdAt: string;
}

/**
 * Simulador determinístico del motor de comisiones
 */
export function calculateMarketplaceCommission(
  grossAmountCop: number,
  rule: CommissionRule,
  attribution: AttributionSource = "marketplace_organic"
): CommissionSnapshot {
  // Tarifas según canal (si el cliente fue traído por el proveedor, la comisión baja)
  let effectivePercentage = rule.percentageRate;
  if (attribution === "provider_referral" || attribution === "direct_widget") {
    effectivePercentage = Math.max(3, rule.percentageRate - 7); // Tarifa preferencial por traer su propio cliente
  }

  const commissionFromPercentage = Math.round((grossAmountCop * effectivePercentage) / 100);
  const platformCommissionCop = commissionFromPercentage + (rule.flatFeeCop || 0);

  // Estimación de costo de pasarela Wompi / MercadoPago en Colombia (~2.6% + $900 COP + IVA)
  const gatewayFeeCop = Math.round(grossAmountCop * 0.026 + 900);
  const taxesCop = 0; // Se liquida según retenciones DIAN aplicables
  const partnerFeeCop = 0;

  const providerNetEarningsCop = Math.max(
    0,
    grossAmountCop - platformCommissionCop - gatewayFeeCop - taxesCop
  );

  return {
    bookingId: "temp-sim",
    grossAmountCop,
    platformCommissionCop,
    gatewayFeeCop,
    partnerFeeCop,
    taxesCop,
    providerNetEarningsCop,
    appliedRuleId: rule.id,
    appliedRuleSummary: `${effectivePercentage}% + ${rule.flatFeeCop} COP (${attribution})`,
    attributionSource: attribution,
    createdAt: new Date().toISOString(),
  };
}

/**
 * Catálogo Demo de Organizaciones del Marketplace
 */
export const DEMO_ORGANIZATIONS: Organization[] = [
  {
    id: "org-cero-a-cien",
    slug: "cero-a-cien",
    commercialName: "Cero a Cien Academy",
    legalName: "Cero a Cien S.A.S.",
    providerType: "internal_cero_a_cien",
    status: "active",
    plan: "business",
    city: "Medellín",
    phone: "+57 300 000 0001",
    email: "hola@ceroacien.co",
    logoUrl: "/images/cero-a-cien/logo.png",
    coverImageUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80",
    bio: "La academia líder en Colombia para aprender a manejar moto desde cero con técnica, seguridad y confianza.",
    isInternal: true,
    paymentAccountConnected: true,
    paymentGatewayProvider: "wompi_payouts",
    ratingAverage: 4.9,
    reviewsCount: 148,
    verifiedBadges: ["Marca Propia", "Escuela Certificada", "Pista Privada"],
    createdAt: "2026-01-01",
  },
  {
    id: "org-skyfly",
    slug: "skyfly",
    commercialName: "Xky Fly Voladeros",
    legalName: "Skyfly Deportes Aéreos S.A.S.",
    providerType: "internal_skyfly",
    status: "active",
    plan: "business",
    city: "San Félix / Bello",
    phone: "+57 300 000 0002",
    email: "vuelos@skyfly.co",
    coverImageUrl: "https://images.unsplash.com/photo-1508672019048-805b876b67e2?auto=format&fit=crop&w=1200&q=80",
    bio: "Vuelos tándem biplaza en parapente con los pilotos más experimentados de Antioquia sobre el valle de Aburrá.",
    isInternal: true,
    paymentAccountConnected: true,
    paymentGatewayProvider: "wompi_payouts",
    ratingAverage: 5.0,
    reviewsCount: 230,
    verifiedBadges: ["Marca Propia", "Pilotos FAI/Aerocivil", "Póliza Vigente"],
    createdAt: "2026-01-01",
  },
  {
    id: "org-andes-riders",
    slug: "andes-riders-academy",
    commercialName: "Andes Mountain Riders",
    legalName: "Andes Riders S.A.S.",
    providerType: "moto_academy",
    status: "active",
    plan: "pro",
    city: "Bogotá / La Calera",
    phone: "+57 311 456 7890",
    email: "contacto@andesriders.com",
    coverImageUrl: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=80",
    bio: "Especialistas en conducción Big Trail, rutas por páramos andinos y cursos Off Road de fin de semana.",
    isInternal: false,
    paymentAccountConnected: true,
    paymentGatewayProvider: "mercadopago_split",
    ratingAverage: 4.8,
    reviewsCount: 42,
    verifiedBadges: ["Proveedor Verificado", "Guías Off Road Certificados"],
    createdAt: "2026-03-10",
  },
  {
    id: "org-canyon-paragliding",
    slug: "chicamocha-sky-team",
    commercialName: "Chicamocha Sky Team",
    legalName: "Santander Vuelo Extremo E.U.",
    providerType: "paragliding_school",
    status: "active",
    plan: "pro",
    city: "Cañón del Chicamocha / Santander",
    phone: "+57 315 987 6543",
    email: "info@chicamochasky.com",
    coverImageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80",
    bio: "Vuelos térmicos de altura en uno de los cañones más imponentes de América Latina. Fotos y videos 4K incluidos.",
    isInternal: false,
    paymentAccountConnected: true,
    paymentGatewayProvider: "mercadopago_split",
    ratingAverage: 4.9,
    reviewsCount: 78,
    verifiedBadges: ["Proveedor Verificado", "Vuelo Térmico Autorizado"],
    createdAt: "2026-04-15",
  },
  {
    id: "org-costurero-w",
    slug: "costurero-w-club",
    commercialName: "Club Costurero W",
    providerType: "moto_club",
    status: "active",
    plan: "free",
    city: "Medellín",
    phone: "+57 302 333 4444",
    email: "comunidad@costurerow.org",
    coverImageUrl: "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=1200&q=80",
    bio: "Comunidad de mujeres motociclistas de Colombia. Rodadas seguras, clínicas de técnica y hermandad en dos ruedas.",
    isInternal: false,
    paymentAccountConnected: true,
    paymentGatewayProvider: "independent_direct",
    ratingAverage: 5.0,
    reviewsCount: 95,
    verifiedBadges: ["Club Oficial Aliado", "Comunidad Segura"],
    createdAt: "2026-02-14",
  },
];
