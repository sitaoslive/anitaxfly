"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { Download, ExternalLink, QrCode, ShieldCheck } from "lucide-react";

export function ScannableQrCard({
  qrToken,
  bookingId,
  title,
  scheduledDate,
  compact = false,
}: {
  qrToken: string;
  bookingId: string;
  title: string;
  scheduledDate: string;
  compact?: boolean;
}) {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [checkinUrl, setCheckinUrl] = useState<string>("");

  useEffect(() => {
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://anitaxfly-phi.vercel.app";
    // Privacy-safe opaque token URL — ZERO PII encoded inside the QR matrix (AGENTS.md)
    const url = `${origin}/checkin?token=${encodeURIComponent(qrToken)}`;
    setCheckinUrl(url);

    QRCode.toDataURL(url, {
      width: compact ? 160 : 220,
      margin: 2,
      color: {
        dark: "#0a1116",
        light: "#ffffff",
      },
    })
      .then((dataUrl) => setQrDataUrl(dataUrl))
      .catch(() => {});
  }, [qrToken, compact]);

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.href = qrDataUrl;
    link.download = `RideOrFly-Pass-${qrToken}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      className={`rounded-2xl border border-[#60BEDA]/35 bg-[#0a1116] flex flex-col sm:flex-row items-center gap-4 ${
        compact ? "p-3.5" : "p-5"
      }`}
    >
      <div className="rounded-2xl bg-white p-2.5 shadow-xl shrink-0">
        {qrDataUrl ? (
          <img
            src={qrDataUrl}
            alt={`Código QR de reserva ${qrToken}`}
            className={compact ? "w-28 h-28" : "w-36 h-36"}
          />
        ) : (
          <div className={`${compact ? "w-28 h-28" : "w-36 h-36"} flex items-center justify-center text-[#0a1116]`}>
            <QrCode className="w-12 h-12" />
          </div>
        )}
      </div>

      <div className="space-y-2 text-center sm:text-left flex-1 min-w-0">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
          <span className="rounded-full bg-[#60BEDA]/20 border border-[#60BEDA]/40 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#60BEDA]">
            {qrToken}
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-bold">
            <ShieldCheck className="w-3 h-3" /> Sin PII en QR
          </span>
        </div>
        <p className="font-bold text-white text-xs truncate">{title}</p>
        <p className="text-[11px] text-gray-400">
          Reserva <strong>{bookingId}</strong> · {scheduledDate}. Presenta este QR al piloto, instructor o guía para escanear con la cámara de su celular.
        </p>

        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
          <button
            type="button"
            onClick={handleDownloadQr}
            className="inline-flex items-center gap-1 rounded-full bg-[#F2C894] px-3.5 py-1.5 text-[11px] font-extrabold text-[#0a1116] hover:bg-white transition"
          >
            <Download className="w-3.5 h-3.5" /> Guardar QR (PNG)
          </button>
          <Link
            href={checkinUrl || `/checkin?token=${encodeURIComponent(qrToken)}`}
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-white/15 transition"
          >
            Simular Escaneo <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
