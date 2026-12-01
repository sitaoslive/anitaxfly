import { NextRequest, NextResponse } from "next/server";
import { INITIAL_TOURS_CATALOG, TourItinerary } from "@/lib/domain/tours-and-upsells";

/* =========================================================================
   TOURS & EXPEDITIONS CATALOG API (GET / POST)
   Tours created by Guides / Operators / Super Admin immediately appear on /tours & /explore.
   ========================================================================= */

let serverTours: TourItinerary[] = [...INITIAL_TOURS_CATALOG];

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const difficulty = searchParams.get("difficulty");
  const maxDays = searchParams.get("maxDays");

  let result = [...serverTours];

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
    const {
      title,
      operatorName,
      originCity,
      destinationCity,
      durationDays,
      pricePerPaxCop,
      coverImageUrl,
      inclusions,
      stages,
    } = body;

    if (!title || !originCity || !destinationCity || !pricePerPaxCop) {
      return NextResponse.json(
        { error: "Faltan campos esenciales para crear el itinerario de tour." },
        { status: 400 }
      );
    }

    const days = Math.max(1, Number(durationDays) || 2);
    const newTour: TourItinerary = {
      id: `tour-${Date.now()}`,
      slug: String(title)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, ""),
      title: String(title).trim(),
      operatorName: String(operatorName || "Operador Certificado Ride or Fly"),
      originCity: String(originCity).trim(),
      destinationCity: String(destinationCity).trim(),
      durationDays: days,
      pricePerPaxCop: Math.round(Number(pricePerPaxCop)),
      coverImageUrl:
        coverImageUrl ||
        "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80",
      inclusions: Array.isArray(inclusions) && inclusions.length > 0
        ? inclusions
        : ["Guía líder certificado", "Vehículo escoba y asistencia", "Seguro de ruta"],
      stages: Array.isArray(stages) && stages.length > 0
        ? stages
        : [
            {
              dayNumber: 1,
              stageTitle: `${originCity} → ${destinationCity}`,
              startPoint: originCity,
              endPoint: destinationCity,
              distanceKm: 165,
              estimatedHours: 4.5,
              terrainType: "Asfalto escénico",
              includedMeals: ["Desayuno", "Almuerzo en ruta"],
              highlights: ["Mirador cordillera", "Parada cafetera"],
            },
          ],
    };

    serverTours = [newTour, ...serverTours];

    return NextResponse.json({
      success: true,
      message: `Tour "${newTour.title}" publicado en vivo en /tours y /explore.`,
      tour: newTour,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Error creando el tour", details: error?.message },
      { status: 500 }
    );
  }
}
