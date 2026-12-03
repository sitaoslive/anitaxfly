/**
 * RIDE OR FLY — MASTER PROMPT 18 PART 2
 * CENTRALIZED MARKETPLACE OPERATIONS OS, CALENDAR SYNC, RESOURCES & QR CHECK-IN
 *
 * Single source of truth for:
 * - Multi-org & Anita "My Businesses" cross-business conflict prevention
 * - Resource-constrained availability (instructors, pilots, motorcycles, gliders)
 * - Atomic 10-minute booking holds, late-payment recovery, and webhook idempotency
 * - Multi-provider package all-or-nothing atomic booking
 * - Multi-participant individual QR tickets & atomic check-in validation
 * - 5-dimensional lifecycle state machine & 0/15/30/60m escalation engine
 * - Two-way Google/Microsoft calendar health & external-delete conflict protection
 * - Human-only operational/weather disruption declarations & GHL outage resilience
 */

import type { CalendarConnectionStatus, CalendarSyncMode } from "@/lib/domain/google-calendar";
import type { SupportedLocale as Locale } from "@/lib/i18n/locale-detector";

export type ResourceType =
  | "instructor"
  | "pilot"
  | "guide"
  | "motorcycle"
  | "glider"
  | "vehicle"
  | "facility";

export type BookingMode =
  | "instant"
  | "request_to_book"
  | "fixed_departure"
  | "custom_quote"
  | "multi_session";

export type CalendarHealthStatus =
  | CalendarConnectionStatus
  | "stale"
  | "disconnected"
  | "reauthorization_required";

export interface OrganizationRecord {
  id: string;
  slug: string;
  name: string;
  orgTypes: string[];
  isFounderBusiness: boolean;
  commissionApplicable: boolean;
  defaultLocale: Locale;
  city: string;
  status: "draft" | "pending_review" | "active" | "paused" | "archived";
}

export interface OperationalResource {
  id: string;
  organizationId: string;
  resourceType: ResourceType;
  displayName: string;
  personUserId?: string | null; // Links shared humans (e.g. Anita or shared instructor) across orgs
  city: string;
  maxConcurrentCapacity: number;
  status: "active" | "maintenance" | "inactive";
}

export interface ServiceResourceRequirement {
  serviceId: string;
  organizationId: string;
  resourceType: ResourceType;
  quantityPerBooking: number;
  quantityPerParticipant: number;
  bookingMode: BookingMode;
  bufferMinutesBefore: number;
  bufferMinutesAfter: number;
  requireHealthyCalendarForInstant?: boolean;
}

export interface ResourceCalendarConnection {
  id: string;
  organizationId: string;
  resourceId: string;
  vendor: "google" | "microsoft";
  accountEmail: string;
  syncMode: CalendarSyncMode;
  healthStatus: CalendarHealthStatus;
  lastSyncedAt: string | null;
}

export interface BusyInterval {
  id: string;
  resourceId: string;
  personUserId?: string | null;
  source: "google" | "microsoft" | "manual_block" | "booking_hold" | "confirmed_booking";
  startIso: string;
  endIso: string;
  titleRedacted?: string;
}

export interface BookingHold {
  id: string;
  serviceId: string;
  organizationId: string;
  slotStartIso: string;
  slotEndIso: string;
  participantsCount: number;
  allocatedResourceIds: string[];
  customerReference: string;
  status: "active" | "converted" | "expired" | "released";
  expiresAtIso: string;
  idempotencyKey: string;
  bookingMode: BookingMode;
  agreementVersionId: string;
}

export interface QrTicketRecord {
  ticketCode: string;
  bookingId: string;
  organizationId: string;
  participantIndex: number;
  participantName: string;
  ticketStatus: "valid" | "checked_in" | "cancelled" | "expired";
  checkedInAtIso?: string | null;
  waiverSigned: boolean;
  weightVerified: boolean;
}

export interface FiveDimensionalStatus {
  bookingStatus:
    | "draft"
    | "hold_active"
    | "pending_provider"
    | "confirmed"
    | "in_progress"
    | "completed"
    | "cancelled"
    | "disrupted";
  paymentStatus: "unpaid" | "pending" | "paid" | "refund_pending" | "refunded";
  assignmentStatus: "unassigned" | "awaiting_ack" | "accepted" | "declined" | "reassigned";
  participantStatus: "pending_info" | "ready" | "partial_checked_in" | "all_checked_in" | "no_show";
  settlementStatus: "not_eligible" | "held_in_escrow" | "ready_for_payout" | "settled" | "frozen_dispute";
}

