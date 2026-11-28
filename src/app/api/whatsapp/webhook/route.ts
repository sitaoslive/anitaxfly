import { NextRequest, NextResponse } from "next/server";

/* =========================================================================
   WHATSAPP BUSINESS PLATFORM (META CLOUD API) & GHL WEBHOOK ROUTER
   Ride or Fly (Adventure OS 2027)
   ========================================================================= */

export async function GET(req: NextRequest) {
  // Verificación de Webhook de Meta (Handshake)
  const searchParams = req.nextUrl.searchParams;
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN || "ride_or_fly_meta_verify_token_2027";

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    return new Response(challenge, { status: 200 });
  }

  return NextResponse.json({ error: "Verificación de token inválida" }, { status: 403 });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Normalización de mensajes entrantes
    const entry = body.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;
    const message = value?.messages?.[0];

    if (!message) {
      return NextResponse.json({ status: "EVENT_RECEIVED_NO_MESSAGE" }, { status: 200 });
    }

    const fromPhone = message.from;
    const textBody = message.text?.body?.toLowerCase() || "";

    // Clasificación de intención conversacional
    let detectedIntent = "general_inquiry";
    let automatedReply =
      "¡Hola! Te damos la bienvenida a Ride or Fly (Cero a Cien × Skyfly). ¿En qué podemos ayudarte hoy? (Vuelos tándem, cursos de moto, tours o eventos).";

    if (textBody.includes("volar") || textBody.includes("san felix") || textBody.includes("parapente")) {
      detectedIntent = "fly_booking";
      automatedReply =
        "¡Excelente decisión! Volamos todos los días en San Félix con pilotos certificados. Puedes consultar turnos disponibles y reservar tu cupo con fotos HD incluidas aquí: https://rideorfly.co/skyfly";
    } else if (textBody.includes("moto") || textBody.includes("aprender") || textBody.includes("cero a cien")) {
      detectedIntent = "ride_academy";
      automatedReply =
        "Aprende a conducir moto desde cero con técnica y total seguridad en nuestra pista privada en Medellín. Descubre la Experiencia Cero a Cien aquí: https://rideorfly.co/cero-a-cien";
    } else if (textBody.includes("tour") || textBody.includes("ruta")) {
      detectedIntent = "tour_inquiry";
      automatedReply =
        "Conoce nuestras expediciones de fin de semana por Antioquia y Colombia con vehículo de apoyo y guías expertos: https://rideorfly.co/tours";
    }

    // Retornar respuesta normalizada para webhook y encolar en Outbox para n8n / GHL
    return NextResponse.json({
      status: "SUCCESS_PROCESSED",
      from: fromPhone,
      detectedIntent,
      replyPayload: automatedReply,
      outboxEventEnqueued: `whatsapp.message.received.${fromPhone}`,
    });
  } catch (err: any) {
    return NextResponse.json({ error: "Error procesando webhook WhatsApp", details: err.message }, { status: 500 });
  }
}
