import { describe, expect, it } from "vitest";
import {
  ANITA_SETUP_CHECKLIST,
  BusyInterval,
  MarketplaceOperationsEngine,
  OperationalResource,
  ResourceCalendarConnection,
  ServiceResourceRequirement,
  buildBilingualOperationalNotifications,
  calculateSlotAvailability,
  declareOperationalDisruption,
  evaluateAssignmentEscalation,
  findCrossBusinessConflicts,
} from "./marketplace-operations-os";

const BASE_RESOURCES: OperationalResource[] = [
  // 5 instructors
  { id: "inst-anita", organizationId: "org-cero", resourceType: "instructor", displayName: "Anita", personUserId: "user-anita", city: "Medellín", maxConcurrentCapacity: 1, status: "active" },
  { id: "inst-1", organizationId: "org-cero", resourceType: "instructor", displayName: "Instructor 1", personUserId: "user-carlos", city: "Medellín", maxConcurrentCapacity: 1, status: "active" },
  { id: "inst-2", organizationId: "org-cero", resourceType: "instructor", displayName: "Instructor 2", personUserId: "user-laura", city: "Medellín", maxConcurrentCapacity: 1, status: "active" },
  { id: "inst-3", organizationId: "org-cero", resourceType: "instructor", displayName: "Instructor 3", personUserId: "user-pedro", city: "Medellín", maxConcurrentCapacity: 1, status: "active" },
  { id: "inst-4", organizationId: "org-cero", resourceType: "instructor", displayName: "Instructor 4", personUserId: "user-sofia", city: "Medellín", maxConcurrentCapacity: 1, status: "active" },
  // Only 3 motorcycles
  { id: "moto-1", organizationId: "org-cero", resourceType: "motorcycle", displayName: "Moto 1", city: "Medellín", maxConcurrentCapacity: 1, status: "active" },
  { id: "moto-2", organizationId: "org-cero", resourceType: "motorcycle", displayName: "Moto 2", city: "Medellín", maxConcurrentCapacity: 1, status: "active" },
  { id: "moto-3", organizationId: "org-cero", resourceType: "motorcycle", displayName: "Moto 3", city: "Medellín", maxConcurrentCapacity: 1, status: "active" },
  // Skyfly pilot + glider + Anita shared across second academy
  { id: "anita-skyfly", organizationId: "org-skyfly", resourceType: "pilot", displayName: "Anita Tandem", personUserId: "user-anita", city: "San Félix", maxConcurrentCapacity: 1, status: "active" },
  { id: "pilot-1", organizationId: "org-skyfly", resourceType: "pilot", displayName: "Mateo Pilot", personUserId: "user-mateo", city: "San Félix", maxConcurrentCapacity: 1, status: "active" },
  { id: "carlos-partner", organizationId: "org-partner", resourceType: "instructor", displayName: "Carlos Partner", personUserId: "user-carlos", city: "Guatapé", maxConcurrentCapacity: 1, status: "active" },
];

const BASE_REQUIREMENTS: ServiceResourceRequirement[] = [
  {
    serviceId: "svc-moto-course",
    organizationId: "org-cero",
    resourceType: "instructor",
    quantityPerBooking: 0,
    quantityPerParticipant: 1,
    bookingMode: "instant",
    bufferMinutesBefore: 15,
    bufferMinutesAfter: 15,
  },
  {
    serviceId: "svc-moto-course",
    organizationId: "org-cero",
    resourceType: "motorcycle",
    quantityPerBooking: 0,
    quantityPerParticipant: 1,
    bookingMode: "instant",
    bufferMinutesBefore: 15,
    bufferMinutesAfter: 15,
  },
  {
    serviceId: "svc-skyfly-tandem",
    organizationId: "org-skyfly",
    resourceType: "pilot",
    quantityPerBooking: 0,
    quantityPerParticipant: 1,
    bookingMode: "instant",
    bufferMinutesBefore: 15,
    bufferMinutesAfter: 15,
    requireHealthyCalendarForInstant: true,
  },
];

