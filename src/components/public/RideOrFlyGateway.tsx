"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Globe, Menu, SlidersHorizontal, User, X } from "lucide-react";
import {
  buildAttributedUrl,
  DEFAULT_GATEWAY_CONFIG,
  GATEWAY_STORAGE_KEY,
  GatewayCmsConfig,
  GatewayLang,
} from "@/lib/domain/gateway-config";
import { trackGatewayEvent } from "@/lib/domain/gateway-tracking";

export function RideOrFlyGateway({
  previewConfig,
  forceMobileLayout = false,
}: {
  previewConfig?: GatewayCmsConfig;
  forceMobileLayout?: boolean;
}) {
  const [config, setConfig] = useState<GatewayCmsConfig>(
    previewConfig ?? DEFAULT_GATEWAY_CONFIG
  );
  const [lang, setLang] = useState<GatewayLang>("es");
  const [hovered, setHovered] = useState<"none" | "ride" | "fly">("none");
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [allowVideo, setAllowVideo] = useState(true);

  const rideVideoRef = useRef<HTMLVideoElement | null>(null);
  const flyVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (previewConfig) {
      setConfig(previewConfig);
      return;
    }
    try {
      const saved = window.localStorage.getItem(GATEWAY_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as GatewayCmsConfig;
        if (parsed && parsed.ride && parsed.fly) {
          setConfig(parsed);
        }
      }
    } catch {
      // Fallback to default config
    }
  }, [previewConfig]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const qs = window.location.search;
    setSearch(qs);

    const urlLang = new URLSearchParams(qs).get("lang");
    if (urlLang === "en" || urlLang === "es") {
      setLang(urlLang);
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const navConn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (reducedMotion || navConn?.saveData) {
      setAllowVideo(false);
    }

    if (!previewConfig) {
      trackGatewayEvent("gateway_viewed", urlLang === "en" ? "en" : "es", qs);
    }
  }, [previewConfig]);

  useEffect(() => {
    if (!allowVideo) return;
    if (hovered === "ride" && rideVideoRef.current) {
      rideVideoRef.current.play().catch(() => {});
    } else if (rideVideoRef.current) {
      rideVideoRef.current.pause();
    }
    if (hovered === "fly" && flyVideoRef.current) {
      flyVideoRef.current.play().catch(() => {});
    } else if (flyVideoRef.current) {
      flyVideoRef.current.pause();
    }
  }, [hovered, allowVideo]);

  const handleLangSwitch = (nextLang: GatewayLang) => {
    setLang(nextLang);
    trackGatewayEvent("language_changed", nextLang, search);
  };

  const rideHref = buildAttributedUrl(config.ride.targetUrl, search, {
    lang,
    entry: "gateway_ride",
  });
  const flyHref = buildAttributedUrl(config.fly.targetUrl, search, {
    lang,
    entry: "gateway_fly",
  });
  const passportHref = buildAttributedUrl("/passport", search, { lang });

  const rideFlex = forceMobileLayout
    ? ""
    : hovered === "ride"
      ? "md:flex-[65]"
      : hovered === "fly"
        ? "md:flex-[35]"
        : "md:flex-[50]";

  const flyFlex = forceMobileLayout
    ? ""
    : hovered === "fly"
      ? "md:flex-[65]"
      : hovered === "ride"
        ? "md:flex-[35]"
        : "md:flex-[50]";

  const rideOrderMobile = forceMobileLayout
    ? config.mobileOrder === "fly-first"
      ? "order-3"
      : "order-1"
    : config.mobileOrder === "fly-first"
      ? "order-3 md:order-1"
      : "order-1 md:order-1";
  const flyOrderMobile = forceMobileLayout
    ? config.mobileOrder === "fly-first"
      ? "order-1"
      : "order-3"
    : config.mobileOrder === "fly-first"
      ? "order-1 md:order-2"
      : "order-3 md:order-2";

  return (
    <div
      className={`relative flex min-h-[100dvh] w-full flex-col overflow-hidden bg-[#0a1116] text-white ${
        forceMobileLayout ? "h-full min-h-0" : "md:h-[100dvh] md:flex-row"
      }`}
    >
      {/* TRANSPARENT CINEMATIC HEADER */}
      <header
        className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-2 px-3 py-3.5 sm:px-8 sm:py-6"
        style={{ paddingTop: "max(0.85rem, env(safe-area-inset-top))" }}
      >
        <div className="pointer-events-auto flex shrink-0 items-center gap-2">
          <Link
            href={buildAttributedUrl("/ecosistema", search, { lang })}
            className="whitespace-nowrap rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F2C894] backdrop-blur-md transition hover:border-[#F2C894] hover:bg-black/60 sm:px-3.5 sm:text-[11px]"
          >
            Adventure OS
          </Link>
        </div>

        <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
          {/* ES / EN Selector */}
          <div
            className="inline-flex items-center rounded-full border border-white/20 bg-black/35 p-0.5 text-[11px] backdrop-blur-md"
            role="group"
            aria-label={lang === "es" ? "Idioma" : "Language"}
          >
            <Globe className="ml-2 mr-1 h-3.5 w-3.5 text-[#BDCCD4]" />
            <button
              type="button"
              onClick={() => handleLangSwitch("es")}
              className={`rounded-full px-2.5 py-1 font-bold transition ${
                lang === "es" ? "bg-[#F2C894] text-[#0a1116]" : "text-white/80 hover:text-white"
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => handleLangSwitch("en")}
              className={`rounded-full px-2.5 py-1 font-bold transition ${
                lang === "en" ? "bg-[#F2C894] text-[#0a1116]" : "text-white/80 hover:text-white"
              }`}
            >
              EN
            </button>
          </div>

          {/* Mi aventura */}
          <Link
            href={passportHref}
            onClick={() => trackGatewayEvent("customer_portal_opened", lang, search, passportHref)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/35 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:border-[#60BEDA] hover:bg-black/60 sm:px-3.5"
          >
            <User className="h-3.5 w-3.5 text-[#F2C894]" />
            <span className={forceMobileLayout ? "hidden" : "hidden sm:inline"}>
              {lang === "es" ? "Mi aventura" : "My adventure"}
            </span>
            <span className={forceMobileLayout ? "inline" : "sm:hidden"}>Passport</span>
          </Link>

          {/* Discreet Menu */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={lang === "es" ? "Abrir menú" : "Open menu"}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/35 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:border-white/60 hover:bg-black/60"
          >
            <Menu className="h-4 w-4" />
            <span className={forceMobileLayout ? "hidden" : "hidden sm:inline"}>
              {lang === "es" ? "Menú" : "Menu"}
            </span>
          </button>
        </div>
      </header>

      {/* CENTRAL EDITORIAL TITLE & DIVIDER */}
      {!forceMobileLayout && (
        <div className="pointer-events-none absolute inset-0 z-20 hidden items-center justify-center md:flex">
          <div className="h-full w-px bg-gradient-to-b from-transparent via-white/40 to-transparent" />
          <div className="absolute flex flex-col items-center text-center">
            <p className="rounded-full border border-white/20 bg-black/45 px-5 py-2 font-display text-lg font-extrabold tracking-[0.22em] text-white shadow-2xl backdrop-blur-md lg:text-xl">
              {lang === "es" ? config.centralTitleEs : config.centralTitleEn}
            </p>
            <p className="mt-2.5 rounded-full bg-black/45 px-4 py-1 text-xs font-medium tracking-wide text-[#E6EEF2] backdrop-blur-sm">
              {lang === "es" ? config.centralSubtitleEs : config.centralSubtitleEn}
            </p>
          </div>
        </div>
      )}

      {/* LEFT PANEL — RIDE (Cero a Cien Academy) */}
      <Link
        href={rideHref}
        onMouseEnter={() => setHovered("ride")}
        onMouseLeave={() => setHovered("none")}
        onFocus={() => setHovered("ride")}
        onBlur={() => setHovered("none")}
        onClick={() => trackGatewayEvent("ride_selected", lang, search, rideHref)}
        aria-label={`${config.ride.headline} — ${
          lang === "es" ? config.ride.subtitleEs : config.ride.subtitleEn
        }`}
        className={`group relative flex flex-1 cursor-pointer flex-col justify-end overflow-hidden border-b border-white/15 p-6 pt-16 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2C894] ${
          forceMobileLayout
            ? "min-h-[240px]"
            : "min-h-[47dvh] md:min-h-0 md:border-b-0 md:p-12 lg:p-16"
        } ${rideFlex} ${rideOrderMobile}`}
      >
        <img
          src={config.ride.imageUrl}
          alt={
            lang === "es"
              ? "Motociclismo en montañas colombianas (Visual conceptual prototipo)"
              : "Motorcycle riding in Colombian mountains (Prototype concept visual)"
          }
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out ${
            hovered === "ride"
              ? "scale-105 brightness-105"
              : hovered === "fly"
                ? "scale-100 brightness-75"
                : "scale-100 brightness-95"
          }`}
        />

        {allowVideo && config.ride.videoUrl && (
          <video
            ref={rideVideoRef}
            src={config.ride.videoUrl}
            poster={config.ride.imageUrl}
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />
        )}

        {/* Forest / Olive / Obsidian Cinematic Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1116]/95 via-[#0f1b22]/45 to-black/35 transition-opacity duration-500 group-hover:via-[#0f1b22]/30" />

        <div className="relative z-10 max-w-lg pb-2 sm:pb-4">
          <div className="mb-4 inline-flex rounded-xl bg-[#F7F7F7] px-3 py-1.5 shadow-lg">
            <img
              src={config.ride.logoUrl}
              alt={config.ride.brandName}
              className="h-7 w-auto object-contain sm:h-8"
            />
          </div>

          <h2 className="font-display text-5xl font-extrabold leading-none tracking-tight text-white sm:text-7xl lg:text-8xl">
            {config.ride.headline}
          </h2>
          <p className="mt-3 text-sm font-medium text-[#E6EEF2] sm:text-lg">
            {lang === "es" ? config.ride.subtitleEs : config.ride.subtitleEn}
          </p>

          <div
            className={`mt-6 inline-flex items-center gap-2.5 rounded-full border px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-white backdrop-blur-md transition-all duration-300 ${
              hovered === "ride"
                ? "translate-y-0 border-transparent opacity-100 shadow-xl"
                : "border-white/40 bg-black/35 opacity-95 md:opacity-85"
            }`}
            style={{
              backgroundColor: hovered === "ride" ? config.ride.accentHex : undefined,
            }}
          >
            <span>{lang === "es" ? config.ride.ctaEs : config.ride.ctaEn}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </div>
      </Link>

      {/* MOBILE CENTRAL BADGE (positioned between RIDE and FLY via order-2) */}
      <div
        className={`pointer-events-none relative z-20 order-2 flex items-center justify-center bg-[#0a1116] py-2 text-center ${
          forceMobileLayout ? "" : "md:hidden"
        }`}
      >
        <span className="font-display text-[11px] font-extrabold tracking-[0.18em] text-[#F2C894]">
          {lang === "es" ? config.centralTitleEs : config.centralTitleEn} ·{" "}
          {lang === "es" ? config.centralSubtitleEs : config.centralSubtitleEn}
        </span>
      </div>

      {/* RIGHT PANEL — FLY (XKY FLY) */}
      <Link
        href={flyHref}
        onMouseEnter={() => setHovered("fly")}
        onMouseLeave={() => setHovered("none")}
        onFocus={() => setHovered("fly")}
        onBlur={() => setHovered("none")}
        onClick={() => trackGatewayEvent("fly_selected", lang, search, flyHref)}
        aria-label={`${config.fly.headline} — ${
          lang === "es" ? config.fly.subtitleEs : config.fly.subtitleEn
        }`}
        className={`group relative flex flex-1 cursor-pointer flex-col justify-end overflow-hidden p-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60BEDA] ${
          forceMobileLayout
            ? "min-h-[240px]"
            : "min-h-[47dvh] md:min-h-0 md:items-end md:p-12 md:text-right lg:p-16"
        } ${flyFlex} ${flyOrderMobile}`}
      >
        <img
          src={config.fly.imageUrl}
          alt={
            lang === "es"
              ? "Parapente sobre montañas colombianas (Visual conceptual prototipo)"
              : "Paragliding over Colombian mountains (Prototype concept visual)"
          }
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out ${
            hovered === "fly"
              ? "scale-105 brightness-105"
              : hovered === "ride"
                ? "scale-100 brightness-75"
                : "scale-100 brightness-95"
          }`}
        />

        {allowVideo && config.fly.videoUrl && (
          <video
            ref={flyVideoRef}
            src={config.fly.videoUrl}
            poster={config.fly.imageUrl}
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />
        )}

        {/* Sky / Turquoise / Obsidian Cinematic Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#06070A]/95 via-[#0f1b22]/35 to-[#178FAF]/20 transition-opacity duration-500 group-hover:via-[#178FAF]/15" />

        <div
          className="relative z-10 max-w-lg pb-2 sm:pb-4 md:flex md:flex-col md:items-end"
          style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
        >
          <div className="mb-4 inline-flex rounded-xl border border-[#80268C]/50 bg-[#06070A] px-3 py-1.5 shadow-lg">
            <img
              src={config.fly.logoUrl}
              alt={config.fly.brandName}
              className="h-7 w-auto object-contain sm:h-8"
            />
          </div>

          <h2 className="font-display text-5xl font-extrabold leading-none tracking-tight text-white sm:text-7xl lg:text-8xl">
            {config.fly.headline}
          </h2>
          <p className="mt-3 text-sm font-medium text-[#E6EEF2] sm:text-lg">
            {lang === "es" ? config.fly.subtitleEs : config.fly.subtitleEn}
          </p>

          <div
            className={`mt-6 inline-flex items-center gap-2.5 rounded-full border px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-white backdrop-blur-md transition-all duration-300 ${
              hovered === "fly"
                ? "translate-y-0 border-transparent opacity-100 shadow-xl"
                : "border-white/40 bg-black/35 opacity-95 md:opacity-85"
            }`}
            style={{
              backgroundColor: hovered === "fly" ? config.fly.accentHex : undefined,
            }}
          >
            <span>{lang === "es" ? config.fly.ctaEs : config.fly.ctaEn}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </div>
      </Link>

      {/* DISCREET CONCEPT FOOTER NOTE */}
      <div className="pointer-events-none absolute inset-x-0 bottom-2 z-20 hidden justify-center md:flex">
        <span className="rounded-full bg-black/40 px-3 py-1 text-[10px] tracking-wider text-[#BDCCD4]/80 backdrop-blur-sm">
          {lang === "es"
            ? "Visual conceptual de prototipo · Cero a Cien Academy × XKY FLY"
            : "Prototype concept visual · Cero a Cien Academy × XKY FLY"}
        </span>
      </div>

      {/* DISCREET NAVIGATION DRAWER */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lang === "es" ? "Menú del ecosistema" : "Ecosystem menu"}
        >
          <div className="flex h-full w-full max-w-sm flex-col justify-between border-l border-[#BDCCD4]/20 bg-[#0a1116] p-6 text-[#F7F9FA] shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-display text-sm font-extrabold uppercase tracking-[0.2em] text-[#F2C894]">
                  Adventure OS 2027
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={lang === "es" ? "Cerrar menú" : "Close menu"}
                  className="rounded-full border border-white/15 p-2 hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="mt-6 space-y-2 text-sm">
                <Link
                  href={buildAttributedUrl("/ecosistema", search, { lang })}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl bg-[#0f1b22] px-4 py-3 font-semibold text-white hover:bg-[#178FAF]/30"
                >
                  {lang === "es" ? "Explorar Ecosistema Completo" : "Explore Full Ecosystem"}
                </Link>
                <Link
                  href={buildAttributedUrl("/adventure-dna", search, { lang })}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-4 py-3 text-[#F2C894] hover:bg-white/5"
                >
                  Adventure DNA
                </Link>
                <Link
                  href={rideHref}
                  onClick={() => {
                    trackGatewayEvent("ride_selected", lang, search, rideHref);
                    setMenuOpen(false);
                  }}
                  className="block rounded-xl px-4 py-3 hover:bg-white/5"
                >
                  Cero a Cien Academy (RIDE)
                </Link>
                <Link
                  href={flyHref}
                  onClick={() => {
                    trackGatewayEvent("fly_selected", lang, search, flyHref);
                    setMenuOpen(false);
                  }}
                  className="block rounded-xl px-4 py-3 hover:bg-white/5"
                >
                  XKY FLY Marketplace (FLY)
                </Link>
                <Link
                  href={buildAttributedUrl("/together", search, { lang })}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-4 py-3 hover:bg-white/5"
                >
                  Adventure Together
                </Link>
                <Link
                  href={buildAttributedUrl("/confianza", search, { lang })}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-4 py-3 hover:bg-white/5"
                >
                  Smart Trust Center
                </Link>
                <Link
                  href={passportHref}
                  onClick={() => {
                    trackGatewayEvent("customer_portal_opened", lang, search, passportHref);
                    setMenuOpen(false);
                  }}
                  className="block rounded-xl px-4 py-3 text-[#60BEDA] hover:bg-white/5"
                >
                  {lang === "es" ? "Mi aventura (Adventure Passport)" : "My adventure (Passport)"}
                </Link>
              </nav>
            </div>

            <div className="space-y-1.5 border-t border-white/10 pt-4 text-xs">
              <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-[#F2C894]">
                Portales & Demo Anita
              </p>
              <Link
                href="/tutorial"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between rounded-xl bg-[#F2C894] px-4 py-2.5 font-bold text-[#0a1116] hover:bg-white transition"
              >
                <span>Guía & Tutorial Demo</span>
                <span>→</span>
              </Link>
              <Link
                href="/admin/super"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-[#178FAF]/40 bg-[#0f1b22] px-4 py-2.5 font-semibold text-[#60BEDA] hover:border-[#F2C894]"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Super Admin & Business Studio
              </Link>
              <div className="grid grid-cols-2 gap-1.5 pt-1">
                <Link
                  href="/pilot"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg bg-white/5 px-3 py-2 text-center font-medium text-[#BDCCD4] hover:bg-white/10 hover:text-white"
                >
                  Pilot OS
                </Link>
                <Link
                  href="/instructor"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg bg-white/5 px-3 py-2 text-center font-medium text-[#BDCCD4] hover:bg-white/10 hover:text-white"
                >
                  Instructor OS
                </Link>
                <Link
                  href="/brand/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg bg-white/5 px-3 py-2 text-center font-medium text-[#BDCCD4] hover:bg-white/10 hover:text-white"
                >
                  Brand OS
                </Link>
                <Link
                  href="/provider/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg bg-white/5 px-3 py-2 text-center font-medium text-[#BDCCD4] hover:bg-white/10 hover:text-white"
                >
                  Provider OS
                </Link>
              </div>
              <Link
                href="/partners/join"
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-1.5 text-[#BDCCD4] hover:text-white"
              >
                Onboarding de Aliados (/partners/join) →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
