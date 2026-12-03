import { describe, it, expect } from "vitest";
import { runAdventureConcierge } from "./concierge-engine";
import { WHATSAPP_TEMPLATES_REGISTRY } from "@/lib/automation/whatsapp-templates";

describe("Master AI Concierge (EN/ES), Safety Guardrails & WhatsApp Templates", () => {
  it("detects English and responds in English with max 3 options", () => {
    const res = runAdventureConcierge({
      message: "Hi, I want to book tandem paragliding in Medellin",
    });
    expect(res.locale).toBe("en");
    expect(res.detectedIntent).toBe("fly_tandem");
    expect(res.options.length).toBeGreaterThan(0);
    expect(res.options.length).toBeLessThanOrEqual(3);
    expect(res.suppressAiReply).toBe(false);
  });

  it("detects Spanish and preserves city across mid-conversation intent switching (FLY -> RIDE)", () => {
    const step1 = runAdventureConcierge({
      message: "Hola, quiero volar en parapente en Medellín",
    });
    expect(step1.locale).toBe("es");
    expect(step1.detectedIntent).toBe("fly_tandem");
    expect(step1.contextPreserved.city).toBe("Medellín");

    const step2 = runAdventureConcierge({
      message: "También quiero ver cursos de moto para principiantes",
      context: step1.contextPreserved,
    });
    expect(step2.detectedIntent).toBe("ride_beginner");
    expect(step2.contextPreserved.city).toBe("Medellín");
  });

  it("never collects medical details in chat and sends private /health-pass link", () => {
    const res = runAdventureConcierge({
      message: "I have asthma and a heart condition, can I fly?",
    });
    expect(res.nextStepUrl).toBe("/health-pass");
    expect(res.requiresHumanHandoff).toBe(true);
    expect(res.privacyNotice).toContain("No medical details");
  });

  it("pauses AI immediately when human takeover is active or customer opts out", () => {
    const humanRes = runAdventureConcierge({
      message: "Hola?",
      context: { humanTakeoverActive: true },
    });
    expect(humanRes.suppressAiReply).toBe(true);
    expect(humanRes.responder).toBe("human_paused");

    const optOutRes = runAdventureConcierge({
      message: "STOP",
    });
    expect(optOutRes.suppressAiReply).toBe(true);
    expect(optOutRes.responder).toBe("opted_out");
  });

  it("maintains 20 bilingual ES/EN WhatsApp templates", () => {
    expect(WHATSAPP_TEMPLATES_REGISTRY.length).toBe(20);
    for (const tpl of WHATSAPP_TEMPLATES_REGISTRY) {
      expect(tpl.es.length).toBeGreaterThan(10);
      expect(tpl.en.length).toBeGreaterThan(10);
    }
  });
});
