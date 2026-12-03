"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  ShieldCheck,
  Globe,
  Calendar,
  QrCode,
  ArrowRight,
  HelpCircle,
  CheckCircle2,
  Share2,
} from "lucide-react";
import type { PartnerDigitalBusinessKit } from "@/lib/domain/partner-distribution-os";
import { EXPERIENCES_CATALOG } from "@/lib/data/demo-catalog";
import { formatCop } from "@/lib/domain/types";

interface PartnerStorefrontViewProps {
  kit: PartnerDigitalBusinessKit;
  initialLocale?: "en" | "es";
}

export function PartnerStorefrontView({
  kit,
  initialLocale = "es",
}: PartnerStorefrontViewProps) {
  const [locale, setLocale] = useState<"en" | "es">(initialLocale);
  const [copied, setCopied] = useState(false);
  const isEn = locale === "en";

  const { storefront } = kit;
  const approvedExperiences = EXPERIENCES_CATALOG.filter((e) =>
    storefront.approvedServiceIds.includes(e.id)
  );
  const displayExperiences =
    approvedExperiences.length > 0 ? approvedExperiences : EXPERIENCES_CATALOG.slice(0, 2);

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : kit.urls.storefrontMain;
    if (typeof navigator !== "undefined" && navigator.share) {
      await navigator.share({ title: storefront.businessName, url }).catch(() => {});
    } else if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] font-sans">
      {/* Top Bar respecting branding mode */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0a1116]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 text-xs">
          <div className="flex items-center gap-3">
            <Link href="/explore" className="font-display text-sm font-extrabold tracking-wide text-[#F2C894]">
              FLY OR RIDE
            </Link>
            <span className="text-white/30">×</span>
            <span className="font-bold text-white">{storefront.businessName}</span>
            <span className="hidden rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] uppercase text-[#60BEDA] sm:inline-block">
              {storefront.brandingMode}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLocale((l) => (l === "en" ? "es" : "en"))}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 font-bold text-white hover:border-[#F2C894]"
            >
              <Globe className="h-3.5 w-3.5 text-[#60BEDA]" />
              {isEn ? "ES" : "EN"}
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 font-bold text-white hover:bg-white/20"
            >
              <Share2 className="h-3.5 w-3.5" />
              {copied ? (isEn ? "Copied!" : "¡Copiado!") : isEn ? "Share" : "Compartir"}
            </button>
          </div>
        </div>
      </header>

      {/* Cinematic Hero */}
      <section className="relative h-80 md:h-[420px] w-full overflow-hidden border-b border-white/10">
        <img
          src={storefront.coverImageUrl}
          alt={storefront.businessName}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1116] via-[#0a1116]/60 to-transparent" />

        <div className="absolute bottom-6 left-0 right-0 mx-auto max-w-6xl px-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="flex items-end gap-4">
              <img
                src={storefront.avatarUrl}
                alt={storefront.businessName}
                className="h-20 w-20 rounded-2xl border-2 border-[#F2C894] object-cover shadow-2xl"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-bold text-emerald-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {isEn ? "Verified Partner" : "Aliado Verificado"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#E6EEF2]/80">
                    <MapPin className="h-3.5 w-3.5 text-[#F2C894]" />
                    {storefront.city}, {storefront.country}
                  </span>
                </div>
                <h1 className="mt-1 font-display text-3xl font-extrabold text-white md:text-4xl">
                  {storefront.businessName}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                href={`/checkout?partner=${storefront.partnerId}&ref=${storefront.stableReferralCode}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#F2C894] px-6 py-3 text-xs font-extrabold text-[#0a1116] shadow-xl hover:bg-white transition"
              >
                <Calendar className="h-4 w-4" />
                {isEn ? "Book Now" : "Reservar Ahora"}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={kit.urls.linkInBio}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-5 py-3 text-xs font-bold text-white hover:border-[#60BEDA]"
              >
                <QrCode className="h-4 w-4 text-[#60BEDA]" />
                {isEn ? "Quick Links" : "Enlaces Rápidos"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 lg:grid-cols-12">
        {/* Left: Bio + Approved Experiences + FAQs */}
        <div className="space-y-8 lg:col-span-8">
          <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/85 p-6">
            <h2 className="font-display text-xl font-bold text-white">
              {isEn ? "About this Partner" : "Sobre este Aliado"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#E6EEF2]/80">
              {isEn ? storefront.bioEn : storefront.bioEs}
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              {storefront.verifiedCredentials.map((cred) => (
                <span
                  key={cred}
                  className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-semibold text-emerald-200"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> {cred}
                </span>
              ))}
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[#E6EEF2]/80">
                {isEn ? "Languages:" : "Idiomas:"} {storefront.languagesSpoken.join(" / ").toUpperCase()}
              </span>
            </div>
          </div>

          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-white">
              {isEn ? "Approved Experiences & Packages" : "Experiencias y Paquetes Aprobados"}
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {displayExperiences.map((exp) => (
                <div
                  key={exp.id}
                  className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0f1b22]/85 p-5"
                >
                  <div>
                    <img
                      src={exp.imageUrl}
                      alt={exp.title}
                      className="h-40 w-full rounded-2xl object-cover"
                    />
                    <span className="mt-3 inline-block text-[10px] font-bold uppercase tracking-wider text-[#60BEDA]">
                      {exp.city} · {exp.duration}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">{exp.title}</h3>
                    <p className="mt-1 text-xs text-[#E6EEF2]/70 line-clamp-2">{exp.summary}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="font-mono text-sm font-bold text-[#F2C894]">
                      {exp.priceCop > 0 ? formatCop(exp.priceCop) : isEn ? "Free / Community" : "Gratuito"}
                    </span>
                    <Link
                      href={`/checkout?experience=${exp.id}&partner=${storefront.partnerId}&ref=${storefront.stableReferralCode}`}
                      className="rounded-full bg-[#F2C894] px-4 py-1.5 text-xs font-extrabold text-[#0a1116] hover:bg-white transition"
                    >
                      {isEn ? "Book" : "Reservar"}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/85 p-6">
            <h2 className="mb-3 flex items-center gap-2 font-display text-lg font-bold text-white">
              <HelpCircle className="h-4 w-4 text-[#60BEDA]" />
              {isEn ? "Frequently Asked Questions" : "Preguntas Frecuentes"}
            </h2>
            <div className="space-y-3 text-xs">
              {storefront.faqs.map((faq, i) => (
                <div key={i} className="rounded-2xl border border-white/10 bg-[#0a1116] p-4">
                  <p className="font-bold text-white">{isEn ? faq.qEn : faq.qEs}</p>
                  <p className="mt-1 text-[#E6EEF2]/75">{isEn ? faq.aEn : faq.aEs}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Safety & Centralized Booking Card */}
        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-3xl border border-[#F2C894]/30 bg-[#0f1b22]/90 p-6 text-xs">
            <p className="font-bold uppercase tracking-wider text-[#F2C894]">
              {isEn ? "Centralized Fly or Ride Checkout" : "Reserva Protegida Fly or Ride"}
            </p>
            <p className="mt-2 text-[#E6EEF2]/80">
              {isEn ? storefront.safetyDisclosureEn : storefront.safetyDisclosureEs}
            </p>
            <p className="mt-3 font-mono text-[11px] text-[#60BEDA]">
              Ref ID: {storefront.stableReferralCode}
            </p>
            <Link
              href={`/checkout?partner=${storefront.partnerId}&ref=${storefront.stableReferralCode}`}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F2C894] py-3 font-extrabold text-[#0a1116] hover:bg-white transition"
            >
              {isEn ? "Check Live Availability" : "Ver Disponibilidad en Vivo"}
            </Link>
          </div>
        </aside>
      </main>

      {/* Required Locked Platform Footer */}
      <footer className="border-t border-white/10 bg-[#070d11] py-6 text-center text-xs text-[#E6EEF2]/60">
        Powered by <strong className="text-[#F2C894]">Fly or Ride Marketplace Infrastructure</strong> · Centralized Booking, Safety & Verified Payments
      </footer>
    </div>
  );
}
