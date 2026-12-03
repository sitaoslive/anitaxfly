import type { SupportedLocale } from "./locale-detector";

export interface TranslationDictionary {
  nav: {
    explore: string;
    club: string;
    drops: string;
    moto: string;
    fly: string;
    tours: string;
    shop: string;
    webApp: string;
    advertise: string;
    superAdmin: string;
    passport: string;
    bookNow: string;
    languageLabel: string;
  };
  home: {
    badge: string;
    headline: string;
    subheadline: string;
    flyCardTitle: string;
    flyCardSubtitle: string;
    flyCta: string;
    rideCardTitle: string;
    rideCardSubtitle: string;
    rideCta: string;
    searchPlaceholder: string;
    beginnerTitle: string;
    featuredTitle: string;
    destinationsTitle: string;
    giftCta: string;
  };
  explore: {
    title: string;
    subtitle: string;
    where: string;
    when: string;
    searchBtn: string;
    all: string;
    flyOnly: string;
    rideOnly: string;
    toursOnly: string;
    shopOnly: string;
    listView: string;
    mapView: string;
    filtersTitle: string;
    country: string;
    city: string;
    difficulty: string;
    beginnerFriendly: string;
    privateOrGroup: string;
    languageSpoken: string;
    equipmentIncluded: string;
    maxPrice: string;
    participants: string;
    clearFilters: string;
    noResults: string;
    bookExperience: string;
    viewDetails: string;
  };
  admin: {
    title: string;
    addPartnerBtn: string;
    sidebar: {
      overview: string;
      partners: string;
      experiences: string;
      products: string;
      bookings: string;
      calendar: string;
      customers: string;
      destinations: string;
      brands: string;
      sponsors: string;
      agreements: string;
      commissions: string;
      revenue: string;
      payments: string;
      marketing: string;
      integrations: string;
      settings: string;
    };
  };
  partnerWizard: {
    headerTitle: string;
    headerSub: string;
    step1Title: string;
    step2Title: string;
    step3Title: string;
    step4Title: string;
    partnerName: string;
    businessName: string;
    partnerType: string;
    contactPerson: string;
    email: string;
    whatsapp: string;
    country: string;
    city: string;
    preferredLanguage: string;
    agreementName: string;
    flyOrRideCommission: string;
    alphaVisionCommission: string;
    calculationBasis: string;
    currency: string;
    payoutFrequency: string;
    unsetWarning: string;
    addOffering: string;
    saveDraft: string;
    createAndInvite: string;
  };
  checkout: {
    title: string;
    holdTimer: string;
    confirmPay: string;
    guestAllowed: string;
    promoPlaceholder: string;
    applyPromo: string;
    clubDiscount: string;
    totalToPay: string;
  };
  common: {
    demoBadge: string;
    loading: string;
    save: string;
    cancel: string;
    approve: string;
    pending: string;
    active: string;
    draft: string;
    suspended: string;
  };
}

