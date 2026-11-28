import { describe, it, expect } from 'vitest';
import {
  validateAdministrativeEdit,
  executePermanentSave,
  calculatePropagatedPrice,
  resolveBookingPricing,
  AdministrativeEditInput,
  HistoricalBookingRecord,
} from './universal-business-persistence';

describe('Universal Business Studio - Anita Business Control & Persistence Engine', () => {
  describe('8 Business Domains Validation (validateAdministrativeEdit)', () => {
    it('1. Website & Branding: Founder can edit hero and brand settings', () => {
      const input: AdministrativeEditInput = {
        area: 'website_branding',
        entityId: 'site_header',
        field: 'heroHeadline',
        previousValue: 'Aventura y Vuelo',
        newValue: 'Vive la Aventura Extrema en Dos Ruedas y en el Aire',
        actor: {
          userId: 'anita_founder_01',
          role: 'founder',
        },
      };

      const result = validateAdministrativeEdit(input);
      expect(result.isValid).toBe(true);
      expect(result.ruleApplied).toBe('VALIDATED_WEBSITE_BRANDING');
    });

    it('2. Experiences: Validates positive base price and rejects zero/negative amounts', () => {
      const validExperienceEdit: AdministrativeEditInput = {
        area: 'experiences',
        entityId: 'exp_skyfly_tandem',
        field: 'basePriceCop',
        previousValue: 250000,
        newValue: 280000,
        actor: {
          userId: 'anita_super_01',
          role: 'super_admin',
        },
      };

      const validResult = validateAdministrativeEdit(validExperienceEdit);
      expect(validResult.isValid).toBe(true);

      const invalidExperienceEdit: AdministrativeEditInput = {
        ...validExperienceEdit,
        newValue: -50000,
      };

      const invalidResult = validateAdministrativeEdit(invalidExperienceEdit);
      expect(invalidResult.isValid).toBe(false);
      expect(invalidResult.error).toContain('El precio debe ser un número positivo mayor a 0 COP');
      expect(invalidResult.ruleApplied).toBe('POSITIVE_PRICE_INVARIANT');
    });

    it('3. Commercial Rules: Allows Founder or Finance Admin to update commercial terms', () => {
      const financeEdit: AdministrativeEditInput = {
        area: 'commercial_rules',
        entityId: 'rule_pilot_commission',
        field: 'priceCop',
        previousValue: 20000,
        newValue: 25000,
        actor: {
          userId: 'finance_lead',
          role: 'finance_admin',
        },
      };

      const result = validateAdministrativeEdit(financeEdit);
      expect(result.isValid).toBe(true);
      expect(result.ruleApplied).toBe('VALIDATED_COMMERCIAL_RULES');
    });

    it('4. Operations: Invariant rejects automated takeoff approvals (mandatory human verification)', () => {
      const prohibitedTakeoffEdit: AdministrativeEditInput = {
        area: 'operations',
        entityId: 'ops_flight_sopo',
        field: 'autoTakeoffApproval',
        previousValue: false,
        newValue: true,
        actor: {
          userId: 'anita_founder_01',
          role: 'founder',
        },
      };

      const result = validateAdministrativeEdit(prohibitedTakeoffEdit);
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('Invariante aeronáutico');
      expect(result.ruleApplied).toBe('HUMAN_TAKEOFF_INVARIANT');
    });

    it('5. People & Partners: Founder can manage partner statuses and assignments', () => {
      const partnerEdit: AdministrativeEditInput = {
        area: 'people_partners',
        entityId: 'partner_pilot_01',
        field: 'status',
        previousValue: 'pending_approval',
        newValue: 'active',
        actor: {
          userId: 'anita_founder_01',
          role: 'founder',
        },
      };

      const result = validateAdministrativeEdit(partnerEdit);
      expect(result.isValid).toBe(true);
      expect(result.ruleApplied).toBe('VALIDATED_PEOPLE_PARTNERS');
    });

    it('6. Legal & Safety: Invariant blocks disabling mandatory informed consent/waiver', () => {
      const illegalSafetyEdit: AdministrativeEditInput = {
        area: 'legal_safety',
        entityId: 'safety_policy_cero',
        field: 'waiverRequired',
        previousValue: true,
        newValue: false,
        actor: {
          userId: 'anita_founder_01',
          role: 'founder',
        },
      };

      const result = validateAdministrativeEdit(illegalSafetyEdit);
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('Invariante de seguridad');
      expect(result.ruleApplied).toBe('MANDATORY_SAFETY_WAIVER');
    });

    it('7. Marketing: Super Admin can configure promotions and discount campaigns', () => {
      const promoEdit: AdministrativeEditInput = {
        area: 'marketing',
        entityId: 'promo_cyber_monday',
        field: 'code',
        previousValue: 'BLACK2026',
        newValue: 'CYBERFLY2026',
        actor: {
          userId: 'anita_founder_01',
          role: 'founder',
        },
      };

      const result = validateAdministrativeEdit(promoEdit);
      expect(result.isValid).toBe(true);
      expect(result.ruleApplied).toBe('VALIDATED_MARKETING');
    });

    it('8. Customer Experience: Founder can customize Adventure Passport rewards', () => {
      const cxEdit: AdministrativeEditInput = {
        area: 'customer_experience',
        entityId: 'cx_passport_rewards',
        field: 'pointsMultiplier',
        previousValue: 1.0,
        newValue: 1.5,
        actor: {
          userId: 'anita_founder_01',
          role: 'founder',
        },
      };

      const result = validateAdministrativeEdit(cxEdit);
      expect(result.isValid).toBe(true);
      expect(result.ruleApplied).toBe('VALIDATED_CUSTOMER_EXPERIENCE');
    });

    it('Security Enforcement: Unauthorized roles cannot modify business configurations', () => {
      const unauthorizedEdit: AdministrativeEditInput = {
        area: 'experiences',
        entityId: 'exp_skyfly_tandem',
        field: 'basePriceCop',
        previousValue: 250000,
        newValue: 50000,
        actor: {
          userId: 'pilot_carlos',
          role: 'other',
        },
      };

      const result = validateAdministrativeEdit(unauthorizedEdit);
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('Permiso denegado');
      expect(result.ruleApplied).toBe('RBAC_FOUNDER_PRIVILEGE');
    });
  });

  describe('Permanent Persistence across Devices (executePermanentSave)', () => {
    it('generates immutable versioned audit records that survive refresh & multi-device sessions', () => {
      const input: AdministrativeEditInput = {
        area: 'experiences',
        entityId: 'exp_cero_a_cien_basico',
        field: 'basePriceCop',
        previousValue: 350000,
        newValue: 390000,
        actor: {
          userId: 'anita_founder_01',
          role: 'founder',
        },
      };

      const saveRecord = executePermanentSave(input, 3);
      expect(saveRecord.editId).toBeDefined();
      expect(saveRecord.version).toBe(4);
      expect(saveRecord.savedValue).toBe(390000);
      expect(saveRecord.savedBy).toBe('anita_founder_01');
      expect(saveRecord.persistedAcrossDevices).toBe(true);
    });
  });

  describe('Real-time Public Price Propagation (calculatePropagatedPrice)', () => {
    it('propagates base price changes to public, club discounts, and checkout correctly', () => {
      const calculation = calculatePropagatedPrice(300000, 0, false);
      expect(calculation.publicPriceCop).toBe(300000);
      expect(calculation.clubPriceCop).toBe(255000); // 15% discount
      expect(calculation.checkoutPriceCop).toBe(300000);

      // When user is a club member
      const memberCalculation = calculatePropagatedPrice(300000, 0, true);
      expect(memberCalculation.checkoutPriceCop).toBe(255000);
    });
  });

  describe('Historical Reservation Price Lock (resolveBookingPricing)', () => {
    it('strictly preserves historical booking price when Anita updates catalog price today', () => {
      const historicalBooking: HistoricalBookingRecord = {
        bookingId: 'book_past_987',
        experienceId: 'exp_skyfly_tandem',
        lockedPriceCop: 250000,
        confirmedAt: '2026-11-20T10:00:00Z',
        customerName: 'Juan Pérez',
      };

      // Today Anita raised catalog price to 320,000 COP
      const pricing = resolveBookingPricing(historicalBooking, 320000);

      expect(pricing.effectivePriceCop).toBe(250000);
      expect(pricing.isHistoricalLock).toBe(true);
      expect(pricing.currentCatalogPriceCop).toBe(320000);
    });
  });
});
