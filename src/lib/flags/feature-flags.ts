export type FeatureFlagKey =
  | "public_cero_a_cien"
  | "public_skyfly"
  | "adventure_finder"
  | "antioquia_a_z"
  | "store_merch"
  | "gift_vouchers"
  | "pilot_auto_dispatch"
  | "ride_and_fly_bundles"
  | "ai_concierge"
  | "auto_settlements"
  | "community_social_feed";

export interface FeatureFlagConfig {
  key: FeatureFlagKey;
  label: string;
  phase: "Fase 1 · MVP" | "Fase 2 · Expansión";
  enabledInDemo: boolean;
  requiresApprovalBeforeProd: boolean;
}

export const FEATURE_FLAGS: Record<FeatureFlagKey, FeatureFlagConfig> = {
  public_cero_a_cien: {
    key: "public_cero_a_cien",
    label: "Universo Cero a Cien",
    phase: "Fase 1 · MVP",
    enabledInDemo: true,
    requiresApprovalBeforeProd: true,
  },
  public_skyfly: {
    key: "public_skyfly",
    label: "Marketplace XKY FLY",
    phase: "Fase 1 · MVP",
    enabledInDemo: true,
    requiresApprovalBeforeProd: true,
  },
  adventure_finder: {
    key: "adventure_finder",
    label: "Adventure Finder Interactivo",
    phase: "Fase 1 · MVP",
    enabledInDemo: true,
    requiresApprovalBeforeProd: false,
  },
  antioquia_a_z: {
    key: "antioquia_a_z",
    label: "Antioquia de la A a la Z",
    phase: "Fase 1 · MVP",
    enabledInDemo: true,
    requiresApprovalBeforeProd: true,
  },
  store_merch: {
    key: "store_merch",
    label: "Tienda Online (Jerseys & Buffs)",
    phase: "Fase 1 · MVP",
    enabledInDemo: true,
    requiresApprovalBeforeProd: true,
  },
  gift_vouchers: {
    key: "gift_vouchers",
    label: "Bonos y Regalos",
    phase: "Fase 1 · MVP",
    enabledInDemo: true,
    requiresApprovalBeforeProd: true,
  },
  pilot_auto_dispatch: {
    key: "pilot_auto_dispatch",
    label: "Asignación Automática Pilotos",
    phase: "Fase 2 · Expansión",
    enabledInDemo: true,
    requiresApprovalBeforeProd: true,
  },
  ride_and_fly_bundles: {
    key: "ride_and_fly_bundles",
    label: "Paquetes Combinados Ride & Fly",
    phase: "Fase 2 · Expansión",
    enabledInDemo: false,
    requiresApprovalBeforeProd: true,
  },
  ai_concierge: {
    key: "ai_concierge",
    label: "Adventure Concierge IA",
    phase: "Fase 2 · Expansión",
    enabledInDemo: true,
    requiresApprovalBeforeProd: true,
  },
  auto_settlements: {
    key: "auto_settlements",
    label: "Liquidaciones Automáticas",
    phase: "Fase 2 · Expansión",
    enabledInDemo: false,
    requiresApprovalBeforeProd: true,
  },
  community_social_feed: {
    key: "community_social_feed",
    label: "Feed Social Comunidad",
    phase: "Fase 2 · Expansión",
    enabledInDemo: false,
    requiresApprovalBeforeProd: true,
  },
};
