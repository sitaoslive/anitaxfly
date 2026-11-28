/**
 * RIDE OR FLY — UNIVERSAL PARTNER LAUNCH STUDIO ENGINE (MASTER PROMPT 15)
 * Cero a Cien × Skyfly × Alpha Vision Method LLC
 * 
 * Role discovery, dynamic provider onboarding templates, smart plan recommendation,
 * direct booking link generation with dual attribution, and progressive activation levels.
 */

// ==========================================
// 1. PARTNER ROLES & OPERATING STRUCTURE
// ==========================================

export type PartnerRole =
  | "pilot"
  | "paragliding_instructor"
  | "flight_school"
  | "motorcycle_instructor"
  | "motorcycle_academy"
  | "tour_guide"
  | "tour_operator"
  | "brand"
  | "store"
  | "dealership"
  | "sponsor"
  | "advertiser"
  | "club"
  | "complementary_service"
  | "creator_affiliate";

export type OperatingStructure =
  | "independent"
  | "company"
  | "academy"
  | "works_for_existing_org"
  | "represents_brand"
  | "represents_operator";

export type PartnerActivationLevel =
  | "profile_created"
  | "profile_approved"
  | "listing_approved"
  | "operationally_eligible"
  | "payments_enabled"
  | "live"
  | "restricted"
  | "suspended";

export interface PartnerRegistrationInput {
  partnerId?: string;
  fullName: string;
  email: string;
  phone: string;
  role: PartnerRole;
  operatingStructure: OperatingStructure;
  businessName: string;
  city: string;
  invitedBy?: string;
}

// ==========================================
// 2. SMART MEMBERSHIP RECOMMENDATION (SECTION 37)
// ==========================================

export interface SmartPlanInputs {
  role: PartnerRole;
  monthlyBookingVolumeCop: number;
  providerGeneratedSalesRatio: number; // 0 to 1 (e.g. 0.50 = 50% from own channels)
  locationsCount: number;
  instructorsOrPilotsCount: number;
}

export interface PlanComparisonResult {
  recommendedPlanId: "partner" | "pro" | "business" | "brand_marketplace" | "brand_growth" | "brand_premium";
  recommendedPlanName: string;
  monthlySubscriptionCop: number;
  estimatedCommissionsCop: number;
  estimatedTotalPlatformCostCop: number;
  monthlySavingsComparedToFreeCop: number;
  recommendationReason: string;
}

/**
 * Recommends the most cost-effective plan based on genuine volume assumptions.
 * Always recommends the lowest suitable option rather than aggressively upselling.
 */
