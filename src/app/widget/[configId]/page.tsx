import React from "react";
import Link from "next/link";
import { Calendar, ShieldCheck, ArrowRight } from "lucide-react";
import { createDemoDistributionOS } from "@/lib/domain/partner-distribution-os";

export default async function EmbeddedBookingWidgetPage({
  params,
}: {
  params: Promise<{ configId: string }>;
}) {
  const { configId } = await params;
  const os = createDemoDistributionOS();
  const kit =
    os.listAllKits().find((k) => k.widgets.some((w) => w.widgetId === configId)) ??
    os.listAllKits()[0];

  const { storefront } = kit;
  const checkoutUrl = `/checkout?partner=${storefront.partnerId}&ref=${storefront.stableReferralCode}&widget=${encodeURIComponent(configId)}`;

  return (
    <div className="min-h-screen bg-[#0a1116] p-4 text-[#F7F9FA] font-sans">
      <div className="mx-auto max-w-md rounded-3xl border border-[#F2C894]/35 bg-[#0f1b22] p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-bold uppercase tracking-wider text-[#F2C894]">
            Fly or Ride · Verified Booking Widget
          </span>
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
        </div>

        <div className="flex items-center gap-3">
          <img
            src={storefront.avatarUrl}
            alt={storefront.businessName}
            className="h-12 w-12 rounded-xl object-cover"
          />
          <div>
            <h1 className="font-display text-lg font-bold text-white">
              {storefront.businessName}
            </h1>
            <p className="text-xs text-[#E6EEF2]/70">
              {storefront.city}, {storefront.country} · From ${storefront.startingPriceUsd} USD
            </p>
          </div>
        </div>

        <p className="text-xs text-[#E6EEF2]/80">{storefront.bioEs}</p>

        {/* Uses top-level navigation (_top) so payment checkout is never trapped inside an iframe */}
        <Link
          href={checkoutUrl}
          target="_top"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F2C894] py-3 text-xs font-extrabold text-[#0a1116] hover:bg-white transition"
        >
          <Calendar className="h-4 w-4" />
          Reservar Ahora / Book Now
          <ArrowRight className="h-4 w-4" />
        </Link>

        <p className="text-center text-[10px] text-[#E6EEF2]/50">
          Widget ID: {configId} · Centralized Fly or Ride Checkout & Attribution
        </p>
      </div>
    </div>
  );
}