export interface OperationsExceptionItem {
  id: string;
  severity: "low" | "medium" | "high" | "critical";
  category:
    | "calendar_external_delete"
    | "calendar_disconnected"
    | "assignment_escalation"
    | "expired_hold_payment"
    | "weather_disruption"
    | "ghl_sync_queued";
  organizationId: string;
  bookingId?: string;
  messageEn: string;
  messageEs: string;
  createdAtIso: string;
  resolved: boolean;
}

export interface AvailabilityResult {
  serviceId: string;
  slotStartIso: string;
  slotEndIso: string;
  effectiveCapacity: number;
  bottleneckResourceType: ResourceType | null;
  effectiveBookingMode: BookingMode;
  instantBookingAllowed: boolean;
  calendarHealthWarning: string | null;
  availableResourcesByType: Record<string, OperationalResource[]>;
}

function intervalsOverlap(aStartMs: number, aEndMs: number, bStartMs: number, bEndMs: number): boolean {
  return aStartMs < bEndMs && bStartMs < aEndMs;
}

/**
 * Checks whether a human resource (e.g. Anita or a shared instructor) has any conflict
 * across ANY organization in the marketplace for the requested window.
 */
export function findCrossBusinessConflicts(
  personUserId: string,
  slotStartIso: string,
  slotEndIso: string,
  allBusyIntervals: BusyInterval[],
  allResources: OperationalResource[],
  bufferBeforeMin = 0,
  bufferAfterMin = 0
): BusyInterval[] {
  const startMs = new Date(slotStartIso).getTime() - bufferBeforeMin * 60_000;
  const endMs = new Date(slotEndIso).getTime() + bufferAfterMin * 60_000;

  const personResourceIds = new Set(
    allResources.filter((r) => r.personUserId === personUserId).map((r) => r.id)
  );

  return allBusyIntervals.filter((interval) => {
    const matchesPerson =
      interval.personUserId === personUserId || personResourceIds.has(interval.resourceId);
    if (!matchesPerson) return false;
    const bStart = new Date(interval.startIso).getTime();
    const bEnd = new Date(interval.endIso).getTime();
    return intervalsOverlap(startMs, endMs, bStart, bEnd);
  });
}

/**
 * Computes true slot capacity by intersecting all required resource pools
 * (e.g., 5 instructors vs 3 motorcycles -> caps capacity strictly at 3),
 * active holds, external busy intervals, cross-business person locks, and calendar health.
 */