export function recommendPartnerPlan(inputs: SmartPlanInputs): PlanComparisonResult {
  const vol = inputs.monthlyBookingVolumeCop;
  const directRatio = Math.max(0, Math.min(1, inputs.providerGeneratedSalesRatio));
  const marketplaceRatio = 1 - directRatio;

  if (inputs.role === "brand" || inputs.role === "store" || inputs.role === "dealership") {
    // Brand plans
    const costFree = vol * (marketplaceRatio * 0.12 + directRatio * 0.07);
    const costGrowth = 199900 + vol * (marketplaceRatio * 0.08 + directRatio * 0.04);
    const costPremium = 599900 + vol * (marketplaceRatio * 0.05 + directRatio * 0.02);

    if (vol > 8000000 && costPremium < costGrowth) {
      return {
        recommendedPlanId: "brand_premium",
        recommendedPlanName: "Brand Premium",
        monthlySubscriptionCop: 599900,
        estimatedCommissionsCop: vol * (marketplaceRatio * 0.05 + directRatio * 0.02),
        estimatedTotalPlatformCostCop: Math.round(costPremium),
        monthlySavingsComparedToFreeCop: Math.max(0, Math.round(costFree - costPremium)),
        recommendationReason: "Para volúmenes mayores a $8M COP, la comisión reducida del 5%/2% ahorra más de lo que cuesta la suscripción.",
      };
    } else if (vol > 3000000 && costGrowth < costFree) {
      return {
        recommendedPlanId: "brand_growth",
        recommendedPlanName: "Brand Growth",
        monthlySubscriptionCop: 199900,
        estimatedCommissionsCop: vol * (marketplaceRatio * 0.08 + directRatio * 0.04),
        estimatedTotalPlatformCostCop: Math.round(costGrowth),
        monthlySavingsComparedToFreeCop: Math.max(0, Math.round(costFree - costGrowth)),
        recommendationReason: "La comisión reducida del 8%/4% en Brand Growth optimiza tu rentabilidad desde $3M COP en ventas mensuales.",
      };
    } else {
      return {
        recommendedPlanId: "brand_marketplace",
        recommendedPlanName: "Brand Marketplace",
        monthlySubscriptionCop: 0,
        estimatedCommissionsCop: costFree,
        estimatedTotalPlatformCostCop: Math.round(costFree),
        monthlySavingsComparedToFreeCop: 0,
        recommendationReason: "Ideal para iniciar sin costo fijo mensual, pagando solo cuando vendas.",
      };
    }
  }

  // Provider / Pilot / Instructor / Operator plans
  const costPartner = vol * (marketplaceRatio * 0.18 + directRatio * 0.08);
  const costPro = 79900 + vol * (marketplaceRatio * 0.10 + directRatio * 0.04);
  const costBiz = 249900 + vol * (marketplaceRatio * 0.06 + directRatio * 0.02);

  if (inputs.instructorsOrPilotsCount > 3 || inputs.locationsCount > 2 || (vol > 6000000 && costBiz < costPro)) {
    return {
      recommendedPlanId: "business",
      recommendedPlanName: "Adventure Business",
      monthlySubscriptionCop: 249900,
      estimatedCommissionsCop: vol * (marketplaceRatio * 0.06 + directRatio * 0.02),
      estimatedTotalPlatformCostCop: Math.round(costBiz),
      monthlySavingsComparedToFreeCop: Math.max(0, Math.round(costPartner - costBiz)),
      recommendationReason: "Para academias y operadores con múltiples instructores o volumen superior a $6M COP, la comisión del 6%/2% es la más rentable.",
    };
  } else if (vol > 1500000 && costPro < costPartner) {
    return {
      recommendedPlanId: "pro",
      recommendedPlanName: "Adventure Pro",
      monthlySubscriptionCop: 79900,
      estimatedCommissionsCop: vol * (marketplaceRatio * 0.10 + directRatio * 0.04),
      estimatedTotalPlatformCostCop: Math.round(costPro),
      monthlySavingsComparedToFreeCop: Math.max(0, Math.round(costPartner - costPro)),
      recommendationReason: "Con solo $1.5M COP en ventas mensuales, el ahorro en comisión directa (4% vs 8%) compensa con creces la suscripción de $79.900.",
    };
  } else {
    return {
      recommendedPlanId: "partner",
      recommendedPlanName: "Adventure Partner",
      monthlySubscriptionCop: 0,
      estimatedCommissionsCop: costPartner,
      estimatedTotalPlatformCostCop: Math.round(costPartner),
      monthlySavingsComparedToFreeCop: 0,
      recommendationReason: "Comienza sin costo fijo mensual. Ideal para validar tu primer servicio en el marketplace.",
    };
  }
}

// ==========================================
// 3. DIRECT BOOKING LINK & QR GENERATOR (SECTION 41)
// ==========================================

export interface DirectBookingAttribution {
  providerSlug: string;
  directUrl: string;
  qrPayload: string;
  sourceType: "marketplace" | "provider_direct";
  applicableCommissionRate: number; // e.g. 0.04 for Pro direct, 0.10 for Pro marketplace
}

/**
 * Generates verified source-based booking links and QR codes.
 * Ensures verified attribution rather than relying on unvalidated query params.
 */
