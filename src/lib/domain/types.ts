export type BrandId = "cero-a-cien" | "skyfly" | "ecosystem";

export type PriceStatus =
  | "preliminary_2027"
  | "pending_definition"
  | "historical_reference"
  | "free_community"
  | "confirmed";

export type OperationalStatus =
  | "operational_demo"
  | "pending_opening"
  | "under_review"
  | "suspended"
  | "temporarily_closed";

export type BookingState =
  | "draft"
  | "hold_active"
  | "pending_payment"
  | "paid_pending_assignment"
  | "confirmed"
  | "rescheduled"
  | "completed"
  | "cancelled"
  | "expired";

export type PaymentState =
  | "initiated"
  | "pending_verification"
  | "approved"
  | "declined"
  | "late_payment_review"
  | "refunded";

export type AssignmentState =
  | "not_required"
  | "searching"
  | "offered"
  | "accepted"
  | "rejected"
  | "timed_out"
  | "escalated";

export interface ExperienceVariant {
  id: string;
  label: string;
  priceCop: number | null;
  priceStatus: PriceStatus;
  includesAcademyBike?: boolean;
  durationLabel: string;
  sessionsCount?: number;
  notes?: string;
}

export interface ExperienceItem {
  id: string;
  slug: string;
  brand: BrandId;
  category: "Academia" | "Programa" | "Ruta" | "Off Road" | "Vuelo Tándem" | "Comunidad";
  title: string;
  shortTagline: string;
  description: string;
  city: string;
  venue: string;
  level: "Sin experiencia" | "Principiante" | "Intermedio" | "Todos los niveles";
  modality: "Grupal" | "Individual" | "Evento" | "Tándem";
  durationSummary: string;
  capacityLabel: string;
  schedulePreference: string;
  basePriceCop: number | null;
  priceStatus: PriceStatus;
  memberPriceCop?: number | null;
  variants: ExperienceVariant[];
  includes: string[];
  requirements: string[];
  policies: string[];
  giftable: boolean;
  bookWithoutDate: boolean;
  publicationStatus: "draft_demo" | "pending_validation";
  image: string;
  originTag: "Brief v1.0" | "Propuesta Extendida";
  pendingValidationNotes: string[];
}

export interface FlyingSite {
  id: string;
  slug: string;
  name: string;
  city: string;
  department: string;
  coordinates: string;
  operationalStatus: OperationalStatus;
  statusLabel: string;
  description: string;
  meetingPoint: string;
  arrivalInstructions: string;
  estimatedDuration: string;
  basePriceCop: number | null;
  priceStatus: PriceStatus;
  mediaAddonCop: number;
  scheduleWindow: string;
  intervalMinutes: number;
  lastSlotTime: string;
  restrictions: string[];
  weatherSummaryDemo: {
    windKmh: string;
    rainChance: string;
    advisory: string;
    updatedAt: string;
    disclaimer: string;
  };
  image: string;
  eligiblePilotsCountDemo: number;
}

export interface CityConfig {
  id: string;
  name: string;
  department: string;
  country: string;
  timezone: string;
  currency: string;
  brandsEnabled: BrandId[];
  status: "active_demo" | "planned_2027" | "draft";
  venuesCount: number;
  flyingSitesCount: number;
  collaboratorsCount: number;
}

export interface CollaboratorDemo {
  id: string;
  fullName: string;
  role: "pilot" | "instructor" | "operator";
  city: string;
  sites: string[];
  status: "active_demo" | "pending_docs" | "suspended" | "doc_expiring";
  docsStatus: "Aprobada (Demo)" | "Por vencer (12 días)" | "Pendiente revisión";
  eligibility: boolean;
  demoDisclaimer: string;
}

export interface StoreProductDemo {
  id: string;
  slug: string;
  brand: "cero-a-cien" | "skyfly" | "ecosystem";
  name: string;
  category: string;
  priceCop: number | null;
  historicalCostCop?: number;
  priceStatus: PriceStatus;
  sizes: string[];
  colors: string[];
  stockDemo: number;
  notes: string;
  image: string;
}

export function formatCop(amount: number | null): string {
  if (amount === null) return "Tarifa por definir";
  if (amount === 0) return "Gratuito";
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(amount);
}