export function calculateSlotAvailability(params: {
  serviceId: string;
  organizationId: string;
  slotStartIso: string;
  slotEndIso: string;
  requirements: ServiceResourceRequirement[];
  resources: OperationalResource[];
  busyIntervals: BusyInterval[];
  activeHolds: BookingHold[];
  calendarConnections: ResourceCalendarConnection[];
  nowIso?: string;
}): AvailabilityResult {
  const nowMs = params.nowIso ? new Date(params.nowIso).getTime() : Date.now();
  const slotStartMs = new Date(params.slotStartIso).getTime();
  const slotEndMs = new Date(params.slotEndIso).getTime();

  const serviceReqs = params.requirements.filter((r) => r.serviceId === params.serviceId);
  const defaultMode: BookingMode = serviceReqs[0]?.bookingMode ?? "instant";

  // Build active hold busy intervals (ignore expired or released holds)
  const holdIntervals: BusyInterval[] = params.activeHolds
    .filter((h) => h.status === "active" && new Date(h.expiresAtIso).getTime() > nowMs)
    .flatMap((h) =>
      h.allocatedResourceIds.map((resId) => ({
        id: `hold-${h.id}-${resId}`,
        resourceId: resId,
        source: "booking_hold" as const,
        startIso: h.slotStartIso,
        endIso: h.slotEndIso,
      }))
    );

  const combinedBusy = [...params.busyIntervals, ...holdIntervals];
  const availableResourcesByType: Record<string, OperationalResource[]> = {};

  let minCapacity = Number.POSITIVE_INFINITY;
  let bottleneckResourceType: ResourceType | null = null;
  let calendarHealthWarning: string | null = null;
  let downgradeInstant = false;

  for (const req of serviceReqs) {
    const windowStartMs = slotStartMs - req.bufferMinutesBefore * 60_000;
    const windowEndMs = slotEndMs + req.bufferMinutesAfter * 60_000;

    const candidateResources = params.resources.filter(
      (res) =>
        res.organizationId === params.organizationId &&
        res.resourceType === req.resourceType &&
        res.status === "active"
    );

    const freeResources = candidateResources.filter((res) => {
      // Check direct resource busy intervals
      const directConflict = combinedBusy.some((b) => {
        if (b.resourceId !== res.id) return false;
        return intervalsOverlap(
          windowStartMs,
          windowEndMs,
          new Date(b.startIso).getTime(),
          new Date(b.endIso).getTime()
        );
      });
      if (directConflict) return false;

      // Check cross-business human conflict if this resource represents a person
      if (res.personUserId) {
        const crossConflicts = findCrossBusinessConflicts(
          res.personUserId,
          params.slotStartIso,
          params.slotEndIso,
          combinedBusy,
          params.resources,
          req.bufferMinutesBefore,
          req.bufferMinutesAfter
        );
        if (crossConflicts.length > 0) return false;
      }

      // Check calendar health if instant booking requires synced calendar
      if (req.requireHealthyCalendarForInstant) {
        const conn = params.calendarConnections.find((c) => c.resourceId === res.id);
        if (
          conn &&
          (conn.healthStatus === "reauthorization_required" ||
            conn.healthStatus === "stale" ||
            conn.healthStatus === "disconnected" ||
            conn.healthStatus === "token_expired" ||
            conn.healthStatus === "error")
        ) {
          downgradeInstant = true;
          calendarHealthWarning = `Calendar for ${res.displayName} is ${conn.healthStatus}; instant booking restricted to request_to_book.`;
        }
      }

      return true;
    });

    availableResourcesByType[req.resourceType] = freeResources;

    const totalPoolUnits = freeResources.reduce((acc, r) => acc + r.maxConcurrentCapacity, 0);
    const maxParticipantsForReq =
      req.quantityPerParticipant > 0
        ? Math.floor((totalPoolUnits - req.quantityPerBooking) / req.quantityPerParticipant)
        : totalPoolUnits >= req.quantityPerBooking
          ? 999
          : 0;

    const clamped = Math.max(0, maxParticipantsForReq);
    if (clamped < minCapacity) {
      minCapacity = clamped;
      bottleneckResourceType = req.resourceType;
    }
  }

  const effectiveCapacity = Number.isFinite(minCapacity) ? minCapacity : 0;
  const effectiveBookingMode: BookingMode =
    downgradeInstant && defaultMode === "instant" ? "request_to_book" : defaultMode;

  return {
    serviceId: params.serviceId,
    slotStartIso: params.slotStartIso,
    slotEndIso: params.slotEndIso,
    effectiveCapacity,
    bottleneckResourceType,
    effectiveBookingMode,
    instantBookingAllowed: effectiveBookingMode === "instant" && effectiveCapacity > 0,
    calendarHealthWarning,
    availableResourcesByType,
  };
}

/**
 * Stateful in-memory/DB-compatible Marketplace Operations Coordinator
 * handling atomic holds, concurrent race protection, late-payment recovery,
 * webhook idempotency, multi-provider rollback, QR check-in, and escalations.
 */
export class MarketplaceOperationsEngine {
  private holds: BookingHold[] = [];
  private processedWebhookKeys = new Set<string>();
  private tickets = new Map<string, QrTicketRecord>();
  private exceptions: OperationsExceptionItem[] = [];
  private outboxRetryQueue: Array<{ id: string; eventType: string; payload: Record<string, unknown>; status: "queued" | "sent" }> = [];

  seedHolds(holds: BookingHold[]) {
    this.holds.push(...holds);
  }

  seedTickets(tickets: QrTicketRecord[]) {
    for (const t of tickets) {
      this.tickets.set(t.ticketCode, t);
    }
  }

  getActiveHolds(): BookingHold[] {
    return this.holds;
  }

  getExceptions(): OperationsExceptionItem[] {
    return this.exceptions;
  }

  getOutboxRetryQueue() {
    return this.outboxRetryQueue;
  }

