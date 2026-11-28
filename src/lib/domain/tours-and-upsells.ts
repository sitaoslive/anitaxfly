import { ExperienceItem } from "@/lib/domain/types";

/* =========================================================================
   TOUR BUILDER, SMART UPSELLS & HEALTH SAFETY PASS DOMAIN
   Ride or Fly (Adventure OS 2027)
   ========================================================================= */

export interface TourStage {
  dayNumber: number;
  stageTitle: string;
  startPoint: string;
  endPoint: string;
  distanceKm: number;
  estimatedHours: number;
  terrainType: "Asfalto escénico" | "Trocha suave" | "Ripio / Montaña" | "Mixto";
  includedMeals: string[];
  lodgingName?: string;
  highlights: string[];
}

export interface TourItinerary {
  id: string;
  slug: string;
  title: string;
  operatorName: string;
  originCity: string;
  destinationCity: string;
  durationDays: number;
  pricePerPaxCop: number;
  stages: TourStage[];
  inclusions: string[];
  coverImageUrl: string;
}

export interface SmartAddon {
  id: string;
  title: string;
  description: string;
  addonType: "media_pack" | "extended_flight_mode" | "transport_pickup" | "gear_rental" | "private_session";
  priceCop: number;
  commissionRatePct: number;
  applicableBrand: "cero-a-cien" | "skyfly" | "all";
  requiresOperationalClearance: boolean;
}

export interface ParticipantHealthRecord {
  participantToken: string;
  bookingId: string;
  fullName: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  medicalCoverageType: "eps_colombia" | "seguro_privado" | "seguro_viajero" | "internacional" | "ninguno_consulta";
  hasMedicalConditions: boolean;
  conditionsNotes?: string;
  clearanceStatus: "cleared" | "restricted_review_required" | "hold_for_consultation";
}

export const INITIAL_SMART_ADDONS: SmartAddon[] = [
  {
    id: "add-media-sky",
    title: "Paquete Audiovisual HD + Fotos 4K",
    description: "Cámara GoPro en vuelo tándem con pértiga panorámica y entrega digital inmediata en Passport.",
    addonType: "media_pack",
    priceCop: 60000,
    commissionRatePct: 20,
    applicableBrand: "skyfly",
    requiresOperationalClearance: false,
  },
  {
    id: "add-transport-sf",
    title: "Transporte Especial Medellín ↔ San Félix",
    description: "Recogida en punto de encuentro El Poblado / Estadio y retorno seguro tras la jornada.",
    addonType: "transport_pickup",
    priceCop: 45000,
    commissionRatePct: 10,
    applicableBrand: "skyfly",
    requiresOperationalClearance: false,
  },
  {
    id: "add-gear-moto",
    title: "Kit de Protección Completo (Chaqueta + Rodilleras)",
    description: "Equipamiento de academia homologado para alumnos de nivel cero o intermedio.",
    addonType: "gear_rental",
    priceCop: 50000,
    commissionRatePct: 15,
    applicableBrand: "cero-a-cien",
    requiresOperationalClearance: false,
  },
];

export const INITIAL_TOURS_CATALOG: TourItinerary[] = [
  {
    id: "tour-01",
    slug: "travesia-suroeste-antioqueno",
    title: "Expedición Suroeste: Curvas de Café & Vuelo Cañón del Cauca",
    operatorName: "Andes Mountain Riders × Skyfly",
    originCity: "Medellín",
    destinationCity: "Jericó / Támesis",
    durationDays: 2,
    pricePerPaxCop: 1250000,
    coverImageUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80",
    inclusions: [
      "Guía certificado en moto líder y vehículo escoba de apoyo",
      "Vuelo tándem biplaza en voladero Cañón del Cauca",
      "1 noche de glamping con parqueadero cerrado para motos",
      "Alimentación completa tradicional y seguro de asistencia médica",
    ],
    stages: [
      {
        dayNumber: 1,
        stageTitle: "Medellín → Amagá → Bolombolo → Jericó",
        startPoint: "Sede Escuela Cero a Cien Medellín (07:00 a. m.)",
        endPoint: "EcoLodge Jericó",
        distanceKm: 115,
        estimatedHours: 4.5,
        terrainType: "Asfalto escénico",
        includedMeals: ["Desayuno de ruta", "Cena de bienvenida"],
        lodgingName: "EcoLodge Nube Verde Jericó",
        highlights: ["Paso de montaña La Sinifaná", "Plaza histórica de Jericó", "Charla de curvas"],
      },
      {
        dayNumber: 2,
        stageTitle: "Jericó → Voladero Cañón del Cauca → Medellín",
        startPoint: "EcoLodge Jericó",
        endPoint: "Medellín (05:00 p. m.)",
        distanceKm: 120,
        estimatedHours: 5,
        terrainType: "Mixto",
        includedMeals: ["Desayuno de origen", "Almuerzo campestre"],
        highlights: ["Despegue matutino en parapente", "Ruta escénica de retorno", "Entrega de sellos Passport"],
      },
    ],
  },
];
