"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { BusinessStudioOverview } from "@/components/admin/BusinessStudioOverview";

export default function BusinessStudioStandalonePage() {
  const router = useRouter();

  const handleSelectModule = (moduleId: string) => {
    const routeMap: Record<string, string> = {
      mi_empresa: "/onboarding/founder",
      mis_marcas: "/admin/gateway",
      ride_studio: "/admin/precios",
      fly_studio: "/admin/voladeros",
      mi_equipo: "/admin/pilotos",
      legal_seguridad: "/admin/legal",
      mis_recursos: "/admin/voladeros",
      membresias: "/club",
      alianzas: "/admin/partners",
      formularios: "/admin/forms",
      revenue_studio: "/admin/revenue",
      website_studio: "/admin/gateway",
      marketing_marcas: "/sponsor/dashboard",
    };
    router.push(routeMap[moduleId] || "/admin/super");
  };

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
        <BusinessStudioOverview onSelectModule={handleSelectModule} />
      </main>
    </div>
  );
}
