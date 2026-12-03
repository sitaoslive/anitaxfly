import { NextRequest, NextResponse } from "next/server";

/**
 * GOHIGHLEVEL (GHL) CRM & AUTOMATION SYNC ENDPOINT
 * Supports BOTH:
 * 1) GHL Inbound Workflow Webhook (GHL_INBOUND_WEBHOOK_URL) — fastest 60-second setup
 * 2) GHL Private Integration API v2 (GHL_API_KEY + GHL_LOCATION_ID) — native contact upsert + pipeline opportunity
 *
 * PRIVACY GUARDRAIL (AGENTS.md / Ley 1581 Colombia):
 * Strictly strips ALL medical, health, weight, EPS, allergy, or waiver health fields.
 * Only commercial CRM fields (name, email, phone, city, event, amount, tags) are ever sent to GHL.
 */

const FORBIDDEN_HEALTH_KEYS = new Set([
  "passengerWeightKg",
  "weight",
  "eps",
  "allergies",
  "medicalConditions",
  "healthPass",
  "healthNotes",
  "bloodType",
  "emergencyMedical",
]);

function sanitizeCommercialPayload(raw: Record<string, any>) {
  const clean: Record<string, any> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (!FORBIDDEN_HEALTH_KEYS.has(k)) {
      clean[k] = v;
    }
  }
  return clean;
}

