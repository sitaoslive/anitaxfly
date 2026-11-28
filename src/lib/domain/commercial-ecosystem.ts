/* =========================================================================
   RIDE OR FLY — BRAND & COMMERCIAL ECOSYSTEM DOMAIN MODEL
   Brand OS · Sponsorship Marketplace · Advertising Network · Commerce
   Powered by Alpha Vision Method
   ========================================================================= */

export type BrandOrganizationType =
  | "motorcycle_manufacturer"
  | "paragliding_manufacturer"
  | "gear_equipment_brand"
  | "importer_distributor"
  | "authorized_dealer"
  | "specialized_retailer"
  | "specialized_workshop"
  | "hospitality_tourism"
  | "energy_lifestyle_sponsor"
  | "technology_media"
  | "corporate_partner";

export type SponsorshipCategory =
  | "event_funding"
  | "athlete_pilot_support"
  | "creator_content"
  | "academy_scholarship"
  | "community_ride"
  | "equipment_in_kind";

export type AdFormat =
  | "sponsored_experience"
  | "sponsored_product"
  | "featured_store"
  | "brand_takeover_banner"
  | "sponsored_challenge_reward"
  | "test_ride_spotlight";

export type AdPricingModel = "cpm" | "cpc" | "cpa" | "flat_daily" | "sponsored_grant";

export interface BrandProfile {
  id: string;
  slug: string;
  name: string;
  legalEntity: string;
  taxId: string;
  brandType: BrandOrganizationType;
  logoUrl: string;
  coverHeroUrl: string;
  tagline: string;
  description: string;
  websiteUrl: string;
  verifiedStatus: "pending" | "verified_official" | "elite_partner";
  annualBudgetTier: "starter" | "growth" | "enterprise";
  activeStoresCount: number;
  activeCampaignsCount: number;
}

export interface CommercialProduct {
  id: string;
  brandId: string;
  brandName: string;
  sku: string;
  title: string;
  category: "cascos" | "chaquetas" | "guantes" | "botas" | "comunicadores" | "accesorios_moto" | "equipamiento_vuelo";
  priceCop: number;
  compareAtPriceCop?: number;
  commissionRatePct: number; // Ej: 12%
  inventoryStock: number;
  imageUrl: string;
  description: string;
  compatibleModels: string[];
  inStock: boolean;
  isSponsored: boolean;
}

export interface SponsorshipOpportunity {
  id: string;
  title: string;
  seekerName: string;
  seekerRole: "piloto" | "instructor" | "academia" | "club" | "evento" | "creador";
  category: SponsorshipCategory;
  requestedBudgetCop: number;
  offeredDeliverables: string[];
  audienceReachEstimate: string;
  locationCity: string;
  status: "open_for_bids" | "deal_in_progress" | "funded" | "completed";
  imageUrl: string;
  compatibilityScore?: number; // Calculado por Sponsor Match AI (0-100)
}

export interface AdCampaign {
  id: string;
  brandId: string;
  brandName: string;
  campaignTitle: string;
  adFormat: AdFormat;
  pricingModel: AdPricingModel;
  budgetTotalCop: number;
  budgetSpentCop: number;
  dailyLimitCop: number;
  impressionsCount: number;
  clicksCount: number;
  conversionsCount: number;
  status: "draft" | "under_review" | "active" | "paused" | "budget_exhausted" | "completed";
  startDate: string;
  endDate: string;
  targetCategory: string;
  targetCity: string;
  creativeUrl: string;
  destinationCtaUrl: string;
}

export interface TestRideVehicle {
  id: string;
  dealerName: string;
  brandName: string;
  model: string;
  year: number;
  displacementCc: number;
  category: "Trail / Adventure" | "Naked" | "Scrambler" | "Custom";
  city: string;
  venueAddress: string;
  priceRefCop: number;
  availableDays: string[];
  imageUrl: string;
  requirements: string[];
}