  /**
   * Atomically places a 10-minute checkout hold.
   * Guards against concurrent last-slot race conditions and duplicate idempotency keys.
   */
  createAtomicBookingHold(params: {
    idempotencyKey: string;
    serviceId: string;
    organizationId: string;
    slotStartIso: string;
    slotEndIso: string;
    participantsCount: number;
    customerReference: string;
    agreementVersionId: string;
    requirements: ServiceResourceRequirement[];
    resources: OperationalResource[];
    busyIntervals: BusyInterval[];
    calendarConnections: ResourceCalendarConnection[];
    holdMinutes?: number;
    nowIso?: string;
  }): { ok: true; hold: BookingHold } | { ok: false; reason: "insufficient_capacity" | "invalid_participants"; availableCapacity: number } {
    if (params.participantsCount < 1) {
      return { ok: false, reason: "invalid_participants", availableCapacity: 0 };
    }

    const existing = this.holds.find((h) => h.idempotencyKey === params.idempotencyKey);
    if (existing) {
      return { ok: true, hold: existing };
    }

    const nowMs = params.nowIso ? new Date(params.nowIso).getTime() : Date.now();
    const availability = calculateSlotAvailability({
      serviceId: params.serviceId,
      organizationId: params.organizationId,
      slotStartIso: params.slotStartIso,
      slotEndIso: params.slotEndIso,
      requirements: params.requirements,
      resources: params.resources,
      busyIntervals: params.busyIntervals,
      activeHolds: this.holds,
      calendarConnections: params.calendarConnections,
      nowIso: new Date(nowMs).toISOString(),
    });

    if (availability.effectiveCapacity < params.participantsCount) {
      return {
        ok: false,
        reason: "insufficient_capacity",
        availableCapacity: availability.effectiveCapacity,
      };
    }

    const allocatedResourceIds: string[] = [];
    const serviceReqs = params.requirements.filter((r) => r.serviceId === params.serviceId);
    for (const req of serviceReqs) {
      const needed = req.quantityPerBooking + req.quantityPerParticipant * params.participantsCount;
      const pool = availability.availableResourcesByType[req.resourceType] ?? [];
      for (let i = 0; i < Math.min(needed, pool.length); i++) {
        allocatedResourceIds.push(pool[i].id);
      }
    }

    const hold: BookingHold = {
      id: `hold-${this.holds.length + 1}-${Date.now()}`,
      serviceId: params.serviceId,
      organizationId: params.organizationId,
      slotStartIso: params.slotStartIso,
      slotEndIso: params.slotEndIso,
      participantsCount: params.participantsCount,
      allocatedResourceIds,
      customerReference: params.customerReference,
      status: "active",
      expiresAtIso: new Date(nowMs + (params.holdMinutes ?? 10) * 60_000).toISOString(),
      idempotencyKey: params.idempotencyKey,
      bookingMode: availability.effectiveBookingMode,
      agreementVersionId: params.agreementVersionId,
    };

    this.holds.push(hold);
    return { ok: true, hold };
  }

  /**
   * Multi-provider atomic package hold: if ANY component fails capacity,
   * all previously created component holds are rolled back immediately.
   */
  createMultiProviderPackageHold(
    components: Array<{
      idempotencyKey: string;
      serviceId: string;
      organizationId: string;
      slotStartIso: string;
      slotEndIso: string;
      participantsCount: number;
      customerReference: string;
      agreementVersionId: string;
    }>,
    context: {
      requirements: ServiceResourceRequirement[];
      resources: OperationalResource[];
      busyIntervals: BusyInterval[];
      calendarConnections: ResourceCalendarConnection[];
      nowIso?: string;
    }
  ): { ok: true; holds: BookingHold[] } | { ok: false; failedServiceId: string; rolledBackCount: number } {
    const acquired: BookingHold[] = [];

    for (const comp of components) {
      const res = this.createAtomicBookingHold({
        ...comp,
        ...context,
      });

      if (!res.ok) {
        for (const h of acquired) {
          h.status = "released";
        }
        return {
          ok: false,
          failedServiceId: comp.serviceId,
          rolledBackCount: acquired.length,
        };
      }
      acquired.push(res.hold);
    }

    return { ok: true, holds: acquired };
  }

