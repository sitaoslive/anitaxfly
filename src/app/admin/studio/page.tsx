"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass, Shield } from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { BusinessStudioOverview } from "@/components/admin/BusinessStudioOverview";

export default function BusinessStudioStandalonePage() {
  return (
    <div className="min-h-screen bg-[#19201E] text-[#F7F5EE] py-8 px-4 sm:px-6 font-sans">
      <DemoDisclaimerStrip context="Ride or Fly Business Studio · Tu negocio. Tus reglas. Administración Universal sin código." />

      <div className="max-w-4xl mx-auto mb-6 flex items-center justify-between">
        <Link
          href="/admin/super"
          className="inline-flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" /> Volver al Super Admin Cockpit
        </Link>
        <span className="text-[11px] font-mono text-[#88C7A4]">
          Live Business Engine v4.0
        </span>
      </div>

      <main className="max-w-4xl mx-auto">
        <BusinessStudioOverview />
      </main>
    </div>
  );
}
