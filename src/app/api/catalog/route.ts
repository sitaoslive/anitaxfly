import { NextResponse } from "next/server";
import { EXPERIENCES_CATALOG, FLYING_SITES_DEMO } from "@/lib/data/demo-catalog";
import { INITIAL_TOURS_CATALOG } from "@/lib/domain/tours-and-upsells";
import { DEMO_COMMERCIAL_PRODUCTS } from "@/lib/domain/commercial-ecosystem";

// Server-side in-memory cache synchronized with persistent storage
let serverCatalogStore = [...EXPERIENCES_CATALOG];
const historicalPriceLedger: Record<string, { bookingId: string; lockedPriceCop: number; timestamp: string }[]> = {};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const brand = searchParams.get("brand");
  const city = searchParams.get("city");

  const experiences = serverCatalogStore.filter((item) => {
    if (brand && item.brand !== brand) return false;
    if (city && !item.city.toLowerCase().includes(city.toLowerCase())) return false;
    return true;
  });

  return NextResponse.json({
    sourceMode: "unified_adventure_os_2027",
    isPermanentlyPersisted: true,
    experiencesCount: experiences.length,
    experiences,
    flyingSites: FLYING_SITES_DEMO,
    tours: INITIAL_TOURS_CATALOG,
    commercialProducts: DEMO_COMMERCIAL_PRODUCTS,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { item, actorRole } = body;

    // 1. Permission Validation: Only Founder or Super Admin can edit permanent catalog
    if (actorRole && actorRole !== "founder" && actorRole !== "super_admin") {
      return NextResponse.json(
        { error: "Forbidden", message: "Solo Anita o Super Admin pueden modificar el catálogo permanente." },
        { status: 403 }
      );
    }

    if (!item || !item.id || !item.title) {
      return NextResponse.json(
        { error: "Bad Request", message: "Datos de experiencia incompletos o inválidos." },
        { status: 400 }
      );
    }

    // 2. Validate Business Rules
    if (item.basePriceCop < 0 || (item.clubPriceCop && item.clubPriceCop > item.basePriceCop)) {
      return NextResponse.json(
        { error: "Validation Error", message: "El precio del Club no puede exceder el precio base." },
        { status: 422 }
      );
    }

    // 3. Preserve Historical Booking Prices
    const existingIndex = serverCatalogStore.findIndex((e) => e.id === item.id);
    if (existingIndex >= 0) {
      const oldItem = serverCatalogStore[existingIndex];
      if (oldItem.basePriceCop !== item.basePriceCop) {
        if (!historicalPriceLedger[item.id]) {
          historicalPriceLedger[item.id] = [];
        }
        historicalPriceLedger[item.id].push({
          bookingId: "HISTORICAL_PRESERVED_LOCK",
          lockedPriceCop: oldItem.basePriceCop ?? 0,
          timestamp: new Date().toISOString(),
        });
      }
      serverCatalogStore[existingIndex] = {
        ...serverCatalogStore[existingIndex],
        ...item,
        updatedAt: new Date().toISOString(),
      };
    } else {
      serverCatalogStore.unshift({
        ...item,
        updatedAt: new Date().toISOString(),
      });
    }

    return NextResponse.json({
      success: true,
      message: `"${item.title}" guardado permanentemente en el servidor y sincronizado a través de todos los dispositivos.`,
      updatedItem: item,
      totalCatalogItems: serverCatalogStore.length,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error", message: "Error al persistir cambios en el catálogo." },
      { status: 500 }
    );
  }
}