  /**
   * Processes payment webhook idempotently.
   * If a hold expired before payment arrived, checks whether the slot is still free;
   * if free, re-acquires and confirms; if taken, flags refund_or_reschedule_required (no oversell).
   */
  processPaymentConfirmation(params: {
    webhookEventId: string;
    holdId: string;
    requirements: ServiceResourceRequirement[];
    resources: OperationalResource[];
    busyIntervals: BusyInterval[];
    calendarConnections: ResourceCalendarConnection[];
    nowIso?: string;
  }): {
    status: "confirmed" | "duplicate_ignored" | "recovered_expired_hold" | "refund_or_reschedule_required" | "hold_not_found";
    hold?: BookingHold;
  } {
    if (this.processedWebhookKeys.has(params.webhookEventId)) {
      return { status: "duplicate_ignored" };
    }
    this.processedWebhookKeys.add(params.webhookEventId);

    const hold = this.holds.find((h) => h.id === params.holdId);
    if (!hold) {
      return { status: "hold_not_found" };
    }

    const nowMs = params.nowIso ? new Date(params.nowIso).getTime() : Date.now();
    const isExpired = hold.status === "expired" || new Date(hold.expiresAtIso).getTime() <= nowMs;

    if (!isExpired && hold.status === "active") {
      hold.status = "converted";
      return { status: "confirmed", hold };
    }

    // Hold expired before payment settled: check real availability before confirming
    const availability = calculateSlotAvailability({
      serviceId: hold.serviceId,
      organizationId: hold.organizationId,
      slotStartIso: hold.slotStartIso,
      slotEndIso: hold.slotEndIso,
      requirements: params.requirements,
      resources: params.resources,
      busyIntervals: params.busyIntervals,
      activeHolds: this.holds.filter((h) => h.id !== hold.id),
      calendarConnections: params.calendarConnections,
      nowIso: new Date(nowMs).toISOString(),
    });

    if (availability.effectiveCapacity >= hold.participantsCount) {
      hold.status = "converted";
      return { status: "recovered_expired_hold", hold };
    }

    hold.status = "expired";
    this.exceptions.push({
      id: `exc-${this.exceptions.length + 1}`,
      severity: "critical",
      category: "expired_hold_payment",
      organizationId: hold.organizationId,
      bookingId: hold.id,
      messageEn: `Payment settled after hold expiration and slot ${hold.slotStartIso} is no longer available. Refund or reschedule required.`,
      messageEs: `El pago llegó tras expirar el hold y el cupo ${hold.slotStartIso} ya no está disponible. Requiere reembolso o reprogramación.`,
      createdAtIso: new Date(nowMs).toISOString(),
      resolved: false,
    });
    return { status: "refund_or_reschedule_required", hold };
  }

  /**
   * Generates individual QR tickets per participant so groups can check in partially.
   */
  issueParticipantTickets(params: {
    bookingId: string;
    organizationId: string;
    participants: Array<{ name: string; waiverSigned: boolean; weightVerified: boolean }>;
  }): QrTicketRecord[] {
    const created: QrTicketRecord[] = params.participants.map((p, idx) => {
      const code = `ROF-${params.bookingId}-P${idx + 1}`;
      const record: QrTicketRecord = {
        ticketCode: code,
        bookingId: params.bookingId,
        organizationId: params.organizationId,
        participantIndex: idx + 1,
        participantName: p.name,
        ticketStatus: "valid",
        checkedInAtIso: null,
        waiverSigned: p.waiverSigned,
        weightVerified: p.weightVerified,
      };
      this.tickets.set(code, record);
      return record;
    });
    return created;
  }

  /**
   * Atomic QR check-in validator:
   * - Rejects unknown, cancelled, expired, or wrong-provider tickets
   * - Rejects duplicate scans
   * - Rejects missing waiver or weight check
   * - Marks only the scanned participant as checked_in (supports partial group check-in)
   */
  validateAndConsumeQrTicket(params: {
    ticketCode: string;
    scannerOrganizationId: string;
    requireWaiver?: boolean;
    requireWeight?: boolean;
    nowIso?: string;
  }): {
    allowed: boolean;
    reason:
      | "checked_in_ok"
      | "not_found"
      | "cancelled"
      | "expired"
      | "duplicate_scan"
      | "wrong_organization"
      | "waiver_missing"
      | "weight_unverified";
    ticket?: QrTicketRecord;
  } {
    const ticket = this.tickets.get(params.ticketCode);
    if (!ticket) return { allowed: false, reason: "not_found" };
    if (ticket.organizationId !== params.scannerOrganizationId) {
      return { allowed: false, reason: "wrong_organization", ticket };
    }
    if (ticket.ticketStatus === "cancelled") {
      return { allowed: false, reason: "cancelled", ticket };
    }
    if (ticket.ticketStatus === "expired") {
      return { allowed: false, reason: "expired", ticket };
    }
    if (ticket.ticketStatus === "checked_in") {
      return { allowed: false, reason: "duplicate_scan", ticket };
    }
    if (params.requireWaiver && !ticket.waiverSigned) {
      return { allowed: false, reason: "waiver_missing", ticket };
    }
    if (params.requireWeight && !ticket.weightVerified) {
      return { allowed: false, reason: "weight_unverified", ticket };
    }

    ticket.ticketStatus = "checked_in";
    ticket.checkedInAtIso = params.nowIso ?? new Date().toISOString();
    return { allowed: true, reason: "checked_in_ok", ticket };
  }