export async function GET(req: NextRequest) {
  const envStatus = {
    GHL_API_KEY: Boolean(process.env.GHL_API_KEY),
    GHL_LOCATION_ID: Boolean(process.env.GHL_LOCATION_ID),
    GHL_INBOUND_WEBHOOK_URL: Boolean(process.env.GHL_INBOUND_WEBHOOK_URL),
    GHL_PIPELINE_ID: Boolean(process.env.GHL_PIPELINE_ID),
    GHL_RIDE_PIPELINE_ID: Boolean(process.env.GHL_RIDE_PIPELINE_ID),
    GHL_FLY_PIPELINE_ID: Boolean(process.env.GHL_FLY_PIPELINE_ID),
  };

  let pipelines: Array<{ id: string; name: string }> = [];
  if (
    req.nextUrl.searchParams.get("listPipelines") === "1" &&
    process.env.GHL_API_KEY &&
    process.env.GHL_LOCATION_ID
  ) {
    const pRes = await fetch(
      `https://services.leadconnectorhq.com/opportunities/pipelines?locationId=${process.env.GHL_LOCATION_ID}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.GHL_API_KEY}`,
          Version: "2021-07-28",
        },
      }
    ).catch(() => null);
    if (pRes?.ok) {
      const pJson = await pRes.json().catch(() => ({}));
      pipelines = Array.isArray(pJson?.pipelines)
        ? pJson.pipelines.map((p: { id: string; name: string }) => ({ id: p.id, name: p.name }))
        : [];
    }
  }

  const mode =
    envStatus.GHL_API_KEY && envStatus.GHL_LOCATION_ID
      ? "live_api_v2"
      : envStatus.GHL_INBOUND_WEBHOOK_URL
        ? "live_inbound_webhook"
        : "sandbox_ready";

  return NextResponse.json({
    mode,
    envStatus,
    pipelines,
    privacyPolicy: "Ley 1581 Enforced: Health/medical/weight fields are stripped before any GHL transmission.",
    eventsSynced: [
      "booking.confirmed (Cliente + Valor + Tag de Experiencia)",
      "shop.order_paid (Comprador Tienda + Marca)",
      "partner.applied (Piloto / Instructor / Guía / Marca / Sponsor)",
      "sponsor.campaign_submitted (Lead Corporativo B2B)",
      "club.member_joined (Miembro Ride or Fly Club)",
    ],
  });
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.json();
    const safe = sanitizeCommercialPayload(rawBody);

    const fullName = String(safe.name || safe.customerName || "Contacto Ride or Fly").trim();
    const [firstName, ...rest] = fullName.split(" ");
    const lastName = rest.join(" ") || "";
    const email = String(safe.email || safe.customerEmail || "").trim();
    const phone = String(safe.phone || safe.customerPhone || "").trim();
    const city = String(safe.city || safe.customerCity || "Colombia").trim();
    const eventType = String(safe.eventType || "booking.confirmed");
    const tags: string[] = Array.isArray(safe.tags)
      ? safe.tags.map(String)
      : ["ride-or-fly", eventType];
    const monetaryValueCop = Number(safe.grossTotalCop || safe.monetaryValueCop || 0);
    const title = String(safe.title || "Oportunidad Ride or Fly");

    const results: { channel: string; status: string; detail?: string }[] = [];

    // Option A: GHL Inbound Workflow Webhook (simplest for GHL accounts)
    if (process.env.GHL_INBOUND_WEBHOOK_URL) {
      const hookRes = await fetch(process.env.GHL_INBOUND_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "ride_or_fly_platform",
          eventType,
          firstName,
          lastName,
          fullName,
          email,
          phone,
          city,
          title,
          monetaryValueCop,
          tags,
          timestamp: new Date().toISOString(),
        }),
      });
      results.push({
        channel: "ghl_inbound_webhook",
        status: hookRes.ok ? "sent" : `http_${hookRes.status}`,
      });
    }

    // Option B: GHL Private Integration API v2 (Contacts Upsert + Optional Opportunity)
    if (process.env.GHL_API_KEY && process.env.GHL_LOCATION_ID) {
      const upsertRes = await fetch("https://services.leadconnectorhq.com/contacts/upsert", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.GHL_API_KEY}`,
          Version: "2021-07-28",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          locationId: process.env.GHL_LOCATION_ID,
          firstName,
          lastName,
          name: fullName,
          email,
          phone,
          city,
          source: "Ride or Fly Website",
          tags,
        }),
      });
      const upsertData = await upsertRes.json().catch(() => ({}));
      const contactId = upsertData?.contact?.id;
      results.push({
        channel: "ghl_api_v2_contact",
        status: upsertRes.ok ? "upserted" : `http_${upsertRes.status}`,
        detail: contactId || undefined,
      });

      // Route to RIDE vs FLY pipeline dynamically (or fallback to GHL_PIPELINE_ID)
      let targetPipelineId = process.env.GHL_PIPELINE_ID || "";
      const lowerTags = tags.join(" ").toLowerCase() + " " + title.toLowerCase();
      const isFly = lowerTags.includes("skyfly") || lowerTags.includes("fly") || lowerTags.includes("parapente") || lowerTags.includes("vuelo");

      if (isFly && process.env.GHL_FLY_PIPELINE_ID) {
        targetPipelineId = process.env.GHL_FLY_PIPELINE_ID;
      } else if (!isFly && process.env.GHL_RIDE_PIPELINE_ID) {
        targetPipelineId = process.env.GHL_RIDE_PIPELINE_ID;
      } else if (!targetPipelineId) {
        const pRes = await fetch(
          `https://services.leadconnectorhq.com/opportunities/pipelines?locationId=${process.env.GHL_LOCATION_ID}`,
          {
            headers: {
              Authorization: `Bearer ${process.env.GHL_API_KEY}`,
              Version: "2021-07-28",
            },
          }
        ).catch(() => null);
        if (pRes?.ok) {
          const pJson = await pRes.json().catch(() => ({}));
          const list: Array<{ id: string; name: string }> = Array.isArray(pJson?.pipelines) ? pJson.pipelines : [];
          const matched = list.find((p) =>
            isFly ? p.name.toLowerCase().includes("fly") : p.name.toLowerCase().includes("ride")
          ) ?? list[0];
          if (matched?.id) targetPipelineId = matched.id;
        }
      }

      if (contactId && targetPipelineId && monetaryValueCop > 0) {
        const oppRes = await fetch("https://services.leadconnectorhq.com/opportunities/", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.GHL_API_KEY}`,
            Version: "2021-07-28",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            locationId: process.env.GHL_LOCATION_ID,
            pipelineId: targetPipelineId,
            name: `${title} — ${fullName}`,
            status: "won",
            contactId,
            monetaryValue: monetaryValueCop,
          }),
        });
        const oppJson = await oppRes.json().catch(() => ({}));
        results.push({
          channel: "ghl_api_v2_opportunity",
          status: oppRes.ok ? "created" : `http_${oppRes.status}`,
          detail: oppJson?.opportunity?.id || targetPipelineId,
        });
      }
    }

    if (results.length === 0) {
      return NextResponse.json({
        ok: true,
        mode: "sandbox_simulation",
        privacyStripped: true,
        message:
          "Simulación GHL exitosa (sin datos médicos). Agrega GHL_INBOUND_WEBHOOK_URL o GHL_API_KEY + GHL_LOCATION_ID en Vercel para activar sincronización real.",
        payloadPreview: {
          firstName,
          lastName,
          email,
          phone,
          city,
          title,
          monetaryValueCop,
          tags,
        },
      });
    }

    return NextResponse.json({
      ok: true,
      mode: "live_sent",
      privacyStripped: true,
      results,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Error sincronizando con GoHighLevel" },
      { status: 500 }
    );
  }
}
