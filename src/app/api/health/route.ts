import { NextResponse } from "next/server";

export async function GET() {
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  const wompiConfigured = Boolean(
    process.env.NEXT_PUBLIC_WOMPI_PUBLIC_KEY && process.env.WOMPI_EVENTS_SECRET
  );
  const n8nConfigured = Boolean(process.env.N8N_WEBHOOK_URL);

  return NextResponse.json({
    service: "adventure-os-2027",
    mode: supabaseConfigured ? "connected" : "prototype_demo",
    integrations: {
      supabase: supabaseConfigured ? "configured" : "pending_credentials",
      wompi: wompiConfigured ? "configured" : "pending_credentials",
      n8n: n8nConfigured ? "configured" : "pending_credentials",
    },
    timestamp: new Date().toISOString(),
  });
}
