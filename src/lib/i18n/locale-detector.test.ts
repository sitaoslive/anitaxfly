import { describe, it, expect } from "vitest";
import { resolveLocale } from "./locale-detector";
import { EN_DICTIONARY, ES_DICTIONARY } from "./dictionaries";

describe("Internationalization & IP Country Locale Detection", () => {
  it("defaults to Spanish for visitors from Colombia and Spain", () => {
    expect(resolveLocale({ ipCountryCode: "CO" })).toEqual({
      locale: "es",
      source: "ip_country",
    });
    expect(resolveLocale({ ipCountryCode: "ES" })).toEqual({
      locale: "es",
      source: "ip_country",
    });
  });

  it("defaults to English for visitors from the United States", () => {
    expect(resolveLocale({ ipCountryCode: "US" })).toEqual({
      locale: "en",
      source: "ip_country",
    });
  });

  it("preserves explicit session/saved selection even when traveling to another country", () => {
    const res = resolveLocale({
      explicitSessionLocale: "es",
      ipCountryCode: "US",
      acceptLanguageHeader: "en-US,en;q=0.9",
    });
    expect(res).toEqual({
      locale: "es",
      source: "explicit_session",
    });
  });

  it("falls back to Accept-Language for non-dominant countries and English finally", () => {
    expect(
      resolveLocale({ ipCountryCode: "FR", acceptLanguageHeader: "es-CO,es;q=0.9,en;q=0.8" })
    ).toEqual({
      locale: "es",
      source: "accept_language",
    });
    expect(resolveLocale({ ipCountryCode: "JP", acceptLanguageHeader: "ja-JP" })).toEqual({
      locale: "en",
      source: "fallback",
    });
  });

  it("provides complete EN and ES dictionary keys without missing sections", () => {
    expect(Object.keys(EN_DICTIONARY)).toEqual(Object.keys(ES_DICTIONARY));
    expect(Object.keys(EN_DICTIONARY.admin.sidebar)).toEqual(Object.keys(ES_DICTIONARY.admin.sidebar));
    expect(Object.keys(EN_DICTIONARY.partnerWizard)).toEqual(Object.keys(ES_DICTIONARY.partnerWizard));
  });
});
