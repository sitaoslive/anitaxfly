import { NextRequest, NextResponse } from "next/server";
import {
  simulateMultiComponentCommission,
  calculateProviderUpgradeSavings,
  calculateRevenueForecast,
} from "@/lib/domain/revenue-os";

/**
 * REVENUE SIMULATION & PREDICTION API
 * Allows Super Admin, Provider OS, and external n8n workflows to query:
 * - Multi-component allocation breakdowns (Image 5)
 * - Provider tier upgrade savings analysis (Image 2)
 * - Monthly platform revenue forecasts (Image 8)
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, payload } = body;

    if (action === "multi_component") {
      const result = simulateMultiComponentCommission(payload.items, payload.processingFeePercent || 3.5);
      return NextResponse.json({ success: true, result });
    }

    if (action === "provider_upgrade") {
      const result = calculateProviderUpgradeSavings({
        monthlyBookingVolumeCop: payload.monthlyBookingVolumeCop || 4000000,
        salesFromProviderOwnChannelsPercent: payload.salesFromProviderOwnChannelsPercent || 50,
      });
      return NextResponse.json({ success: true, result });
    }

    if (action === "forecast") {
      const result = calculateRevenueForecast(payload);
      return NextResponse.json({ success: true, result });
    }

    return NextResponse.json({ error: "Invalid action type" }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Simulation error" }, { status: 500 });
  }
}