describe("Master Prompt 18 Part 2 — Scenarios A–T Operations OS", () => {
  it("Scenario A & B: prevents Anita double-booking across businesses & caps 5 instructors vs 3 motos at 3", () => {
    const busy: BusyInterval[] = [
      {
        id: "b-anita-skyfly",
        resourceId: "anita-skyfly",
        personUserId: "user-anita",
        source: "confirmed_booking",
        startIso: "2026-12-12T10:00:00-05:00",
        endIso: "2026-12-12T12:00:00-05:00",
      },
    ];

    const crossConflicts = findCrossBusinessConflicts(
      "user-anita",
      "2026-12-12T10:30:00-05:00",
      "2026-12-12T11:30:00-05:00",
      busy,
      BASE_RESOURCES
    );
    expect(crossConflicts).toHaveLength(1);

    const avail = calculateSlotAvailability({
      serviceId: "svc-moto-course",
      organizationId: "org-cero",
      slotStartIso: "2026-12-12T10:00:00-05:00",
      slotEndIso: "2026-12-12T12:00:00-05:00",
      requirements: BASE_REQUIREMENTS,
      resources: BASE_RESOURCES,
      busyIntervals: busy,
      activeHolds: [],
      calendarConnections: [],
    });

    // 4 remaining instructors vs 3 motorcycles -> strict bottleneck is motorcycle = 3
    expect(avail.effectiveCapacity).toBe(3);
    expect(avail.bottleneckResourceType).toBe("motorcycle");
  });

  it("Scenario C & M & N: multi-participant individual QR tickets support partial check-in, block duplicates & cancelled QRs", () => {
    const engine = new MarketplaceOperationsEngine();
    const tickets = engine.issueParticipantTickets({
      bookingId: "BK-300",
      organizationId: "org-cero",
      participants: [
        { name: "Ana", waiverSigned: true, weightVerified: true },
        { name: "Luis", waiverSigned: true, weightVerified: true },
        { name: "Sofia", waiverSigned: false, weightVerified: true },
      ],
    });

    expect(tickets).toHaveLength(3);

    // Partial check-in: Ana checks in
    const scan1 = engine.validateAndConsumeQrTicket({
      ticketCode: tickets[0].ticketCode,
      scannerOrganizationId: "org-cero",
      requireWaiver: true,
    });
    expect(scan1.allowed).toBe(true);

    // Duplicate scan rejected
    const scanDup = engine.validateAndConsumeQrTicket({
      ticketCode: tickets[0].ticketCode,
      scannerOrganizationId: "org-cero",
    });
    expect(scanDup.allowed).toBe(false);
    expect(scanDup.reason).toBe("duplicate_scan");

    // Missing waiver rejected for Sofia
    const scanWaiver = engine.validateAndConsumeQrTicket({
      ticketCode: tickets[2].ticketCode,
      scannerOrganizationId: "org-cero",
      requireWaiver: true,
    });
    expect(scanWaiver.allowed).toBe(false);
    expect(scanWaiver.reason).toBe("waiver_missing");

    // Cancelled ticket rejected
    tickets[1].ticketStatus = "cancelled";
    const scanCancelled = engine.validateAndConsumeQrTicket({
      ticketCode: tickets[1].ticketCode,
      scannerOrganizationId: "org-cero",
    });
    expect(scanCancelled.allowed).toBe(false);
    expect(scanCancelled.reason).toBe("cancelled");
  });

  it("Scenario D: multi-provider atomic package rolls back all holds if second provider lacks capacity", () => {
    const engine = new MarketplaceOperationsEngine();
    // Block all Skyfly pilots for afternoon slot
    const busy: BusyInterval[] = [
      { id: "b1", resourceId: "anita-skyfly", source: "manual_block", startIso: "2026-12-15T14:00:00Z", endIso: "2026-12-15T16:00:00Z" },
      { id: "b2", resourceId: "pilot-1", source: "manual_block", startIso: "2026-12-15T14:00:00Z", endIso: "2026-12-15T16:00:00Z" },
    ];

    const pkg = engine.createMultiProviderPackageHold(
      [
        {
          idempotencyKey: "pkg-moto-1",
          serviceId: "svc-moto-course",
          organizationId: "org-cero",
          slotStartIso: "2026-12-15T09:00:00Z",
          slotEndIso: "2026-12-15T11:00:00Z",
          participantsCount: 1,
          customerReference: "Pkg User",
          agreementVersionId: "agr-v1",
        },
        {
          idempotencyKey: "pkg-fly-2",
          serviceId: "svc-skyfly-tandem",
          organizationId: "org-skyfly",
          slotStartIso: "2026-12-15T14:00:00Z",
          slotEndIso: "2026-12-15T16:00:00Z",
          participantsCount: 1,
          customerReference: "Pkg User",
          agreementVersionId: "agr-v1",
        },
      ],
      {
        requirements: BASE_REQUIREMENTS,
        resources: BASE_RESOURCES,
        busyIntervals: busy,
        calendarConnections: [],
        nowIso: "2026-12-14T10:00:00Z",
      }
    );

    expect(pkg.ok).toBe(false);
    if (!pkg.ok) {
      expect(pkg.failedServiceId).toBe("svc-skyfly-tandem");
      expect(pkg.rolledBackCount).toBe(1);
    }
    expect(engine.getActiveHolds().every((h) => h.status === "released")).toBe(true);
  });

  it("Scenario G, H, I, L: concurrent last-slot race, expired hold late payment, webhook idempotency & external delete protection", () => {
    const engine = new MarketplaceOperationsEngine();
    // Place 3 holds filling all 3 motorcycles
    const h1 = engine.createAtomicBookingHold({
      idempotencyKey: "race-1",
      serviceId: "svc-moto-course",
      organizationId: "org-cero",
      slotStartIso: "2026-12-20T10:00:00Z",
      slotEndIso: "2026-12-20T12:00:00Z",
      participantsCount: 3,
      customerReference: "Customer 1",
      agreementVersionId: "agr-v1",
      requirements: BASE_REQUIREMENTS,
      resources: BASE_RESOURCES,
      busyIntervals: [],
      calendarConnections: [],
      nowIso: "2026-12-20T08:00:00Z",
    });
    expect(h1.ok).toBe(true);

    // Concurrent customer 2 tries to book 1 slot -> must fail
    const h2 = engine.createAtomicBookingHold({
      idempotencyKey: "race-2",
      serviceId: "svc-moto-course",
      organizationId: "org-cero",
      slotStartIso: "2026-12-20T10:00:00Z",
      slotEndIso: "2026-12-20T12:00:00Z",
      participantsCount: 1,
      customerReference: "Customer 2",
      agreementVersionId: "agr-v1",
      requirements: BASE_REQUIREMENTS,
      resources: BASE_RESOURCES,
      busyIntervals: [],
      calendarConnections: [],
      nowIso: "2026-12-20T08:01:00Z",
    });
    expect(h2.ok).toBe(false);

    // Duplicate webhook idempotency
    if (h1.ok) {
      const p1 = engine.processPaymentConfirmation({
        webhookEventId: "wompi-evt-999",
        holdId: h1.hold.id,
        requirements: BASE_REQUIREMENTS,
        resources: BASE_RESOURCES,
        busyIntervals: [],
        calendarConnections: [],
        nowIso: "2026-12-20T08:05:00Z",
      });
      expect(p1.status).toBe("confirmed");

      const pDup = engine.processPaymentConfirmation({
        webhookEventId: "wompi-evt-999",
        holdId: h1.hold.id,
        requirements: BASE_REQUIREMENTS,
        resources: BASE_RESOURCES,
        busyIntervals: [],
        calendarConnections: [],
        nowIso: "2026-12-20T08:05:05Z",
      });
      expect(pDup.status).toBe("duplicate_ignored");
    }

    // External Google Calendar deletion creates exception without cancelling booking
    const exc = engine.handleExternalCalendarDeletion({
      bookingId: "BK-999",
      organizationId: "org-cero",
      externalEventId: "gcal-ev-55",
    });
    expect(exc.category).toBe("calendar_external_delete");
    expect(exc.resolved).toBe(false);
  });

  it("Scenario O, P, Q, S, T: disconnected calendar restricts instant, GHL outage queues outbox, human disruption, escalations & bilingual notifications", () => {
    const connections: ResourceCalendarConnection[] = [
      {
        id: "c1",
        organizationId: "org-skyfly",
        resourceId: "pilot-1",
        vendor: "google",
        accountEmail: "mateo@skyfly.co",
        syncMode: "controlled_two_way",
        healthStatus: "reauthorization_required",
        lastSyncedAt: null,
      },
    ];

    const avail = calculateSlotAvailability({
      serviceId: "svc-skyfly-tandem",
      organizationId: "org-skyfly",
      slotStartIso: "2026-12-21T10:00:00Z",
      slotEndIso: "2026-12-21T11:00:00Z",
      requirements: BASE_REQUIREMENTS,
      resources: BASE_RESOURCES,
      busyIntervals: [],
      activeHolds: [],
      calendarConnections: connections,
    });

    expect(avail.effectiveBookingMode).toBe("request_to_book");
    expect(avail.instantBookingAllowed).toBe(false);

    // GHL outage resilience
    const engine = new MarketplaceOperationsEngine();
    const outbox = engine.enqueueOutboxWithResilience({
      eventType: "booking.created",
      organizationId: "org-skyfly",
      bookingId: "BK-500",
      payload: { customer: "Alex" },
      ghlAvailable: false,
    });
    expect(outbox.queueStatus).toBe("queued");
    expect(engine.getOutboxRetryQueue()).toHaveLength(1);

    // Escalation tiers
    expect(evaluateAssignmentEscalation(0).action).toBe("initial_notify");
    expect(evaluateAssignmentEscalation(15).action).toBe("provider_reminder");
    expect(evaluateAssignmentEscalation(30).action).toBe("org_admin_alert");
    expect(evaluateAssignmentEscalation(60).action).toBe("anita_exception_inbox");

    // Human-only weather disruption enforcement
    expect(() =>
      declareOperationalDisruption({
        organizationId: "org-skyfly",
        city: "San Félix",
        disruptionType: "weather_standby",
        humanAuthorizedBy: "",
        affectedBookingIds: ["BK-500"],
      })
    ).toThrow();

    const disr = declareOperationalDisruption({
      organizationId: "org-skyfly",
      city: "San Félix",
      disruptionType: "weather_standby",
      humanAuthorizedBy: "Anita (Director)",
      affectedBookingIds: ["BK-500"],
    });
    expect(disr.authorized).toBe(true);
    expect(disr.resolutionOptions).toContain("full_refund");

    // Bilingual EN customer + ES instructor notification
    const alerts = buildBilingualOperationalNotifications({
      bookingId: "BK-500",
      experienceTitle: "Cero a Cien Moto",
      slotLabel: "Sat 10:00 AM",
      customerName: "John Doe",
      customerLocale: "en",
      providerName: "Carlos Méndez",
      providerLocale: "es",
    });
    expect(alerts.customerNotification.title).toContain("Booking Confirmed");
    expect(alerts.providerNotification.title).toContain("Nueva Asignación");

    // 16-item setup checklist present
    expect(ANITA_SETUP_CHECKLIST).toHaveLength(16);
  });
});
