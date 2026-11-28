import { describe, it, expect } from "vitest";
import {
  computeLoyaltyBalance,
  LoyaltyTransaction,
  LOYALTY_LEVELS,
} from "./passport-3-0";

describe("Adventure Passport 3.0 — Loyalty & Rewards Ledger", () => {
  it("calcula nivel Explorer para nuevo usuario con 0 puntos", () => {
    const txs: LoyaltyTransaction[] = [];
    const result = computeLoyaltyBalance(txs);

    expect(result.balance).toBe(0);
    expect(result.currentLevel.id).toBe("explorer");
    expect(result.nextLevel?.id).toBe("adventurer");
    expect(result.pointsToNext).toBe(500);
  });

  it("calcula nivel Adventurer al alcanzar o superar 500 puntos", () => {
    const txs: LoyaltyTransaction[] = [
      {
        id: "tx-1",
        userId: "user-1",
        points: 500,
        type: "earned_booking",
        referenceId: "BK-1",
        createdAt: "2026-11-20",
      },
    ];
    const result = computeLoyaltyBalance(txs);

    expect(result.balance).toBe(500);
    expect(result.currentLevel.id).toBe("adventurer");
    expect(result.nextLevel?.id).toBe("pioneer");
    expect(result.pointsToNext).toBe(1000);
  });

  it("calcula nivel Legend al superar 3000 puntos y nextLevel es null", () => {
    const txs: LoyaltyTransaction[] = [
      {
        id: "tx-1",
        userId: "user-1",
        points: 3200,
        type: "earned_booking",
        referenceId: "BK-LEGEND",
        createdAt: "2026-11-20",
      },
    ];
    const result = computeLoyaltyBalance(txs);

    expect(result.balance).toBe(3200);
    expect(result.currentLevel.id).toBe("legend");
    expect(result.nextLevel).toBeNull();
    expect(result.pointsToNext).toBe(0);
  });

  it("resta puntos correctamente al redimir recompensas sin saldo negativo ilícito", () => {
    const txs: LoyaltyTransaction[] = [
      {
        id: "tx-1",
        userId: "user-1",
        points: 1000,
        type: "earned_booking",
        referenceId: "BK-1",
        createdAt: "2026-11-20",
      },
      {
        id: "tx-2",
        userId: "user-1",
        points: -300,
        type: "redeemed",
        referenceId: "RWD-PERK-01",
        createdAt: "2026-11-22",
      },
    ];
    const result = computeLoyaltyBalance(txs);

    expect(result.balance).toBe(700);
    expect(result.currentLevel.id).toBe("adventurer");
  });
});
