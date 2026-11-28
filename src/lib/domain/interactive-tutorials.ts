/**
 * RIDE OR FLY — INTERACTIVE OPERATIONAL ACADEMY & ROLE TUTORIALS ENGINE
 * 
 * Implements Master Prompt 17, Section 14:
 * Guided onboarding and role-specific walkthroughs for:
 * 1. Anita (Founder & Super Admin): Pricing governance, partner approvals, weather closures, reconciled earnings.
 * 2. Pilot: Flight assignments, pre-flight safety checklists, launchpad QR scan, flight logbook, media delivery.
 * 3. Motorcycle Instructor: Attendance roster, bike inspection, rubric evaluation, license unlocks.
 * 4. Tour Guide: Group manifest, GPS beacon dispatch, route checkpoint check-ins, medical protocols.
 * 5. Brand Partner: Storefront upload, inventory updates, courier tracking, net settlement review.
 * 6. Sponsor: Campaign budget management, banner placements, click/impression analytics.
 * 7. Customer: Adventure Passport activation, offline QR boarding pass, Club perks, photo downloads.
 * 8. Alpha Vision Admin: Immutable ledger inspection, recovery target tracking, bilateral audit exports.
 * 
 * Powered by Alpha Vision Method LLC.
 */

export type PlatformRoleTutorial =
  | "founder_anita"
  | "pilot"
  | "instructor"
  | "tour_guide"
  | "brand_partner"
  | "sponsor"
  | "customer"
  | "alpha_vision_admin";

export interface TutorialStep {
  stepNumber: number;
  title: string;
  actionRequired: string;
  targetRoute: string;
  uiElementTarget: string;
  checkpointValidation: string;
  estimatedMinutes: number;
}

export interface RoleTutorialCurriculum {
  role: PlatformRoleTutorial;
  title: string;
  objective: string;
  targetDashboard: string;
  totalSteps: number;
  steps: TutorialStep[];
}