export const EN_DICTIONARY: TranslationDictionary = {
  nav: {
    explore: "Explore",
    club: "Club",
    drops: "Drops",
    moto: "Ride Academy",
    fly: "Skyfly",
    tours: "Tours",
    shop: "Shop",
    webApp: "Web App",
    advertise: "Advertise",
    superAdmin: "Super Admin",
    passport: "My Passport",
    bookNow: "Book Now",
    languageLabel: "EN",
  },
  home: {
    badge: "INTERNATIONAL ADVENTURE MARKETPLACE",
    headline: "Two Worlds. One Freedom.",
    subheadline:
      "Discover tandem paragliding flights, motorcycle training, multi-day expeditions and verified adventure gear worldwide.",
    flyCardTitle: "FLY.",
    flyCardSubtitle: "Tandem flights, destinations & thermal learning.",
    flyCta: "Explore Flights",
    rideCardTitle: "RIDE.",
    rideCardSubtitle: "Academy training, off-road, tours & clubs.",
    rideCta: "Explore Rides",
    searchPlaceholder: "Where do you want to fly or ride? (Medellín, Sopó, Alps...)",
    beginnerTitle: "Beginner-Friendly Adventures",
    featuredTitle: "Featured Experiences",
    destinationsTitle: "Popular Destinations",
    giftCta: "Gift an Adventure",
  },
  explore: {
    title: "Go somewhere you've never been.",
    subtitle:
      "Verified pilots, certified motorcycle instructors, multi-day expeditions and official brand gear.",
    where: "WHERE",
    when: "WHEN",
    searchBtn: "Search",
    all: "All",
    flyOnly: "Fly (Paragliding)",
    rideOnly: "Ride (Motorcycles)",
    toursOnly: "Tours & Expeditions",
    shopOnly: "Official Shop",
    listView: "List View",
    mapView: "Map View",
    filtersTitle: "Filters",
    country: "Country",
    city: "City",
    difficulty: "Difficulty",
    beginnerFriendly: "Beginner-Friendly",
    privateOrGroup: "Private / Group",
    languageSpoken: "Language",
    equipmentIncluded: "Equipment Included",
    maxPrice: "Max Price",
    participants: "Participants",
    clearFilters: "Clear Filters",
    noResults: "No experiences match these filters. Try clearing a filter.",
    bookExperience: "Book Now",
    viewDetails: "View Details",
  },
  admin: {
    title: "Super Admin Command Center",
    addPartnerBtn: "Add New Partner",
    sidebar: {
      overview: "Overview",
      partners: "Partners",
      experiences: "Experiences",
      products: "Products",
      bookings: "Bookings",
      calendar: "Calendar",
      customers: "Customers",
      destinations: "Destinations",
      brands: "Brands",
      sponsors: "Sponsors",
      agreements: "Commercial Agreements",
      commissions: "Commissions",
      revenue: "Revenue & Settlements",
      payments: "Payments",
      marketing: "Marketing",
      integrations: "Integrations",
      settings: "Settings",
    },
  },
  partnerWizard: {
    headerTitle: "New Partner",
    headerSub: "Fly or Ride · Administration",
    step1Title: "1. Partner Information",
    step2Title: "2. Commercial Agreement",
    step3Title: "3. Approved Services & Plans",
    step4Title: "4. Secure Invitation",
    partnerName: "Partner / Instructor Name",
    businessName: "Business Name",
    partnerType: "Partner Type",
    contactPerson: "Contact Person",
    email: "Email Address",
    whatsapp: "WhatsApp",
    country: "Country",
    city: "City",
    preferredLanguage: "Preferred Language",
    agreementName: "Agreement Name",
    flyOrRideCommission: "Fly or Ride Commission (%)",
    alphaVisionCommission: "Alpha Vision Commission (%)",
    calculationBasis: "Calculation Basis",
    currency: "Currency",
    payoutFrequency: "Payout Frequency",
    unsetWarning:
      "Pending commercial agreement or invalid percentages. Paid service publication remains blocked until explicitly approved.",
    addOffering: "+ Add another service",
    saveDraft: "Save as Draft",
    createAndInvite: "Create Partner & Generate Invitation",
  },
  checkout: {
    title: "Unified Checkout",
    holdTimer: "Atomic Seat Hold:",
    confirmPay: "Confirm Payment",
    guestAllowed: "Guest checkout supported — no prior account required.",
    promoPlaceholder: "Brand promo code...",
    applyPromo: "Apply",
    clubDiscount: "Fly or Ride Club (-15%)",
    totalToPay: "Total to Pay:",
  },
  common: {
    demoBadge: "Demo",
    loading: "Loading...",
    save: "Save",
    cancel: "Cancel",
    approve: "Approve",
    pending: "Pending",
    active: "Active",
    draft: "Draft",
    suspended: "Suspended",
  },
};