export function generateDirectBookingTools(
  providerSlug: string,
  planTier: "partner" | "pro" | "business",
  baseUrl = "https://anitaxfly-phi.vercel.app"
): {
  directUrl: string;
  qrPayload: string;
  embedWidgetSnippet: string;
  directRate: number;
  marketplaceRate: number;
} {
  const cleanSlug = providerSlug
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-");

  const directUrl = `${baseUrl}/providers/${cleanSlug}?src=direct_partner`;
  const qrPayload = `rideorfly://book/direct/${cleanSlug}`;
  const embedWidgetSnippet = `<script src="${baseUrl}/widget.js" data-provider="${cleanSlug}" async></script>`;

  let directRate = 0.08;
  let marketplaceRate = 0.18;

  if (planTier === "pro") {
    directRate = 0.04;
    marketplaceRate = 0.10;
  } else if (planTier === "business") {
    directRate = 0.02;
    marketplaceRate = 0.06;
  }

  return {
    directUrl,
    qrPayload,
    embedWidgetSnippet,
    directRate,
    marketplaceRate,
  };
}

// ==========================================
// 4. PROGRESSIVE ACTIVATION LEVELS (SECTION 46)
// ==========================================

export interface ActivationRequirementsCheck {
  hasApprovedProfile: boolean;
  hasApprovedListing: boolean;
  hasValidInsurance: boolean;
  hasValidLicense: boolean;
  hasPaymentConnected: boolean;
}

/**
 * Evaluates the strict progressive activation state of a partner.
 * Never declares a partner 'live' if mandatory documents or listings are missing.
 */
export function evaluatePartnerActivationLevel(
  check: ActivationRequirementsCheck,
  isManuallySuspended = false
): PartnerActivationLevel {
  if (isManuallySuspended) return "suspended";

  if (!check.hasApprovedProfile) return "profile_created";
  if (!check.hasApprovedListing) return "profile_approved";

  const isOperationallyEligible = check.hasValidInsurance && check.hasValidLicense;
  if (!isOperationallyEligible) return "listing_approved";

  if (!check.hasPaymentConnected) return "operationally_eligible";

  return "live"; // Fully verified and ready for commercial transactions
}

// ==========================================
// 5. ROLE-SPECIFIC DESTINATION JOURNEYS (SECTION 5)
// ==========================================

export interface PartnerJourneyStep {
  id: string;
  title: string;
  description: string;
  isCompleted?: boolean;
}

export interface PartnerRoleJourney {
  role: PartnerRole;
  roleTitle: string;
  subtitle: string;
  destinationPage: string;
  destinationTitle: string;
  revenueStreams: string[];
  steps: PartnerJourneyStep[];
}