export interface CreatorProfile {
  id: string;
  creatorName: string;
  handle: string;
  niche: "Moto Touring" | "Vuelo Libre" | "Mecánica & Gear" | "Mujeres Riders";
  totalFollowersAggregated: string;
  engagementRate: string;
  baseCollabRateCop: number;
  portfolioSamples: string[];
  avatarUrl: string;
  isVerified: boolean;
}

/* Catálogo Demo de Marcas y Entidades Comerciales */
export const DEMO_BRANDS: BrandProfile[] = [
  {
    id: "brand-re",
    slug: "royal-enfield-colombia",
    name: "Royal Enfield Colombia",
    legalEntity: "Corbeta S.A.S. / Royal Enfield",
    taxId: "890.900.943-1",
    brandType: "motorcycle_manufacturer",
    logoUrl: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=200&q=80",
    coverHeroUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80",
    tagline: "Pure Motorcycling Since 1901",
    description: "Motocicletas diseñadas para la exploración pura, rutas de cordillera y resistencia sin pretensiones.",
    websiteUrl: "https://royalenfieldco.com",
    verifiedStatus: "elite_partner",
    annualBudgetTier: "enterprise",
    activeStoresCount: 1,
    activeCampaignsCount: 2,
  },
  {
    id: "brand-ozone",
    slug: "ozone-paragliders",
    name: "Ozone Paragliders & PPG",
    legalEntity: "Ozone Gliders Ltd / Representante Oficial",
    taxId: "901.442.119-4",
    brandType: "paragliding_manufacturer",
    logoUrl: "https://images.unsplash.com/photo-1508672019048-805b876b67e2?auto=format&fit=crop&w=200&q=80",
    coverHeroUrl: "https://images.unsplash.com/photo-1508672019048-805b876b67e2?auto=format&fit=crop&w=1200&q=80",
    tagline: "Performance, Safety & Fun in the Sky",
    description: "Líder mundial en diseño de velas para parapente tándem, cross country y escuela de vuelo.",
    websiteUrl: "https://flyozone.com",
    verifiedStatus: "verified_official",
    annualBudgetTier: "growth",
    activeStoresCount: 1,
    activeCampaignsCount: 1,
  },
  {
    id: "brand-alpinestars",
    slug: "armor-riders-alpinestars",
    name: "Armor Rider Gear & Tech",
    legalEntity: "Equipos de Protección Andina S.A.S.",
    taxId: "900.781.334-8",
    brandType: "gear_equipment_brand",
    logoUrl: "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=200&q=80",
    coverHeroUrl: "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=1200&q=80",
    tagline: "Seguridad Certificada ECE 22.06 para Motociclistas",
    description: "Cascos de carbono, chaquetas con airbag y guantes técnicos homologados para carretera y off-road.",
    websiteUrl: "https://armorriders.co",
    verifiedStatus: "verified_official",
    annualBudgetTier: "growth",
    activeStoresCount: 1,
    activeCampaignsCount: 3,
  },
];

