import { NextRequest, NextResponse } from "next/server";
import { ConversationContext, runAdventureConcierge } from "@/lib/ai/concierge-engine";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message = String(body.message || "").trim();
    if (!message) {
      return NextResponse.json({ error: "message is required" }, { status: 400 });
    }

    const context = (body.context || {}) as ConversationContext;
    const response = runAdventureConcierge({ message, context });

    // Non-blocking privacy-safe sync to GoHighLevel when customer isn't opted out
    if (!response.suppressAiReply && body.customerEmail) {
      fetch(new URL("/api/ghl/sync", req.url).toString(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventType: "lead.qualified",
          customerName: body.customerName || "Concierge Lead",
          customerEmail: body.customerEmail,
          customerPhone: body.customerPhone || "",
          customerCity: response.contextPreserved.city || "Colombia",
          title: `Concierge (${response.locale.toUpperCase()}): ${response.detectedIntent}`,
          tags: ["ride-or-fly", `lang:${response.locale}`, `intent:${response.detectedIntent}`],
        }),
      }).catch(() => {});
    }

    return NextResponse.json(response);
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Concierge processing error" },
      { status: 500 }
    );
  }
}