  /**
   * Handles external calendar deletion safely: NEVER cancels the booking silently.
   * Instead creates an operational exception for Anita / provider admin.
   */
  handleExternalCalendarDeletion(params: {
    bookingId: string;
    organizationId: string;
    externalEventId: string;
    nowIso?: string;
  }): OperationsExceptionItem {
    const item: OperationsExceptionItem = {
      id: `exc-${this.exceptions.length + 1}`,
      severity: "high",
      category: "calendar_external_delete",
      organizationId: params.organizationId,
      bookingId: params.bookingId,
      messageEn: `External calendar event ${params.externalEventId} was deleted. Booking ${params.bookingId} remains active pending human review.`,
      messageEs: `Evento externo ${params.externalEventId} fue eliminado del calendario. La reserva ${params.bookingId} sigue activa pendiente de revisión humana.`,
      createdAtIso: params.nowIso ?? new Date().toISOString(),
      resolved: false,
    };
    this.exceptions.push(item);
    return item;
  }

  /**
   * Queues outbox events safely if GoHighLevel or WhatsApp API is temporarily unavailable,
   * preserving booking confirmation without data loss.
   */
  enqueueOutboxWithResilience(params: {
    eventType: string;
    organizationId: string;
    bookingId?: string;
    payload: Record<string, unknown>;
    ghlAvailable: boolean;
    nowIso?: string;
  }): { deliveredImmediately: boolean; queueStatus: "sent" | "queued" } {
    if (params.ghlAvailable) {
      this.outboxRetryQueue.push({
        id: `outbox-${this.outboxRetryQueue.length + 1}`,
        eventType: params.eventType,
        payload: params.payload,
        status: "sent",
      });
      return { deliveredImmediately: true, queueStatus: "sent" };
    }

    this.outboxRetryQueue.push({
      id: `outbox-${this.outboxRetryQueue.length + 1}`,
      eventType: params.eventType,
      payload: params.payload,
      status: "queued",
    });
    this.exceptions.push({
      id: `exc-${this.exceptions.length + 1}`,
      severity: "medium",
      category: "ghl_sync_queued",
      organizationId: params.organizationId,
      bookingId: params.bookingId,
      messageEn: `GHL outage detected; ${params.eventType} queued in outbox for automatic retry.`,
      messageEs: `Interrupción en GHL detectada; ${params.eventType} encolado en outbox para reintento automático.`,
      createdAtIso: params.nowIso ?? new Date().toISOString(),
      resolved: false,
    });
    return { deliveredImmediately: false, queueStatus: "queued" };
  }
}

/**
 * Evaluates provider assignment escalation tier based on minutes elapsed without response:
 * 0m -> notify | 15m -> reminder | 30m -> org admin alert | 60m -> Anita exception inbox.
 */
export function evaluateAssignmentEscalation(minutesSinceNotification: number): {
  level: 0 | 1 | 2 | 3;
  action: "initial_notify" | "provider_reminder" | "org_admin_alert" | "anita_exception_inbox";
} {
  if (minutesSinceNotification >= 60) {
    return { level: 3, action: "anita_exception_inbox" };
  }
  if (minutesSinceNotification >= 30) {
    return { level: 2, action: "org_admin_alert" };
  }
  if (minutesSinceNotification >= 15) {
    return { level: 1, action: "provider_reminder" };
  }
  return { level: 0, action: "initial_notify" };
}

/**
 * Validates human-authorized operational or weather disruption.
 * Enforces AGENTS.md rule: system never auto-authorizes takeoffs or safety clearances.
 */
