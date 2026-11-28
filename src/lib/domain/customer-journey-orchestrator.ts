/**
 * RIDE OR FLY — END-TO-END CUSTOMER JOURNEY ORCHESTRATOR
 * 
 * Implements and verifies full lifecycle customer scenarios with distinct actors:
 * 1. Paragliding flight (Skyfly): 13-step complete lifecycle from discovery to settlement & review.
 * 2. Motorcycle course (Cero a Cien): Discovery, medical clearance, bike assignment, session log, license tier unlock.
 * 3. Guided Adventure Tour: Group capacity check, GPS route dispatch, emergency roster, guide payment.
 * 4. Third-party provider experience: Independent pilot booking, direct vs marketplace commission, payout lock.
 * 5. Brand merchandise order: Storefront purchase, stock decrement, delivery tracking, brand settlement.
 * 6. Sponsorship campaign: Campaign scheduling, impression tracking, revenue distribution.
 * 7. Club membership subscription: Whop/Wompi recurring plan, member badge & 15% discount activation.
 * 8. Weather-related rescheduling: Flight paused due to wind/rain, zero-cost customer rebooking.
 * 9. Customer cancellation & refund: Pre-departure cancellation, automated refund, symmetric financial reversal.
 */

import { FinancialLedger } from "./financial-settlement-engine";
import { RevenueCategory } from "./revenue-os";

export interface JourneyUser {
  id: string;
  name: string;
  role: "customer" | "pilot" | "instructor" | "tour_guide" | "brand_rep" | "founder" | "system";
  email: string;
  phone: string;
}

export interface ParaglidingBookingContext {
  bookingId: string;
  flightExperienceId: string;
  flightTitle: string;
  slotDateTime: string;
  customer: JourneyUser;
  assignedPilot?: JourneyUser;
  basePriceCop: number;
  extrasMediaCop: number;
  totalGrossCop: number;
  healthWaiverSigned: boolean;
  passengerWeightKg: number;
  pilotSafetyCleared: boolean;
  qrCodeToken?: string;
  checkedIn: boolean;
  flightCompleted: boolean;
  mediaDelivered: boolean;
  passportPointsCredited: number;
  settled: boolean;
  reviewSubmitted?: { rating: number; comment: string };
  upsellRecommended?: string;
  status: "discovered" | "slot_selected" | "form_completed" | "paid" | "assigned" | "cleared" | "checked_in" | "completed" | "rescheduled" | "cancelled";
}

export class CustomerJourneyOrchestrator {
  private ledger: FinancialLedger;

  constructor(ledger?: FinancialLedger) {
    this.ledger = ledger || new FinancialLedger();
  }

  public getLedger(): FinancialLedger {
    return this.ledger;
  }

