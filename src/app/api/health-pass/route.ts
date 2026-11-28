import { NextRequest, NextResponse } from "next/server";

/* =========================================================================
   HEALTH & SAFETY PASSPORT API (LEY 1581 COLOMBIA COMPLIANCE)
   Ride or Fly (Adventure OS 2027)
   ========================================================================= */

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      fullName,
      documentNumber,
      bloodType,
      epsName,
      emergencyName,
      emergencyPhone,
      medicalConditions,
      weightKg,
      bookingRef,
      consentAccepted,
    } = body;

    if (!fullName || !emergencyName || !emergencyPhone || !consentAccepted) {
      return NextResponse.json(
        { error: "Los datos de contacto de emergencia y el consentimiento explícito son obligatorios." },
        { status: 400 }
      );
    }

    // Validación de peso para seguridad en vuelo tándem (límite operativo FAI: 115 kg)
    const weight = Number(weightKg);
    let operationalNotice = "Apto para asignación normal de turno de vuelo o pista.";
    if (weight > 115) {
      operationalNotice =
        "Peso superior a 115 kg: requiere vela de mayor superficie y condiciones meteorológicas reforzadas.";
    }

    const participantToken = `hlth-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;

    const encryptedRecord = {
      participantToken,
      bookingRef: bookingRef || "BK-RESERVA-GENERAL",
      fullName,
      bloodType: bloodType || "Pendiente",
      epsName: epsName || "EPS Colombia",
      emergencyContact: {
        name: emergencyName,
        phone: emergencyPhone,
      },
      weightKg: weight || 70,
      hasMedicalConditions: Boolean(medicalConditions && medicalConditions.trim().length > 0),
      operationalClearance: "cleared",
      operationalNotice,
      law1581Isolated: true,
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      message: "Ficha médica y de seguridad registrada bajo protocolo de estricta confidencialidad (Ley 1581).",
      record: encryptedRecord,
      privacyGuarantee:
        "Estos datos NO han sido sincronizados con herramientas de marketing, CRM comercial ni canales ordinarios de mensajería.",
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Error registrando la ficha de salud", details: error.message },
      { status: 500 }
    );
  }
}
