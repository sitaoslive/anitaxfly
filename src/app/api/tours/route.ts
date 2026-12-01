import { NextRequest, NextResponse } from "next/server";
import { INITIAL_TOURS_CATALOG } from "@/lib/domain/tours-and-upsells";

/* =========================================================================
   TOURS & EXPEDITIONS CATALOG API
   Ride or Fly (Adventure OS 2027)
   ========================================================================= */

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const difficulty = searchParams.get("difficulty");
  const maxDays = searchParams.get("maxDays");

  let result = [...INITIAL_TOURS_CATALOG];

  if (difficulty && difficulty !== "all") {
    const query = difficulty.toLowerCase();
    result = result.filter(
      (t) =>
        t.title.toLowerCase().includes(query) ||
        t.stages.some((s) => s.terrainType.toLowerCase().includes(query))
    );
  }

  if (maxDays) {
    const daysLimit = Number(maxDays);
    if (!isNaN(daysLimit)) {
      result = result.filter((t) => t.durationDays <= daysLimit);
    }
  }

  return NextResponse.json({
    total: result.length,
    tours: result,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, originCity, destinationCity, durationDays, pricePerPaxCop, stages } = body;

    if (!title || !originCity || !destinationCity || !pricePerPaxCop) {
      return NextResponse.json(
        { error: "Faltan campos esenciales para crear el itinerario de tour." },
        { status: 400 }
      );
    }

    const newTour = {
      id: `tour-${Date.now()}`,
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title,
      tourOperatorName: "Operador Certificado Ride or Fly",
      originCity,
      destinationCity,
      durationDays: Number(durationDays) || 2,
      difficultyLevel: "Intermedio",
      pricePerPaxCop: Number(pricePerPaxCop),
      routeOverview: `Travesía desde ${originCity} hasta ${destinationCity}`,
      stagesData: stages || [],
      isPublished: true,
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      message: "Tour publicado exitosamente en el catálogo oficial de travesías.",
      tour: newTour,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Error creando el tour", details: error.message },
      { status: 500 }
    );
  }
}
