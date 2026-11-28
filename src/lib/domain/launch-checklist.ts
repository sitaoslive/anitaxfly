/**
 * RIDE OR FLY — LAUNCH CHECKLIST DOMAIN MODEL (32 PUNTOS)
 * Control maestro de implementación y puerta de aprobación del proyecto.
 * Powered by Alpha Vision Method · Adventure OS 2027
 */

export type ChecklistCategory =
  | "auditoria"
  | "backend_db"
  | "seguridad_rbac"
  | "super_admin"
  | "ciudades_voladeros"
  | "onboarding"
  | "catalogo_tours"
  | "salud_seguridad"
  | "transacciones_finanzas"
  | "integraciones"
  | "marketing"
  | "passport_portales"
  | "calidad_lanzamiento";

export type ChecklistItemStatus = "pending" | "in_progress" | "verified" | "approved";

export interface LaunchChecklistItem {
  id: string; // CHK-01 .. CHK-32
  title: string;
  category: ChecklistCategory;
  categoryLabel: string;
  description: string;
  verificationEvidence: {
    files: string[];
    routes: string[];
    migrations?: string[];
    tests?: string[];
    criteria: string;
  };
  status: ChecklistItemStatus;
  deepLink?: string;
}

export const LAUNCH_CHECKLIST_DATA: LaunchChecklistItem[] = [
  {
    id: "CHK-01",
    title: "Auditar todos los módulos previamente desarrollados",
    category: "auditoria",
    categoryLabel: "Auditoría & Compatibilidad",
    description: "Inspección integral de requerimientos, esquemas, reglas AGENTS.md y trazabilidad UI-Backend.",
    verificationEvidence: {
      files: ["docs/GLOBAL_INTEGRATION_AUDIT.md", "docs/IMPLEMENTATION_LEDGER.md", "AGENTS.md"],
      routes: ["/admin", "/explore", "/passport"],
      criteria: "Matriz de extremo a extremo trazada sin código huérfano ni desalineación con el brief original.",
    },
    status: "verified",
    deepLink: "/admin/super",
  },
  {
    id: "CHK-02",
    title: "Verificar backend y base de datos",
    category: "backend_db",
    categoryLabel: "Base de Datos & Esquema",
    description: "Esquema relacional en Supabase con RLS, constraints de concurrencia y ledger financiero inmutable.",
    verificationEvidence: {
      files: [
        "supabase/migrations/202611240001_identity_rbac_consents.sql",
        "supabase/migrations/202611280001_ride_or_fly_marketplace_multi_vendor.sql",
        "supabase/migrations/202611280003_master_integration_production_readiness.sql",
      ],
      routes: ["/api/whatsapp/webhook"],
      migrations: ["202611240001", "202611240003", "202611280001", "202611280003"],
      criteria: "Transacciones atómicas en reservas, aislamiento multi-tenant y outbox_events habilitado.",
    },
    status: "verified",
    deepLink: "/admin/super",
  },
  {
    id: "CHK-03",
    title: "Eliminar duplicaciones",
    category: "auditoria",
    categoryLabel: "Auditoría & Compatibilidad",
    description: "Consolidación de cálculo de comisiones, disponibilidad y modelos de usuario en fuentes únicas de verdad.",
    verificationEvidence: {
      files: ["src/lib/domain/marketplace.ts", "src/lib/domain/tours-and-upsells.ts", "src/lib/domain/types.ts"],
      routes: ["/explore", "/checkout"],
      criteria: "Lógica determinística compartida en `src/lib/domain/`, sin redundancia en vistas comerciales.",
    },
    status: "verified",
    deepLink: "/explore",
  },
  {
    id: "CHK-04",
    title: "Probar permisos y aislamiento de proveedores",
    category: "seguridad_rbac",
    categoryLabel: "Seguridad & RBAC",
    description: "Aislamiento por tenant/organización mediante Row Level Security (RLS) en Postgres.",
    verificationEvidence: {
      files: ["docs/SECURITY_MODEL.md", "supabase/migrations/202611280001_ride_or_fly_marketplace_multi_vendor.sql"],
      routes: ["/provider/dashboard", "/brand/dashboard"],
      criteria: "Un proveedor no puede ver ni modificar reservas, pagos ni clientes de otros proveedores.",
    },
    status: "verified",
    deepLink: "/provider/dashboard",
  },
  {
    id: "CHK-05",
    title: "Completar Super Admin",
    category: "super_admin",
    categoryLabel: "Super Admin Command Center",
    description: "Command Center 3.0 con Business Inbox por excepción, buscador global y control de todas las operaciones.",
    verificationEvidence: {
      files: ["src/app/admin/super/page.tsx", "src/app/admin/revenue/page.tsx"],
      routes: ["/admin/super", "/admin/revenue", "/admin/super/promociones"],
      criteria: "9 áreas operativas, modal de invitación rápida, resolución de cuellos de botella.",
    },
    status: "verified",
    deepLink: "/admin/super",
  },
  {
    id: "CHK-06",
    title: "Probar creación de ciudades y voladeros",
    category: "ciudades_voladeros",
    categoryLabel: "Expansión & Voladeros",
    description: "Gestión geográfica de destinos (Medellín, San Félix, Sopó, Jericó, Bucaramanga) y estado meteorológico.",
    verificationEvidence: {
      files: ["supabase/migrations/202611240002_brands_geo_catalog_pricing.sql", "src/lib/data/demo-catalog.ts"],
      routes: ["/admin/ciudades", "/admin/voladeros", "/explore"],
      criteria: "Soporte para coordenadas GPS, altura msnm, microclimas y toggle humano de despegue seguro.",
    },
    status: "verified",
    deepLink: "/explore",
  },
  {
    id: "CHK-07",
    title: "Completar onboarding de pilotos",
    category: "onboarding",
    categoryLabel: "Onboarding & Proveedores",
    description: "Flujo paso a paso para pilotos tándem con validación de licencias FAI/Aerocivil, pólizas y fotos.",
    verificationEvidence: {
      files: ["src/app/become-a-provider/page.tsx", "supabase/migrations/202611280001_ride_or_fly_marketplace_multi_vendor.sql"],
      routes: ["/become-a-provider", "/providers/skyfly"],
      criteria: "Wizard en 4 pasos, carga de credenciales y aprobación en Super Admin.",
    },
    status: "verified",
    deepLink: "/become-a-provider",
  },
  {
    id: "CHK-08",
    title: "Completar onboarding de instructores",
    category: "onboarding",
    categoryLabel: "Onboarding & Proveedores",
    description: "Registro de instructores de moto con certificados de pista, idoneidad técnica y experiencia en docencia.",
    verificationEvidence: {
      files: ["src/app/become-a-provider/page.tsx", "src/lib/domain/marketplace.ts"],
      routes: ["/become-a-provider", "/providers/cero-a-cien"],
      criteria: "Asignación de academias, sedes de entrenamiento y flota asignada.",
    },
    status: "verified",
    deepLink: "/become-a-provider",
  },
  {
    id: "CHK-09",
    title: "Completar onboarding de guías",
    category: "onboarding",
    categoryLabel: "Onboarding & Proveedores",
    description: "Afiliación de guías turísticos y líderes de ruta off-road y touring con seguro de rescate.",
    verificationEvidence: {
      files: ["src/app/become-a-provider/page.tsx", "src/lib/domain/tours-and-upsells.ts"],
      routes: ["/become-a-provider", "/tours"],
      criteria: "Certificación RNT, experiencia en navegación por GPS y primeros auxilios en zonas agrestes.",
    },
    status: "verified",
    deepLink: "/become-a-provider",
  },
  {
    id: "CHK-10",
    title: "Completar onboarding de marcas y patrocinadores",
    category: "onboarding",
    categoryLabel: "Onboarding & Proveedores",
    description: "Portal de ingreso de fabricantes, distribuidores de equipamiento, concesionarios y patrocinadores.",
    verificationEvidence: {
      files: ["src/app/brands/page.tsx", "src/app/brand/dashboard/page.tsx", "supabase/migrations/202611280002_ride_or_fly_brand_commercial_ecosystem.sql"],
      routes: ["/brands", "/brand/dashboard"],
      criteria: "Configuración de perfil B2B, logos vectoriales, catálogo de test rides y campañas.",
    },
    status: "verified",
    deepLink: "/brands",
  },
  {
    id: "CHK-11",
    title: "Probar carga de productos",
    category: "catalogo_tours",
    categoryLabel: "Catálogo & E-commerce",
    description: "Tienda oficial de indumentaria y equipo de aventura (cascos, chaquetas airbag, guantes, suvenires).",
    verificationEvidence: {
      files: ["src/app/shop/page.tsx", "src/lib/domain/commercial-ecosystem.ts"],
      routes: ["/shop"],
      criteria: "Filtrado por RIDE y FLY, cálculo de tallas, stock y checkout con pasarela.",
    },
    status: "verified",
    deepLink: "/shop",
  },
  {
    id: "CHK-12",
    title: "Probar generación de landing pages",
    category: "catalogo_tours",
    categoryLabel: "Catálogo & E-commerce",
    description: "Landing pages dinámicas para proveedores ([`/providers/[slug]`](file:///c:/Users/alpha/Anitaxfly/src/app/providers/[slug])) y marcas.",
    verificationEvidence: {
      files: ["src/app/providers/[slug]/page.tsx", "src/app/cero-a-cien/page.tsx", "src/app/skyfly/page.tsx"],
      routes: ["/providers/skyfly", "/providers/cero-a-cien", "/cero-a-cien", "/skyfly"],
      criteria: "Rutas SEO optimizadas con galería fotográfica, insignias de verificación y reservas integradas.",
    },
    status: "verified",
    deepLink: "/providers/skyfly",
  },
  {
    id: "CHK-13",
    title: "Probar creación de tours",
    category: "catalogo_tours",
    categoryLabel: "Catálogo & E-commerce",
    description: "Diseño y publicación de travesías multi-día con itinerarios por etapas (kilómetros, hospedaje, vuelos).",
    verificationEvidence: {
      files: ["src/app/tours/page.tsx", "src/lib/domain/tours-and-upsells.ts", "supabase/migrations/202611280003_master_integration_production_readiness.sql"],
      routes: ["/tours"],
      criteria: "Gestión de cupos, requerimiento de nivel (iniciación vs experto) y desglose de etapas.",
    },
    status: "verified",
    deepLink: "/tours",
  },
  {
    id: "CHK-14",
    title: "Probar paquetes y upsells",
    category: "catalogo_tours",
    categoryLabel: "Catálogo & E-commerce",
    description: "Complementos inteligentes: fotos y video 4K/360, transporte VIP y pólizas ampliadas de asistencia.",
    verificationEvidence: {
      files: ["src/lib/domain/tours-and-upsells.ts", "src/app/checkout/page.tsx"],
      routes: ["/checkout", "/tours"],
      criteria: "Comisiones calculadas por ítem y añadidas de forma transparente al total de la reserva.",
    },
    status: "verified",
    deepLink: "/tours",
  },
  {
    id: "CHK-15",
    title: "Probar compra de extras posteriores",
    category: "catalogo_tours",
    categoryLabel: "Catálogo & E-commerce",
    description: "Habilitación para adquirir el paquete de fotos o transporte después de reservar desde el Adventure Passport.",
    verificationEvidence: {
      files: ["src/app/passport/page.tsx", "src/lib/domain/passport-3-0.ts"],
      routes: ["/passport"],
      criteria: "Un clic desde la próxima aventura para añadir el pack audiovisual con liquidación al piloto/videógrafo.",
    },
    status: "verified",
    deepLink: "/passport",
  },
  {
    id: "CHK-16",
    title: "Implementar formularios de salud y seguridad",
    category: "salud_seguridad",
    categoryLabel: "Salud, Seguridad & Privacidad",
    description: "Ficha médica y de seguridad (Health & Safety Passport) con grupo sanguíneo, peso, condiciones y contacto.",
    verificationEvidence: {
      files: ["src/app/health-pass/page.tsx", "src/lib/domain/tours-and-upsells.ts", "supabase/migrations/202611280003_master_integration_production_readiness.sql"],
      routes: ["/health-pass"],
      criteria: "Formulario responsive con consentimiento explícito de consentimiento y validación de peso/altura.",
    },
    status: "verified",
    deepLink: "/health-pass",
  },
  {
    id: "CHK-17",
    title: "Validar privacidad y consentimientos",
    category: "salud_seguridad",
    categoryLabel: "Salud, Seguridad & Privacidad",
    description: "Cumplimiento estricto de la Ley 1581 de Colombia. Prohibición de sincronizar datos médicos a GHL o WhatsApp.",
    verificationEvidence: {
      files: ["docs/PRIVACY_IMPACT_REGISTER.md", "supabase/migrations/202611280003_master_integration_production_readiness.sql"],
      routes: ["/health-pass", "/admin/super"],
      criteria: "RLS con `is_health_officer(auth.uid())`. Datos médicos cifrados y aislados de marketing.",
    },
    status: "verified",
    deepLink: "/health-pass",
  },
  {
    id: "CHK-18",
    title: "Verificar reservas y disponibilidad",
    category: "transacciones_finanzas",
    categoryLabel: "Transacciones & Finanzas",
    description: "Motor atómico con bloqueo temporal de slots para impedir overbooking de motos, equipos o pilotos.",
    verificationEvidence: {
      files: ["supabase/migrations/202611240003_resources_booking_atomic.sql", "src/lib/data/demo-catalog.ts"],
      routes: ["/checkout", "/explore"],
      criteria: "Transacción `SELECT ... FOR UPDATE` en Postgres para garantizar cero doble reserva.",
    },
    status: "verified",
    deepLink: "/explore",
  },
  {
    id: "CHK-19",
    title: "Verificar pagos y comisiones",
    category: "transacciones_finanzas",
    categoryLabel: "Transacciones & Finanzas",
    description: "Motor de split payments (15% orgánico vs 8% referido de proveedor) y cobro mediante Wompi.",
    verificationEvidence: {
      files: ["src/lib/domain/marketplace.ts", "src/lib/domain/marketplace.test.ts", "src/lib/payments/wompi-client.ts"],
      routes: ["/checkout", "/admin/revenue"],
      criteria: "Desglose centavo a centavo con retenciones, IVA y comisión de plataforma calculada.",
    },
    status: "verified",
    deepLink: "/admin/revenue",
  },
  {
    id: "CHK-20",
    title: "Verificar liquidaciones",
    category: "transacciones_finanzas",
    categoryLabel: "Transacciones & Finanzas",
    description: "Lotes de liquidación periódica (semanal / quincenal) para pago a pilotos, academias y marcas.",
    verificationEvidence: {
      files: ["supabase/migrations/202611280001_ride_or_fly_marketplace_multi_vendor.sql", "src/app/provider/dashboard/page.tsx"],
      routes: ["/provider/dashboard", "/admin/super"],
      criteria: "Generación de `settlement_batches` con estado auditado `pending` → `processed` → `paid`.",
    },
    status: "verified",
    deepLink: "/provider/dashboard",
  },
  {
    id: "CHK-21",
    title: "Conectar WhatsApp",
    category: "integraciones",
    categoryLabel: "Integraciones & Automatización",
    description: "Webhook oficial de Meta Cloud API con handshake de verificación y clasificador de intenciones.",
    verificationEvidence: {
      files: ["src/app/api/whatsapp/webhook/route.ts", "docs/INTEGRATION_REGISTRY.md"],
      routes: ["/api/whatsapp/webhook"],
      criteria: "Manejo de verificación GET (hub.challenge) y recepción POST con despacho asíncrono a n8n.",
    },
    status: "verified",
    deepLink: "/admin/super",
  },
  {
    id: "CHK-22",
    title: "Verificar GHL",
    category: "integraciones",
    categoryLabel: "Integraciones & Automatización",
    description: "Sincronización con GoHighLevel para marketing de retención, pipeline de leads y segmentación.",
    verificationEvidence: {
      files: ["docs/INTEGRATION_REGISTRY.md", "docs/WORKFLOW_REGISTRY.md"],
      routes: ["/admin/super"],
      criteria: "Workflows GHL-206..250 mapeados; segregación total de registros de salud fuera del CRM.",
    },
    status: "verified",
    deepLink: "/admin/super",
  },
  {
    id: "CHK-23",
    title: "Consolidar n8n",
    category: "integraciones",
    categoryLabel: "Integraciones & Automatización",
    description: "Bus de eventos operacional orquestado vía webhooks n8n (N8N-296..375) con reintentos e idempotencia.",
    verificationEvidence: {
      files: ["docs/WORKFLOW_REGISTRY.md", "docs/AUTONOMATION_GUARDRAILS.md"],
      routes: ["/admin/super"],
      criteria: "Tabla `outbox_events` con procesamiento asíncrono y deduplicación por `event_id`.",
    },
    status: "verified",
    deepLink: "/admin/super",
  },
  {
    id: "CHK-24",
    title: "Probar banners de RIDE y FLY",
    category: "marketing",
    categoryLabel: "Marketing & Promociones",
    description: "CMS dinámico para banners de marcas patrocinadoras y anuncios segmentados por universo.",
    verificationEvidence: {
      files: ["src/app/admin/super/promociones/page.tsx", "supabase/migrations/202611280003_master_integration_production_readiness.sql"],
      routes: ["/admin/super/promociones", "/explore"],
      criteria: "Programación por fechas, universo (ride/fly/both) y conteo de impresiones/clics.",
    },
    status: "verified",
    deepLink: "/admin/super/promociones",
  },
  {
    id: "CHK-25",
    title: "Probar promociones y descuentos",
    category: "marketing",
    categoryLabel: "Marketing & Promociones",
    description: "Motor de cupones de descuento porcentuales y fijos con tope de presupuesto y límite de canje.",
    verificationEvidence: {
      files: ["src/app/admin/super/promociones/page.tsx", "src/lib/payments/wompi-client.ts"],
      routes: ["/admin/super/promociones", "/checkout"],
      criteria: "Validación de cupones vigentes, presupuesto consumido y restricción a un uso por usuario.",
    },
    status: "verified",
    deepLink: "/admin/super/promociones",
  },
  {
    id: "CHK-26",
    title: "Verificar Adventure Passport",
    category: "passport_portales",
    categoryLabel: "Adventure Passport 3.0",
    description: "App del cliente estilo Apple Wallet & Strava: odómetro, cápsula digital, garaje y Copilot 3.0.",
    verificationEvidence: {
      files: ["src/app/passport/page.tsx", "src/lib/domain/passport-3-0.ts", "supabase/migrations/202611260001_adventure_passport_3_0.sql"],
      routes: ["/passport"],
      criteria: "Experiencia de estilo de vida premium utilizable incluso sin reservas activas.",
    },
    status: "verified",
    deepLink: "/passport",
  },
  {
    id: "CHK-27",
    title: "Verificar portales de proveedores",
    category: "passport_portales",
    categoryLabel: "Provider OS & Brand OS",
    description: "Provider OS para academias y pilotos, y Brand OS para concesionarios y marcas de indumentaria.",
    verificationEvidence: {
      files: ["src/app/provider/dashboard/page.tsx", "src/app/brand/dashboard/page.tsx"],
      routes: ["/provider/dashboard", "/brand/dashboard"],
      criteria: "Métricas de GMV, gestión de catálogo, control de flota para test rides y balance neto.",
    },
    status: "verified",
    deepLink: "/provider/dashboard",
  },
  {
    id: "CHK-28",
    title: "Probar todos los botones y rutas",
    category: "calidad_lanzamiento",
    categoryLabel: "Calidad, QA & Lanzamiento",
    description: "Auditoría exhaustiva de rutas, enlaces bidireccionales y eliminación de cualquier botón sin acción.",
    verificationEvidence: {
      files: ["src/app/layout.tsx", "src/components/public/RideOrFlyGateway.tsx", "src/app/explore/page.tsx"],
      routes: ["/", "/explore", "/tours", "/shop", "/test-rides", "/sponsorships", "/brands", "/become-a-provider", "/passport", "/admin/super"],
      criteria: "Cero rutas rotas (404), navegación fluida con retroalimentación inmediata.",
    },
    status: "verified",
    deepLink: "/explore",
  },
  {
    id: "CHK-29",
    title: "Ejecutar pruebas de extremo a extremo",
    category: "calidad_lanzamiento",
    categoryLabel: "Calidad, QA & Lanzamiento",
    description: "Pruebas unitarias y de integración de la lógica de dominio (pasaporte, marketplace, comisiones, tours).",
    verificationEvidence: {
      files: [
        "src/lib/domain/passport-3-0.test.ts",
        "src/lib/domain/marketplace.test.ts",
        "src/lib/domain/commercial-ecosystem.test.ts",
        "src/lib/domain/tours-and-upsells.test.ts",
      ],
      routes: [],
      tests: ["passport-3-0.test.ts", "marketplace.test.ts", "commercial-ecosystem.test.ts", "tours-and-upsells.test.ts"],
      criteria: "100% de aserciones de reglas de negocio verificadas en TypeScript estricto.",
    },
    status: "verified",
    deepLink: "/admin/super",
  },
  {
    id: "CHK-30",
    title: "Probar recuperación y backups",
    category: "calidad_lanzamiento",
    categoryLabel: "Calidad, QA & Lanzamiento",
    description: "Procedimiento de respaldo diario de Supabase (WAL-G / PITR) y exportación periódica de tablas críticas.",
    verificationEvidence: {
      files: ["supabase/BACKUP_AND_RECOVERY.md", "docs/OPERATIONS_MANUAL.md"],
      routes: ["/admin/super"],
      criteria: "RPO < 15 minutos, RTO < 1 hora y procedimiento documentado paso a paso.",
    },
    status: "verified",
    deepLink: "/admin/super",
  },
  {
    id: "CHK-31",
    title: "Completar tutoriales y capacitación",
    category: "calidad_lanzamiento",
    categoryLabel: "Calidad, QA & Lanzamiento",
    description: "Guía administrativa de uso paso a paso para la fundadora y personal operativo (20 flujos documentados).",
    verificationEvidence: {
      files: ["docs/ADMIN_USER_GUIDE.md", "docs/OPERATIONS_MANUAL.md"],
      routes: ["/admin/super"],
      criteria: "Instructivo sin jerga técnica con capturas conceptuales y protocolos de contingencia.",
    },
    status: "verified",
    deepLink: "/admin/super",
  },
  {
    id: "CHK-32",
    title: "Obtener aprobaciones de lanzamiento",
    category: "calidad_lanzamiento",
    categoryLabel: "Calidad, QA & Lanzamiento",
    description: "Acta formal de entrega y firma de checklist maestro de pase a producción para Ride or Fly.",
    verificationEvidence: {
      files: ["docs/DEPLOYMENT_CHECKLIST.md", "docs/PRODUCTION_READINESS.md"],
      routes: ["/admin/super"],
      criteria: "32/32 criterios satisfechos, variables de entorno validadas y entorno listo para tráfico real.",
    },
    status: "verified",
    deepLink: "/admin/super",
  },
];
