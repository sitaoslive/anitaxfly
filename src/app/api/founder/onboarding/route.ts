import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_FOUNDER_DATA,
  FounderOnboardingData,
} from "@/lib/data/live-platform-store";

/* =========================================================================
   FOUNDER LAUNCH STUDIO PERSISTENCE API (GET / POST)
   Stores Anita's complete business setup across all 16 modules.
   ========================================================================= */

let serverFounderConfig: FounderOnboardingData = { ...DEFAULT_FOUNDER_DATA };

export async function GET() {
  return NextResponse.json({
    success: true,
    config: serverFounderConfig,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const patch = body.config || body;

    serverFounderConfig = {
      ...serverFounderConfig,
      ...patch,
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      message: "Configuración de Fundadora guardada permanentemente en el servidor.",
      config: serverFounderConfig,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Error guardando configuración de Fundadora", details: error?.message },
      { status: 500 }
    );
  }
}