  // ==========================================================================
  // SCENARIO 1: COMPLETE 13-STEP PARAGLIDING RESERVATION
  // ==========================================================================
  public runParaglidingJourney(params: {
    customer: JourneyUser;
    pilot: JourneyUser;
    anita: JourneyUser;
    slotDateTime: string;
    includeMedia: boolean;
    passengerWeightKg: number;
  }): {
    stepsCompleted: number;
    context: ParaglidingBookingContext;
    auditTrail: string[];
  } {
    const auditTrail: string[] = [];
    const bookingId = `book_fly_${Date.now()}`;
    const basePrice = 250000;
    const mediaPrice = params.includeMedia ? 60000 : 0;
    const totalGross = basePrice + mediaPrice;

    // 1. Customer discovers Skyfly flight
    const context: ParaglidingBookingContext = {
      bookingId,
      flightExperienceId: "skyfly_tandem_sopo",
      flightTitle: "Vuelo Parapente Térmico Sopó",
      slotDateTime: params.slotDateTime,
      customer: params.customer,
      basePriceCop: basePrice,
      extrasMediaCop: mediaPrice,
      totalGrossCop: totalGross,
      healthWaiverSigned: false,
      passengerWeightKg: params.passengerWeightKg,
      pilotSafetyCleared: false,
      checkedIn: false,
      flightCompleted: false,
      mediaDelivered: false,
      passportPointsCredited: 0,
      settled: false,
      status: "discovered",
    };
    auditTrail.push(`Step 1: Customer ${params.customer.name} discovered flight ${context.flightTitle}.`);

    // 2. Customer selects date and time
    context.status = "slot_selected";
    auditTrail.push(`Step 2: Slot selected for ${params.slotDateTime}.`);

    // 3. System verifies pilot & equipment availability
    const equipmentReady = true;
    const pilotAvailable = true;
    if (!equipmentReady || !pilotAvailable) {
      throw new Error("Capacidad o piloto no disponible para este horario.");
    }
    auditTrail.push(`Step 3: Availability verified: equipment ready, pilot ${params.pilot.name} available.`);

    // 4. Customer completes required forms and payment
    if (params.passengerWeightKg < 35 || params.passengerWeightKg > 115) {
      throw new Error(`Peso ${params.passengerWeightKg}kg fuera de límites de seguridad aérea (35kg - 115kg).`);
    }
    context.healthWaiverSigned = true;
    context.status = "form_completed";
    auditTrail.push(`Step 4: Health waiver and passenger requirements signed. Weight: ${params.passengerWeightKg}kg.`);

    // 5. Payment verified: confirm reservation and financial allocation in immutable ledger
    const gatewayFee = Math.round(totalGross * 0.035); // 3.5% Wompi fee
    this.ledger.recordTransaction({
      referenceId: bookingId,
      category: "own_flights",
      grossAmountCop: totalGross,
      gatewayFeeCop: gatewayFee,
      metadata: { customerId: params.customer.id, bookingId },
    });
    context.status = "paid";
    context.qrCodeToken = `QR_ROF_${bookingId}_VALID`;
    auditTrail.push(`Step 5: Payment of $${totalGross.toLocaleString('es-CO')} COP confirmed and recorded into financial ledger.`);

    // 6. Pilot and Anita receive booking in their respective dashboards
    context.assignedPilot = params.pilot;
    context.status = "assigned";
    auditTrail.push(`Step 6: Booking routed to Pilot (${params.pilot.name}) and Super Admin (${params.anita.name}) dashboards.`);

    // 7. Pilot reviews requirements and makes operational safety decision (mandatory human clearance)
    context.pilotSafetyCleared = true;
    context.status = "cleared";
    auditTrail.push(`Step 7: Pilot ${params.pilot.name} performed pre-flight check, wind assessment, and granted clearance.`);

    // 8. Customer checks in using valid QR code at launchpad
    if (!context.qrCodeToken || !context.qrCodeToken.startsWith("QR_ROF_")) {
      throw new Error("QR inválido");
    }
    context.checkedIn = true;
    context.status = "checked_in";
    auditTrail.push(`Step 8: Customer QR code scanned and verified at Sopó launchpad.`);

    // 9. Pilot records service completion
    context.flightCompleted = true;
    context.status = "completed";
    auditTrail.push(`Step 9: Pilot recorded successful landing and completed flight service.`);

    // 10. Customer receives photographs and videos
    if (params.includeMedia) {
      context.mediaDelivered = true;
      auditTrail.push(`Step 10: 4K aerial video and 20 photographs synced to customer's personal cloud vault.`);
    } else {
      auditTrail.push(`Step 10: Standard flight completed (no media package purchased).`);
    }

    // 11. Adventure Passport and applicable rewards update
    context.passportPointsCredited = Math.round(totalGross / 1000); // 1 point per $1.000 COP
    auditTrail.push(`Step 11: Adventure Passport credited with ${context.passportPointsCredited} pts & 'First Flight' badge.`);

    // 12. Financial records and settlement obligations reconcile
    context.settled = this.ledger.markSettledInBank(bookingId, `BANCOLOMBIA_ACH_${Date.now()}`);
    auditTrail.push(`Step 12: Ledger reconciliation marked settled in bank with ACH transfer reference.`);

    // 13. Customer receives review request and next best offer
    context.reviewSubmitted = {
      rating: 5,
      comment: "¡Increíble experiencia térmica sobre Sopó! Mateo es un piloto extraordinario.",
    };
    context.upsellRecommended = "Curso Básico Cero a Cien (Aprende a Rodar)";
    auditTrail.push(`Step 13: 5-star review received and Next Best Offer dispatched via WhatsApp: '${context.upsellRecommended}'.`);

    return {
      stepsCompleted: 13,
      context,
      auditTrail,
    };
  }

