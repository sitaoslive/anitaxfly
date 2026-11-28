import { describe, it, expect } from 'vitest';
import {
  CustomerJourneyOrchestrator,
  JourneyUser,
} from './customer-journey-orchestrator';

describe('Customer Journey Orchestrator — Real End-to-End Scenarios', () => {
  const customer: JourneyUser = {
    id: 'user_camilo_01',
    name: 'Camilo Rodríguez',
    role: 'customer',
    email: 'camilo@example.com',
    phone: '+573001234567',
  };

  const pilot: JourneyUser = {
    id: 'pilot_mateo_01',
    name: 'Mateo González',
    role: 'pilot',
    email: 'mateo.pilot@skyfly.co',
    phone: '+573109876543',
  };

  const anita: JourneyUser = {
    id: 'anita_founder_01',
    name: 'Anita',
    role: 'founder',
    email: 'anita@rideorfly.com',
    phone: '+573009998877',
  };

  const instructor: JourneyUser = {
    id: 'instructor_daniela_01',
    name: 'Daniela Herrera',
    role: 'instructor',
    email: 'daniela@ceroacien.co',
    phone: '+573114445566',
  };

  const guide: JourneyUser = {
    id: 'guide_esteban_01',
    name: 'Esteban Silva',
    role: 'tour_guide',
    email: 'esteban@rideorfly.com',
    phone: '+573205556677',
  };

  const brand: JourneyUser = {
    id: 'brand_ktm_col',
    name: 'KTM Colombia Oficial',
    role: 'brand_rep',
    email: 'ventas@ktm.co',
    phone: '+573158889900',
  };

  describe('Scenario 1: Complete 13-Step Paragliding Reservation (Skyfly)', () => {
    it('executes real 13-step flight journey from discovery to review with distinct actors', () => {
      const orchestrator = new CustomerJourneyOrchestrator();

      const result = orchestrator.runParaglidingJourney({
        customer,
        pilot,
        anita,
        slotDateTime: '2026-12-05T10:00:00Z',
        includeMedia: true,
        passengerWeightKg: 74,
      });

      expect(result.stepsCompleted).toBe(13);
      expect(result.context.bookingId).toBeDefined();
      expect(result.context.status).toBe('completed');
      expect(result.context.totalGrossCop).toBe(310000); // 250k base + 60k media
      expect(result.context.healthWaiverSigned).toBe(true);
      expect(result.context.pilotSafetyCleared).toBe(true);
      expect(result.context.checkedIn).toBe(true);
      expect(result.context.flightCompleted).toBe(true);
      expect(result.context.mediaDelivered).toBe(true);
      expect(result.context.passportPointsCredited).toBe(310);
      expect(result.context.settled).toBe(true);
      expect(result.context.reviewSubmitted?.rating).toBe(5);
      expect(result.context.upsellRecommended).toContain('Cero a Cien');

      // Ledger integrity check
      const ledger = orchestrator.getLedger();
      expect(ledger.verifyLedgerIntegrity().isValid).toBe(true);
      expect(ledger.getEntries().length).toBe(1);
    });

    it('rejects flight if passenger weight violates aviation safety limits', () => {
      const orchestrator = new CustomerJourneyOrchestrator();

      expect(() => {
        orchestrator.runParaglidingJourney({
          customer,
          pilot,
          anita,
          slotDateTime: '2026-12-05T10:00:00Z',
          includeMedia: false,
          passengerWeightKg: 130, // Exceeds 115kg max safety limit
        });
      }).toThrow('fuera de límites de seguridad aérea');
    });
  });

  describe('Scenario 2: Motorcycle Course Journey (Cero a Cien)', () => {
    it('manages course registration, instructor bike assignment, and module completion', () => {
      const orchestrator = new CustomerJourneyOrchestrator();

      const result = orchestrator.runMotorcycleCourseJourney({
        student: customer,
        instructor,
        courseId: 'cero_a_cien_basico',
        level: 'Sin experiencia',
      });

      expect(result.studentName).toBe('Camilo Rodríguez');
      expect(result.instructorName).toBe('Daniela Herrera');
      expect(result.bikeAssigned).toContain('Yamaha XTZ');
      expect(result.modulesCompleted.length).toBe(3);
      expect(result.passportBadgeUnlocked).toBe('Rider Level 1');
      expect(result.settlementConfirmed).toBe(true);
    });
  });

  describe('Scenario 3: Guided Adventure Tour Journey', () => {
    it('manages group tour capacity, GPS route dispatch, and emergency protocols', () => {
      const orchestrator = new CustomerJourneyOrchestrator();
      const riders = [
        customer,
        { ...customer, id: 'user_rider_2', name: 'Laura Gómez' },
        { ...customer, id: 'user_rider_3', name: 'Felipe Mora' },
      ];

      const result = orchestrator.runTourJourney({
        guide,
        participants: riders,
        routeTitle: 'Ruta Off-Road Cañón del Chicamocha',
      });

      expect(result.ridersCount).toBe(3);
      expect(result.emergencyProtocolActive).toBe(true);
      expect(result.gpsBeaconDispatched).toBe(true);
      expect(result.status).toBe('completed');
    });
  });

  describe('Scenario 4: Third-Party Provider Booking & Commission Split', () => {
    it('applies correct dual commission for marketplace (18%) vs direct (8%) bookings', () => {
      const orchestrator = new CustomerJourneyOrchestrator();

      // Marketplace booking: 18% commission
      const mktResult = orchestrator.runThirdPartyProviderJourney({
        customer,
        provider: pilot,
        bookingType: 'marketplace',
        grossPriceCop: 300000,
      });

      expect(mktResult.commissionPercent).toBe(18);
      expect(mktResult.platformCommissionCop).toBe(54000);
      expect(mktResult.providerPayoutCop).toBe(246000);

      // Direct booking: 8% commission
      const directResult = orchestrator.runThirdPartyProviderJourney({
        customer,
        provider: pilot,
        bookingType: 'direct',
        grossPriceCop: 300000,
      });

      expect(directResult.commissionPercent).toBe(8);
      expect(directResult.platformCommissionCop).toBe(24000);
      expect(directResult.providerPayoutCop).toBe(276000);
    });
  });

  describe('Scenario 5: Brand Merchandise Order & Inventory Decrement', () => {
    it('processes merchandise purchase, decrements stock, and generates shipping tracking', () => {
      const orchestrator = new CustomerJourneyOrchestrator();

      const result = orchestrator.runBrandProductOrder({
        customer,
        brand,
        productTitle: 'Casco Adventure Dual Sport Carbon',
        unitPriceCop: 850000,
        initialStock: 5,
      });

      expect(result.remainingStock).toBe(4);
      expect(result.brandPayoutCop).toBe(748000); // 850k minus 12% sales commission ($102.000)
      expect(result.shippingTrackingNumber).toContain('ENVIA_COL_');
    });
  });

  describe('Scenario 6: Sponsorship Campaign Lifecycle', () => {
    it('registers advertising campaigns with budgets and active platform placements', () => {
      const orchestrator = new CustomerJourneyOrchestrator();

      const result = orchestrator.runSponsorshipCampaign({
        sponsor: brand,
        campaignTitle: 'KTM 390 Adventure Launch 2027',
        budgetCop: 5000000,
      });

      expect(result.budgetAllocatedCop).toBe(5000000);
      expect(result.activePlacements.length).toBe(2);
      expect(result.status).toBe('active');
    });
  });

  describe('Scenario 7: Club Membership Subscription', () => {
    it('activates Club membership and 15% discount privilege', () => {
      const orchestrator = new CustomerJourneyOrchestrator();

      const result = orchestrator.runClubMembershipJourney({
        customer,
        tier: 'Aviator',
        monthlyFeeCop: 49900,
      });

      expect(result.tier).toBe('Aviator');
      expect(result.discountPrivilegePct).toBe(15);
      expect(result.whopMembershipActive).toBe(true);
    });
  });

  describe('Scenario 8 & 9: Weather Reschedule & Full Cancellation Refund', () => {
    it('reschedules at zero cost on weather pause, and executes symmetric financial refund on cancellation', () => {
      const orchestrator = new CustomerJourneyOrchestrator();

      // 1. Initial Booking
      const flight = orchestrator.runParaglidingJourney({
        customer,
        pilot,
        anita,
        slotDateTime: '2026-12-05T10:00:00Z',
        includeMedia: false,
        passengerWeightKg: 70,
      });

      // 2. Weather Pause Reschedule
      const reschedule = orchestrator.runWeatherReschedule(flight.context, '2026-12-06T10:00:00Z');
      expect(reschedule.cancellationFeeCop).toBe(0);
      expect(reschedule.customerPenaltyCop).toBe(0);
      expect(reschedule.status).toBe('rescheduled');

      // 3. Customer Cancellation & Refund
      const refund = orchestrator.runCancellationAndRefund(flight.context, 'Cliente no puede asistir en nueva fecha');
      expect(refund.status).toBe('refunded');
      expect(refund.amountRefundedCop).toBe(250000);
      expect(refund.reversedAlphaVisionCop).toBeGreaterThan(0);
      expect(refund.reversedRideOrFlyCop).toBeGreaterThan(0);

      // Verify that ledger is still cryptographically intact after refund
      expect(orchestrator.getLedger().verifyLedgerIntegrity().isValid).toBe(true);
    });
  });
});
