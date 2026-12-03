"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, User, ShoppingBag, Shield } from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { LanguageSwitcher } from "@/components/design-system/LanguageSwitcher";

interface NavbarProps {
  variant?: "ecosystem" | "cero-a-cien" | "skyfly";
}

export function Navbar({ variant = "ecosystem" }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useI18n();

  return (
    <header className="sticky top-0 z-40 border-b border-[#BDCCD4]/15 bg-[#0a1116]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          {variant === "cero-a-cien" ? (
            <Link href="/cero-a-cien" className="flex items-center gap-3">
              <div className="overflow-hidden rounded-lg bg-[#F7F7F7] px-2.5 py-1 shadow-sm">
                <img
                  src="/images/brands/cero-a-cien-logo.jpg"
                  alt="Cero a Cien Academy"
                  className="h-7 w-auto object-contain"
                />
              </div>
            </Link>
          ) : variant === "skyfly" ? (
            <Link href="/skyfly" className="flex items-center gap-3">
              <div className="overflow-hidden rounded-lg border border-[#80268C]/40 bg-[#06070A] px-2.5 py-1 shadow-sm">
                <img
                  src="/images/brands/xky-fly-logo.jpg"
                  alt="XKY FLY"
                  className="h-7 w-auto object-contain"
                />
              </div>
            </Link>
          ) : (
            <Link href="/" className="flex items-center gap-2.5">
              <div className="hidden overflow-hidden rounded-md bg-[#F7F7F7] px-2 py-0.5 sm:block">
                <img
                  src="/images/brands/cero-a-cien-logo.jpg"
                  alt="Cero a Cien Academy"
                  className="h-5 w-auto object-contain"
                />
              </div>
              <span className="text-xs font-bold text-[#F2C894]">×</span>
              <div className="overflow-hidden rounded-md border border-[#80268C]/40 bg-[#06070A] px-2 py-0.5">
                <img
                  src="/images/brands/xky-fly-logo.jpg"
                  alt="XKY FLY"
                  className="h-5 w-auto object-contain"
                />
              </div>
            </Link>
          )}
        </div>

        <nav className="hidden items-center gap-4 text-xs font-medium tracking-wide text-[#BDCCD4] md:flex">
          <Link href="/explore" className="transition hover:text-white font-bold">
            {t.nav.explore}
          </Link>
          <Link href="/club" className="flex items-center gap-1 font-extrabold text-[#D1B77A] hover:text-white transition">
            <span>{t.nav.club}</span>
          </Link>
          <Link href="/cero-a-cien" className="transition hover:text-[#f8719d]">
            {t.nav.moto}
          </Link>
          <Link href="/skyfly" className="transition hover:text-[#d88be3]">
            {t.nav.fly}
          </Link>
          <Link href="/tours" className="transition hover:text-white">
            {t.nav.tours}
          </Link>
          <Link href="/shop" className="transition hover:text-white">
            {t.nav.shop}
          </Link>
          <Link href="/app" className="transition hover:text-[#60BEDA] font-bold">
            {t.nav.webApp}
          </Link>
          <Link href="/advertise" className="transition hover:text-[#F2C894]">
            {t.nav.advertise}
          </Link>
          <Link href="/admin/super" className="flex items-center gap-1 text-[#F2C894] transition hover:text-white font-bold">
            <Shield className="h-3.5 w-3.5" />
            {t.nav.superAdmin}
          </Link>
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <LanguageSwitcher compact />
          <Link
            href="/passport"
            className="flex items-center gap-1.5 rounded-full border border-[#BDCCD4]/25 px-3.5 py-1.5 text-xs font-medium text-[#F7F9FA] transition hover:border-[#178FAF] hover:bg-[#178FAF]/15"
          >
            <User className="h-3.5 w-3.5" />
            {t.nav.passport}
          </Link>
          <Link
            href="/checkout"
            className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition ${
              variant === "skyfly"
                ? "bg-[#80268C] text-white hover:bg-[#9b32a8]"
                : variant === "cero-a-cien"
                  ? "bg-[#C81D56] text-white hover:bg-[#df2765]"
                  : "bg-[#F2C894] text-[#0a1116] hover:bg-[#f7d8b0]"
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {t.nav.bookNow}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Abrir navegación"
          className="rounded-lg border border-[#BDCCD4]/25 p-2 text-[#F7F9FA] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#BDCCD4]/15 bg-[#0a1116] px-4 py-4 md:hidden">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase text-gray-400">Language / Idioma</span>
            <LanguageSwitcher />
          </div>
          <div className="flex flex-col gap-2 text-sm text-[#BDCCD4]">
            <Link href="/" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/5">
              Inicio Ecosistema
            </Link>
            <Link href="/adventure-dna" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-[#F2C894] hover:bg-white/5">
              Adventure DNA
            </Link>
            <Link href="/cero-a-cien" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/5">
              Cero a Cien Academy
            </Link>
            <Link href="/skyfly" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/5">
              XKY FLY Marketplace
            </Link>
            <Link href="/together" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/5">
              Adventure Together (Grupos)
            </Link>
            <Link href="/confianza" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/5">
              Smart Trust & Primera Vez
            </Link>
            <Link href="/passport" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/5">
              Adventure Passport (QR &amp; Reservas)
            </Link>
            <Link href="/app" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 font-bold text-[#60BEDA] hover:bg-white/5">
              Client Web App (Desktop &amp; Mobile)
            </Link>
            <Link href="/advertise" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 font-bold text-[#F2C894] hover:bg-white/5">
              Anunciar &amp; Media Kit Global
            </Link>
            <div className="my-1 border-t border-white/10" />
            <Link href="/tutorial" onClick={() => setMobileOpen(false)} className="rounded-lg bg-[#F2C894]/15 px-3 py-2 font-bold text-[#F2C894] hover:bg-[#F2C894]/25">
              Guía &amp; Tutorial Demo
            </Link>
            <Link href="/admin/super" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 font-bold text-[#F2C894] hover:bg-white/5">
              Super Admin &amp; Business Studio
            </Link>
            <Link href="/pilot" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/5">
              Pilot Cockpit (Skyfly)
            </Link>
            <Link href="/instructor" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/5">
              Instructor OS (Cero a Cien)
            </Link>
            <Link href="/brand/dashboard" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/5">
              Brand OS (Marcas &amp; Sponsors)
            </Link>
            <Link href="/provider/dashboard" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/5">
              Provider OS (Aliados)
            </Link>
            <Link href="/partners/join" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/5">
              Partner Onboarding (/partners/join)
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
