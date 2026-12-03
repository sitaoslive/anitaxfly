export type SupportedLocale = "en" | "es";

export const SPANISH_COUNTRIES = new Set([
  "CO", // Colombia
  "MX", // Mexico
  "ES", // Spain
  "AR", // Argentina
  "CL", // Chile
  "PE", // Peru
  "EC", // Ecuador
  "VE", // Venezuela
  "PA", // Panama
  "CR", // Costa Rica
  "GT", // Guatemala
  "UY", // Uruguay
  "PY", // Paraguay
  "BO", // Bolivia
  "DO", // Dominican Republic
  "HN", // Honduras
  "SV", // El Salvador
  "NI", // Nicaragua
  "CU", // Cuba
  "PR", // Puerto Rico
  "GQ", // Equatorial Guinea
]);

export const ENGLISH_COUNTRIES = new Set([
  "US", // United States
  "GB", // United Kingdom
  "CA", // Canada
  "AU", // Australia
  "NZ", // New Zealand
  "IE", // Ireland
  "SG", // Singapore
  "ZA", // South Africa
]);

export interface LocaleDetectionInput {
  explicitSessionLocale?: string | null;
  savedUserLocale?: string | null;
  savedCookieLocale?: string | null;
  ipCountryCode?: string | null;
  acceptLanguageHeader?: string | null;
}

export function normalizeLocale(val?: string | null): SupportedLocale | null {
  if (!val) return null;
  const cleaned = val.trim().toLowerCase();
  if (cleaned === "es" || cleaned.startsWith("es-")) return "es";
  if (cleaned === "en" || cleaned.startsWith("en-")) return "en";
  return null;
}

/**
 * Resolves user locale using strict 6-level priority without storing raw IPs or requiring GPS:
 * 1. Explicit language selection in the current session
 * 2. Saved user language preference
 * 3. Saved locale cookie
 * 4. IP-based country detection (trusted hosting header)
 * 5. Browser Accept-Language preference
 * 6. English as final fallback
 */
export function resolveLocale(input: LocaleDetectionInput): {
  locale: SupportedLocale;
  source: "explicit_session" | "saved_user" | "cookie" | "ip_country" | "accept_language" | "fallback";
} {
  const explicit = normalizeLocale(input.explicitSessionLocale);
  if (explicit) return { locale: explicit, source: "explicit_session" };

  const savedUser = normalizeLocale(input.savedUserLocale);
  if (savedUser) return { locale: savedUser, source: "saved_user" };

  const cookieLoc = normalizeLocale(input.savedCookieLocale);
  if (cookieLoc) return { locale: cookieLoc, source: "cookie" };

  const country = input.ipCountryCode?.trim().toUpperCase();
  if (country) {
    if (SPANISH_COUNTRIES.has(country)) return { locale: "es", source: "ip_country" };
    if (ENGLISH_COUNTRIES.has(country)) return { locale: "en", source: "ip_country" };
  }

  if (input.acceptLanguageHeader) {
    const langs = input.acceptLanguageHeader
      .split(",")
      .map((part) => part.split(";")[0]?.trim())
      .filter(Boolean);
    for (const l of langs) {
      const normalized = normalizeLocale(l);
      if (normalized) return { locale: normalized, source: "accept_language" };
    }
  }

  return { locale: "en", source: "fallback" };
}