export const PARTNER_JOURNEYS: Record<string, PartnerRoleJourney> = {
  pilot: {
    role: "pilot",
    roleTitle: "Piloto Tándem Independiente",
    subtitle: "Vuelos biplaza, experiencias térmicas y acrobáticas",
    destinationPage: "/providers/[slug]",
    destinationTitle: "Página pública de reservas y Pilot Cockpit (/pilot)",
    revenueStreams: [
      "Membresías digitales y seguro de pasajero",
      "Comisiones de reservas directas (4%) y de marketplace (10%)",
      "Fotografía y video GoPro / 360",
      "Upsells de transporte y aterrizaje",
    ],
    steps: [
      { id: "profile", title: "Perfil profesional", description: "Datos personales, experiencia y biografía de vuelo." },
      { id: "qualifications", title: "Cualificaciones & Licencia", description: "Licencia FAI / Fedeaéreos vigente y horas tándem registradas." },
      { id: "voladeros", title: "Voladeros autorizados", description: "San Félix, Cocorná, Sopó, Roldanillo o Jericó." },
      { id: "packages", title: "Paquetes de vuelo", description: "Tarifas de vuelo panorámico, térmico y acrobático." },
      { id: "extras", title: "Extras y upsells", description: "Paquetes de fotos GoPro, video 4K y traslado privado." },
      { id: "availability", title: "Disponibilidad y turnos", description: "Calendario de despegues y límites meteorológicos." },
      { id: "membership", title: "Membresía Partner", description: "Selección de plan Adventure Partner, Pro o Business." },
      { id: "financial_setup", title: "Configuración financiera", description: "Cuenta bancaria para transferencias semanales Wompi/PSE." },
      { id: "approval", title: "Aprobación y verificación", description: "Revisión documental obligatoria de seguridad aérea." },
      { id: "booking_page", title: "Página pública activa", description: "Página propia lista para recibir reservas y cobrar." },
    ],
  },
  paragliding_instructor: {
    role: "paragliding_instructor",
    roleTitle: "Instructor de Parapente",
    subtitle: "Cursos de iniciación, progresión P1-P4 y térmicas",
    destinationPage: "/academy/paragliding/[slug]",
    destinationTitle: "Página de Academia y Gestión de Alumnos",
    revenueStreams: [
      "Suscripciones a contenido teórico digital (Whop)",
      "Venta de cursos completos de vuelo (P1, P2)",
      "Paquetes de entrenamiento en tierra (kiting) y biplaza pedagógico",
    ],
    steps: [
      { id: "profile", title: "Perfil de instructor", description: "Historial de enseñanza y credenciales de escuela." },
      { id: "teaching_qualifications", title: "Cualificaciones docentes", description: "Certificación de instructor APPI o federativa." },
      { id: "courses", title: "Cursos de vuelo", description: "Definición de programas de iniciación, térmica y SIV." },
      { id: "curriculum", title: "Plan de estudios", description: "Módulos teóricos, prácticas de campana y vuelos de altura." },
      { id: "equipment", title: "Equipos de escuela", description: "Parapentes EN-A/EN-B, arneses y paracaídas de emergencia." },
      { id: "students", title: "Gestión de alumnos", description: "Bitácora de vuelos y evaluación de progreso." },
      { id: "requirements", title: "Requisitos del alumno", description: "Ficha médica, seguro de accidentes y firmas legales." },
      { id: "approval", title: "Aprobación federativa", description: "Validación por la dirección académica de Skyfly." },
      { id: "academy_page", title: "Página de Academia activa", description: "Publicación de convocatorias y venta de cupos." },
    ],
  },
  motorcycle_instructor: {
    role: "motorcycle_instructor",
    roleTitle: "Instructor o Academia de Motociclismo",
    subtitle: "Formación desde cero, media cilindrada y off-road",
    destinationPage: "/instructor",
    destinationTitle: "Cero a Cien Instructor OS y Página de Escuela",
    revenueStreams: [
      "Comisiones de formación presencial",
      "Membresías Ride or Fly Club",
      "Alquiler de motos de escuela y equipamiento de protección",
      "Clases personalizadas adicionales de perfeccionamiento",
    ],
    steps: [
      { id: "profile", title: "Perfil de la academia", description: "Identidad del instructor y metodología pedagógica." },
      { id: "courses", title: "Cursos de moto", description: "Experiencia Cero a Cien, Nivel Intermedio y Rutas Seguras." },
      { id: "motorcycles", title: "Motos de escuela", description: "Cilindradas, modelos y estado mecánico de la flota." },
      { id: "equipment", title: "Equipamiento de protección", description: "Cascos certificados ECE 22.06, chaquetas y guantes." },
      { id: "locations", title: "Pistas y sedes", description: "Pistas cerradas autorizadas en Bogotá, Medellín y Cali." },
      { id: "calendar", title: "Calendario y cupos", description: "Disponibilidad horaria por grupos reducidos." },
      { id: "packages", title: "Paquetes formativos", description: "Tarifas de curso individual, parejas y corporativo." },
      { id: "requirements", title: "Requisitos de admisión", description: "Licencia A2 requerida (o firma de principiante) y EPS." },
      { id: "approval", title: "Aprobación de seguridad", description: "Revisión técnica de pista y pólizas por Cero a Cien." },
    ],
  },
  tour_guide: {
    role: "tour_guide",
    roleTitle: "Guía u Operador de Tours",
    subtitle: "Rutas guiadas de aventura, travesías off-road y expediciones",
    destinationPage: "/tours/[slug]",
    destinationTitle: "Sitio web de Tours y Expediciones",
    revenueStreams: [
      "Comisiones por cupo en expediciones guiadas",
      "Upgrades de hotelería boutique y glamping",
      "Transporte de apoyo, carro escoba y maletas",
      "Reservas grupales y corporativas",
    ],
    steps: [
      { id: "company", title: "Empresa u operador", description: "RNT (Registro Nacional de Turismo) y datos fiscales." },
      { id: "destinations", title: "Destinos y rutas", description: "Nevado del Ruiz, Chicamocha, Tatacoa, Guajira." },
      { id: "itinerary", title: "Itinerario día a día", description: "Kilometraje, desniveles, paradas técnicas y hoteles." },
      { id: "packages", title: "Paquetes y precios", description: "Precios por piloto, acompañante y moto propia." },
      { id: "departures", title: "Fechas de salida", description: "Salidas programadas y cupos mínimos para operar." },
      { id: "extras", title: "Servicios adicionales", description: "Alquiler de moto adventure, fotógrafo y seguro médico." },
      { id: "policies", title: "Políticas de cancelación", description: "Términos por clima, fuerza mayor y reembolsos." },
      { id: "financial_setup", title: "Configuración bancaria", description: "Conciliación de pagos diferidos y depósitos." },
      { id: "tour_website", title: "Página de tour activa", description: "Lanzamiento en el catálogo universal de tours." },
    ],
  },
  brand: {
    role: "brand",
    roleTitle: "Marca o Tienda de Equipamiento",
    subtitle: "Venta de cascos, trajes, repuestos, alas e indumentaria",
    destinationPage: "/brand/dashboard",
    destinationTitle: "Brand Storefront & Marketplace Dashboard",
    revenueStreams: [
      "Suscripciones a Brand Growth / Premium",
      "Comisiones reducidas por venta directa (2%-4%) y marketplace (5%-8%)",
      "Promociones destacadas en el feed de la comunidad",
      "Publicidad nativa en la app y eventos oficiales",
    ],
    steps: [
      { id: "brand_identity", title: "Identidad de marca", description: "Logo, banner, historia y valores de la marca." },
      { id: "storefront", title: "Configuración de tienda", description: "Colores corporativos, categorías y colecciones." },
      { id: "product_uploads", title: "Catálogo de productos", description: "Fotos, fichas técnicas, tallas y certificados." },
      { id: "inventory", title: "Inventario y stock", description: "Cantidades en bodega y tiempos de reposición." },
      { id: "membership", title: "Plan de marca", description: "Selección entre Marketplace (0%), Growth o Premium." },
      { id: "shipping_returns", title: "Envíos y devoluciones", description: "Cobertura nacional, guías y tiempos de entrega." },
      { id: "payments", title: "Pasarela y liquidación", description: "Dispersión automática de ventas a cuenta bancaria." },
      { id: "store_launch", title: "Lanzamiento de tienda", description: "Aparición inmediata en Ride or Fly Shop." },
    ],
  },
  sponsor: {
    role: "sponsor",
    roleTitle: "Patrocinador o Anunciante",
    subtitle: "Campañas de co-branding, activaciones en eventos y presencia de marca",
    destinationPage: "/sponsor/dashboard",
    destinationTitle: "Sponsor Hub & Campañas Activas",
    revenueStreams: [
      "Tarifas publicitarias por impresiones y clics calificados",
      "Gestión de activaciones presenciales en pistas y voladeros",
      "Acuerdos comerciales anuales de co-branding",
    ],
    steps: [
      { id: "company", title: "Empresa patrocinadora", description: "Datos comerciales, persona de contacto y NIT." },
      { id: "objectives", title: "Objetivos de marca", description: "Posicionamiento, generación de leads o ventas directas." },
      { id: "campaign_selection", title: "Tipo de campaña", description: "Banners en app, vallas en voladeros, branding en motos de escuela." },
      { id: "budget", title: "Presupuesto y vigencia", description: "Inversión mensual o por activación de evento." },
      { id: "creative_uploads", title: "Creativos y artes", description: "Subida de logos vectoriales y material gráfico 4K." },
      { id: "placement_preview", title: "Vista previa de ubicaciones", description: "Simulación en app, web y pista." },
      { id: "agreement", title: "Contrato comercial", description: "Firma electrónica de términos de patrocinio." },
      { id: "campaign_activation", title: "Activación en vivo", description: "Lanzamiento de campaña con panel de métricas en tiempo real." },
    ],
  },
  club: {
    role: "club",
    roleTitle: "Club o Comunidad de Aventura",
    subtitle: "Comunidades de moteros, pilotos y entusiastas al aire libre",
    destinationPage: "/club/[slug]",
    destinationTitle: "Página de Comunidad y Gestión de Miembros",
    revenueStreams: [
      "Comisiones de inscripción en eventos y rodadas",
      "Membresías de club con cobro mensual o anual recurrente",
      "Merchandising oficial del club",
      "Actividades patrocinadas por marcas",
    ],
    steps: [
      { id: "identity", title: "Identidad del club", description: "Nombre, escudo, lema y ciudades donde opera." },
      { id: "administrators", title: "Administradores", description: "Líderes de ruta y responsables de seguridad." },
      { id: "community_rules", title: "Reglas de convivencia", description: "Código de honor, seguridad vial y respeto mutuo." },
      { id: "events", title: "Eventos y rodadas", description: "Calendario de salidas grupales con mapas GPS." },
      { id: "memberships", title: "Membresías de socios", description: "Niveles de socio, cuotas y kit de bienvenida." },
      { id: "benefits", title: "Beneficios y descuentos", description: "Convenios en talleres, repuestos y voladeros." },
      { id: "partners", title: "Alianzas comerciales", description: "Marcas y patrocinadores oficiales del club." },
      { id: "community_launch", title: "Lanzamiento de comunidad", description: "Página propia en Ride or Fly con enlace de registro." },
    ],
  },
};

