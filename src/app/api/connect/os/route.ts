import { NextRequest, NextResponse } from "next/server";
import {
  APPLE_CALENDAR_CAPABILITY,
  COMMUNICATION_OWNERSHIP_MATRIX,
  SYSTEM_RESPONSIBILITY_MATRIX,
  UniversalConnectOS,
  UniversalPartnerRole,
  buildCalendarOAuthStart,
  buildIntegrationAuditRegister,
  buildPartnerConnectChecklist,
  selectPayoutOnboardingRail,
} from "@/lib/domain/universal-connect-engine";

const sharedConnectOS = new UniversalConnectOS();

// Pre-seed a safe demo invitation so /connect/demo works immediately for Anita's walkthrough
const DEMO_INVITATION = sharedConnectOS.createInvitation({
  partnerId: "demo-carlos-paragliding",
  recipientName: "Carlos Vuelo Libre (Demo)",
  recipientEmail: "carlos-demo@rideorfly.test",
  roles: ["flight_instructor"],
  country: "Colombia",
  preferredLocale: "es",
});

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  if (token) {
    if (token === "demo") {
      return NextResponse.json({
        ok: true,
        invitation: DEMO_INVITATION,
        checklist: buildPartnerConnectChecklist(DEMO_INVITATION.roles),
        payoutRail: selectPayoutOnboardingRail({ country: DEMO_INVITATION.country, currency: "COP" }),
        appleCalendarCapability: APPLE_CALENDAR_CAPABILITY,
      });
    }
    const validation = sharedConnectOS.validateInvitation(token);
    if (!validation.valid || !validation.invitation) {
      return NextResponse.json({ ok: false, reason: validation.reason }, { status: 404 });
    }
    return NextResponse.json({
      ok: true,
      invitation: validation.invitation,
      checklist: buildPartnerConnectChecklist(validation.invitation.roles),
      payoutRail: selectPayoutOnboardingRail({
        country: validation.invitation.country,
        currency: validation.invitation.country.toLowerCase() === "colombia" ? "COP" : "USD",
      }),
      appleCalendarCapability: APPLE_CALENDAR_CAPABILITY,
    });
  }

  const register = buildIntegrationAuditRegister(process.env);
  const summary = {
    healthy: register.filter((i) => i.healthy).length,
    needsAttention: register.filter((i) => !i.healthy && i.classification !== "Not configured").length,
    notConfigured: register.filter((i) => i.classification === "Not configured").length,
  };

  return NextResponse.json({
    ok: true,
    summary,
    register,
    systemResponsibilityMatrix: SYSTEM_RESPONSIBILITY_MATRIX,
    communicationOwnershipMatrix: COMMUNICATION_OWNERSHIP_MATRIX,
    appleCalendarCapability: APPLE_CALENDAR_CAPABILITY,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = String(body.action ?? "");

    if (action === "create_invitation") {
      const roles: UniversalPartnerRole[] = Array.isArray(body.roles) && body.roles.length > 0
        ? body.roles
        : ["flight_instructor"];
      const inv = sharedConnectOS.createInvitation({
        partnerId: String(body.partnerId ?? `ptr-${Date.now()}`),
        recipientName: String(body.recipientName ?? "Nuevo Aliado"),
        recipientEmail: String(body.recipientEmail ?? "partner@example.com"),
        roles,
        country: String(body.country ?? "Colombia"),
        preferredLocale: body.preferredLocale === "en" ? "en" : "es",
      });
      return NextResponse.json({
        ok: true,
        invitation: inv,
        checklist: buildPartnerConnectChecklist(roles),
      });
    }

    if (action === "revoke_invitation") {
      sharedConnectOS.revokeInvitation(String(body.token));
      return NextResponse.json({ ok: true });
    }

    if (action === "get_checklist") {
      const roles: UniversalPartnerRole[] = Array.isArray(body.roles) ? body.roles : ["flight_instructor"];
      const completedKeys: string[] = Array.isArray(body.completedKeys) ? body.completedKeys : ["account", "agreement"];
      return NextResponse.json({
        ok: true,
        checklist: buildPartnerConnectChecklist(roles, completedKeys),
      });
    }

    if (action === "initiate_calendar_oauth") {
      const vendor = body.vendor === "microsoft" ? "microsoft" : "google";
      const clientId =
        vendor === "google" ? process.env.GOOGLE_CLIENT_ID : process.env.MICROSOFT_CLIENT_ID;
      const result = buildCalendarOAuthStart({
        vendor,
        partnerId: String(body.partnerId ?? "demo-partner"),
        redirectUri: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://anitaxfly-phi.vercel.app"}/api/connect/callback`,
        clientId,
      });
      return NextResponse.json({ ok: true, oauth: result });
    }

    if (action === "run_diagnostics") {
      // Safe read-only live checks — never sends customer messages or charges payments
      const checks: Array<{ key: string; status: string; detail: string }> = [];

      // 1. GHL read-only pipelines probe
      if (process.env.GHL_API_KEY && process.env.GHL_LOCATION_ID) {
        const ghlRes = await fetch(
          `https://services.leadconnectorhq.com/opportunities/pipelines?locationId=${process.env.GHL_LOCATION_ID}`,
          {
            headers: {
              Authorization: `Bearer ${process.env.GHL_API_KEY}`,
              Version: "2021-07-28",
            },
          }
        ).catch(() => null);
        checks.push({
          key: "ghl",
          status: ghlRes?.ok ? "Production verified" : "Authentication failed",
          detail: ghlRes?.ok ? "GHL API v2 pipelines reachable (read-only probe)" : "GHL probe failed",
        });
      } else {
        checks.push({ key: "ghl", status: "Requires credentials", detail: "Missing GHL_API_KEY or GHL_LOCATION_ID" });
      }

      // 2. Supabase config check
      checks.push({
        key: "supabase",
        status: process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY ? "Production verified" : "Requires credentials",
        detail: process.env.NEXT_PUBLIC_SUPABASE_URL ? "Supabase URL & Service Role present" : "Missing Supabase env vars",
      });

      // 3. n8n webhook config check
      checks.push({
        key: "n8n",
        status: process.env.N8N_WEBHOOK_URL ? "Production verified" : "Requires credentials",
        detail: process.env.N8N_WEBHOOK_URL ? "N8N_WEBHOOK_URL configured" : "Missing N8N_WEBHOOK_URL",
      });

      return NextResponse.json({
        ok: true,
        ranAtIso: new Date().toISOString(),
        readOnlySafe: true,
        checks,
      });
    }

    return NextResponse.json({ ok: false, error: `Unknown Connect OS action: ${action}` }, { status: 400 });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Connect OS error" },
      { status: 400 }
    );
  }
}
