import { NextRequest, NextResponse } from "next/server";

/**
 * DAILY 8:00 AM AMERICA/BOGOTA EXECUTIVE BUSINESS BRIEFING (SECTION 38)
 * Returns bilingual ES/EN summaries for Anita and Alpha Vision without any medical PII.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const locale = searchParams.get("locale") === "en" ? "en" : "es";
  const audience = searchParams.get("audience") === "alpha_vision" ? "alpha_vision" : "anita";

  const bogotaTime = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Bogota",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());

  return NextResponse.json({
    schedule: "08:00 America/Bogota",
    generatedAtBogota: bogotaTime,
    audience,
    locale,
    privacyEnforced: "Medical/health records strictly excluded.",
    summary:
      locale === "es"
        ? {
            headline:
              audience === "alpha_vision"
                ? "Resumen Financiero & Integraciones — Alpha Vision"
                : "Buenos días Anita — Resumen Operativo Fly or Ride",
            items: [
              "Integraciones activas: Supabase (ceroacien), GoHighLevel API v2, n8n Webhook Dispatcher.",
              "Pendiente de llaves productivas: Whop, Wompi, Meta WABA y Resend.",
              "Recordatorio: revisar acuerdos comerciales en borrador antes de publicar servicios pagos.",
            ],
          }
        : {
            headline:
              audience === "alpha_vision"
                ? "Daily Financial & Integration Briefing — Alpha Vision"
                : "Good morning Anita — Fly or Ride Daily Briefing",
            items: [
              "Active integrations: Supabase (ceroacien), GoHighLevel API v2, n8n Webhook Dispatcher.",
              "Pending production keys: Whop, Wompi, Meta WABA, and Resend.",
              "Reminder: review draft commercial agreements before publishing paid services.",
            ],
          },
  });
}