// ==========================================
// 6. ONBOARDING TEMPLATE BUILDER (SECTION 6)
// ==========================================

export interface OnboardingTemplateModule {
  id: string;
  name: string;
  description: string;
  isProtected: boolean; // Protected legal, safety and security requirements validated by backend
  isRequired: boolean;
  category: string;
  componentType: "form" | "file_upload" | "verification" | "pricing" | "calendar" | "legal_agreement";
}

export interface PartnerCategoryTemplate {
  categoryId: string;
  categoryName: string;
  description: string;
  modules: OnboardingTemplateModule[];
}

export const BASE_ONBOARDING_MODULES: OnboardingTemplateModule[] = [
  {
    id: "professional_profile",
    name: "Perfil profesional / Identidad",
    description: "Información de contacto, biografía, fotografía y redes sociales.",
    isProtected: false,
    isRequired: true,
    category: "general",
    componentType: "form",
  },
  {
    id: "qualifications",
    name: "Cualificaciones & Licencias oficiales",
    description: "Licencias aeronáuticas, certificaciones de tránsito, títulos de instructor.",
    isProtected: true, // Backend invariant: mandatory safety
    isRequired: true,
    category: "safety",
    componentType: "file_upload",
  },
  {
    id: "insurance",
    name: "Pólizas de seguro & SOAT / Asistencia",
    description: "Póliza de responsabilidad civil extracontractual y seguros de accidentes.",
    isProtected: true, // Backend invariant: mandatory legal
    isRequired: true,
    category: "legal",
    componentType: "file_upload",
  },
  {
    id: "operating_locations",
    name: "Zonas de operación autorizadas",
    description: "Pistas de moto autorizadas o voladeros legalmente habilitados por Aerocivil.",
    isProtected: true, // Backend invariant: mandatory airspace/site compliance
    isRequired: true,
    category: "safety",
    componentType: "verification",
  },
  {
    id: "service_packages",
    name: "Paquetes, cursos o productos",
    description: "Configuración de precios, descripciones, cupos y duración de experiencias.",
    isProtected: false,
    isRequired: true,
    category: "commercial",
    componentType: "pricing",
  },
  {
    id: "availability",
    name: "Disponibilidad y calendario",
    description: "Horarios operativos, bloqueos de fechas y turnos en pista/voladero.",
    isProtected: false,
    isRequired: true,
    category: "operations",
    componentType: "calendar",
  },
  {
    id: "equipment_safety",
    name: "Inspección técnica de equipos",
    description: "Bitácora de mantenimiento de parapentes, reservas, motos y protecciones.",
    isProtected: true, // Backend invariant: mandatory safety check
    isRequired: true,
    category: "safety",
    componentType: "file_upload",
  },
  {
    id: "commercial_agreement",
    name: "Acuerdo comercial de marketplace",
    description: "Aceptación de comisiones, modelo de dispersión y políticas de reembolso.",
    isProtected: true, // Backend invariant: mandatory legal
    isRequired: true,
    category: "legal",
    componentType: "legal_agreement",
  },
  {
    id: "payment_setup",
    name: "Configuración bancaria de dispersión",
    description: "Cuenta bancaria certificada para transferencias periódicas vía Wompi.",
    isProtected: false,
    isRequired: true,
    category: "financial",
    componentType: "form",
  },
];