export const ES_DICTIONARY: TranslationDictionary = {
  nav: {
    explore: "Explorar",
    club: "Club",
    drops: "Drops",
    moto: "Cero a Cien",
    fly: "Skyfly",
    tours: "Tours",
    shop: "Tienda",
    webApp: "Web App",
    advertise: "Anunciar",
    superAdmin: "Super Admin",
    passport: "Mi Pasaporte",
    bookNow: "Reservar",
    languageLabel: "ES",
  },
  home: {
    badge: "MARKETPLACE INTERNACIONAL DE AVENTURA",
    headline: "Dos Mundos. Una Libertad.",
    subheadline:
      "Descubre vuelos tándem en parapente, formación en moto, expediciones multi-día y equipamiento oficial en todo el mundo.",
    flyCardTitle: "FLY.",
    flyCardSubtitle: "Vuelos tándem, destinos y aprendizaje térmico.",
    flyCta: "Explorar Vuelos",
    rideCardTitle: "RIDE.",
    rideCardSubtitle: "Academia de moto, off-road, tours y clubes.",
    rideCta: "Explorar Rodadas",
    searchPlaceholder: "¿Dónde quieres volar o rodar? (Medellín, Sopó, Alpes...)",
    beginnerTitle: "Experiencias para Principiantes",
    featuredTitle: "Aventuras Destacadas",
    destinationsTitle: "Destinos Populares",
    giftCta: "Regalar una Aventura",
  },
  explore: {
    title: "Ve a un lugar donde nunca hayas estado.",
    subtitle:
      "Pilotos verificados, instructores certificados de moto, expediciones multi-día y marcas oficiales.",
    where: "DÓNDE",
    when: "CUÁNDO",
    searchBtn: "Buscar",
    all: "Todo",
    flyOnly: "Volar (Parapente)",
    rideOnly: "Rodar (Motos)",
    toursOnly: "Tours & Expediciones",
    shopOnly: "Tienda Oficial",
    listView: "Vista Lista",
    mapView: "Vista Mapa",
    filtersTitle: "Filtros",
    country: "País",
    city: "Ciudad",
    difficulty: "Dificultad",
    beginnerFriendly: "Apto Principiantes",
    privateOrGroup: "Privado / Grupal",
    languageSpoken: "Idioma",
    equipmentIncluded: "Equipo Incluido",
    maxPrice: "Precio Máx.",
    participants: "Participantes",
    clearFilters: "Limpiar Filtros",
    noResults: "Ninguna experiencia coincide con estos filtros. Prueba limpiar un filtro.",
    bookExperience: "Reservar",
    viewDetails: "Ver Detalles",
  },
  admin: {
    title: "Centro de Comando Super Admin",
    addPartnerBtn: "Agregar nuevo aliado",
    sidebar: {
      overview: "Resumen",
      partners: "Aliados",
      experiences: "Experiencias",
      products: "Productos",
      bookings: "Reservas",
      calendar: "Calendario",
      customers: "Clientes",
      destinations: "Destinos",
      brands: "Marcas",
      sponsors: "Patrocinadores",
      agreements: "Acuerdos Comerciales",
      commissions: "Comisiones",
      revenue: "Ingresos & Liquidaciones",
      payments: "Pagos",
      marketing: "Marketing",
      integrations: "Integraciones",
      settings: "Configuración",
    },
  },
  partnerWizard: {
    headerTitle: "Nuevo aliado",
    headerSub: "Fly or Ride · Administración",
    step1Title: "1. Información del aliado",
    step2Title: "2. Acuerdo comercial",
    step3Title: "3. Servicios autorizados",
    step4Title: "4. Invitación segura",
    partnerName: "Nombre o empresa",
    businessName: "Razón social / Marca",
    partnerType: "Tipo de aliado",
    contactPerson: "Persona de contacto",
    email: "Correo electrónico",
    whatsapp: "WhatsApp",
    country: "País",
    city: "Ciudad",
    preferredLanguage: "Idioma",
    agreementName: "Nombre del acuerdo",
    flyOrRideCommission: "Comisión Fly or Ride (%)",
    alphaVisionCommission: "Comisión Alpha Vision (%)",
    calculationBasis: "Base de cálculo",
    currency: "Moneda",
    payoutFrequency: "Frecuencia de pago",
    unsetWarning:
      "Acuerdo comercial pendiente o porcentajes no válidos. La publicación de servicios de pago estará bloqueada.",
    addOffering: "+ Agregar otro servicio",
    saveDraft: "Guardar como borrador",
    createAndInvite: "Crear aliado y generar invitación",
  },
  checkout: {
    title: "Checkout Unificado",
    holdTimer: "Hold Atómico de Cupo:",
    confirmPay: "Confirmar Pago",
    guestAllowed: "Compra como invitado habilitada — no requiere cuenta previa.",
    promoPlaceholder: "Código promocional de marca...",
    applyPromo: "Aplicar",
    clubDiscount: "Fly or Ride Club (-15%)",
    totalToPay: "Total a Pagar:",
  },
  common: {
    demoBadge: "Demo",
    loading: "Cargando...",
    save: "Guardar",
    cancel: "Cancelar",
    approve: "Aprobar",
    pending: "Pendiente",
    active: "Activo",
    draft: "Borrador",
    suspended: "Suspendido",
  },
};

export function getDictionary(locale: SupportedLocale): TranslationDictionary {
  return locale === "es" ? ES_DICTIONARY : EN_DICTIONARY;
}
