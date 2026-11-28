import { describe, it, expect } from 'vitest';
import {
  DeadLetterQueueManager,
  DependencyCircuitBreaker,
  verifySandboxBackupRestoration,
  evaluateReleaseGate,
  BackupArtifact,
} from './production-reliability-engine';
import {
  ROLE_TUTORIALS_REGISTRY,
  isTutorialCompleted,
} from '../domain/interactive-tutorials';

describe('Production Reliability & Quality Engine (Master Prompt 17)', () => {
  describe('1. Dead-Letter Queue (DLQ) & Event Replay Engine', () => {
    it('retries failed dispatches with exponential backoff and moves to DLQ upon reaching max attempts', () => {
      const dlq = new DeadLetterQueueManager();

      const event = dlq.enqueueEvent({
        type: 'webhook_dispatch',
        payload: { bookingId: 'book_991' },
        destinationUrl: 'https://n8n.workflow/hook',
        maxAttempts: 3,
        initialBackoffMs: 1000,
      });

      expect(event.status).toBe('pending');
      expect(event.attempts).toBe(0);

      // Attempt 1 fails
      const failed1 = dlq.recordAttemptFailure(event.id, 'Connection timeout');
      expect(failed1.attempts).toBe(1);
      expect(failed1.status).toBe('retrying');

      // Attempt 2 fails
      const failed2 = dlq.recordAttemptFailure(event.id, 'Connection timeout 2');
      expect(failed2.attempts).toBe(2);
      expect(failed2.status).toBe('retrying');

      // Attempt 3 fails -> Dead lettered!
      const deadLettered = dlq.recordAttemptFailure(event.id, 'Connection refused 3');
      expect(deadLettered.attempts).toBe(3);
      expect(deadLettered.status).toBe('dead_lettered');

      // Queue should now be empty and dead letter archive has 1 item
      expect(dlq.getQueue().length).toBe(0);
      expect(dlq.getDeadLetters().length).toBe(1);

      // Replay the dead letter
      const replayed = dlq.replayDeadLetter(deadLettered.id);
      expect(replayed.status).toBe('pending');
      expect(replayed.attempts).toBe(0);
      expect(dlq.getQueue().length).toBe(1);
      expect(dlq.getDeadLetters().length).toBe(0);
    });

    it('removes successfully delivered events from active queue', () => {
      const dlq = new DeadLetterQueueManager();
      const event = dlq.enqueueEvent({
        type: 'whatsapp_notification',
        payload: { phone: '+573001234567' },
        destinationUrl: 'https://graph.facebook.com/v18.0',
      });

      dlq.recordAttemptSuccess(event.id);
      expect(dlq.getQueue().length).toBe(0);
    });
  });

  describe('2. Dependency Circuit Breaker & Outage Isolation', () => {
    it('trips circuit breaker when an external dependency exceeds failure threshold, isolating outage', () => {
      const breaker = new DependencyCircuitBreaker();
      expect(breaker.canExecute('meta_whatsapp')).toBe(true);

      // Record 3 failures
      breaker.recordFailure('meta_whatsapp');
      breaker.recordFailure('meta_whatsapp');
      const tripResult = breaker.recordFailure('meta_whatsapp');

      expect(tripResult.tripped).toBe(true);
      expect(tripResult.fallbackActivated).toBe(true);

      // Execution blocked while outage is active
      expect(breaker.canExecute('meta_whatsapp')).toBe(false);

      // Other dependencies remain fully functional (isolated failure domain!)
      expect(breaker.canExecute('wompi')).toBe(true);
      expect(breaker.canExecute('supabase')).toBe(true);
    });
  });

  describe('3. Isolated Sandbox Database Backup Restoration Verification', () => {
    it('verifies checksum and table counts of database backups restored in an isolated sandbox', () => {
      const backup: BackupArtifact = {
        id: 'bak_20261128_prod',
        createdAt: '2026-11-28T12:00:00Z',
        databaseVersion: 'PostgreSQL 15.4',
        tableCount: 105,
        totalRecordsCount: 2480,
        checksumSha256: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
        storageUri: 's3://rideorfly-backups/bak_20261128_prod.sql.gz',
      };

      // Valid restoration report
      const report = verifySandboxBackupRestoration(backup, {
        tableCount: 105,
        recordCount: 2480,
        computedSha256: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
      });

      expect(report.integrityPassed).toBe(true);
      expect(report.checksumVerified).toBe(true);
      expect(report.tablesRestored).toBe(105);

      // Corrupted restoration report
      const corruptReport = verifySandboxBackupRestoration(backup, {
        tableCount: 104, // Missing table!
        recordCount: 2400,
        computedSha256: 'corrupted_hash',
      });
      expect(corruptReport.integrityPassed).toBe(false);
      expect(corruptReport.checksumVerified).toBe(false);
    });
  });

  describe('4. Release Approval Gatekeeper & Immutable Hashing', () => {
    it('approves candidate with 100% test pass rate, active edge middleware, and locked contracts', () => {
      const decision = evaluateReleaseGate({
        unitTestsPassRate: 100,
        totalPassingTests: 114,
        edgeMiddlewareCompiled: true,
        securityP0InvariantsVerified: true,
        bilateralContractLocked: true,
        pendingCriticalBugs: 0,
      });

      expect(decision.decision).toBe('APPROVED_FOR_STAGING');
      expect(decision.releaseHashSha256).toBeDefined();
      expect(decision.releaseHashSha256.length).toBe(64);
    });

    it('strictly gates and rejects release if unit tests fail or edge middleware is missing', () => {
      const gatedDecision = evaluateReleaseGate({
        unitTestsPassRate: 98, // Failed tests!
        totalPassingTests: 110,
        edgeMiddlewareCompiled: false,
        securityP0InvariantsVerified: true,
        bilateralContractLocked: true,
        pendingCriticalBugs: 1,
      });

      expect(gatedDecision.decision).toBe('REJECTED_GATED');
      expect(gatedDecision.reasons.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe('5. Interactive Academy & Role Tutorials (Master Prompt 17, Section 14)', () => {
    it('contains all 8 platform roles with structured walkthrough curriculums and valid targets', () => {
      const roles = Object.keys(ROLE_TUTORIALS_REGISTRY);
      expect(roles.length).toBe(8);
      expect(roles).toContain('founder_anita');
      expect(roles).toContain('pilot');
      expect(roles).toContain('instructor');
      expect(roles).toContain('tour_guide');
      expect(roles).toContain('brand_partner');
      expect(roles).toContain('sponsor');
      expect(roles).toContain('customer');
      expect(roles).toContain('alpha_vision_admin');

      // Verify Anita's curriculum
      const anitaCurriculum = ROLE_TUTORIALS_REGISTRY['founder_anita'];
      expect(anitaCurriculum.totalSteps).toBe(4);
      expect(anitaCurriculum.steps[0].title).toContain('Precios');

      // Verify tutorial completion check
      expect(isTutorialCompleted('founder_anita', ['tutorial_founder_anita'])).toBe(true);
      expect(isTutorialCompleted('pilot', ['tutorial_founder_anita'])).toBe(false);
    });
  });
});