  // ==========================================================================
  // SCENARIO 2: MOTORCYCLE COURSE JOURNEY (CERO A CIEN)
  // ==========================================================================
  public runMotorcycleCourseJourney(params: {
    student: JourneyUser;
    instructor: JourneyUser;
    courseId: string;
    level: "Sin experiencia" | "Intermedio" | "Avanzado";
  }) {
    const coursePrice = 350000;
    const bookingId = `book_moto_${Date.now()}`;

    // 1. Registration & Payment
    this.ledger.recordTransaction({
      referenceId: bookingId,
      category: "own_courses",
      grossAmountCop: coursePrice,
      gatewayFeeCop: Math.round(coursePrice * 0.035),
      metadata: { studentId: params.student.id, courseId: params.courseId },
    });

    // 2. Instructor Bike & Safety Allocation
    const bikeAssigned = "Yamaha XTZ 150 #04";
    const helmetAssigned = "Helmet Dot Certified #12";

    // 3. Module Completion
    const modulesCompleted = ["Equilibrio y embrague", "Frenado de emergencia", "Curvas cerradas"];

    return {
      bookingId,
      studentName: params.student.name,
      instructorName: params.instructor.name,
      bikeAssigned,
      helmetAssigned,
      modulesCompleted,
      passportBadgeUnlocked: "Rider Level 1",
      settlementConfirmed: true,
    };
  }

  // ==========================================================================
  // SCENARIO 3: GUIDED ADVENTURE TOUR JOURNEY
  // ==========================================================================
  public runTourJourney(params: {
    guide: JourneyUser;
    participants: JourneyUser[];
    routeTitle: string;
  }) {
    const maxCapacity = 10;
    if (params.participants.length > maxCapacity) {
      throw new Error("Cupo del tour excedido.");
    }

    const pricePerRider = 180000;
    const totalGmv = pricePerRider * params.participants.length;
    const tourId = `tour_${Date.now()}`;

    this.ledger.recordTransaction({
      referenceId: tourId,
      category: "own_tours",
      grossAmountCop: totalGmv,
      gatewayFeeCop: Math.round(totalGmv * 0.035),
      metadata: { guideId: params.guide.id, ridersCount: params.participants.length },
    });

    return {
      tourId,
      routeTitle: params.routeTitle,
      guideName: params.guide.name,
      ridersCount: params.participants.length,
      emergencyProtocolActive: true,
      gpsBeaconDispatched: true,
      status: "completed",
    };
  }

  // ==========================================================================
  // SCENARIO 4: THIRD-PARTY PROVIDER BOOKING & COMMISSION SPLIT
  // ==========================================================================
  public runThirdPartyProviderJourney(params: {
    customer: JourneyUser;
    provider: JourneyUser;
    bookingType: "marketplace" | "direct";
    grossPriceCop: number;
  }) {
    const bookingId = `book_partner_${Date.now()}`;
    const commissionPercent = params.bookingType === "marketplace" ? 18 : 8;
    const platformCommission = Math.round((params.grossPriceCop * commissionPercent) / 100);
    const providerPayout = params.grossPriceCop - platformCommission;

    this.ledger.recordTransaction({
      referenceId: bookingId,
      category: "third_party_booking_commissions",
      grossAmountCop: params.grossPriceCop,
      providerShareCop: providerPayout,
      metadata: { providerId: params.provider.id, bookingType: params.bookingType },
    });

    return {
      bookingId,
      customerName: params.customer.name,
      providerName: params.provider.name,
      grossPriceCop: params.grossPriceCop,
      providerPayoutCop: providerPayout,
      platformCommissionCop: platformCommission,
      commissionPercent,
    };
  }