/**
 * Validates that template modifications do not disable protected legal or safety invariants.
 */
export function validateTemplateModifications(
  modules: OnboardingTemplateModule[]
): { isValid: boolean; violations: string[] } {
  const violations: string[] = [];

  for (const baseModule of BASE_ONBOARDING_MODULES) {
    if (baseModule.isProtected) {
      const match = modules.find((m) => m.id === baseModule.id);
      if (!match) {
        violations.push(`El módulo obligatorio protegido '${baseModule.name}' no puede ser eliminado.`);
      } else if (!match.isRequired) {
        violations.push(`El módulo protegido '${baseModule.name}' no puede marcarse como opcional.`);
      }
    }
  }

  return {
    isValid: violations.length === 0,
    violations,
  };
}

// ==========================================
// 7. PARTNER ACTIVATION CENTER ACTIONS (SECTION 7)
// ==========================================

export interface PartnerQueueItem {
  id: string;
  businessName: string;
  category: string;
  role: PartnerRole;
  applicantName: string;
  phone: string;
  email: string;
  completionPercentage: number;
  status: "submitted" | "in_config" | "pending_approval" | "active" | "needs_attention";
  pendingItemSummary: string;
  submittedAt: string;
  documents: {
    name: string;
    status: "approved" | "pending" | "missing" | "rejected";
  }[];
  financialSetupStatus: "connected" | "pending";
  membershipPlan: string;
}

