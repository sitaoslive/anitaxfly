/**
 * RIDE OR FLY — UNIFIED LIVE PLATFORM DATA STORE & SYNC HELPERS
 * Connects Super Admin, Founder Launch Studio, Partner Onboarding, Brand OS,
 * Sponsorship Deal Room, Pilot Cockpit, Instructor OS, Tour Guide OS,
 * Public Shop (/shop), Unified Marketplace (/explore), Tours (/tours), and Client App (/app).
 */

import { DEMO_COMMERCIAL_PRODUCTS } from "@/lib/domain/commercial-ecosystem";
import { INITIAL_TOURS_CATALOG, TourItinerary } from "@/lib/domain/tours-and-upsells";

export type PartnerOnboardingRole =
  | "pilot"
  | "motorcycle_instructor"
  | "paragliding_instructor"
  | "tour_operator"
  | "brand"
  | "sponsor"
  | "club";

export interface PartnerInviteRecord {
  inviteCode: string;
  inviteeName: string;
  businessName?: string;
  role: PartnerOnboardingRole;
  contactPhone: string;
  email: string;
  invitedBy: string;
  inviteUrl: string;
  status: "sent" | "opened" | "completed" | "revoked";
  createdAt: string;
  expiresAt: string;
}

export interface PartnerApplicationRecord {
  id: string;
  inviteCode?: string;
  role: PartnerOnboardingRole;
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  city: string;
  taxId: string; // NIT or Cédula
  operatingStructure: "independent" | "academy_or_company" | "brand_or_store";
  // Role-specific details
  pilotLicenseNumber?: string;
  flyingSites?: string[];
  gliderEquipment?: string;
  instructorCertification?: string;
  motorcyclesFleet?: string;
  tourRoutesOffered?: string;
  maxGroupCapacity?: number;
  brandCategory?: string;
  catalogSize?: string;
  shippingCoverage?: string;
  // Offer & Commercial
  primaryOfferTitle: string;
  primaryOfferPriceCop: number;
  selectedPlan: "partner" | "pro" | "business" | "brand_marketplace" | "brand_growth" | "brand_premium";
  // Banking & Docs
  bankName: string;
  bankAccountType: "Ahorros" | "Corriente";
  bankAccountNumber: string;
  documentsSubmitted: { name: string; fileName: string; status: "uploaded" | "approved" | "rejected" }[];
  // Workflow status
  status: "under_review" | "changes_requested" | "approved_active" | "rejected";
  reviewNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LiveBrandProduct {
  id: string;
  brandId: string;
  brandName: string;
  title: string;
  category: "cascos" | "chaquetas" | "guantes" | "accesorios_moto" | "equipo_parapente" | "camaras" | "merch";
  priceCop: number;
  clubPriceCop: number;
  stock: number;
  variants: string;
  shippingInfo: string;
  commissionPct: number;
  imageUrl: string;
  description: string;
  isSponsored?: boolean;
  status: "published" | "draft" | "out_of_stock";
  createdAt: string;
}

export type SponsorshipTargetType = "tour" | "moto_class" | "flight" | "flying_site" | "event";

export interface LiveSponsorshipDeal {
  id: string;
  targetType: SponsorshipTargetType;
  targetId: string;
  targetTitle: string;
  targetCity: string;
  sponsorBrandName: string;
  sponsorContactName: string;
  sponsorEmail: string;
  tier: "title_sponsor" | "gear_sponsor" | "media_sponsor" | "vip_lounge";
  budgetCop: number;
  badgeText: string;
  participantPerk: string;
  deliverables: string[];
  status: "proposed" | "active" | "completed" | "rejected";
  createdAt: string;
}

export interface LiveOperationalListing {
  id: string;
  ownerRole: "pilot" | "instructor" | "tour_operator";
  ownerName: string;
  title: string;
  city: string;
  venue: string;
  priceCop: number;
  duration: string;
  maxCapacity: number;
  scheduleSummary: string;
  equipmentIncluded: string;
  status: "active" | "paused";
  createdAt: string;
}

export interface FounderOnboardingData {
  // 01 Empresa
  legalName: string;
  nit: string;
  rutFileName: string;
  bankName: string;
  bankAccountType: string;
  bankAccountNumber: string;
  cityHQ: string;
  // 02 Marcas
  primaryBrandName: string;
  ceroACienTagline: string;
  skyflyTagline: string;
  instagramHandle: string;
  whatsappOfficial: string;
  brandPrimaryColor: string;
  // 03-04 Experiencias
  coursesSummary: string;
  flightsSummary: string;
  voladerosList: string;
  // 05-07 Tours, Equipo & Recursos
  toursSummary: string;
  teamCount: number;
  fleetSummary: string;
  // 08-11 Tienda, Partners, Membresías & Comisiones
  storeEnabled: boolean;
  clubMonthlyFeeCop: number;
  clubDiscountPct: number;
  marketplaceCommissionPct: number;
  directCommissionPct: number;
  // 12-15 Legal, Pagos, Canales & Website
  waiverVersion: string;
  privacyEmail: string;
  wompiMerchantStatus: string;
  whopAccountStatus: string;
  metaWabaStatus: string;
  websiteHeroHeadline: string;
  updatedAt: string;
}

export const DEFAULT_FOUNDER_DATA: FounderOnboardingData = {
  legalName: "Ride or Fly S.A.S. (Cero a Cien × Skyfly)",
  nit: "901.849.201-4",
  rutFileName: "RUT_RideOrFly_2026.pdf",
  bankName: "Bancolombia",
  bankAccountType: "Ahorros",
  bankAccountNumber: "912-882104-55",
  cityHQ: "Medellín, Antioquia",
  primaryBrandName: "Cero a Cien Academy × Skyfly",
  ceroACienTagline: "De cero a dominar dos ruedas con técnica, confianza y comunidad.",
  skyflyTagline: "Vuelos tándem en parapente en los mejores voladeros de Colombia.",
  instagramHandle: "@ceroacien.academy · @skyfly.co",
  whatsappOfficial: "+57 300 000 0000",
  brandPrimaryColor: "#172B21",
  coursesSummary: "Experiencia Cero a Cien, Programa Completo 4 Sesiones, Level Up Curvas, Off Road Iniciación",
  flightsSummary: "Vuelo Tándem San Félix, Vuelo Térmico Sopó, Vuelo Cañón del Chicamocha",
  voladerosList: "San Félix (Bello), Sopó (Cundinamarca), Chicamocha (Santander), Jericó, Cocorná",
  toursSummary: "Travesía Cafetera & Vuelo (2 días), Antioquia de la A a la Z (3 días)",
  teamCount: 13,
  fleetSummary: "6 Motos Honda CB190R / Yamaha XTZ 150, 8 Velas Tándem certificadas EN-B/FAI, 12 Cascos ECE 22.06",
  storeEnabled: true,
  clubMonthlyFeeCop: 29900,
  clubDiscountPct: 15,
  marketplaceCommissionPct: 15,
  directCommissionPct: 8,
  waiverVersion: "v2.1 · Ley 1581 Colombia + Exoneración Aeronáutica y de Pista",
  privacyEmail: "legal@rideorfly.co",
  wompiMerchantStatus: "Sandbox listo · Pendiente llaves Live KYC",
  whopAccountStatus: "Sandbox listo · Pendiente activación comercial",
  metaWabaStatus: "Webhook listo · Pendiente WABA Phone ID",
  websiteHeroHeadline: "RIDE OR FLY — Dos mundos. Una libertad.",
  updatedAt: new Date().toISOString(),
};

export const INITIAL_LIVE_PRODUCTS: LiveBrandProduct[] = DEMO_COMMERCIAL_PRODUCTS.map((p) => ({
  id: p.id,
  brandId: p.brandId,
  brandName: p.brandName,
  title: p.title,
  category: (p.category as LiveBrandProduct["category"]) || "accesorios_moto",
  priceCop: p.priceCop,
  clubPriceCop: Math.round(p.priceCop * 0.85),
  stock: p.inStock ? 14 : 0,
  variants: "S, M, L, XL",
  shippingInfo: "Envío nacional 24-48h con garantía de fábrica",
  commissionPct: 12,
  imageUrl: p.imageUrl,
  description: p.description,
  isSponsored: p.isSponsored,
  status: "published",
  createdAt: "2026-11-25T10:00:00Z",
}));

export const INITIAL_LIVE_SPONSORSHIPS: LiveSponsorshipDeal[] = [
  {
    id: "sp-active-01",
    targetType: "tour",
    targetId: INITIAL_TOURS_CATALOG[0]?.id || "tour-antioquia-vuelo",
    targetTitle: INITIAL_TOURS_CATALOG[0]?.title || "Travesía Antioquia & Vuelo Tándem",
    targetCity: "Medellín → Jericó",
    sponsorBrandName: "Royal Enfield Colombia",
    sponsorContactName: "Camila Duarte",
    sponsorEmail: "marketing@royalenfield.co",
    tier: "title_sponsor",
    budgetCop: 4500000,
    badgeText: "Patrocinado por Royal Enfield",
    participantPerk: "Prueba gratuita Himalayan 450 + Kit de hidratación oficial",
    deliverables: ["Branding oficial en página del Tour", "Logo en camisetas de ruta", "Reel conjunto 4K"],
    status: "active",
    createdAt: "2026-11-20T14:00:00Z",
  },
  {
    id: "sp-active-02",
    targetType: "flight",
    targetId: "skyfly-san-felix",
    targetTitle: "Vuelo Tándem Parapente San Félix",
    targetCity: "Medellín / San Félix",
    sponsorBrandName: "Insta360 Colombia",
    sponsorContactName: "Andrés Mejía",
    sponsorEmail: "alianzas@insta360.co",
    tier: "media_sponsor",
    budgetCop: 3200000,
    badgeText: "Cápsula 4K by Insta360",
    participantPerk: "Edición vertical 360° de cortesía para miembros del Club",
    deliverables: ["Sello oficial en cápsulas de video", "Banner en ficha de vuelo", "Mención en Passport"],
    status: "active",
    createdAt: "2026-11-22T09:30:00Z",
  },
  {
    id: "sp-proposed-03",
    targetType: "moto_class",
    targetId: "experiencia-cero-a-cien",
    targetTitle: "Experiencia Cero a Cien (Iniciación en Moto)",
    targetCity: "Medellín",
    sponsorBrandName: "Motul Colombia",
    sponsorContactName: "Sebastián Pardo",
    sponsorEmail: "spardo@motul.co",
    tier: "gear_sponsor",
    budgetCop: 2800000,
    badgeText: "Impulsado por Motul",
    participantPerk: "Kit de limpieza de casco + 15% OFF en lubricantes",
    deliverables: ["Presencia en pista escuela", "Banner en checkout del curso", "Muestra en graduación"],
    status: "proposed",
    createdAt: "2026-11-29T16:15:00Z",
  },
];

export const INITIAL_LIVE_APPLICATIONS: PartnerApplicationRecord[] = [
  {
    id: "app-pilot-01",
    inviteCode: "INV-SKY-2026",
    role: "pilot",
    fullName: "Capitán Carlos Mendoza",
    businessName: "Chicamocha Sky Team",
    email: "carlos@chicamochasky.co",
    phone: "+57 315 882 1190",
    city: "Bucaramanga",
    taxId: "901.345.211-8",
    operatingStructure: "independent",
    pilotLicenseNumber: "FAI-COL-TANDEM-4491",
    flyingSites: ["Cañón del Chicamocha", "Mesa de los Santos"],
    gliderEquipment: "Ozone Magnum 3 · Paracaídas Beamer 3 · Radio VHF",
    primaryOfferTitle: "Vuelo Tándem Cañón del Chicamocha (20 min)",
    primaryOfferPriceCop: 280000,
    selectedPlan: "pro",
    bankName: "Bancolombia",
    bankAccountType: "Ahorros",
    bankAccountNumber: "****7742",
    documentsSubmitted: [
      { name: "Licencia Piloto Biplaza FAI", fileName: "licencia_fai_mendoza.pdf", status: "uploaded" },
      { name: "Póliza Responsabilidad Civil", fileName: "poliza_rc_2026.pdf", status: "approved" },
      { name: "RUT & Certificación Bancaria", fileName: "rut_mendoza.pdf", status: "approved" },
    ],
    status: "under_review",
    createdAt: "2026-11-28T10:00:00Z",
    updatedAt: "2026-11-28T10:00:00Z",
  },
  {
    id: "app-brand-02",
    inviteCode: "INV-BRD-2026",
    role: "brand",
    fullName: "Laura Vásquez",
    businessName: "Andes Moto Gear",
    email: "ventas@andesmotogear.co",
    phone: "+57 300 441 9920",
    city: "Medellín",
    taxId: "900.782.441-2",
    operatingStructure: "brand_or_store",
    brandCategory: "Cascos ECE, Chaquetas y Guantes",
    catalogSize: "45 referencias en stock",
    shippingCoverage: "Envíos nacionales 24-48h",
    primaryOfferTitle: "Casco Adventure Carbono ECE 22.06",
    primaryOfferPriceCop: 980000,
    selectedPlan: "brand_growth",
    bankName: "Davivienda",
    bankAccountType: "Corriente",
    bankAccountNumber: "****3318",
    documentsSubmitted: [
      { name: "Cámara de Comercio y RUT", fileName: "camara_andesgear.pdf", status: "approved" },
      { name: "Certificación Homologación Cascos", fileName: "ece_cert_2026.pdf", status: "uploaded" },
    ],
    status: "under_review",
    createdAt: "2026-11-29T11:30:00Z",
    updatedAt: "2026-11-29T11:30:00Z",
  },
];

export const INITIAL_OPS_LISTINGS: LiveOperationalListing[] = [
  {
    id: "ops-fly-01",
    ownerRole: "pilot",
    ownerName: "Capitán Julián Osorio",
    title: "Vuelo Térmico Atardecer San Félix (25 min + GoPro)",
    city: "Medellín",
    venue: "Voladero San Félix",
    priceCop: 290000,
    duration: "25 min en aire",
    maxCapacity: 6,
    scheduleSummary: "Jue a Dom · 10:00 AM - 4:30 PM",
    equipmentIncluded: "Vela Ozone Magnum 3, arnés certificado, GoPro 4K",
    status: "active",
    createdAt: "2026-11-25T08:00:00Z",
  },
  {
    id: "ops-moto-01",
    ownerRole: "instructor",
    ownerName: "Instructor Mateo Ramírez",
    title: "Clínica Intensiva de Curvas y Frenado de Emergencia",
    city: "Medellín",
    venue: "Pista Escuela Cero a Cien",
    priceCop: 320000,
    duration: "3.5 horas prácticas",
    maxCapacity: 6,
    scheduleSummary: "Sáb y Dom · 8:00 AM y 1:30 PM",
    equipmentIncluded: "Moto escuela CB190R, casco ECE, chaqueta y guantes",
    status: "active",
    createdAt: "2026-11-26T09:00:00Z",
  },
];

// Client-side localStorage mirror helpers so live demos survive Vercel serverless cold starts seamlessly
export const STORAGE_KEYS = {
  invites: "rof_live_partner_invites_v1",
  applications: "rof_live_partner_apps_v1",
  founder: "rof_live_founder_config_v1",
  products: "rof_live_brand_products_v1",
  sponsorships: "rof_live_sponsorships_v1",
  tours: "rof_live_tours_v1",
  opsListings: "rof_live_ops_listings_v1",
  cart: "rof_live_shop_cart_v1",
  bookings: "rof_live_bookings_orders_v1",
  brandStorefronts: "rof_live_brand_storefronts_v1",
  brandDiscounts: "rof_live_brand_discounts_v1",
} as const;

export type BookingOrderKind = "flight" | "moto_class" | "tour" | "shop_order";

export interface LiveBookingOrderRecord {
  id: string;
  kind: BookingOrderKind;
  qrToken: string;
  title: string;
  itemId: string;
  providerOrBrandName: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCity: string;
  scheduledDate: string;
  quantity: number;
  passengerWeightKg?: number;
  isClubMember: boolean;
  isGiftVoucher: boolean;
  healthWaiverAccepted: boolean;
  grossTotalCop: number;
  clubSavingsCop: number;
  platformCommissionCop: number;
  alphaVisionShareCop: number;
  providerNetCop: number;
  status: "confirmed" | "checked_in" | "in_progress" | "completed" | "shipped" | "rescheduled_weather" | "cancelled";
  mediaDeliveredUrl?: string;
  shippingTrackingNumber?: string;
  instructorNote?: string;
  pointsEarned: number;
  createdAt: string;
  updatedAt: string;
}

export const INITIAL_LIVE_BOOKINGS: LiveBookingOrderRecord[] = [
  {
    id: "BK-SKY-901",
    kind: "flight",
    qrToken: "QR-ROF-SKY-901",
    title: "Vuelo Tándem Parapente San Félix + Video 4K",
    itemId: "skyfly-san-felix",
    providerOrBrandName: "Skyfly Oficial · Capitán Julián Osorio",
    customerName: "Camilo Rodríguez",
    customerEmail: "camilo@ejemplo.co",
    customerPhone: "+57 300 412 8890",
    customerCity: "Medellín",
    scheduledDate: "2026-12-06 10:00 AM",
    quantity: 1,
    passengerWeightKg: 74,
    isClubMember: true,
    isGiftVoucher: false,
    healthWaiverAccepted: true,
    grossTotalCop: 263500,
    clubSavingsCop: 46500,
    platformCommissionCop: 21080,
    alphaVisionShareCop: 21080,
    providerNetCop: 242420,
    status: "confirmed",
    pointsEarned: 264,
    createdAt: "2026-12-01T09:15:00Z",
    updatedAt: "2026-12-01T09:15:00Z",
  },
  {
    id: "BK-MOTO-902",
    kind: "moto_class",
    qrToken: "QR-ROF-MOTO-902",
    title: "Experiencia Cero a Cien (Iniciación en Moto)",
    itemId: "experiencia-cero-a-cien",
    providerOrBrandName: "Cero a Cien Academy · Instructor Mateo Ramírez",
    customerName: "Santiago Restrepo Ochoa",
    customerEmail: "santiago@ejemplo.co",
    customerPhone: "+57 311 774 2210",
    customerCity: "Medellín",
    scheduledDate: "2026-12-06 08:30 AM",
    quantity: 1,
    isClubMember: false,
    isGiftVoucher: false,
    healthWaiverAccepted: true,
    grossTotalCop: 350000,
    clubSavingsCop: 0,
    platformCommissionCop: 28000,
    alphaVisionShareCop: 28000,
    providerNetCop: 322000,
    status: "confirmed",
    pointsEarned: 350,
    createdAt: "2026-12-01T09:40:00Z",
    updatedAt: "2026-12-01T09:40:00Z",
  },
  {
    id: "ORD-SHOP-903",
    kind: "shop_order",
    qrToken: "QR-ROF-ORD-903",
    title: "Casco Adventure Dual Sport ECE 22.06",
    itemId: "prod-helmet-01",
    providerOrBrandName: "Royal Enfield Colombia",
    customerName: "Valeria Gómez",
    customerEmail: "valeria@ejemplo.co",
    customerPhone: "+57 315 229 0041",
    customerCity: "Bogotá",
    scheduledDate: "Envío 24-48h",
    quantity: 1,
    isClubMember: true,
    isGiftVoucher: false,
    healthWaiverAccepted: true,
    grossTotalCop: 748000,
    clubSavingsCop: 132000,
    platformCommissionCop: 89760,
    alphaVisionShareCop: 35904,
    providerNetCop: 658240,
    status: "confirmed",
    pointsEarned: 748,
    createdAt: "2026-12-01T10:10:00Z",
    updatedAt: "2026-12-01T10:10:00Z",
  },
];

export function readClientMirror<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeClientMirror<T>(key: string, data: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

export function mergeById<T extends { id: string }>(serverList: T[], localList: T[]): T[] {
  const map = new Map<string, T>();
  for (const item of serverList) map.set(item.id, item);
  for (const item of localList) {
    // Prefer whichever entry is newer if updatedAt/createdAt exists, or local demo additions
    if (!map.has(item.id)) {
      map.set(item.id, item);
    } else {
      map.set(item.id, item);
    }
  }
  return Array.from(map.values());
}

export interface BrandStorefrontConfig {
  id: string;
  brandId: string;
  slug: string;
  brandName: string;
  tagline: string;
  story: string;
  heroBannerUrl: string;
  logoUrl: string;
  accentColor: string;
  announcementBar: string;
  shippingPolicy: string;
  returnPolicy: string;
  whatsappSupport: string;
  whopConnectedAccountId: string;
  flashSaleActive: boolean;
  flashSalePct: number;
  updatedAt: string;
}

export interface BrandDiscountCode {
  id: string;
  brandId: string;
  brandName: string;
  code: string;
  type: "percent" | "fixed_cop";
  value: number;
  minOrderCop: number;
  active: boolean;
  expiresAt: string;
  usageCount: number;
  description: string;
}

export const INITIAL_BRAND_STOREFRONTS: BrandStorefrontConfig[] = [
  {
    id: "sf-brand-re",
    brandId: "brand-re",
    slug: "royal-enfield-colombia",
    brandName: "Royal Enfield Colombia",
    tagline: "Pure Motorcycling · Equipamiento Oficial & Test Rides",
    story: "Tienda oficial autorizada en Ride or Fly. Cascos homologados ECE 22.06, chaquetas adventure y experiencias Himalayan 450 en toda Colombia.",
    heroBannerUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1400&q=80",
    logoUrl: "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=300&q=80",
    accentColor: "#F2C894",
    announcementBar: "🔥 Envío GRATIS en compras superiores a $300.000 COP · Usa el código ROYAL15 para 15% OFF",
    shippingPolicy: "Envíos asegurados a toda Colombia en 24-48 horas hábiles.",
    returnPolicy: "30 días de cambio de talla sin costo y 1 año de garantía oficial.",
    whatsappSupport: "+57 310 555 0190",
    whopConnectedAccountId: "biz_royalenfield_co_demo",
    flashSaleActive: true,
    flashSalePct: 10,
    updatedAt: "2026-12-01T10:00:00Z",
  },
  {
    id: "sf-brand-shaft",
    brandId: "brand-shaft",
    slug: "shaft-helmets",
    brandName: "Shaft Helmets & Gear",
    tagline: "Protección Certificada ECE 22.06 para Pista y Cordillera",
    story: "Cascos integrales, dual sport, guantes y protecciones diseñadas para riders de Cero a Cien Academy y expediciones multi-día.",
    heroBannerUrl: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1400&q=80",
    logoUrl: "https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&w=300&q=80",
    accentColor: "#60BEDA",
    announcementBar: "🛡️ Código SHAFT50K: $50.000 COP de descuento en tu primer casco ECE 22.06",
    shippingPolicy: "Despacho el mismo día para pedidos antes de las 3:00 PM.",
    returnPolicy: "Garantía directa de fábrica y cambio exprés de talla.",
    whatsappSupport: "+57 314 555 0122",
    whopConnectedAccountId: "biz_shaft_gear_demo",
    flashSaleActive: false,
    flashSalePct: 0,
    updatedAt: "2026-12-01T10:00:00Z",
  },
  {
    id: "sf-brand-ozone",
    brandId: "brand-ozone",
    slug: "ozone-paragliders",
    brandName: "Ozone Paragliders & Sky Gear",
    tagline: "Tecnología de Vuelo Libre & Accesorios Oficiales Skyfly",
    story: "Equipamiento de parapente, arneses, variómetros, cámaras 360° y merch de altura validados por pilotos FAI de Skyfly.",
    heroBannerUrl: "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&w=1400&q=80",
    logoUrl: "https://images.unsplash.com/photo-1508672019048-805b876b67e2?auto=format&fit=crop&w=300&q=80",
    accentColor: "#88C7A4",
    announcementBar: "🪂 Código FLY10: 10% OFF en accesorios de vuelo y packs GoPro/Insta360",
    shippingPolicy: "Envío nacional e internacional asegurado vía DHL / Servientrega.",
    returnPolicy: "Soporte técnico certificado y devolución en 15 días.",
    whatsappSupport: "+57 312 555 0188",
    whopConnectedAccountId: "biz_ozone_sky_demo",
    flashSaleActive: false,
    flashSalePct: 0,
    updatedAt: "2026-12-01T10:00:00Z",
  },
];

export const INITIAL_BRAND_DISCOUNTS: BrandDiscountCode[] = [
  {
    id: "disc-royal15",
    brandId: "brand-re",
    brandName: "Royal Enfield Colombia",
    code: "ROYAL15",
    type: "percent",
    value: 15,
    minOrderCop: 150000,
    active: true,
    expiresAt: "2027-06-30",
    usageCount: 18,
    description: "15% OFF en toda la tienda oficial Royal Enfield",
  },
  {
    id: "disc-shaft50k",
    brandId: "brand-shaft",
    brandName: "Shaft Helmets & Gear",
    code: "SHAFT50K",
    type: "fixed_cop",
    value: 50000,
    minOrderCop: 250000,
    active: true,
    expiresAt: "2027-06-30",
    usageCount: 11,
    description: "$50.000 COP de descuento en cascos certificados",
  },
  {
    id: "disc-fly10",
    brandId: "brand-ozone",
    brandName: "Ozone Paragliders & Sky Gear",
    code: "FLY10",
    type: "percent",
    value: 10,
    minOrderCop: 100000,
    active: true,
    expiresAt: "2027-06-30",
    usageCount: 7,
    description: "10% OFF en accesorios de parapente y cámaras 4K",
  },
];

export const DEFAULT_TOURS_LIST: TourItinerary[] = [...INITIAL_TOURS_CATALOG];
