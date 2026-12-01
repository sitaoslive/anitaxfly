/**
 * RIDE OR FLY — GLOBAL EXPANSION, MULTI-CURRENCY & GROWTH CONVERSION ENGINE
 * Supports Colombia + Worldwide adventure destinations (COP, USD, EUR),
 * global referral credits, and advertising placement tiers.
 */

export type SupportedCurrency = "COP" | "USD" | "EUR";

export interface GlobalDestinationHub {
  id: string;
  country: string;
  flag: string;
  city: string;
  regionLabel: string;
  disciplines: ("RIDE" | "FLY" | "TOURS")[];
  status: "live" | "launching_soon" | "partner_recruiting";
  activeOperators: number;
  startingPriceUsd: number;
  highlight: string;
}

export const CURRENCY_RATES_FROM_COP: Record<SupportedCurrency, { rate: number; symbol: string; locale: string }> = {
  COP: { rate: 1, symbol: "COP $", locale: "es-CO" },
  USD: { rate: 1 / 4000, symbol: "US $", locale: "en-US" },
  EUR: { rate: 1 / 4350, symbol: "€", locale: "de-DE" },
};

export function formatMultiCurrency(amountCop: number, currency: SupportedCurrency): string {
  const cfg = CURRENCY_RATES_FROM_COP[currency];
  if (currency === "COP") {
    return `$${Math.round(amountCop).toLocaleString("es-CO")} COP`;
  }
  const converted = Math.round(amountCop * cfg.rate);
  return `${cfg.symbol}${converted.toLocaleString("en-US")} ${currency}`;
}

export const GLOBAL_DESTINATION_HUBS: GlobalDestinationHub[] = [
  {
    id: "hub-medellin",
    country: "Colombia",
    flag: "🇨🇴",
    city: "Medellín & San Félix",
    regionLabel: "HQ Flagship · Live",
    disciplines: ["RIDE", "FLY", "TOURS"],
    status: "live",
    activeOperators: 28,
    startingPriceUsd: 62,
    highlight: "Cero a Cien Academy HQ, San Félix tandem flights & Coffee Axis moto tours",
  },
  {
    id: "hub-bogota",
    country: "Colombia",
    flag: "🇨🇴",
    city: "Bogotá, Sopó & Chicamocha",
    regionLabel: "Andes & Canyon · Live",
    disciplines: ["RIDE", "FLY", "TOURS"],
    status: "live",
    activeOperators: 19,
    startingPriceUsd: 68,
    highlight: "High-altitude thermal flights & canyon adventure expeditions",
  },
  {
    id: "hub-mexico",
    country: "Mexico",
    flag: "🇲🇽",
    city: "Valle de Bravo & Baja",
    regionLabel: "LATAM Expansion",
    disciplines: ["FLY", "TOURS"],
    status: "partner_recruiting",
    activeOperators: 6,
    startingPriceUsd: 115,
    highlight: "World-class XC paragliding mecca & Baja off-road desert tours",
  },
  {
    id: "hub-peru",
    country: "Peru",
    flag: "🇵🇪",
    city: "Cusco & Sacred Valley",
    regionLabel: "Andean Expansion",
    disciplines: ["RIDE", "FLY", "TOURS"],
    status: "partner_recruiting",
    activeOperators: 4,
    startingPriceUsd: 120,
    highlight: "Sacred Valley tandem soaring & high-altitude moto routes",
  },
  {
    id: "hub-spain",
    country: "Spain",
    flag: "🇪🇸",
    city: "Pyrenees & Tenerife",
    regionLabel: "Europe Gateway",
    disciplines: ["RIDE", "FLY", "TOURS"],
    status: "launching_soon",
    activeOperators: 5,
    startingPriceUsd: 135,
    highlight: "Year-round coastal thermals & European mountain pass touring",
  },
  {
    id: "hub-switzerland",
    country: "Switzerland",
    flag: "🇨🇭",
    city: "Interlaken & Alps",
    regionLabel: "Alpine Flagship",
    disciplines: ["FLY", "TOURS"],
    status: "launching_soon",
    activeOperators: 3,
    startingPriceUsd: 210,
    highlight: "Iconic Alpine tandem flights & Stelvio/Swiss pass motorcycle tours",
  },
  {
    id: "hub-usa",
    country: "United States",
    flag: "🇺🇸",
    city: "Colorado, Utah & California",
    regionLabel: "North America",
    disciplines: ["RIDE", "FLY", "TOURS"],
    status: "partner_recruiting",
    activeOperators: 7,
    startingPriceUsd: 175,
    highlight: "Moab ADV motorcycle clinics & Torrey Pines / Rockies soaring",
  },
  {
    id: "hub-nz",
    country: "New Zealand",
    flag: "🇳🇿",
    city: "Queenstown",
    regionLabel: "Oceania Hub",
    disciplines: ["FLY", "TOURS"],
    status: "partner_recruiting",
    activeOperators: 2,
    startingPriceUsd: 185,
    highlight: "Adventure capital tandem paragliding & South Island motorcycle loops",
  },
];

export interface AdPlacementPackage {
  id: string;
  name: string;
  surface: string;
  monthlyPriceCop: number;
  monthlyPriceUsd: number;
  estimatedImpressions: string;
  bestFor: string;
  inclusions: string[];
}

export const AD_PLACEMENT_PACKAGES: AdPlacementPackage[] = [
  {
    id: "ad-hero-banner",
    name: "Marketplace & Web App Sponsor Banner",
    surface: "/explore, /shop, /tours, /app (Desktop & Mobile)",
    monthlyPriceCop: 3200000,
    monthlyPriceUsd: 800,
    estimatedImpressions: "45,000+ monthly adventure buyers",
    bestFor: "Motorcycle brands, helmet/gear manufacturers, action cameras & travel insurance",
    inclusions: [
      "Rotating premium editorial banner across Marketplace, Shop, Tours & Client App",
      "Direct click-through to your Brand Storefront (/shop) or Test Ride page (/test-rides)",
      "Exclusive perk callout for Ride or Fly Club members",
      "Monthly impression, click & conversion report in Brand OS",
    ],
  },
  {
    id: "ad-experience-sponsor",
    name: "Official Tour, Moto Class or Flight Sponsor",
    surface: "Specific Tour (/tours), Class (/cero-a-cien), Flight (/skyfly) & Checkout",
    monthlyPriceCop: 4500000,
    monthlyPriceUsd: 1125,
    estimatedImpressions: "100% share of voice on chosen experience",
    bestFor: "Lubricants, tires, energy drinks, outdoor gear & dealership launches",
    inclusions: [
      "Glowing 'Patrocinado por [Your Brand]' badge live on the experience card & checkout",
      "On-site physical activation at track or launchpad + logo on participant media",
      "Automated digital perk card inside every customer's Adventure Passport",
    ],
  },
  {
    id: "ad-4k-media-watermark",
    name: "4K Flight & Ride Video Capsule Sponsor",
    surface: "Every customer's 4K shareable reel delivered via Adventure Passport",
    monthlyPriceCop: 5800000,
    monthlyPriceUsd: 1450,
    estimatedImpressions: "120,000+ organic Instagram/TikTok viral views",
    bestFor: "Action camera brands (Insta360/GoPro), global adventure & lifestyle brands",
    inclusions: [
      "Co-branded intro/outro frame on viral 4K tandem flight & riding videos",
      "Featured inside Adventure Passport Media Vault",
      "Priority placement in Global Club newsletter & WhatsApp drops",
    ],
  },
];