export const DEMO_COMMERCIAL_PRODUCTS: CommercialProduct[] = [
  {
    id: "prod-01",
    brandId: "brand-alpinestars",
    brandName: "Armor Rider Gear",
    sku: "ARM-HELMET-ADV1",
    title: "Casco Dual Sport Carbon ECE 22.06",
    category: "cascos",
    priceCop: 1450000,
    compareAtPriceCop: 1680000,
    commissionRatePct: 14,
    inventoryStock: 18,
    imageUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=600&q=80",
    description: "Construcción en fibra de carbono ultraligera con visera off-road desmontable y pinlock incluido.",
    compatibleModels: ["Universal Motociclistas", "Big Trail", "Enduro"],
    inStock: true,
    isSponsored: true,
  },
  {
    id: "prod-02",
    brandId: "brand-re",
    brandName: "Royal Enfield",
    sku: "RE-ACC-PANNIER",
    title: "Maletas Laterales de Aluminio Himalayan 450",
    category: "accesorios_moto",
    priceCop: 2890000,
    commissionRatePct: 10,
    inventoryStock: 8,
    imageUrl: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=600&q=80",
    description: "Capacidad de 36L por maleta, selladas herméticamente al agua y polvo de trocha.",
    compatibleModels: ["Himalayan 450", "Scram 411"],
    inStock: true,
    isSponsored: false,
  },
  {
    id: "prod-03",
    brandId: "brand-alpinestars",
    brandName: "Armor Rider Gear",
    sku: "ARM-GLOVE-WATERPROOF",
    title: "Guantes de Cuero Térmico & Protecciones D3O",
    category: "guantes",
    priceCop: 380000,
    commissionRatePct: 15,
    inventoryStock: 35,
    imageUrl: "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=600&q=80",
    description: "Resistentes al agua con membrana impermeable y palma antideslizante para lluvia andina.",
    compatibleModels: ["Universal"],
    inStock: true,
    isSponsored: false,
  },
];

export const DEMO_SPONSORSHIP_OPPORTUNITIES: SponsorshipOpportunity[] = [
  {
    id: "spon-01",
    title: "Expedición Mujeres a la Cumbre (Sonsón & Jericó)",
    seekerName: "Club Costurero W",
    seekerRole: "club",
    category: "community_ride",
    requestedBudgetCop: 8500000,
    offeredDeliverables: [
      "Logo en uniformes y motos de 40 riders",
      "Video documental oficial de 12 minutos",
      "5 reels de Instagram dedicados",
      "Mención en el evento de cierre",
    ],
    audienceReachEstimate: "45.000 motociclistas en Antioquia",
    locationCity: "Suroeste Antioqueño",
    status: "open_for_bids",
    imageUrl: "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=800&q=80",
    compatibilityScore: 94,
  },
  {
    id: "spon-02",
    title: "Beca 'Primer Vuelo Seguro' para Jóvenes de San Félix",
    seekerName: "Xky Fly Deportes Aéreos",
    seekerRole: "academia",
    category: "academy_scholarship",
    requestedBudgetCop: 12000000,
    offeredDeliverables: [
      "Patrocinio de 10 becas de formación básica",
      "Branding en parapentes de práctica",
      "Cobertura de prensa regional",
      "Informe de impacto social y vocacional",
    ],
    audienceReachEstimate: "Comunidad de Bello y San Félix",
    locationCity: "San Félix / Bello",
    status: "open_for_bids",
    imageUrl: "https://images.unsplash.com/photo-1508672019048-805b876b67e2?auto=format&fit=crop&w=800&q=80",
    compatibilityScore: 88,
  },
];

export const DEMO_TEST_RIDE_VEHICLES: TestRideVehicle[] = [
  {
    id: "tr-01",
    dealerName: "Royal Enfield Poblado",
    brandName: "Royal Enfield",
    model: "Himalayan 450 Sherpa",
    year: 2026,
    displacementCc: 452,
    category: "Trail / Adventure",
    city: "Medellín",
    venueAddress: "Av. El Poblado Cra 43A # 18 Sur",
    priceRefCop: 28490000,
    availableDays: ["Jueves", "Viernes", "Sábado"],
    imageUrl: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80",
    requirements: ["Licencia A2 vigente", "Casco reglamentario", "Mayor de 21 años"],
  },
  {
    id: "tr-02",
    dealerName: "Royal Enfield Bogotá Norte",
    brandName: "Royal Enfield",
    model: "Scram 411 Adventure",
    year: 2026,
    displacementCc: 411,
    category: "Scrambler",
    city: "Bogotá",
    venueAddress: "Autopista Norte # 127D-40",
    priceRefCop: 20990000,
    availableDays: ["Martes", "Miércoles", "Sábado"],
    imageUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80",
    requirements: ["Licencia A2 vigente", "Chaqueta con protecciones"],
  },
];
