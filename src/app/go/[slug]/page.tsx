import React from "react";
import Link from "next/link";
import { Calendar, Compass, Gift, ShieldCheck, ArrowUpRight, QrCode } from "lucide-react";
import { createDemoDistributionOS } from "@/lib/domain/partner-distribution-os";

export default async function PartnerLinkInBioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const os = createDemoDistributionOS();
  const kit = os.getKitBySlug(slug) ?? os.listAllKits()[0];
  const { storefront } = kit;

  const links = [
    {
      icon: Calendar,
      label: "Reservar Aventura / Book Adventure",
      href: `/checkout?partner=${storefront.partnerId}&ref=${storefront.stableReferralCode}`,
      primary: true,
    },
    {
      icon: Compass,
      label: "Ver Vitrina Completa / View Storefront",
      href: kit.urls.storefrontMain,
      primary: false,
    },
    {
      icon: Gift,
      label: "Regalar una Experiencia / Gift an Experience",
      href: `/explore?gift=1&ref=${storefront.stableReferralCode}`,
      primary: false,
    },
    {
      icon: QrCode,
      label: "Enlace Rápido WhatsApp / Concierge",
      href: `/app?ref=${storefront.stableReferralCode}`,
      primary: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a1116] px-4 py-12 text-[#F7F9FA] font-sans">
      <div className="mx-auto max-w-md space-y-6 text-center">
        <img
          src={storefront.avatarUrl}
          alt={storefront.businessName}
          className="mx-auto h-24 w-24 rounded-full border-2 border-[#F2C894] object-cover shadow-2xl"
        />
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-0.5 text-[11px] font-bold text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" /> Fly or Ride Verified
          </span>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-white">
            {storefront.businessName}
          </h1>
          <p className="mt-1 text-xs text-[#E6EEF2]/75">
            {storefront.city}, {storefront.country}
          </p>
          <p className="mt-2 text-xs text-[#E6EEF2]/70">{storefront.bioEs}</p>
        </div>

        <div className="space-y-3 text-left text-xs">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center justify-between rounded-2xl border p-4 font-bold transition ${
                  item.primary
                    ? "border-[#F2C894] bg-[#F2C894] text-[#0a1116] hover:bg-white"
                    : "border-white/15 bg-[#0f1b22] text-white hover:border-[#60BEDA]"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            );
          })}
        </div>

        <p className="pt-4 text-[11px] text-[#E6EEF2]/50">
          Powered by Fly or Ride · Ref: {storefront.stableReferralCode}
        </p>
      </div>
    </div>
  );
}