export function declareOperationalDisruption(params: {
  organizationId: string;
  city: string;
  disruptionType: "weather_standby" | "pilot_unavailable" | "equipment_maintenance" | "airspace_closure" | "road_closure";
  humanAuthorizedBy: string;
  affectedBookingIds: string[];
}): {
  authorized: boolean;
  disruptionId: string;
  resolutionOptions: Array<"reschedule_free" | "credit_voucher" | "full_refund">;
  affectedCount: number;
} {
  if (!params.humanAuthorizedBy.trim()) {
    throw new Error("Human operational authorization is required for weather or safety disruptions.");
  }

  return {
    authorized: true,
    disruptionId: `disr-${Date.now()}`,
    resolutionOptions: ["reschedule_free", "credit_voucher", "full_refund"],
    affectedCount: params.affectedBookingIds.length,
  };
}

/**
 * Generates independent EN/ES notifications so an English-speaking customer and
 * a Spanish-speaking instructor/pilot receive native operational alerts for the same booking.
 */
export function buildBilingualOperationalNotifications(params: {
  bookingId: string;
  experienceTitle: string;
  slotLabel: string;
  customerName: string;
  customerLocale: Locale;
  providerName: string;
  providerLocale: Locale;
}): {
  customerNotification: { locale: Locale; title: string; body: string };
  providerNotification: { locale: Locale; title: string; body: string };
} {
  const customerNotification =
    params.customerLocale === "en"
      ? {
          locale: "en" as const,
          title: `Booking Confirmed — ${params.experienceTitle}`,
          body: `Hi ${params.customerName}, your Ride or Fly pass #${params.bookingId} is confirmed for ${params.slotLabel}. Show your QR code at check-in.`,
        }
      : {
          locale: "es" as const,
          title: `Reserva Confirmada — ${params.experienceTitle}`,
          body: `Hola ${params.customerName}, tu pase Ride or Fly #${params.bookingId} está confirmado para ${params.slotLabel}. Presenta tu código QR en check-in.`,
        };

  const providerNotification =
    params.providerLocale === "en"
      ? {
          locale: "en" as const,
          title: `New Assignment #${params.bookingId}`,
          body: `${params.providerName}, you are assigned to ${params.experienceTitle} (${params.slotLabel}) with ${params.customerName}. Please acknowledge in Provider OS.`,
        }
      : {
          locale: "es" as const,
          title: `Nueva Asignación #${params.bookingId}`,
          body: `${params.providerName}, tienes asignado ${params.experienceTitle} (${params.slotLabel}) con ${params.customerName}. Confirma tu disponibilidad en Provider OS.`,
        };

  return { customerNotification, providerNotification };
}

export interface AnitaSetupChecklistItem {
  id: string;
  number: string;
  titleEn: string;
  titleEs: string;
  owner: "requires_anita" | "requires_partner" | "requires_alpha_vision" | "requires_external_approval" | "verified";
  detailEn: string;
  detailEs: string;
}

