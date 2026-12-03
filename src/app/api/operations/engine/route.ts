import { NextRequest, NextResponse } from "next/server";
import {
  ANITA_SETUP_CHECKLIST,
  BusyInterval,
  MarketplaceOperationsEngine,
  OperationalResource,
  OrganizationRecord,
  ResourceCalendarConnection,
  ServiceResourceRequirement,
  buildBilingualOperationalNotifications,
  calculateSlotAvailability,
  declareOperationalDisruption,
  evaluateAssignmentEscalation,
} from "@/lib/domain/marketplace-operations-os";

// Server-side singleton for live Operations OS demonstration & smoke verification
// In production with SQL migrations applied, these state records persist directly in Supabase.
const sharedEngine = new MarketplaceOperationsEngine();

const DEMO_ORGS: OrganizationRecord[] = [
  {
    id: "org-anita-cero-a-cien",
    slug: "cero-a-cien",
    name: "Cero a Cien Academy",
    orgTypes: ["motorcycle_academy", "founder_business"],
    isFounderBusiness: true,
    commissionApplicable: false,
    defaultLocale: "es",
    city: "Medellín",
    status: "active",
  },
  {
    id: "org-anita-skyfly",
    slug: "skyfly",
    name: "Skyfly Paragliding",
    orgTypes: ["paragliding_school", "founder_business"],
    isFounderBusiness: true,
    commissionApplicable: false,
    defaultLocale: "es",
    city: "San Félix, Bello",
    status: "active",
  },
  {
    id: "org-andes-riders",
    slug: "andes-riders",
    name: "Andes Riders Touring",
    orgTypes: ["tour_company"],
    isFounderBusiness: false,
    commissionApplicable: true,
    defaultLocale: "es",
    city: "Guatapé",
    status: "active",
  },
];

const DEMO_RESOURCES: OperationalResource[] = [
  { id: "res-anita", organizationId: "org-anita-cero-a-cien", resourceType: "instructor", displayName: "Anita (Founder / Lead)", personUserId: "user-anita", city: "Medellín", maxConcurrentCapacity: 1, status: "active" },
  { id: "res-inst-1", organizationId: "org-anita-cero-a-cien", resourceType: "instructor", displayName: "Carlos Méndez (Instructor)", personUserId: "user-carlos", city: "Medellín", maxConcurrentCapacity: 1, status: "active" },
  { id: "res-inst-2", organizationId: "org-anita-cero-a-cien", resourceType: "instructor", displayName: "Laura Gómez (Instructor)", personUserId: "user-laura", city: "Medellín", maxConcurrentCapacity: 1, status: "active" },
  { id: "res-moto-1", organizationId: "org-anita-cero-a-cien", resourceType: "motorcycle", displayName: "Yamaha XTZ 250 #01", city: "Medellín", maxConcurrentCapacity: 1, status: "active" },
  { id: "res-moto-2", organizationId: "org-anita-cero-a-cien", resourceType: "motorcycle", displayName: "Yamaha XTZ 250 #02", city: "Medellín", maxConcurrentCapacity: 1, status: "active" },
  { id: "res-moto-3", organizationId: "org-anita-cero-a-cien", resourceType: "motorcycle", displayName: "Honda XR 190L #03", city: "Medellín", maxConcurrentCapacity: 1, status: "active" },
  { id: "res-pilot-1", organizationId: "org-anita-skyfly", resourceType: "pilot", displayName: "Mateo Restrepo (Piloto Tándem)", personUserId: "user-mateo", city: "San Félix", maxConcurrentCapacity: 1, status: "active" },
  { id: "res-glider-1", organizationId: "org-anita-skyfly", resourceType: "glider", displayName: "Ozone Magnum 3 #01", city: "San Félix", maxConcurrentCapacity: 1, status: "active" },
];