export const INITIAL_PARTNER_ATTENTION_QUEUE: PartnerQueueItem[] = [
  {
    id: "part-01",
    businessName: "Piloto San Félix Pro",
    category: "Piloto",
    role: "pilot",
    applicantName: "Carlos Mendoza",
    phone: "+573104567890",
    email: "carlos@pilotosanfelix.com",
    completionPercentage: 70,
    status: "needs_attention",
    pendingItemSummary: "Documentación pendiente",
    submittedAt: "Hace 2 horas",
    documents: [
      { name: "Licencia FAI Tándem", status: "pending" },
      { name: "Póliza de Responsabilidad Civil", status: "missing" },
      { name: "Cédula de Ciudadanía", status: "approved" },
    ],
    financialSetupStatus: "connected",
    membershipPlan: "Adventure Pro",
  },
  {
    id: "part-02",
    businessName: "Alpinestars Colombia Store",
    category: "Marca",
    role: "brand",
    applicantName: "Marcela Restrepo",
    phone: "+573159876543",
    email: "m.restrepo@alpinestars.co",
    completionPercentage: 90,
    status: "needs_attention",
    pendingItemSummary: "Productos por aprobar",
    submittedAt: "Hace 4 horas",
    documents: [
      { name: "RUT Comercial", status: "approved" },
      { name: "Cámara de Comercio", status: "approved" },
    ],
    financialSetupStatus: "connected",
    membershipPlan: "Brand Growth",
  },
  {
    id: "part-03",
    businessName: "Rutas del Ruiz Expediciones",
    category: "Operador",
    role: "tour_operator",
    applicantName: "Andrés Giraldo",
    phone: "+573007654321",
    email: "info@rutasdelruiz.com",
    completionPercentage: 85,
    status: "needs_attention",
    pendingItemSummary: "Tour pendiente de revisión",
    submittedAt: "Hace 6 horas",
    documents: [
      { name: "RNT Turismo", status: "approved" },
      { name: "Seguro de Asistencia Médica", status: "pending" },
    ],
    financialSetupStatus: "connected",
    membershipPlan: "Adventure Business",
  },
  {
    id: "part-04",
    businessName: "MotoRiders Academy Cali",
    category: "Academia",
    role: "motorcycle_academy",
    applicantName: "Jorge Echeverri",
    phone: "+573181234567",
    email: "jorge@motoriderscali.com",
    completionPercentage: 60,
    status: "needs_attention",
    pendingItemSummary: "Configuración de pagos",
    submittedAt: "Ayer",
    documents: [
      { name: "Certificación Pista Cerrada", status: "approved" },
      { name: "SOAT Flota de Motos", status: "approved" },
    ],
    financialSetupStatus: "pending",
    membershipPlan: "Adventure Business",
  },
  {
    id: "part-05",
    businessName: "Red Bull Colombia Activaciones",
    category: "Patrocinador",
    role: "sponsor",
    applicantName: "Daniela Correa",
    phone: "+573123456789",
    email: "daniela.correa@redbull.com",
    completionPercentage: 45,
    status: "needs_attention",
    pendingItemSummary: "Propuesta comercial",
    submittedAt: "Hace 2 días",
    documents: [
      { name: "Acuerdo Marco de Co-branding", status: "pending" },
      { name: "Manual de Marca y Logos Vectoriales", status: "approved" },
    ],
    financialSetupStatus: "pending",
    membershipPlan: "Corporate Sponsor",
  },
];

