export type GatewayLang = "es" | "en";
export type GatewayMobileOrder = "ride-first" | "fly-first";

export interface GatewayPanelConfig {
  brandName: string;
  logoUrl: string;
  logoSurface: "light" | "dark";
  headline: string;
  subtitleEs: string;
  subtitleEn: string;
  ctaEs: string;
  ctaEn: string;
  imageUrl: string;
  videoUrl: string;
  accentHex: string;
  targetUrl: string;
}

export interface GatewayCmsConfig {
  status: "published" | "draft";
  version: number;
  centralTitleEs: string;
  centralTitleEn: string;
  centralSubtitleEs: string;
  centralSubtitleEn: string;
  mobileOrder: GatewayMobileOrder;
  ride: GatewayPanelConfig;
  fly: GatewayPanelConfig;
}

export const DEFAULT_GATEWAY_CONFIG: GatewayCmsConfig = {
  status: "published",
  version: 1,
  centralTitleEs: "RIDE OR FLY?",
  centralTitleEn: "RIDE OR FLY?",
  centralSubtitleEs: "Dos caminos. Una misma libertad.",
  centralSubtitleEn: "Two worlds. One freedom.",
  mobileOrder: "ride-first",
  ride: {
    brandName: "Cero a Cien Academy",
    logoUrl: "/images/brands/cero-a-cien-logo.jpg",
    logoSurface: "light",
    headline: "RIDE",
    subtitleEs: "La libertad sobre dos ruedas.",
    subtitleEn: "Freedom on two wheels.",
    ctaEs: "QUIERO RODAR",
    ctaEn: "RIDE NOW",
    imageUrl: "/images/demo/hero-moto.jpg",
    videoUrl: "",
    accentHex: "#C81D56",
    targetUrl: "/cero-a-cien",
  },
  fly: {
    brandName: "XKY FLY",
    logoUrl: "/images/brands/xky-fly-logo.jpg",
    logoSurface: "dark",
    headline: "FLY",
    subtitleEs: "Descubre Colombia desde el cielo.",
    subtitleEn: "Discover Colombia from the sky.",
    ctaEs: "QUIERO VOLAR",
    ctaEn: "FLY NOW",
    imageUrl: "/images/demo/hero-skyfly.jpg",
    videoUrl: "",
    accentHex: "#80268C",
    targetUrl: "/skyfly",
  },
};

export const GATEWAY_STORAGE_KEY = "adventure_os_gateway_cms_v1";

/**
 * Preserves UTM attribution parameters when navigating out of the Gateway.
 */
export function buildAttributedUrl(
  targetPath: string,
  currentSearch: string,
  extraParams?: Record<string, string>
): string {
  const sourceParams = new URLSearchParams(currentSearch);
  const outParams = new URLSearchParams();

  const utmKeys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "ref",
  ];
  for (const key of utmKeys) {
    const val = sourceParams.get(key);
    if (val) outParams.set(key, val);
  }

  if (extraParams) {
    for (const [k, v] of Object.entries(extraParams)) {
      if (v) outParams.set(k, v);
    }
  }

  const qs = outParams.toString();
  if (!qs) return targetPath;
  const separator = targetPath.includes("?") ? "&" : "?";
  return `${targetPath}${separator}${qs}`;
}
