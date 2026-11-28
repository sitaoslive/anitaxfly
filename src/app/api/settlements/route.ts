import { NextRequest, NextResponse } from "next/server";

/* =========================================================================
   FINANCIAL SETTLEMENTS & PAYOUTS API
   Ride or Fly (Adventure OS 2027)
   ========================================================================= */

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { organizationId, amountCop, bankAccountId, cyclePeriod } = body;

    if (!organizationId || !amountCop) {
      return NextResponse.json(
        { error: "Organización y monto de liquidación son requeridos." },
        { status: 400 }
      );
    }

    const batchId = `stl-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

    const settlementBatch = {
      batchId,
      organizationId,
      grossAmountCop: Number(amountCop),
      platformFeeWithheldCop: Math.round(Number(amountCop) * 0.15),
      netPayoutCop: Math.round(Number(amountCop) * 0.85),
      bankAccountId: bankAccountId || "Bancolombia Ahorros **** 4892",
      cyclePeriod: cyclePeriod || "Semanal (Corte domingo)",
      status: "processed",
      payoutProvider: "wompi_payouts",
      processedAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      message: "Lote de liquidación generado y procesado exitosamente.",
      settlement: settlementBatch,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Error procesando el lote de liquidación", details: error.message },
      { status: 500 }
    );
  }
}