const DEMO_REQUIREMENTS: ServiceResourceRequirement[] = [
  {
    serviceId: "exp-cero-a-cien-1",
    organizationId: "org-anita-cero-a-cien",
    resourceType: "instructor",
    quantityPerBooking: 0,
    quantityPerParticipant: 1,
    bookingMode: "instant",
    bufferMinutesBefore: 15,
    bufferMinutesAfter: 15,
    requireHealthyCalendarForInstant: true,
  },
  {
    serviceId: "exp-cero-a-cien-1",
    organizationId: "org-anita-cero-a-cien",
    resourceType: "motorcycle",
    quantityPerBooking: 0,
    quantityPerParticipant: 1,
    bookingMode: "instant",
    bufferMinutesBefore: 15,
    bufferMinutesAfter: 15,
  },
  {
    serviceId: "exp-skyfly-tandem",
    organizationId: "org-anita-skyfly",
    resourceType: "pilot",
    quantityPerBooking: 0,
    quantityPerParticipant: 1,
    bookingMode: "instant",
    bufferMinutesBefore: 15,
    bufferMinutesAfter: 15,
    requireHealthyCalendarForInstant: true,
  },
];

const DEMO_CALENDARS: ResourceCalendarConnection[] = [
  {
    id: "cal-anita",
    organizationId: "org-anita-cero-a-cien",
    resourceId: "res-anita",
    vendor: "google",
    accountEmail: "anita@ceroacien.co",
    syncMode: "controlled_two_way",
    healthStatus: "reauthorization_required",
    lastSyncedAt: null,
  },
  {
    id: "cal-carlos",
    organizationId: "org-anita-cero-a-cien",
    resourceId: "res-inst-1",
    vendor: "google",
    accountEmail: "carlos.instructor@ceroacien.co",
    syncMode: "controlled_two_way",
    healthStatus: "connected",
    lastSyncedAt: new Date().toISOString(),
  },
  {
    id: "cal-mateo",
    organizationId: "org-anita-skyfly",
    resourceId: "res-pilot-1",
    vendor: "microsoft",
    accountEmail: "mateo.piloto@skyfly.co",
    syncMode: "import_availability",
    healthStatus: "connected",
    lastSyncedAt: new Date().toISOString(),
  },
];

const DEMO_BUSY: BusyInterval[] = [];

// Seed sample QR tickets so /checkin can test duplicate scan & cancelled ticket rejection out of the box
sharedEngine.seedTickets([
  {
    ticketCode: "ROF-DEMO-VALID-1",
    bookingId: "RES-9021",
    organizationId: "org-anita-cero-a-cien",
    participantIndex: 1,
    participantName: "Andrés Mejía",
    ticketStatus: "valid",
    waiverSigned: true,
    weightVerified: true,
  },
  {
    ticketCode: "ROF-DEMO-CANCELLED",
    bookingId: "RES-9004",
    organizationId: "org-anita-cero-a-cien",
    participantIndex: 1,
    participantName: "Ticket Cancelado Demo",
    ticketStatus: "cancelled",
    waiverSigned: true,
    weightVerified: true,
  },
]);