export const ANITA_SETUP_CHECKLIST: AnitaSetupChecklistItem[] = [
  { id: "setup-01", number: "01", titleEn: "Official Business Legal Information", titleEs: "Información legal oficial", owner: "requires_anita", detailEn: "RUT, NIT/legal entity name, billing email and Colombian terms.", detailEs: "RUT, razón social/NIT, correo de facturación y términos en Colombia." },
  { id: "setup-02", number: "02", titleEn: "Official Custom Domain & DNS", titleEs: "Dominio oficial y DNS", owner: "requires_anita", detailEn: "Point official domain (e.g. rideorfly.co) to Vercel & GHL.", detailEs: "Apuntar dominio oficial (ej. rideorfly.co) hacia Vercel y GHL." },
  { id: "setup-03", number: "03", titleEn: "Official WhatsApp Business Number", titleEs: "Número oficial WhatsApp Business", owner: "requires_external_approval", detailEn: "Meta WABA verification and template approval.", detailEs: "Verificación Meta WABA y aprobación de plantillas." },
  { id: "setup-04", number: "04", titleEn: "Wompi Live Payment Credentials", titleEs: "Credenciales Wompi en vivo", owner: "requires_anita", detailEn: "Production public/private keys & webhook secret for COP checkout.", detailEs: "Llaves pública/privada de producción y secreto webhook para pagos en COP." },
  { id: "setup-05", number: "05", titleEn: "Whop Live Split-Payment Keys", titleEs: "Llaves Whop en vivo para comisiones", owner: "requires_anita", detailEn: "Connect Whop company & payout split accounts.", detailEs: "Conectar cuenta Whop y distribución automática de comisiones." },
  { id: "setup-06", number: "06", titleEn: "Google Calendar OAuth Credentials", titleEs: "Credenciales OAuth Google Calendar", owner: "requires_alpha_vision", detailEn: "Add GOOGLE_CLIENT_ID & GOOGLE_CLIENT_SECRET in Vercel.", detailEs: "Configurar GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET en Vercel." },
  { id: "setup-07", number: "07", titleEn: "Microsoft 365 Calendar App (Optional)", titleEs: "App Calendario Microsoft 365 (Opcional)", owner: "requires_alpha_vision", detailEn: "Azure AD Graph app for partners using Outlook.", detailEs: "App Azure AD Graph para aliados que usen Outlook." },
  { id: "setup-08", number: "08", titleEn: "Anita's Personal & Business Calendars", titleEs: "Calendarios personales y de negocios de Anita", owner: "requires_anita", detailEn: "Connect Anita's primary calendar to enable Cross-Business Conflict Guard.", detailEs: "Conectar calendario de Anita para activar el bloqueo cruzado entre negocios." },
  { id: "setup-09", number: "09", titleEn: "Pilot & Instructor Calendar Onboarding", titleEs: "Conexión de calendarios de pilotos e instructores", owner: "requires_partner", detailEn: "Each pilot/instructor authorizes read/write calendar sync.", detailEs: "Cada piloto o instructor autoriza la sincronización de su calendario." },
  { id: "setup-10", number: "10", titleEn: "Final Commercial Pricing & Commissions", titleEs: "Tarifas finales y comisiones comerciales", owner: "requires_anita", detailEn: "Confirm real COP/USD prices and Ride or Fly / Alpha Vision % per partner.", detailEs: "Confirmar tarifas reales en COP/USD y % Ride or Fly / Alpha Vision por aliado." },
  { id: "setup-11", number: "11", titleEn: "Execute SQL Migrations in Supabase", titleEs: "Ejecutar migraciones SQL en Supabase", owner: "requires_alpha_vision", detailEn: "Run 202612030001 and 202612030002 in Supabase SQL Editor.", detailEs: "Ejecutar 202612030001 y 202612030002 en el Editor SQL de Supabase." },
  { id: "setup-12", number: "12", titleEn: "Seed Real Admin & Staff Accounts", titleEs: "Crear cuentas reales de Admin y Staff", owner: "requires_alpha_vision", detailEn: "Create Supabase Auth accounts and enable NEXT_PUBLIC_APP_ENV=production.", detailEs: "Crear cuentas Supabase Auth y activar NEXT_PUBLIC_APP_ENV=production." },
  { id: "setup-13", number: "13", titleEn: "Verify GoHighLevel Pipeline & AI Bot", titleEs: "Verificar Pipeline y Bot IA en GoHighLevel", owner: "verified", detailEn: "Location nSi7gzoDrZ5H3cw76kkC connected & live contact upsert verified.", detailEs: "Location nSi7gzoDrZ5H3cw76kkC conectada y upsert en vivo verificado." },
  { id: "setup-14", number: "14", titleEn: "Verify n8n Production Dispatcher", titleEs: "Verificar Dispatcher de Producción n8n", owner: "verified", detailEn: "Workflow EJUMDPI1afEehiBR active & verified.", detailEs: "Workflow EJUMDPI1afEehiBR activo y verificado." },
  { id: "setup-15", number: "15", titleEn: "Partner Aviation & Moto Compliance Docs", titleEs: "Documentos aeronáuticos y pólizas de aliados", owner: "requires_partner", detailEn: "Pilots & academies upload licenses, RNT, and insurance.", detailEs: "Pilotos y academias suben licencias, RNT y pólizas vigentes." },
  { id: "setup-16", number: "16", titleEn: "Final End-to-End Live Test Booking", titleEs: "Prueba final en vivo punta a punta", owner: "requires_anita", detailEn: "Run 1 real COP/USD booking through checkout, QR scan, and payout.", detailEs: "Ejecutar 1 reserva real pasando por pago, escaneo QR y liquidación." },
];
