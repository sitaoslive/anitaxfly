import { ExperienceItem } from "@/lib/domain/types";

/* =========================================================================
   ADVENTURE PASSPORT 3.0 — DOMAIN MODEL & STATE LEDGERS
   Cero a Cien Academy & Skyfly (Powered by Alpha Vision Method)
   ========================================================================= */

// 1. Loyalty & Rewards
export type LoyaltyLevelId = "explorer" | "adventurer" | "pioneer" | "legend";

export interface LoyaltyLevel {
  id: LoyaltyLevelId;
  name: string;
  rankOrder: number;
  pointsThreshold: number;
  perks: string[];
}

export const LOYALTY_LEVELS: LoyaltyLevel[] = [
  {
    id: "explorer",
    name: "Explorer",
    rankOrder: 1,
    pointsThreshold: 0,
    perks: ["Acceso a Adventure Passport", "Acumulación 1x puntos", "Sello de bienvenida"],
  },
  {
    id: "adventurer",
    name: "Adventurer",
    rankOrder: 2,
    pointsThreshold: 500,
    perks: ["5% beneficio en experiencias propias", "Acumulación 1.2x puntos", "Prioridad en rodadas"],
  },
  {
    id: "pioneer",
    name: "Pioneer",
    rankOrder: 3,
    pointsThreshold: 1500,
    perks: ["10% en cursos Cero a Cien", "Badge Pioneer en Passport", "Invitación a lanzamientos exclusivos"],
  },
  {
    id: "legend",
    name: "Legend",
    rankOrder: 4,
    pointsThreshold: 3000,
    perks: ["Preventa VIP en eventos", "Merch oficial coleccionable", "Atención concierge prioritaria"],
  },
];

export interface LoyaltyTransaction {
  id: string;
  userId: string;
  points: number;
  type: "earned_booking" | "earned_referral" | "earned_course" | "redeemed" | "reverted" | "promotional";
  referenceId: string;
  notes?: string;
  createdAt: string;
}

export function computeLoyaltyBalance(transactions: LoyaltyTransaction[]): {
  balance: number;
  currentLevel: LoyaltyLevel;
  nextLevel: LoyaltyLevel | null;
  pointsToNext: number;
} {
  const balance = transactions.reduce((acc, t) => acc + t.points, 0);
  const positivePoints = Math.max(0, balance);

  let currentLevel = LOYALTY_LEVELS[0];
  for (let i = LOYALTY_LEVELS.length - 1; i >= 0; i--) {
    if (positivePoints >= LOYALTY_LEVELS[i].pointsThreshold) {
      currentLevel = LOYALTY_LEVELS[i];
      break;
    }
  }

  const currentIndex = LOYALTY_LEVELS.findIndex((l) => l.id === currentLevel.id);
  const nextLevel = currentIndex < LOYALTY_LEVELS.length - 1 ? LOYALTY_LEVELS[currentIndex + 1] : null;
  const pointsToNext = nextLevel ? Math.max(0, nextLevel.pointsThreshold - positivePoints) : 0;

  return { balance: positivePoints, currentLevel, nextLevel, pointsToNext };
}

// 2. Adventure Garage
export interface Motorcycle {
  id: string;
  nickname: string;
  brand: string;
  model: string;
  year: number;
  displacementCc: number;
  currentOdometerKm: number;
  photoUrl?: string;
  documents: MotorcycleDoc[];
  maintenanceRecords: MaintenanceRecord[];
}

export interface MotorcycleDoc {
  id: string;
  docType: "soat" | "tecnomecanica" | "tarjeta_propiedad" | "poliza_todo_riesgo" | "otro";
  expiryDate: string; // YYYY-MM-DD
  verifiedByUser: boolean;
  notes?: string;
}

export interface MaintenanceRecord {
  id: string;
  serviceDate: string;
  odometerKm: number;
  serviceType: string;
  workshopName: string;
  costCop: number;
  notes?: string;
}

// 3. Flight Logbook
export interface FlightLogEntry {
  id: string;
  roleType: "tandem_passenger" | "student_pilot" | "licensed_pilot";
  flightDate: string;
  flyingSiteName: string;
  durationMinutes: number;
  gliderModel?: string;
  pilotInCommand?: string;
  verifiedByOperator: boolean;
  instructorNotes?: string;
}

// 4. Partner Perks
export interface PartnerBenefit {
  id: string;
  partnerName: string;
  category: "taller" | "concesionario" | "accesorios" | "equipamiento" | "restaurante" | "cafe" | "alojamiento" | "fotografia" | "turismo";
  title: string;
  description: string;
  discountDetails: string;
  city: string;
  locationAddress: string;
  redemptionCode: string;
  validUntil: string;
}

// 5. Adventure Trip Planner
export interface TripPlan {
  id: string;
  title: string;
  city: string;
  startDate: string;
  endDate: string;
  paxCount: number;
  estimatedBudgetCop: number;
  items: {
    dayNumber: number;
    experienceId: string;
    title: string;
    time: string;
    priceCop: number;
  }[];
}

// 6. Demo Persona Profiles
export type DemoPersonaId =
  | "new_customer"
  | "moto_beginner"
  | "experienced_rider"
  | "skyfly_passenger"
  | "active_student"
  | "plus_member"
  | "club_member"
  | "recurring_legend";

