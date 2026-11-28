import { NextResponse } from "next/server";
import { EXPERIENCES_CATALOG, FLYING_SITES_DEMO } from "@/lib/data/demo-catalog";
import { INITIAL_TOURS_CATALOG } from "@/lib/domain/tours-and-upsells";
import { DEMO_COMMERCIAL_PRODUCTS } from "@/lib/domain/commercial-ecosystem";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const brand = searchParams.get("brand");
  const city = searchParams.get("city");

  const experiences = EXPERIENCES_CATALOG.filter((item) => {
    if (brand && item.brand !== brand) return false;
    if (city && !item.city.toLowerCase().includes(city.toLowerCase())) return false;
    return true;
  });

  return NextResponse.json({
    sourceMode: "unified_adventure_os_2027",
    experiencesCount: experiences.length,
    experiences,
    flyingSites: FLYING_SITES_DEMO,
    tours: INITIAL_TOURS_CATALOG,
    commercialProducts: DEMO_COMMERCIAL_PRODUCTS,
  });
}
