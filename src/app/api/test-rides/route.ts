import { NextRequest, NextResponse } from "next/server";

/* =========================================================================
   TEST RIDES BOOKING & DEALER FLEET API
   Ride or Fly (Adventure OS 2027) · Brand OS
   ========================================================================= */

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      brandName,
      modelName,
      customerName,
      customerPhone,
      customerEmail,
      driverLicenseNumber,
      experienceLevel,
      preferredCity,
      preferredDate,
    } = body;

    if (!brandName || !modelName || !customerName || !customerPhone) {
      return NextResponse.json(
        { error: "Faltan datos obligatorios para agendar la prueba de manejo." },
        { status: 400 }
      );
    }

    const testRideId = `tr-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

    const bookingRecord = {
      testRideId,
      brandName,
      modelName,
      customer: {
        name: customerName,
        phone: customerPhone,
        email: customerEmail || "",
        driverLicense: driverLicenseNumber || "Verificación física en concesionario",
        level: experienceLevel || "Intermedio",
      },
      preferredCity: preferredCity || "Medellín",
      preferredDate: preferredDate || "Próximo sábado",
      status: "confirmed_pending_dealer_reception",
      insuranceBrief: "Póliza de prueba todo riesgo activada para el vehículo demo durante la sesión.",
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      message: `Prueba de manejo para ${brandName} ${modelName} confirmada con éxito.`,
      testRide: bookingRecord,
      instructions: "Presenta tu cédula física y licencia de conducción A2 al momento de llegar al concesionario.",
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Error procesando la solicitud de test ride", details: error.message },
      { status: 500 }
    );
  }
}
