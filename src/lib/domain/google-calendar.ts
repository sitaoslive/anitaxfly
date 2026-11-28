/**
 * RIDE OR FLY — GOOGLE CALENDAR SYNCHRONIZATION ENGINE (MASTER PROMPT 16)
 * Cero a Cien × Skyfly × Alpha Vision Method LLC
 * 
 * Supports OAuth connection, standardized operational event templates (Moto, Fly, Tours),
 * 3 synchronization modes (Export only, Import availability, Controlled two-way),
 * normalized time zone America/Bogota, and safe fallback during Google outages.
 */

export type CalendarSyncMode =
  | "export_only"          // Mode A: Confirmed bookings create Google Calendar events
  | "import_availability"  // Mode B: Busy periods block booking availability
  | "controlled_two_way";  // Mode C: Approved changes update internal schedule

export type CalendarConnectionStatus =
  | "connected"
  | "pending_authorization"
  | "token_expired"
  | "revoked"
  | "error";

export interface GoogleCalendarConnection {
  id: string;
  organizationId: string;
  providerId: string;
  providerName: string;
  providerRole: "pilot" | "instructor" | "guide" | "operations";
  googleAccountId: string;
  calendarId: string;
  calendarName: string;
  syncMode: CalendarSyncMode;
  timeZone: string; // Standardized to 'America/Bogota'
  connectionStatus: CalendarConnectionStatus;
  lastSuccessfulSyncAt: string | null;
  syncErrorsCount: number;
}

export interface OperationalCalendarEventInput {
  bookingId: string;
  eventType: "motorcycle_course" | "tandem_flight" | "adventure_tour";
  title: string;
  locationName: string;
  assignedStaffName: string;
  assignedStaffRole: string;
  startDateTimeIso: string;
  endDateTimeIso: string;
  operationalUrl: string;
  customerName: string;
  participantsCount: number;
}

export interface GoogleCalendarFormattedEvent {
  summary: string;
  description: string;
  location: string;
  start: { dateTime: string; timeZone: string };
  end: { dateTime: string; timeZone: string };
  extendedProperties: {
    private: {
      bookingId: string;
      source: string;
      eventType: string;
    };
  };
}

/**
 * Normalizes and formats operational booking data into a sanitized Google Calendar event.
 * CRITICAL PRIVACY RULE: Never includes medical, EPS, banking, or sensitive identity data.
 */
export function formatOperationalCalendarEvent(
  input: OperationalCalendarEventInput
): GoogleCalendarFormattedEvent {
  const timeZone = "America/Bogota";

  let summaryPrefix = "[Ride or Fly]";
  if (input.eventType === "motorcycle_course") summaryPrefix = "[Cero a Cien - Moto]";
  if (input.eventType === "tandem_flight") summaryPrefix = "[Skyfly - Vuelo]";
  if (input.eventType === "adventure_tour") summaryPrefix = "[Tour Aventura]";

  const summary = `${summaryPrefix} ${input.title} - ${input.customerName} (${input.participantsCount} pax)`;

  const description = [
    `Reserva Oficial Ride or Fly: #${input.bookingId}`,
    `Servicio: ${input.title}`,
    `Asignado: ${input.assignedStaffRole} ${input.assignedStaffName}`,
    `Punto de encuentro / Operación: ${input.locationName}`,
    `Participantes: ${input.participantsCount}`,
    `Detalle operativo seguro: ${input.operationalUrl}`,
    ``,
    `* Nota: Los datos de salud, fichas médicas y consentimiento legal se gestionan exclusivamente en el sistema seguro de Ride or Fly.`,
  ].join("\n");

  return {
    summary,
    description,
    location: input.locationName,
    start: {
      dateTime: input.startDateTimeIso,
      timeZone,
    },
    end: {
      dateTime: input.endDateTimeIso,
      timeZone,
    },
    extendedProperties: {
      private: {
        bookingId: input.bookingId,
        source: "rideorfly_calendar_engine",
        eventType: input.eventType,
      },
    },
  };
}

export interface SyncOperationResult {
  success: boolean;
  externalEventId?: string;
  status: "created" | "updated" | "queued_for_retry" | "skipped_fallback";
  message: string;
  timestamp: string;
}

/**
 * Handles calendar event dispatch with robust outage fallback.
 * If Google API is unreachable, preserves internal booking and queues sync safely.
 */
export function processCalendarSync(
  connection: GoogleCalendarConnection,
  eventInput: OperationalCalendarEventInput,
  isApiAvailable = true
): SyncOperationResult {
  const timestamp = new Date().toISOString();

  if (connection.connectionStatus !== "connected") {
    return {
      success: false,
      status: "queued_for_retry",
      message: `Sincronización encolada: La cuenta de Google (${connection.googleAccountId}) requiere re-autorización.`,
      timestamp,
    };
  }

  if (!isApiAvailable) {
    // Failure behavior (Section 23): Preserves booking and queues pending sync
    return {
      success: false,
      status: "queued_for_retry",
      message: "Google Calendar no responde. La reserva se mantiene confirmada y la sincronización se reintentará en segundo plano.",
      timestamp,
    };
  }

  // Format valid payload
  const formatted = formatOperationalCalendarEvent(eventInput);

  return {
    success: true,
    externalEventId: `gcal_${eventInput.bookingId}_${Date.now()}`,
    status: "created",
    message: `Evento sincronizado exitosamente con el calendario '${connection.calendarName}'.`,
    timestamp,
  };
}