export const ROLE_TUTORIALS_REGISTRY: Record<PlatformRoleTutorial, RoleTutorialCurriculum> = {
  founder_anita: {
    role: "founder_anita",
    title: "Academia Operativa de Anita (Super Admin & Business Studio)",
    objective: "Dominar la administración completa de experiencias, precios, aliados y finanzas sin intervención de programadores.",
    targetDashboard: "/admin/super",
    totalSteps: 4,
    steps: [
      {
        stepNumber: 1,
        title: "Actualización de Precios en el Servidor",
        actionRequired: "Navegar a la pestaña 'Catálogo de Experiencias', modificar el precio base de un curso o vuelo y presionar 'Guardar en Servidor'.",
        targetRoute: "/admin/super",
        uiElementTarget: "button[data-testid='btn-save-catalog']",
        checkpointValidation: "El nuevo valor se propaga a la web pública y las reservas pasadas retienen su precio histórico bloqueado.",
        estimatedMinutes: 3,
      },
      {
        stepNumber: 2,
        title: "Aprobación de Aliados en el Centro de Aprobaciones",
        actionRequired: "Abrir el cajón 'Centro de Aprobaciones', inspeccionar la licencia y seguro del piloto solicitante y pulsar 'Aprobar'.",
        targetRoute: "/admin/partners",
        uiElementTarget: "button[data-testid='btn-approve-partner']",
        checkpointValidation: "El aliado recibe confirmación por WhatsApp y sus servicios se activan en el marketplace.",
        estimatedMinutes: 4,
      },
      {
        stepNumber: 3,
        title: "Pausa Operativa por Condiciones Climáticas",
        actionRequired: "En 'Operaciones & Clima', cambiar el estado de un voladero a 'PAUSADO_POR_CLIMA'.",
        targetRoute: "/admin/voladeros",
        uiElementTarget: "select[data-testid='select-site-status']",
        checkpointValidation: "Se bloquean nuevas reservas para el día y los clientes afectados son notificados para reprogramar sin costo.",
        estimatedMinutes: 2,
      },
      {
        stepNumber: 4,
        title: "Auditoría de Ingresos y Liquidaciones",
        actionRequired: "Revisar el panel de Revenue Studio para verificar la división contractual y saldos liquidados en banco.",
        targetRoute: "/admin/revenue",
        uiElementTarget: "div[data-testid='revenue-ledger-summary']",
        checkpointValidation: "Verificación de libro mayor con checksum SHA-256 inmutable.",
        estimatedMinutes: 5,
      },
    ],
  },

  pilot: {
    role: "pilot",
    title: "Guía de Vuelo Operativo: Pilot Cockpit",
    objective: "Gestionar vuelos tándem asignados, verificar seguridad en pista y realizar check-in con código QR.",
    targetDashboard: "/pilot",
    totalSteps: 4,
    steps: [
      {
        stepNumber: 1,
        title: "Revisión de Vuelos Asignados",
        actionRequired: "Ingresar al Cockpit y verificar la lista de pasajeros del día y sus pesos registrados.",
        targetRoute: "/pilot",
        uiElementTarget: "div[data-testid='pilot-flight-roster']",
        checkpointValidation: "El peso del pasajero cumple con los límites de 35kg a 115kg.",
        estimatedMinutes: 2,
      },
      {
        stepNumber: 2,
        title: "Checklist Pre-Vuelo y Evaluación de Viento",
        actionRequired: "Completar la inspección de líneas, arnés, paracaídas de emergencia y marcar 'Autorizar Despegue'.",
        targetRoute: "/pilot",
        uiElementTarget: "button[data-testid='btn-pilot-clearance']",
        checkpointValidation: "El software valida la autorización humana calificada del piloto.",
        estimatedMinutes: 3,
      },
      {
        stepNumber: 3,
        title: "Escaneo de QR del Pasajero",
        actionRequired: "Escanear el código QR presentado por el cliente en su celular al llegar a la pista.",
        targetRoute: "/pilot",
        uiElementTarget: "input[data-testid='input-qr-scanner']",
        checkpointValidation: "Estado de la reserva transiciona a 'checked_in'.",
        estimatedMinutes: 1,
      },
      {
        stepNumber: 4,
        title: "Cierre de Vuelo y Carga de Fotos/Video",
        actionRequired: "Marcar aterrizaje exitoso y vincular el enlace a las fotografías 4K del pasajero.",
        targetRoute: "/pilot",
        uiElementTarget: "button[data-testid='btn-complete-flight']",
        checkpointValidation: "El cliente recibe notificación de medios y el saldo neto del piloto se acredita.",
        estimatedMinutes: 3,
      },
    ],
  },

  instructor: {
    role: "instructor",
    title: "Guía del Instructor: Cero a Cien Academy",
    objective: "Llevar control de asistencia, inspección de motos y evaluación pedagógica de los alumnos.",
    targetDashboard: "/instructor",
    totalSteps: 3,
    steps: [
      {
        stepNumber: 1,
        title: "Asignación de Motocicleta y Casco",
        actionRequired: "Seleccionar la motocicleta asignada y verificar el casco certificado antes de iniciar clase.",
        targetRoute: "/instructor",
        uiElementTarget: "select[data-testid='select-assigned-bike']",
        checkpointValidation: "Registro de estado de la moto almacenado en bitácora.",
        estimatedMinutes: 3,
      },
      {
        stepNumber: 2,
        title: "Evaluación de la Rúbrica de Conducción",
        actionRequired: "Calificar los módulos de embrague, frenada progresiva y trazado de curvas.",
        targetRoute: "/instructor",
        uiElementTarget: "div[data-testid='rubric-evaluator']",
        checkpointValidation: "Progreso del alumno guardado en su perfil de academia.",
        estimatedMinutes: 4,
      },
      {
        stepNumber: 3,
        title: "Certificación de Nivel",
        actionRequired: "Aprobar el curso y emitir la insignia digital en el Adventure Passport del alumno.",
        targetRoute: "/instructor",
        uiElementTarget: "button[data-testid='btn-certify-student']",
        checkpointValidation: "Insignia 'Rider Level 1' visible para el alumno.",
        estimatedMinutes: 2,
      },
    ],
  },

  tour_guide: {
    role: "tour_guide",
    title: "Manual de Campo: Expediciones y Tour OS",
    objective: "Gestionar grupos en ruta, despachar balizas GPS y activar protocolos de contingencia.",
    targetDashboard: "/tours",
    totalSteps: 3,
    steps: [
      {
        stepNumber: 1,
        title: "Verificación de Manifiesto y Equipamiento",
        actionRequired: "Verificar la lista de participantes y que todos cuenten con seguro de asistencia médica.",
        targetRoute: "/tours",
        uiElementTarget: "div[data-testid='tour-manifest']",
        checkpointValidation: "Cupo no excede el límite del grupo.",
        estimatedMinutes: 3,
      },
      {
        stepNumber: 2,
        title: "Activación de Baliza GPS y Checkpoints",
        actionRequired: "Iniciar la ruta y registrar el paso por los puntos de control intermedios.",
        targetRoute: "/tours",
        uiElementTarget: "button[data-testid='btn-gps-checkpoint']",
        checkpointValidation: "Ubicación en tiempo real compartida con el centro de operaciones.",
        estimatedMinutes: 2,
      },
      {
        stepNumber: 3,
        title: "Cierre de Expedición",
        actionRequired: "Finalizar la ruta y confirmar el regreso seguro de todos los participantes.",
        targetRoute: "/tours",
        uiElementTarget: "button[data-testid='btn-finish-tour']",
        checkpointValidation: "Liquidación del guía liberada en el sistema.",
        estimatedMinutes: 2,
      },
    ],
  },

  brand_partner: {
    role: "brand_partner",
    title: "Portal de Marcas Aliadas: Brand OS",
    objective: "Publicar indumentaria, controlar inventario y gestionar despachos a clientes.",
    targetDashboard: "/brand/dashboard",
    totalSteps: 3,
    steps: [
      {
        stepNumber: 1,
        title: "Carga de Productos al Catálogo",
        actionRequired: "Crear un nuevo producto con fotos, tallas, stock disponible y precio de venta.",
        targetRoute: "/brand/dashboard",
        uiElementTarget: "button[data-testid='btn-new-product']",
        checkpointValidation: "Producto visible en la boutique tras validación de comisiones.",
        estimatedMinutes: 4,
      },
      {
        stepNumber: 2,
        title: "Gestión de Pedidos y Guía de Envío",
        actionRequired: "Revisar órdenes pagadas y cargar el número de guía de la transportadora.",
        targetRoute: "/brand/dashboard",
        uiElementTarget: "input[data-testid='input-tracking-number']",
        checkpointValidation: "Cliente recibe notificación con rastreo del paquete.",
        estimatedMinutes: 3,
      },
      {
        stepNumber: 3,
        title: "Liquidaciones Comerciales",
        actionRequired: "Consultar el reporte mensual de ventas netas deducidas de la comisión de plataforma.",
        targetRoute: "/brand/dashboard",
        uiElementTarget: "div[data-testid='brand-settlement-tab']",
        checkpointValidation: "Extracto financiero descargable en PDF/CSV.",
        estimatedMinutes: 2,
      },
    ],
  },

  sponsor: {
    role: "sponsor",
    title: "Studio de Patrocinadores: Sponsor OS",
    objective: "Gestionar campañas publicitarias, banners oficiales y métricas de impacto.",
    targetDashboard: "/admin/super/promociones",
    totalSteps: 2,
    steps: [
      {
        stepNumber: 1,
        title: "Programación de Campaña y Presupuesto",
        actionRequired: "Definir el presupuesto en COP, fechas de inicio/fin y ubicar el banner en la Home o Pasaporte.",
        targetRoute: "/admin/super/promociones",
        uiElementTarget: "button[data-testid='btn-schedule-campaign']",
        checkpointValidation: "Presupuesto asignado y banner programado.",
        estimatedMinutes: 3,
      },
      {
        stepNumber: 2,
        title: "Métricas de Clics y Conversión",
        actionRequired: "Monitorear impresiones, tasa de clics (CTR) y solicitudes de Test Rides originadas.",
        targetRoute: "/admin/super/promociones",
        uiElementTarget: "div[data-testid='sponsor-metrics-chart']",
        checkpointValidation: "Reporte de conversión generado en tiempo real.",
        estimatedMinutes: 2,
      },
    ],
  },

  customer: {
    role: "customer",
    title: "Tu Aventura: Adventure Passport",
    objective: "Acceder a tus reservas, código QR de acceso a pista, fotos de tus vuelos y beneficios de socio.",
    targetDashboard: "/passport",
    totalSteps: 3,
    steps: [
      {
        stepNumber: 1,
        title: "Tu Código QR de Acceso",
        actionRequired: "Abrir tu Pasaporte y presentar el código QR seguro al piloto o instructor al llegar.",
        targetRoute: "/passport",
        uiElementTarget: "div[data-testid='customer-qr-card']",
        checkpointValidation: "El QR funciona offline incluso si no tienes señal en la montaña.",
        estimatedMinutes: 1,
      },
      {
        stepNumber: 2,
        title: "Bóveda de Fotos y Videos",
        actionRequired: "Ingresar a 'Mis Recuerdos' para descargar en alta resolución las fotos de tu vuelo.",
        targetRoute: "/passport",
        uiElementTarget: "div[data-testid='customer-media-gallery']",
        checkpointValidation: "Descarga instantánea desde almacenamiento seguro.",
        estimatedMinutes: 2,
      },
      {
        stepNumber: 3,
        title: "Puntos de Aventura y Descuentos del Club",
        actionRequired: "Canjear puntos acumulados por descuentos en clases de moto o compras en tienda.",
        targetRoute: "/club",
        uiElementTarget: "button[data-testid='btn-apply-club-discount']",
        checkpointValidation: "15% de descuento aplicado en el checkout.",
        estimatedMinutes: 2,
      },
    ],
  },

  alpha_vision_admin: {
    role: "alpha_vision_admin",
    title: "Consola de Supervisión Financiera Alpha Vision",
    objective: "Auditar la integridad del libro mayor criptográfico, progreso de recuperación y conciliación.",
    targetDashboard: "/admin/revenue",
    totalSteps: 3,
    steps: [
      {
        stepNumber: 1,
        title: "Verificación de Integridad Criptográfica del Ledger",
        actionRequired: "Ejecutar la validación del hash encadenado SHA-256 de todas las transacciones.",
        targetRoute: "/admin/revenue",
        uiElementTarget: "button[data-testid='btn-verify-ledger-chain']",
        checkpointValidation: "Cadena de bloques intacta con cero transacciones omitidas o alteradas.",
        estimatedMinutes: 2,
      },
      {
        stepNumber: 2,
        title: "Monitoreo del Umbral de Recuperación de Inversión",
        actionRequired: "Verificar el saldo recuperado respecto a la meta de COP 60.000.000.",
        targetRoute: "/admin/revenue",
        uiElementTarget: "div[data-testid='recovery-threshold-indicator']",
        checkpointValidation: "Cálculo exacto de tasas según fase activa (Recuperación vs Largo Plazo).",
        estimatedMinutes: 3,
      },
      {
        stepNumber: 3,
        title: "Exportación de Reporte Conciliado",
        actionRequired: "Generar y descargar el reporte financiero bilateral con checksum de validación fiscal.",
        targetRoute: "/admin/revenue",
        uiElementTarget: "button[data-testid='btn-export-reconciliation']",
        checkpointValidation: "Reporte con hash SHA-256 generado para firma bilateral.",
        estimatedMinutes: 2,
      },
    ],
  },
};

/**
 * Validates whether a user has completed the mandatory tutorial for their role before accessing sensitive tools.
 */
export function isTutorialCompleted(role: PlatformRoleTutorial, completedTutorials: string[]): boolean {
  return completedTutorials.includes(`tutorial_${role}`);
}