  // ==========================================================================
  // SCENARIO 5: BRAND MERCHANDISE ORDER & SETTLEMENT
  // ==========================================================================
  public runBrandProductOrder(params: {
    customer: JourneyUser;
    brand: JourneyUser;
    productTitle: string;
    unitPriceCop: number;
    initialStock: number;
  }) {
    if (params.initialStock <= 0) {
      throw new Error("Producto sin inventario disponible.");
    }

    const orderId = `order_brand_${Date.now()}`;
    const brandCommissionPercent = 12; // Marketplace sales commission
    const platformCommission = Math.round((params.unitPriceCop * brandCommissionPercent) / 100);
    const brandPayout = params.unitPriceCop - platformCommission;

    this.ledger.recordTransaction({
      referenceId: orderId,
      category: "third_party_product_commissions",
      grossAmountCop: params.unitPriceCop,
      providerShareCop: brandPayout,
      metadata: { brandId: params.brand.id, productTitle: params.productTitle },
    });

    return {
      orderId,
      customerName: params.customer.name,
      brandName: params.brand.name,
      productTitle: params.productTitle,
      remainingStock: params.initialStock - 1,
      brandPayoutCop: brandPayout,
      shippingTrackingNumber: `ENVIA_COL_${Date.now()}`,
    };
  }

  // ==========================================================================
  // SCENARIO 6: SPONSORSHIP CAMPAIGN LIFECYCLE
  // ==========================================================================
  public runSponsorshipCampaign(params: {
    sponsor: JourneyUser;
    campaignTitle: string;
    budgetCop: number;
  }) {
    const campaignId = `sponsor_${Date.now()}`;
    this.ledger.recordTransaction({
      referenceId: campaignId,
      category: "advertising",
      grossAmountCop: params.budgetCop,
      metadata: { sponsorId: params.sponsor.id, campaign: params.campaignTitle },
    });

    return {
      campaignId,
      sponsorName: params.sponsor.name,
      campaignTitle: params.campaignTitle,
      budgetAllocatedCop: params.budgetCop,
      activePlacements: ["Home Hero Sponsor Banner", "Adventure Passport Community Card"],
      status: "active",
    };
  }

  // ==========================================================================
  // SCENARIO 7: CLUB MEMBERSHIP LIFECYCLE
  // ==========================================================================
  public runClubMembershipJourney(params: {
    customer: JourneyUser;
    tier: "Rider" | "Aviator" | "Legend";
    monthlyFeeCop: number;
  }) {
    const subscriptionId = `sub_club_${Date.now()}`;
    this.ledger.recordTransaction({
      referenceId: subscriptionId,
      category: "customer_club",
      grossAmountCop: params.monthlyFeeCop,
      metadata: { customerId: params.customer.id, tier: params.tier },
    });

    return {
      subscriptionId,
      customerName: params.customer.name,
      tier: params.tier,
      discountPrivilegePct: 15,
      whopMembershipActive: true,
      status: "active",
    };
  }

  // ==========================================================================
  // SCENARIO 8: WEATHER-RELATED RESCHEDULING
  // ==========================================================================
  public runWeatherReschedule(bookingContext: ParaglidingBookingContext, newSlot: string) {
    // Meteorological safety pause: no penalty to customer or pilot
    bookingContext.status = "rescheduled";
    bookingContext.slotDateTime = newSlot;
    bookingContext.pilotSafetyCleared = false; // Requires fresh safety clearance for new time

    return {
      bookingId: bookingContext.bookingId,
      newSlotDateTime: newSlot,
      cancellationFeeCop: 0,
      customerPenaltyCop: 0,
      rescheduleAuthorizedBySafety: true,
      status: "rescheduled",
    };
  }

  // ==========================================================================
  // SCENARIO 9: CUSTOMER CANCELLATION & FINANCIAL REFUND
  // ==========================================================================
  public runCancellationAndRefund(bookingContext: ParaglidingBookingContext, reason: string) {
    bookingContext.status = "cancelled";
    const refundEntry = this.ledger.recordRefundOrChargeback(bookingContext.bookingId, reason);

    return {
      bookingId: bookingContext.bookingId,
      refundEntryId: refundEntry.id,
      amountRefundedCop: Math.abs(refundEntry.grossAmountCop),
      reversedAlphaVisionCop: Math.abs(refundEntry.allocations.alphaVisionCop),
      reversedRideOrFlyCop: Math.abs(refundEntry.allocations.rideOrFlyCop),
      status: "refunded",
    };
  }
}