export async function GET() {
  const setupSummary = {
    total: ANITA_SETUP_CHECKLIST.length,
    verified: ANITA_SETUP_CHECKLIST.filter((i) => i.owner === "verified").length,
    requiresAnita: ANITA_SETUP_CHECKLIST.filter((i) => i.owner === "requires_anita").length,
    requiresPartner: ANITA_SETUP_CHECKLIST.filter((i) => i.owner === "requires_partner").length,
    requiresAlphaVision: ANITA_SETUP_CHECKLIST.filter((i) => i.owner === "requires_alpha_vision").length,
    requiresExternalApproval: ANITA_SETUP_CHECKLIST.filter((i) => i.owner === "requires_external_approval").length,
  };

  return NextResponse.json({
    ok: true,
    engine: "MarketplaceOperationsOS",
    organizations: DEMO_ORGS,
    resources: DEMO_RESOURCES,
    calendarConnections: DEMO_CALENDARS,
    manualBlocksCount: DEMO_BUSY.length,
    activeHolds: sharedEngine.getActiveHolds(),
    exceptions: sharedEngine.getExceptions(),
    outboxQueueCount: sharedEngine.getOutboxRetryQueue().length,
    setupSummary,
    setupChecklist: ANITA_SETUP_CHECKLIST,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = String(body.action ?? "");

    if (action === "check_availability") {
      const result = calculateSlotAvailability({
        serviceId: String(body.serviceId ?? "exp-cero-a-cien-1"),
        organizationId: String(body.organizationId ?? "org-anita-cero-a-cien"),
        slotStartIso: String(body.slotStartIso ?? "2026-12-10T14:00:00Z"),
        slotEndIso: String(body.slotEndIso ?? "2026-12-10T16:00:00Z"),
        requirements: DEMO_REQUIREMENTS,
        resources: DEMO_RESOURCES,
        busyIntervals: DEMO_BUSY,
        activeHolds: sharedEngine.getActiveHolds(),
        calendarConnections: DEMO_CALENDARS,
      });
      return NextResponse.json({ ok: true, availability: result });
    }

    if (action === "place_hold") {
      const holdResult = sharedEngine.createAtomicBookingHold({
        idempotencyKey: String(body.idempotencyKey ?? `idem-${Date.now()}`),
        serviceId: String(body.serviceId ?? "exp-cero-a-cien-1"),
        organizationId: String(body.organizationId ?? "org-anita-cero-a-cien"),
        slotStartIso: String(body.slotStartIso ?? "2026-12-10T14:00:00Z"),
        slotEndIso: String(body.slotEndIso ?? "2026-12-10T16:00:00Z"),
        participantsCount: Number(body.participantsCount ?? 1),
        customerReference: String(body.customerReference ?? "Cliente Demo"),
        agreementVersionId: String(body.agreementVersionId ?? "agr-v1"),
        requirements: DEMO_REQUIREMENTS,
        resources: DEMO_RESOURCES,
        busyIntervals: DEMO_BUSY,
        calendarConnections: DEMO_CALENDARS,
      });
      return NextResponse.json({ ok: holdResult.ok, result: holdResult });
    }

    if (action === "manual_external_block") {
      const block: BusyInterval = {
        id: `manual-${Date.now()}`,
        resourceId: String(body.resourceId ?? "res-inst-1"),
        personUserId: body.personUserId ? String(body.personUserId) : undefined,
        source: "manual_block",
        startIso: String(body.startIso),
        endIso: String(body.endIso),
        titleRedacted: String(body.label ?? "External WhatsApp / Walk-in Booking"),
      };
      DEMO_BUSY.push(block);
      return NextResponse.json({ ok: true, block, totalManualBlocks: DEMO_BUSY.length });
    }

    if (action === "validate_qr") {
      const res = sharedEngine.validateAndConsumeQrTicket({
        ticketCode: String(body.ticketCode ?? "").trim().toUpperCase(),
        scannerOrganizationId: String(body.scannerOrganizationId ?? "org-anita-cero-a-cien"),
        requireWaiver: Boolean(body.requireWaiver ?? true),
        requireWeight: Boolean(body.requireWeight ?? false),
      });
      return NextResponse.json({ ok: res.allowed, validation: res });
    }

    if (action === "evaluate_escalation") {
      const tier = evaluateAssignmentEscalation(Number(body.minutesElapsed ?? 0));
      return NextResponse.json({ ok: true, escalation: tier });
    }

    if (action === "declare_disruption") {
      const disruption = declareOperationalDisruption({
        organizationId: String(body.organizationId ?? "org-anita-skyfly"),
        city: String(body.city ?? "San Félix"),
        disruptionType: body.disruptionType ?? "weather_standby",
        humanAuthorizedBy: String(body.humanAuthorizedBy ?? ""),
        affectedBookingIds: Array.isArray(body.affectedBookingIds) ? body.affectedBookingIds : [],
      });
      return NextResponse.json({ ok: true, disruption });
    }

    if (action === "preview_bilingual_notifications") {
      const alerts = buildBilingualOperationalNotifications({
        bookingId: String(body.bookingId ?? "RES-2026-01"),
        experienceTitle: String(body.experienceTitle ?? "Experiencia Cero a Cien"),
        slotLabel: String(body.slotLabel ?? "Sábado 10:00 AM"),
        customerName: String(body.customerName ?? "Alex Johnson"),
        customerLocale: body.customerLocale === "es" ? "es" : "en",
        providerName: String(body.providerName ?? "Carlos Méndez"),
        providerLocale: body.providerLocale === "en" ? "en" : "es",
      });
      return NextResponse.json({ ok: true, alerts });
    }

    return NextResponse.json({ ok: false, error: `Unknown operations action: ${action}` }, { status: 400 });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Operations engine error" },
      { status: 400 }
    );
  }
}