export interface DemoPersona {
  id: DemoPersonaId;
  name: string;
  tagline: string;
  heroScenario: "with_upcoming" | "without_booking" | "pending_action" | "recent_completed";
  avatar: string;
  points: number;
  loyaltyLevel: LoyaltyLevelId;
  isPlusMember: boolean;
  upcomingBooking?: {
    id: string;
    title: string;
    brand: "cero-a-cien" | "skyfly";
    dateLabel: string;
    timeLabel: string;
    venue: string;
    qrToken: string;
    daysCountdown: number;
    status: string;
    image: string;
  };
  pendingAction?: {
    title: string;
    description: string;
    ctaLabel: string;
  };
  recentCompleted?: {
    title: string;
    date: string;
    photosAvailable: number;
    skillLearned: string;
  };
}

export const DEMO_PERSONAS: Record<DemoPersonaId, DemoPersona> = {
  new_customer: {
    id: "new_customer",
    name: "Camila Restrepo",
    tagline: "Curiosa por vivir su primera aventura en Colombia",
    heroScenario: "without_booking",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    points: 100,
    loyaltyLevel: "explorer",
    isPlusMember: false,
  },
  moto_beginner: {
    id: "moto_beginner",
    name: "Mateo Gómez",
    tagline: "Iniciando desde cero en moto en Medellín",
    heroScenario: "with_upcoming",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    points: 350,
    loyaltyLevel: "explorer",
    isPlusMember: false,
    upcomingBooking: {
      id: "BK-CAC-104",
      title: "Experiencia Cero a Cien",
      brand: "cero-a-cien",
      dateLabel: "Sábado 16 Ene 2027",
      timeLabel: "9:00 a. m. – 5:00 p. m.",
      venue: "Pista Escuela Medellín · Moto de academia",
      qrToken: "AOS-CAC-8F42-LIVE",
      daysCountdown: 2,
      status: "Confirmada",
      image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80",
    },
  },
  experienced_rider: {
    id: "experienced_rider",
    name: "Alejandro Valencia",
    tagline: "Rider Adventure · Rutas y Off Road Antioquia",
    heroScenario: "without_booking",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    points: 1650,
    loyaltyLevel: "pioneer",
    isPlusMember: true,
  },
  skyfly_passenger: {
    id: "skyfly_passenger",
    name: "Valentina Morales",
    tagline: "Volando sobre las nubes de San Félix",
    heroScenario: "with_upcoming",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    points: 480,
    loyaltyLevel: "explorer",
    isPlusMember: false,
    upcomingBooking: {
      id: "BK-SKY-209",
      title: "Vuelo Tándem San Félix + Fotos HD",
      brand: "skyfly",
      dateLabel: "Domingo 17 Ene 2027",
      timeLabel: "10:30 a. m.",
      venue: "Voladero San Félix · Mirador Norte",
      qrToken: "AOS-SKY-93B1-LIVE",
      daysCountdown: 3,
      status: "Confirmada (Sujeta a Clima)",
      image: "https://images.unsplash.com/photo-1508672019048-805b876b67e2?auto=format&fit=crop&w=800&q=80",
    },
  },
  active_student: {
    id: "active_student",
    name: "Daniela Henao",
    tagline: "Programa Cero a Cien · 2/4 sesiones completadas",
    heroScenario: "pending_action",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
    points: 850,
    loyaltyLevel: "adventurer",
    isPlusMember: false,
    pendingAction: {
      title: "Agenda tu Sesión 3: Confianza en Giros",
      description: "Tu instructor validó embrague y frenada básica. Selecciona fecha para pista y calle controlada.",
      ctaLabel: "Agendar Sesión 3",
    },
  },
  plus_member: {
    id: "plus_member",
    name: "Sebastián Quintero",
    tagline: "Ride or Fly Plus Member · Acceso a todos los beneficios",
    heroScenario: "without_booking",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    points: 1950,
    loyaltyLevel: "pioneer",
    isPlusMember: true,
  },
  club_member: {
    id: "club_member",
    name: "Carolina Echeverri",
    tagline: "Líder en Costurero W Medellín & Motoaventureras",
    heroScenario: "with_upcoming",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    points: 1200,
    loyaltyLevel: "adventurer",
    isPlusMember: false,
    upcomingBooking: {
      id: "BK-COM-301",
      title: "Rodada Costurero W: Ruta del Café",
      brand: "cero-a-cien",
      dateLabel: "Sábado 23 Ene 2027",
      timeLabel: "7:00 a. m. – 2:00 p. m.",
      venue: "Punto de encuentro: Escuela Medellín",
      qrToken: "AOS-CLUB-W44-LIVE",
      daysCountdown: 9,
      status: "Confirmada",
      image: "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=800&q=80",
    },
  },
  recurring_legend: {
    id: "recurring_legend",
    name: "Nicolás Betancur",
    tagline: "Leyenda Adventure OS · 12 aventuras registradas",
    heroScenario: "recent_completed",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
    points: 3450,
    loyaltyLevel: "legend",
    isPlusMember: true,
    recentCompleted: {
      title: "Expedición Páramo de Sonsón",
      date: "Completada hace 3 días",
      photosAvailable: 24,
      skillLearned: "Conducción en ripio y altitud",
    },
  },
};
