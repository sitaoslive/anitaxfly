import { describe, it, expect } from "vitest";
import {
  formatOperationalCalendarEvent,
  processCalendarSync,
  GoogleCalendarConnection,
  OperationalCalendarEventInput,
} from "./google-calendar";
import {
  createOutboxEvent,
  dispatchOutboxEvent,
  replayOutboxEvent,
} from "./event-outbox";

describe("Master Infrastructure & Production Activation (Master Prompt 16)", () => {
  describe("Google Calendar Integration & Operational Event Templates (Sections 17–23)", () => {
    it("formats operational calendar events without exposing sensitive health or identity data", () => {
      const input: OperationalCalendarEventInput = {
        bookingId: "BKG-9921",
        eventType: "tandem_flight",
        title: "Vuelo Tándem Panorámico",
        locationName: "Voladero San Félix, Bello (Antioquia)",
        assignedStaffName: "Carlos Mendoza",
        assignedStaffRole: "Piloto Tándem",
        startDateTimeIso: "2026-12-05T10:00:00.000Z",
        endDateTimeIso: "2026-12-05T10:45:00.000Z",
        operationalUrl: "https://anitaxfly-phi.vercel.app/pilot",
        customerName: "Camila Restrepo",
        participantsCount: 1,
      };

      const formatted = formatOperationalCalendarEvent(input);

      expect(formatted.summary).toBe("[Skyfly - Vuelo] Vuelo Tándem Panorámico - Camila Restrepo (1 pax)");
      expect(formatted.location).toBe("Voladero San Félix, Bello (Antioquia)");
      expect(formatted.start.timeZone).toBe("America/Bogota");
      expect(formatted.end.timeZone).toBe("America/Bogota");
      expect(formatted.description).toContain("Reserva Oficial Ride or Fly: #BKG-9921");
      expect(formatted.description).toContain("Piloto Tándem Carlos Mendoza");

      // Verify privacy guarantee (Section 21): No medical or sensitive data
      expect(formatted.description).not.toContain("EPS");
      expect(formatted.description).not.toContain("Cédula");
      expect(formatted.description).not.toContain("diagnóstico");
    });

    it("safely falls back and queues sync during Google API outages (Section 23)", () => {
      const conn: GoogleCalendarConnection = {
        id: "conn-01",
        organizationId: "org-01",
        providerId: "prov-01",
        providerName: "Carlos Mendoza",
        providerRole: "pilot",
        googleAccountId: "carlos@gmail.com",
        calendarId: "primary",
        calendarName: "Calendario Vuelos San Félix",
        syncMode: "export_only",
        timeZone: "America/Bogota",
        connectionStatus: "connected",
        lastSuccessfulSyncAt: null,
        syncErrorsCount: 0,
      };

      const input: OperationalCalendarEventInput = {
        bookingId: "BKG-1002",
        eventType: "motorcycle_course",
        title: "Experiencia Cero a Cien",
        locationName: "Pista Tocancipá",
        assignedStaffName: "Anita",
        assignedStaffRole: "Instructora",
        startDateTimeIso: "2026-12-06T08:00:00.000Z",
        endDateTimeIso: "2026-12-06T12:00:00.000Z",
        operationalUrl: "https://anitaxfly-phi.vercel.app/instructor",
        customerName: "Juan David",
        participantsCount: 2,
      };

      // When API is down
      const outageResult = processCalendarSync(conn, input, false);
      expect(outageResult.success).toBe(false);
      expect(outageResult.status).toBe("queued_for_retry");
      expect(outageResult.message).toContain("Google Calendar no responde");

      // When API recovers
      const healthyResult = processCalendarSync(conn, input, true);
      expect(healthyResult.success).toBe(true);
      expect(healthyResult.status).toBe("created");
      expect(healthyResult.externalEventId).toBeDefined();
    });
  });

  describe("Transactional Event Outbox & Reliable Dispatcher (Section 30)", () => {
    it("creates sanitized event envelope and strips health data", () => {
      const rawPayload = {
        bookingId: "BKG-771",
        amountCop: 380000,
        healthHistory: "Asma controlada",
        epsName: "Sura EPS",
        medicalConditions: "Alergia al polen",
        customerPhone: "+573105559999",
      };

      const event = createOutboxEvent(
        "booking.confirmed",
        "booking",
        "BKG-771",
        "org-skyfly",
        rawPayload
      );

      expect(event.eventId).toBeDefined();
      expect(event.eventType).toBe("booking.confirmed");
      expect(event.processingStatus).toBe("pending");
      expect(event.idempotencyKey).toContain("BKG-771");

      // Privacy check: health fields stripped from outbox payload
      expect(event.payloadReference.healthHistory).toBeUndefined();
      expect(event.payloadReference.epsName).toBeUndefined();
      expect(event.payloadReference.medicalConditions).toBeUndefined();
      expect(event.payloadReference.amountCop).toBe(380000);
    });

    it("discards duplicate events idempotently without re-triggering n8n workflows", () => {
      const processedKeys = new Set<string>();

      const event = createOutboxEvent(
        "payment.verified",
        "payment",
        "PAY-990",
        "org-cero-a-cien",
        { amountCop: 620000 }
      );

      // First dispatch
      const first = dispatchOutboxEvent(event, processedKeys, false);
      expect(first.result.status).toBe("acknowledged");
      expect(first.result.isIdempotentDuplicate).toBe(false);

      // Second dispatch with same idempotency key
      const second = dispatchOutboxEvent(event, processedKeys, false);
      expect(second.result.status).toBe("acknowledged");
      expect(second.result.isIdempotentDuplicate).toBe(true);
      expect(second.result.message).toContain("idempotencia");
    });

    it("escalates to dead-letter queue after reaching maximum retries and allows replay", () => {
      const processedKeys = new Set<string>();

      let event = createOutboxEvent(
        "weather.alert",
        "location",
        "san-felix",
        "org-skyfly",
        { windSpeedKmh: 38 }
      );

      // Trigger 5 failures
      for (let i = 0; i < 5; i++) {
        const res = dispatchOutboxEvent(event, processedKeys, true);
        event = res.updatedEvent;
      }

      expect(event.retryCount).toBe(5);
      expect(event.processingStatus).toBe("dead_letter");
      expect(event.lastError).toContain("Dead-Letter Queue");

      // Administrative Replay
      const replayed = replayOutboxEvent(event);
      expect(replayed.processingStatus).toBe("pending");
      expect(replayed.retryCount).toBe(0);
      expect(replayed.lastError).toBeUndefined();
    });
  });
});