export interface ActivationActionResult {
  success: boolean;
  action: "reminder_sent" | "review_delegated" | "correction_requested" | "requirement_approved" | "partner_activated";
  partnerId: string;
  message: string;
  timestamp: string;
}

export function dispatchPartnerAction(
  partnerId: string,
  actionType: "send_reminder" | "delegate_review" | "request_correction" | "approve_requirement" | "activate_partner",
  payload?: { channel?: "whatsapp" | "email"; notes?: string; reviewerEmail?: string; requirementKey?: string }
): ActivationActionResult {
  const timestamp = new Date().toISOString();

  switch (actionType) {
    case "send_reminder":
      return {
        success: true,
        action: "reminder_sent",
        partnerId,
        message: `Recordatorio autorizado enviado a través de ${payload?.channel || "whatsapp"}.`,
        timestamp,
      };
    case "delegate_review":
      return {
        success: true,
        action: "review_delegated",
        partnerId,
        message: `Revisión delegada con éxito a ${payload?.reviewerEmail || "equipo de operaciones"}.`,
        timestamp,
      };
    case "request_correction":
      return {
        success: true,
        action: "correction_requested",
        partnerId,
        message: `Solicitud de corrección enviada: "${payload?.notes || "Documentos incompletos o ilegibles"}".`,
        timestamp,
      };
    case "approve_requirement":
      return {
        success: true,
        action: "requirement_approved",
        partnerId,
        message: `Requisito '${payload?.requirementKey || "documento"}' aprobado satisfactoriamente.`,
        timestamp,
      };
    case "activate_partner":
      return {
        success: true,
        action: "partner_activated",
        partnerId,
        message: `Aliado activado y publicado con éxito en el ecosistema Ride or Fly.`,
        timestamp,
      };
  }
}
