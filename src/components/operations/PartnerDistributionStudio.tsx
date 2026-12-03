"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Link2, QrCode, Code2, Share2, CheckCircle2, ExternalLink } from "lucide-react";

interface PartnerDistributionStudioProps {
  partnerId?: string;
  slug?: string;
  locale?: "en" | "es";
}

export function PartnerDistributionStudio({
  partnerId = "demo-carlos-paragliding",
  slug = "carlos-paragliding",
  locale = "es",
}: PartnerDistributionStudioProps) {
  const isEn = locale === "en";
  const [channel, setChannel] = useState("instagram");
  const [destination, setDestination] = useState("Medellín");
  const [widgetType, setWidgetType] = useState("experience_card");
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);

  const generatedLink = `https://anitaxfly-phi.vercel.app/partner/${slug}?ch=${channel}&city=${encodeURIComponent(destination)}`;
  const qrShortLink = `https://anitaxfly-phi.vercel.app/r/ROF-${slug.slice(0, 6).toUpperCase()}-01`;
  const widgetUrl = `https://anitaxfly-phi.vercel.app/widget/wgt-${slug}-01?type=${widgetType}`;
  const iframeSnippet = `<iframe src="${widgetUrl}" title="Fly or Ride Booking Widget" style="width:100%;min-height:420px;border:0;border-radius:16px;" loading="lazy"></iframe>`;

  const copyText = (text: string, label: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
    }
    setCopiedMsg(label);
    setTimeout(() => setCopiedMsg(null), 2500);
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-[#0f1b22]/90 p-6 text-xs text-[#E6EEF2] shadow-2xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#60BEDA]">
            Partner Digital Business Kit · {partnerId}
          </p>
          <h2 className="mt-0.5 font-display text-xl font-bold text-white">
            {isEn ? "My Booking Links, QR Studio & Website Widget" : "Mis Enlaces de Reserva, Estudio QR y Widget Web"}
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/partner/${slug}`}
            target="_blank"
            className="inline-flex items-center gap-1 rounded-full border border-[#F2C894]/40 bg-[#F2C894]/15 px-3 py-1.5 font-bold text-[#F2C894]"
          >
            <span>{isEn ? "Open My Storefront" : "Abrir Mi Vitrina"}</span>
            <ExternalLink className="h-3 w-3" />
          </Link>
          <Link
            href={`/go/${slug}`}
            target="_blank"
            className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 font-bold text-white hover:border-[#60BEDA]"
          >
            <span>Link-in-Bio (/go)</span>
            <ExternalLink className="h-3 w-3" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* 1. My Booking Links */}
        <div className="rounded-2xl border border-white/10 bg-[#0a1116] p-4 space-y-3">
          <p className="flex items-center gap-2 font-bold text-white">
            <Link2 className="h-4 w-4 text-[#F2C894]" />
            {isEn ? "My Booking Links" : "Mis enlaces de reserva"}
          </p>
          <div className="grid grid-cols-2 gap-2">
            <select
              value={channel}
              onChange={(e) => setChannel(e.target.value)}
              className="rounded-xl border border-white/15 bg-[#0f1b22] px-2.5 py-2 text-white"
            >
              <option value="instagram">Instagram</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="tiktok">TikTok</option>
              <option value="youtube">YouTube</option>
              <option value="hotel_referral">Hotel Partner</option>
            </select>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="rounded-xl border border-white/15 bg-[#0f1b22] px-2.5 py-2 text-white"
            />
          </div>
          <div className="rounded-xl bg-[#0f1b22] p-2.5 font-mono text-[11px] text-[#60BEDA] break-all">
            {generatedLink}
          </div>
          <button
            type="button"
            onClick={() => copyText(generatedLink, isEn ? "Booking link copied" : "Enlace copiado")}
            className="w-full rounded-full bg-[#F2C894] py-2 font-extrabold text-[#0a1116] hover:bg-white transition"
          >
            {isEn ? "Copy Trackable Link" : "Copiar Enlace Rastreable"}
          </button>
        </div>

        {/* 2. Dynamic QR Code Studio */}
        <div className="rounded-2xl border border-white/10 bg-[#0a1116] p-4 space-y-3">
          <p className="flex items-center gap-2 font-bold text-white">
            <QrCode className="h-4 w-4 text-[#60BEDA]" />
            {isEn ? "Dynamic QR Studio" : "Estudio QR Dinámico"}
          </p>
          <p className="text-[#E6EEF2]/70">
            {isEn
              ? "Change destination anytime without reprinting flyers, business cards, or hotel desk cards."
              : "Cambia el destino cuando quieras sin reimprimir flyers, tarjetas o habladores de hotel."}
          </p>
          <div className="rounded-xl bg-[#0f1b22] p-2.5 font-mono text-[11px] text-emerald-300 break-all">
            {qrShortLink}
          </div>
          <button
            type="button"
            onClick={() => copyText(qrShortLink, isEn ? "Dynamic QR URL copied" : "URL de QR Dinámico copiada")}
            className="w-full rounded-full border border-[#60BEDA]/40 bg-[#60BEDA]/15 py-2 font-bold text-[#60BEDA] hover:bg-[#60BEDA]/25 transition"
          >
            {isEn ? "Copy QR Shortlink" : "Copiar Enlace Corto QR"}
          </button>
        </div>

        {/* 3. No-Code Website Widget Builder */}
        <div className="rounded-2xl border border-white/10 bg-[#0a1116] p-4 space-y-3">
          <p className="flex items-center gap-2 font-bold text-white">
            <Code2 className="h-4 w-4 text-emerald-300" />
            {isEn ? "Embeddable Website Widget" : "Widget Web Embebible"}
          </p>
          <select
            value={widgetType}
            onChange={(e) => setWidgetType(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#0f1b22] px-2.5 py-2 text-white"
          >
            <option value="experience_card">Experience Card / Tarjeta</option>
            <option value="booking_button">Booking Button / Botón</option>
            <option value="experience_catalog">Full Catalog / Catálogo</option>
            <option value="hotel_concierge">Hotel Concierge Widget</option>
          </select>
          <pre className="max-h-20 overflow-x-auto rounded-xl bg-[#0f1b22] p-2 font-mono text-[10px] text-[#E6EEF2]/80">
            {iframeSnippet}
          </pre>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => copyText(iframeSnippet, isEn ? "Widget embed code copied" : "Código del widget copiado")}
              className="flex-1 rounded-full bg-emerald-500 py-2 font-extrabold text-[#0a1116]"
            >
              {isEn ? "Copy Embed" : "Copiar HTML"}
            </button>
            <Link
              href={`/widget/wgt-${slug}-01`}
              target="_blank"
              className="rounded-full border border-white/15 px-3 py-2 font-bold text-white hover:border-white/40"
            >
              <Share2 className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {copiedMsg && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3 py-2 text-emerald-200">
          <CheckCircle2 className="h-4 w-4" />
          <span>{copiedMsg}</span>
        </div>
      )}
    </div>
  );
}
