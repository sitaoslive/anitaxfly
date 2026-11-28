import { Motorcycle, PartnerBenefit, TripPlan } from "@/lib/domain/passport-3-0";

/* Catálogo demo enriquecido para Adventure Passport 3.0 */

export const INITIAL_GARAGE_MOTORCYCLES: Motorcycle[] = [
  {
    id: "moto-01",
    nickname: "La Negrita",
    brand: "Royal Enfield",
    model: "Himalayan 450",
    year: 2025,
    displacementCc: 452,
    currentOdometerKm: 8450,
    photoUrl: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80",
    documents: [
      {
        id: "doc-1",
        docType: "soat",
        expiryDate: "2027-08-15",
        verifiedByUser: true,
        notes: "Seguros del Estado",
      },
      {
        id: "doc-2",
        docType: "tecnomecanica",
        expiryDate: "2027-11-20",
        verifiedByUser: true,
        notes: "CDA Las Vegas",
      },
    ],
    maintenanceRecords: [
      {
        id: "maint-1",
        serviceDate: "2026-10-12",
        odometerKm: 5000,
        serviceType: "Cambio de aceite Motul 7100 + Filtros",
        workshopName: "Taller Aliado MotoBox Medellín",
        costCop: 280000,
        notes: "Revisión general de tensión de cadena y frenos",
      },
    ],
  },
];

export const INITIAL_PARTNER_PERKS: PartnerBenefit[] = [
  {
    id: "perk-01",
    partnerName: "MotoBox Medellín",
    category: "taller",
    title: "15% OFF en Mano de Obra Mantenimiento",
    description: "Descuento en mantenimiento preventivo y alistamiento de viaje para miembros Adventure OS.",
    discountDetails: "15% de descuento presentando Passport",
    city: "Medellín",
    locationAddress: "Calle 10 # 43E-12, El Poblado",
    redemptionCode: "PERK-MBOX-15",
    validUntil: "2027-12-31",
  },
  {
    id: "perk-02",
    partnerName: "Café de Altura San Félix",
    category: "cafe",
    title: "Bebida Caliente de Bienvenida",
    description: "Un café especial de origen o chocolate artesanal con vista panorámica al valle de Aburrá.",
    discountDetails: "Cortesía para pasajeros Skyfly el día de vuelo",
    city: "Bello / San Félix",
    locationAddress: "Km 12 Vía San Félix, Mirador",
    redemptionCode: "PERK-SFELIX-CAFE",
    validUntil: "2027-12-31",
  },
  {
    id: "perk-03",
    partnerName: "Armor Rider Gear",
    category: "equipamiento",
    title: "10% en Cascos y Guantes Certificados",
    description: "Equípate con las mejores marcas con homologación ECE 22.06.",
    discountDetails: "10% con código QR de Passport",
    city: "Medellín",
    locationAddress: "Av. Las Vegas Cra 48 # 19 Sur",
    redemptionCode: "PERK-ARMOR-10",
    validUntil: "2027-12-31",
  },
  {
    id: "perk-04",
    partnerName: "EcoLodge Nube Verde Jericó",
    category: "alojamiento",
    title: "Noche de Glamping con 20% OFF",
    description: "El descanso ideal tras una rodada por el suroeste antioqueño. Parqueadero seguro para motos.",
    discountDetails: "20% entre semana, 10% fin de semana",
    city: "Jericó",
    locationAddress: "Vereda La Soledad, Jericó",
    redemptionCode: "PERK-ECOLODGE-20",
    validUntil: "2027-12-31",
  },
];

export const INITIAL_TRIP_PLANS: TripPlan[] = [
  {
    id: "trip-01",
    title: "Fin de Semana Aire & Asfalto en Antioquia",
    city: "Medellín y San Félix",
    startDate: "2027-02-13",
    endDate: "2027-02-14",
    paxCount: 2,
    estimatedBudgetCop: 840000,
    items: [
      {
        dayNumber: 1,
        experienceId: "exp-cac-01",
        title: "Experiencia Cero a Cien (Pista)",
        time: "09:00 a. m.",
        priceCop: 620000,
      },
      {
        dayNumber: 2,
        experienceId: "exp-sky-01",
        title: "Vuelo Tándem San Félix (Parapente)",
        time: "10:30 a. m.",
        priceCop: 220000,
      },
    ],
  },
];

export const COMMUNITY_CLUBS_DATA = [
  {
    id: "club-w",
    name: "Costurero W (Mujeres Riders)",
    category: "Comunidad Moto",
    membersCount: 142,
    lead: "Carolina Echeverri & Instructoras CAC",
    description: "Espacio seguro de aprendizaje, rodadas y confianza para mujeres motociclistas de todos los niveles.",
    nextEvent: "Rodada Café & Curvas · Sáb 23 Ene",
    image: "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "club-m",
    name: "Costurero M (Encuentros & Técnica)",
    category: "Comunidad Moto",
    membersCount: 218,
    lead: "Equipo Cero a Cien",
    description: "Clínicas de mantenimiento preventivo, curvas de radio decreciente y técnica de frenado.",
    nextEvent: "Clínica de Frenada en Mojado · Dom 31 Ene",
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "club-sky",
    name: "Xky Fly Club & Pilotos Tándem",
    category: "Comunidad Parapente",
    membersCount: 89,
    lead: "Pilotos Guías Skyfly",
    description: "Tertulias meteorológicas, térmicas andinas y salidas a voladeros de Colombia.",
    nextEvent: "Encuentro de Vuelo al Atardecer · Sáb 16 Ene",
    image: "https://images.unsplash.com/photo-1508672019048-805b876b67e2?auto=format&fit=crop&w=600&q=80",
  },
];
